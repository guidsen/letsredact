import { useEffect, useRef, useState } from "react";
import { useT } from "../i18n";
import { groupOf } from "../lib/labels";
import { findAll, type Range, type Segment } from "../lib/redaction";

interface Props {
  text: string;
  segments: readonly Segment[];
  onToggle: (detectionId: string) => void;
  onRedact: (ranges: Range[]) => void;
}

/**
 * The document, with every detection drawn as a black bar. Click a bar to leave
 * that value readable. Select any other text to redact it by hand.
 */
export function DocumentView({ text, segments, onToggle, onRedact }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const selection = useTextSelection(container, text);
  const t = useT().document;

  return (
    <div
      ref={container}
      className="max-h-[70vh] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-line bg-card p-4 font-mono sm:p-6 text-[13px] leading-7"
    >
      {segments.map((segment) =>
        segment.kind === "text" ? (
          // `data-start` maps a selection inside this span back to the source text.
          <span key={segment.start} data-start={segment.start}>
            {segment.text}
          </span>
        ) : (
          <DetectionChip key={segment.detection.id} segment={segment} onToggle={onToggle} />
        ),
      )}

      {selection && (
        <button
          style={{ top: selection.top, left: selection.left }}
          className="rise fixed z-40 -translate-x-1/2 rounded-full bg-ink px-3.5 py-1.5 font-sans text-xs font-medium text-paper shadow-lg"
          // mousedown, not click: a click would clear the selection first.
          onMouseDown={(event) => {
            event.preventDefault();
            onRedact(selection.matches);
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
}: {
  segment: Extract<Segment, { kind: "detection" }>;
  onToggle: (detectionId: string) => void;
}) {
  const { detection, original, placeholder } = segment;
  const t = useT().document;
  const color = `var(--color-group-${groupOf(detection.label).id})`;
  const confidence = detection.source === "manual" ? t.addedByYou : t.sure(Math.round(detection.confidence * 100));

  return (
    <button
      onClick={() => onToggle(detection.id)}
      title={placeholder ? t.keepTitle(original, confidence) : t.redactTitle(confidence)}
      style={{ borderColor: color }}
      className={
        placeholder
          ? "rounded-[3px] border-b-2 bg-ink px-1 py-0.5 text-paper transition hover:bg-ink/80"
          : "rounded-[3px] border-b-2 border-dashed bg-transparent text-ink transition hover:bg-mark/50"
      }
    >
      {placeholder ?? original}
    </button>
  );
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
      const box = range.getBoundingClientRect();
      setSelection({ top: box.top - 40, left: box.left + box.width / 2, matches: [here, ...elsewhere] });
    };

    document.addEventListener("selectionchange", read);
    return () => document.removeEventListener("selectionchange", read);
  }, [container, text]);

  return selection;
}

/** The position in the source text of a DOM position, or null if it is inside a redaction. */
function sourceOffset(node: Node, offset: number): number | null {
  const span = (node.nodeType === Node.TEXT_NODE ? node.parentElement : (node as Element))?.closest("[data-start]");
  if (!span || node.nodeType !== Node.TEXT_NODE) return null;
  return Number(span.getAttribute("data-start")) + offset;
}
