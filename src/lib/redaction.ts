// The redaction logic, as pure functions with no browser or model dependency.
//
// A document is its source text plus a list of detections (character ranges).
// From those we derive everything the interface shows: the placeholders, the
// redacted text, and the table that turns placeholders back into the originals.

import { MANUAL_LABEL } from "./labels";

/** A stretch of the source text that is sensitive. */
export interface Detection {
  id: string;
  start: number;
  end: number;
  label: string;
  /** 0..1. Checksum-verified patterns and manual redactions report 1. */
  confidence: number;
  source: "model" | "manual";
}

/** One piece of the document, in reading order. */
export type Segment =
  | { kind: "text"; start: number; text: string }
  | { kind: "detection"; detection: Detection; original: string; placeholder: string | null };

export interface Range {
  start: number;
  end: number;
}

/**
 * Splits the text into plain pieces and detections. A detection for which
 * `isRedacted` returns false keeps its original text and gets no placeholder.
 *
 * The same value always gets the same placeholder, so "Anna" is `[GIVEN_NAME_1]`
 * every time it appears and a reader can still follow who is who.
 */
export function buildSegments(
  text: string,
  detections: readonly Detection[],
  isRedacted: (detection: Detection) => boolean,
): Segment[] {
  const segments: Segment[] = [];
  const numbering = new Map<string, Map<string, number>>();
  let cursor = 0;

  for (const detection of withoutOverlaps(detections)) {
    if (detection.start > cursor) {
      segments.push({ kind: "text", start: cursor, text: text.slice(cursor, detection.start) });
    }
    const original = text.slice(detection.start, detection.end);
    const placeholder = isRedacted(detection) ? placeholderFor(numbering, detection.label, original) : null;
    segments.push({ kind: "detection", detection, original, placeholder });
    cursor = detection.end;
  }
  if (cursor < text.length) {
    segments.push({ kind: "text", start: cursor, text: text.slice(cursor) });
  }
  return segments;
}

/** The document as it should be shared: placeholders in place of redacted values. */
export function redactedText(segments: readonly Segment[]): string {
  return segments
    .map((segment) => (segment.kind === "text" ? segment.text : (segment.placeholder ?? segment.original)))
    .join("");
}

/** Placeholder to original value, for every redacted detection. */
export function restoreTable(segments: readonly Segment[]): Map<string, string> {
  const table = new Map<string, string>();
  for (const segment of segments) {
    if (segment.kind === "detection" && segment.placeholder) table.set(segment.placeholder, segment.original);
  }
  return table;
}

/**
 * Puts the original values back into text that still contains placeholders,
 * such as an AI model's answer about the redacted document.
 */
export function restore(text: string, table: ReadonlyMap<string, string>): string {
  return text.replace(/\[[A-Z_]+_\d+\]/g, (placeholder) => table.get(placeholder) ?? placeholder);
}

/** Every place `needle` occurs in `text`, matching whole words where it starts or ends with one. */
export function findAll(text: string, needle: string): Range[] {
  if (!needle.trim()) return [];
  const ranges: Range[] = [];
  let from = 0;
  while (true) {
    const start = text.indexOf(needle, from);
    if (start === -1) break;
    const end = start + needle.length;
    if (isWordBoundary(text, start, end)) ranges.push({ start, end });
    from = end;
  }
  return ranges;
}

/**
 * Adds manual redactions for `ranges`. A manual redaction replaces any
 * detection it overlaps, because the person looking at the document knows best.
 */
export function addManual(detections: readonly Detection[], ranges: readonly Range[]): Detection[] {
  const kept = detections.filter((detection) => !ranges.some((range) => overlaps(detection, range)));
  const added = ranges.map(
    (range): Detection => ({
      id: `manual-${range.start}-${range.end}`,
      start: range.start,
      end: range.end,
      label: MANUAL_LABEL,
      confidence: 1,
      source: "manual",
    }),
  );
  return [...kept, ...added].sort((a, b) => a.start - b.start);
}

function placeholderFor(numbering: Map<string, Map<string, number>>, label: string, original: string): string {
  let values = numbering.get(label);
  if (!values) numbering.set(label, (values = new Map()));
  const key = original.trim().toLowerCase();
  let number = values.get(key);
  if (!number) values.set(key, (number = values.size + 1));
  return `[${label}_${number}]`;
}

/** In document order, dropping any detection that overlaps one before it. */
function withoutOverlaps(detections: readonly Detection[]): Detection[] {
  const sorted = [...detections].sort((a, b) => a.start - b.start || b.end - a.end);
  const result: Detection[] = [];
  let lastEnd = 0;
  for (const detection of sorted) {
    if (detection.start < lastEnd || detection.end <= detection.start) continue;
    result.push(detection);
    lastEnd = detection.end;
  }
  return result;
}

function overlaps(a: Range, b: Range): boolean {
  return a.start < b.end && b.start < a.end;
}

const WORD_CHARACTER = /[\p{L}\p{N}]/u;

/** False when the match would cut a word in half, like "Ann" inside "Annual". */
function isWordBoundary(text: string, start: number, end: number): boolean {
  const cutsStart = WORD_CHARACTER.test(text[start]) && start > 0 && WORD_CHARACTER.test(text[start - 1]);
  const cutsEnd = WORD_CHARACTER.test(text[end - 1]) && end < text.length && WORD_CHARACTER.test(text[end]);
  return !cutsStart && !cutsEnd;
}
