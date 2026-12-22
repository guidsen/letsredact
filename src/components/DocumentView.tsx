import { useEffect, useMemo, useRef, useState } from "react";
import { useT } from "../i18n";
import { groupOf } from "../lib/labels";
import { findAll, type Range, type Segment } from "../lib/redaction";

interface Props {
  text: string;
  segments: readonly Segment[];
  onToggle?: (detectionId: string) => void;
  onRedact?: (ranges: Range[]) => void;
  /** Start with every value readable, then redact them one after another. */
  animate?: boolean;
  /** A category to pick out: its values are drawn in the category colour, the rest fade. */
  highlightedGroup?: string | null;
  /** Plain text only: nothing to click or select for redaction. */
  readOnly?: boolean;
}

/** How long the real values stay readable, and the gap between two redactions. */
const REVEAL_START_MS = 900;
const REVEAL_STEP_MS = 160;

/**
 * The document, with every detection drawn as a black bar. Click a bar to leave
 * that value readable. Select any other text to redact it by hand.
 */
export function DocumentView({ text, segments, onToggle, onRedact, animate = false, highlightedGroup = null, readOnly = false }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const selected = useTextSelection(container, text);
  const selection = readOnly ? null : selected;
  const t = useT().document;
  // The position of each detection in reading order, which is the order they are redacted in.
  const order = useMemo(() => {
    const ids = segments.flatMap((segment) => (segment.kind === "detection" ? [segment.detection.id] : []));
    return new Map(ids.map((id, index) => [id, index]));
  }, [segments]);
  const redactedCount = useReveal(animate, order.size);

  return (
    <div
      ref={container}
      className="relative max-h-[70vh] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-line bg-card p-4 font-mono sm:p-6 text-[13px] leading-7"
    >
      {segments.map((segment) =>
        segment.kind === "text" ? (
          // `data-start` maps a selection inside this span back to the source text.
          <span key={segment.start} data-start={segment.start}>
            {segment.text}
          </span>
        ) : order.get(segment.detection.id)! < redactedCount ? (
          <DetectionChip
            key={segment.detection.id}
            segment={segment}
            onToggle={onToggle}
            animated={animate}
            highlightedGroup={highlightedGroup}
          />
        ) : (
          // Not redacted yet: the real value, in the space the bar will take.
          <span key={segment.detection.id} className="px-1 py-0.5">
            {segment.original}
          </span>
        ),
      )}

      {selection && (
        <button
          style={{ top: selection.top, left: selection.left }}
          className="rise absolute z-40 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3.5 py-1.5 font-sans text-xs font-medium text-paper shadow-lg"
          // mousedown, not click: a click would clear the selection first.
          onMouseDown={(event) => {
            event.preventDefault();
            onRedact?.(selection.matches);
            window.getSelection()?.removeAllRanges();
          }}
        >
          {selection.matches.length > 1 ? t.redactAll(selection.matches.length) : t.redactSelection}
        </button>
      )}
    </div>
  );
}

function DetectionChip({
  segment,
  onToggle,
  animated,
  highlightedGroup,
}: {
  segment: Extract<Segment, { kind: "detection" }>;
  onToggle?: (detectionId: string) => void;
  animated: boolean;
  highlightedGroup: string | null;
}) {
  const { detection, original, placeholder } = segment;
  const t = useT().document;
  const group = groupOf(detection.label).id;
  const color = `var(--color-group-${group})`;
  const highlighted = highlightedGroup === group;
  const faded = highlightedGroup !== null && !highlighted;
  const confidence = detection.source === "manual" ? t.addedByYou : t.sure(Math.round(detection.confidence * 100));

  return (
    <button
      onClick={() => onToggle?.(detection.id)}
      title={placeholder ? t.keepTitle(original, confidence) : t.redactTitle(confidence)}
      style={highlighted && placeholder ? { borderColor: color, backgroundColor: color, color: "var(--color-ink)" } : { borderColor: color }}
      className={
        placeholder
          ? `rounded-[3px] border-b-2 bg-ink px-1 py-0.5 text-paper transition hover:bg-ink/80 ${animated ? "redact-in" : ""} ${faded ? "opacity-35" : ""}`
          : `rounded-[3px] border-b-2 border-dashed bg-transparent text-ink transition hover:bg-mark/50 ${faded ? "opacity-35" : ""}`
      }
    >
      {placeholder ?? original}
    </button>
  );
}

/**
 * How many detections are drawn as redacted. Without `animate` that is all of
 * them. With it, the count starts at zero and climbs, so each bar appears in turn.
 */
function useReveal(animate: boolean, total: number): number {
  const [count, setCount] = useState(() =>
    animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Infinity,
  );
  const hasDetections = total > 0;
  const latestTotal = useRef(total);
  useEffect(() => {
    latestTotal.current = total;
  }, [total]);

  useEffect(() => {
    if (!animate || !hasDetections) return;

    let interval: number | undefined;
    let done = 0;
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        done++;
        // Past the last one, stop counting: anything redacted later shows at once.
        setCount(done < latestTotal.current ? done : Infinity);
        if (done >= latestTotal.current) window.clearInterval(interval);
      }, REVEAL_STEP_MS);
    }, REVEAL_START_MS);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [animate, hasDetections]);

  return count;
}

interface TextSelection {
  top: number;
  left: number;
  /** Every place the selected text occurs in the document. */
  matches: Range[];
}

/** Tracks a selection made inside `container` and where it sits in the source text. */
function useTextSelection(container: React.RefObject<HTMLDivElement | null>, text: string): TextSelection | null {
  const [selection, setSelection] = useState<TextSelection | null>(null);

  useEffect(() => {
    const read = () => {
      const current = window.getSelection();
      const root = container.current;
      if (!current || current.isCollapsed || !root || !root.contains(current.anchorNode)) {
        return setSelection(null);
      }
      const range = current.getRangeAt(0);
      const start = sourceOffset(range.startContainer, range.startOffset);
      const end = sourceOffset(range.endContainer, range.endOffset);
      if (start === null || end === null || end <= start) return setSelection(null);

      const chosen = text.slice(start, end);
      const trimmedStart = start + (chosen.length - chosen.trimStart().length);
      const needle = chosen.trim();
      if (!needle) return setSelection(null);

      // Redact the selected spot, plus every other place the same text appears.
      const here = { start: trimmedStart, end: trimmedStart + needle.length };
      const elsewhere = findAll(text, needle).filter((match) => match.start !== here.start);
      setSelection({ ...buttonPosition(range, root), matches: [here, ...elsewhere] });
    };

    document.addEventListener("selectionchange", read);
    return () => document.removeEventListener("selectionchange", read);
  }, [container, text]);

  return selection;
}

/**
 * Where the "Redact selection" button goes: centred just above the first line
 * of the selection, or below the last line when there is no room above. The
 * position is measured inside `root`, so the button scrolls with the text.
 */
function buttonPosition(range: globalThis.Range, root: HTMLElement): { top: number; left: number } {
  const HEIGHT = 30;
  const GAP = 8;
  const lines = [...range.getClientRects()].filter((rect) => rect.width > 1);
  const first = lines[0] ?? range.getBoundingClientRect();
  const last = lines.at(-1) ?? first;
  const host = root.getBoundingClientRect();
  const toTop = (y: number) => y - host.top + root.scrollTop;

  const above = toTop(first.top) - HEIGHT - GAP;
  const top = above >= root.scrollTop ? above : toTop(last.bottom) + GAP;
  const centre = first.left + first.width / 2 - host.left + root.scrollLeft;
  // Keep the whole button inside the box, even for a selection at its edge.
  const left = Math.min(Math.max(centre, 90), root.clientWidth - 90);
  return { top, left };
}

/** The position in the source text of a DOM position, or null if it is inside a redaction. */
function sourceOffset(node: Node, offset: number): number | null {
  const span = (node.nodeType === Node.TEXT_NODE ? node.parentElement : (node as Element))?.closest("[data-start]");
  if (!span || node.nodeType !== Node.TEXT_NODE) return null;
  return Number(span.getAttribute("data-start")) + offset;
}
