// Rebuilds the structure of a PDF page as Markdown.
//
// A PDF does not store paragraphs, headings or tables. It stores pieces of text
// with a position and a font size. This file works the structure back out from
// those positions: text on one baseline is a line, lines with wide gaps in the
// same places are a table, larger text is a heading, and a line that runs to
// the right margin continues in the next one.
//
// It is a set of rules of thumb, so it is right for tidy documents and
// approximate for unusual layouts. Nothing here reads a file: it takes plain
// numbers, which keeps it easy to test.

/** One piece of text as the PDF positions it. `y` is the baseline, measured from the bottom of the page. */
export interface PdfItem {
  text: string;
  x: number;
  y: number;
  width: number;
  /** Font size, in the same unit as the positions. */
  size: number;
}

export interface PdfPage {
  height: number;
  items: PdfItem[];
}

/** A run of text on a line with no wide gap inside it. A line with several cells has columns. */
interface Cell {
  text: string;
  x: number;
  end: number;
  /** The baseline and font size of this cell, which can differ from the rest of its line. */
  y: number;
  size: number;
}

interface Line {
  cells: Cell[];
  y: number;
  size: number;
}

// All distances below are multiples of the font size of the text they apply to.
const SAME_LINE = 0.45; // how far baselines may differ on one line
const WORD_GAP = 0.12; // a gap wider than this is a space
const COLUMN_GAP = 1.5; // a gap wider than this starts a new column
const BLOCK_GAP = 1.9; // lines further apart than this are separate paragraphs
const TABLE_ROW_GAP = 3.5; // rows further apart than this are not one table
const HEADING_SCALE = 1.12; // text this much larger than body text is a heading
const HEADING_MAX_LENGTH = 150;
const COLUMN_LINE_GAP = 3; // lines of one text column, headings included, are at most this far apart
const PROSE_LENGTH = 25; // text this long on both sides of a gap is two columns of running text
const WRAPPED_LENGTH = 30; // a line shorter than this many characters is not wrapped running text
const LONG_PROSE = 40; // text this long on one side is running text next to a sidebar

const BULLET = /^[•‣◦▪●○■□·\uF0B7\u2013-]\s+/;
const NUMBERED = /^(\d{1,3}|[a-zA-Z])[.)]\s+\S/;
const NUMERIC = /^[\d\s.,%€$£()+\u2013-]+$/;

export function pagesToMarkdown(pages: readonly PdfPage[]): string {
  let linesPerPage = pages.map((page) => toLines(page.items));
  linesPerPage = withoutRunningHeaders(linesPerPage, pages);

  const allLines = linesPerPage.flat();
  const bodySize = mostCommonSize(allLines);
  const headingLevel = headingLevels(allLines, bodySize);

  const blocks = linesPerPage.flatMap((lines) => pageBlocks(lines, headingLevel));
  return blocks.join("\n\n").replace(/\n{3,}/g, "\n\n").trim();
}

// ---------------------------------------------------------------- lines

/** Groups the pieces of a page into lines, top to bottom, and each line into cells. */
function toLines(items: readonly PdfItem[]): Line[] {
  const visible = items.filter((item) => item.text.trim() !== "" && item.size > 0);
  const sorted = [...visible].sort((a, b) => b.y - a.y || a.x - b.x);

  const groups: PdfItem[][] = [];
  for (const item of sorted) {
    const group = groups.at(-1);
    const first = group?.[0];
    if (group && first && Math.abs(first.y - item.y) <= SAME_LINE * Math.max(first.size, item.size)) group.push(item);
    else groups.push([item]);
  }
  return groups.map(toLine);
}

function toLine(group: PdfItem[]): Line {
  const items = [...group].sort((a, b) => a.x - b.x);
  const cells: Cell[] = [];
  for (const item of items) {
    const cell = cells.at(-1);
    const gap = cell ? item.x - cell.end : Infinity;
    if (!cell || gap > COLUMN_GAP * item.size) {
      cells.push({ text: item.text, x: item.x, end: item.x + item.width, y: item.y, size: item.size });
      continue;
    }
    const needsSpace = gap > WORD_GAP * item.size && !/\s$/.test(cell.text) && !/^\s/.test(item.text);
    cell.text += (needsSpace ? " " : "") + item.text;
    cell.end = Math.max(cell.end, item.x + item.width);
  }
  for (const cell of cells) cell.text = cell.text.replace(/\s+/g, " ").trim();

  // The size of a line is the size most of its characters are set in.
  const bySize = new Map<number, number>();
  for (const item of items) bySize.set(item.size, (bySize.get(item.size) ?? 0) + item.text.length);
  const size = [...bySize].sort((a, b) => b[1] - a[1])[0][0];

  return { cells: cells.filter((cell) => cell.text), y: items[0].y, size };
}

const textOf = (line: Line) => line.cells.map((cell) => cell.text).join(" ");
const endOf = (line: Line) => line.cells.at(-1)!.end;
const roundSize = (size: number) => Math.round(size * 2) / 2;

/**
 * Drops page headers and footers: lines in the top or bottom margin that come
 * back on most pages, such as a running title or "Page 3 of 12".
 */
function withoutRunningHeaders(linesPerPage: Line[][], pages: readonly PdfPage[]): Line[][] {
  if (pages.length < 3) return linesPerPage;

  const keyOf = (line: Line, page: PdfPage): string | null => {
    const zone = line.y > page.height * 0.9 ? "top" : line.y < page.height * 0.1 ? "bottom" : null;
    return zone && `${zone}|${textOf(line).replace(/\d+/g, "0")}`;
  };
  const seenOnPages = new Map<string, number>();
  linesPerPage.forEach((lines, index) => {
    const keys = new Set(lines.map((line) => keyOf(line, pages[index])).filter((key) => key !== null));
    for (const key of keys) seenOnPages.set(key, (seenOnPages.get(key) ?? 0) + 1);
  });
  const threshold = Math.max(3, Math.ceil(pages.length * 0.6));

  return linesPerPage.map((lines, index) =>
    lines.filter((line) => {
      const key = keyOf(line, pages[index]);
      return key === null || (seenOnPages.get(key) ?? 0) < threshold;
    }),
  );
}

function mostCommonSize(lines: readonly Line[]): number {
  const characters = new Map<number, number>();
  for (const line of lines) {
    const size = roundSize(line.size);
    characters.set(size, (characters.get(size) ?? 0) + textOf(line).length);
  }
  return [...characters].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 0;
}

/** Maps each font size used for headings to a level: the largest is 1, down to 3. */
function headingLevels(lines: readonly Line[], bodySize: number): (line: Line) => number | null {
  const sizes = new Set<number>();
  for (const line of lines) {
    if (roundSize(line.size) > bodySize * HEADING_SCALE && textOf(line).length <= HEADING_MAX_LENGTH) {
      sizes.add(roundSize(line.size));
    }
  }
  const ordered = [...sizes].sort((a, b) => b - a);
  return (line) => {
    if (line.cells.length !== 1 || textOf(line).length > HEADING_MAX_LENGTH) return null;
    const index = ordered.indexOf(roundSize(line.size));
    return index === -1 ? null : Math.min(index + 1, 3);
  };
}

// ---------------------------------------------------------------- blocks

/** Splits a page into tables and ordinary text, in reading order. */
function pageBlocks(lines: readonly Line[], headingLevel: (line: Line) => number | null): string[] {
  return readingOrder(lines).flatMap((flow) => flowBlocks(flow, headingLevel));
}

/**
 * Puts a page set in two columns back in reading order: two columns of
 * running text, or a sidebar next to the main text as in many CVs. Across such
 * a page every line holds a piece of the left column and a piece of the right
 * one, so read line by line the two would be mixed. Returns the page as
 * stretches of lines that each read top to bottom: the left column, then the
 * right one.
 */
function readingOrder(lines: readonly Line[]): Line[][] {
  const isLong = (cell: Cell) => cell.text.length >= LONG_PROSE;
  // Running text on at least one side of a gap, which a table row rarely has.
  const hasProse = (line: Line) =>
    line.cells.length === 2 && (line.cells.some(isLong) || line.cells.every((cell) => cell.text.length >= PROSE_LENGTH));
  const flows: Line[][] = [[]];

  let index = 0;
  while (index < lines.length) {
    const seed = lines[index];
    if (!hasProse(seed)) {
      flows.at(-1)!.push(seed);
      index++;
      continue;
    }
    // The right column starts where the second cell does. A line belongs to
    // the columns when it is near its neighbour and no text crosses that edge.
    const edge = seed.cells[1].x;
    const isLeft = (cell: Cell) => cell.end < edge;
    const isRight = (cell: Cell) => cell.x >= edge - 2;
    const fits = (line: Line | undefined, neighbour: Line): line is Line =>
      line !== undefined &&
      Math.abs(neighbour.y - line.y) <= COLUMN_LINE_GAP * Math.max(neighbour.size, line.size) &&
      line.cells.length <= 2 &&
      line.cells.every((cell) => isLeft(cell) || isRight(cell));

    const tail = flows.at(-1)!;
    let reclaimed = 0;
    while (reclaimed < tail.length && fits(tail[tail.length - 1 - reclaimed], tail[tail.length - reclaimed] ?? seed)) {
      reclaimed++;
    }
    let end = index;
    while (fits(lines[end + 1], lines[end])) end++;

    const region = [...tail.slice(tail.length - reclaimed), ...lines.slice(index, end + 1)];
    const twoSided = region.filter((line) => line.cells.length === 2).length;
    const proseLines = region.filter((line) => line.cells.some(isLong)).length;
    if (twoSided < 3 || proseLines < 3) {
      tail.push(seed);
      index++;
      continue;
    }
    tail.splice(tail.length - reclaimed, reclaimed);
    const side = (keep: (cell: Cell) => boolean) =>
      region.flatMap((line) => {
        const cells = line.cells.filter(keep);
        // Each column keeps its own baseline and size: a sidebar heading can sit next to body text.
        return cells.length ? [{ cells, y: cells[0].y, size: cells[0].size }] : [];
      });
    flows.push(side(isLeft), side(isRight), []);
    index = end + 1;
  }
  return flows.filter((flow) => flow.length > 0);
}

function flowBlocks(lines: readonly Line[], headingLevel: (line: Line) => number | null): string[] {
  const blocks: string[] = [];
  let text: Line[] = [];
  const flushText = () => {
    blocks.push(...textBlocks(text, headingLevel));
    text = [];
  };

  let index = 0;
  while (index < lines.length) {
    const rows = tableRowsFrom(lines, index, headingLevel);
    const table = rows.length >= 2 ? toTable(rows) : null;
    if (table) {
      flushText();
      blocks.push(table);
      index += rows.length;
    } else {
      text.push(lines[index]);
      index++;
    }
  }
  flushText();
  return blocks;
}

/**
 * The lines from `start` that look like rows of one table: lines with several
 * cells, plus a single-cell line in between when it sits in the first column
 * (a row label such as "Fixed assets").
 */
function tableRowsFrom(lines: readonly Line[], start: number, headingLevel: (line: Line) => number | null): Line[] {
  if (lines[start].cells.length < 2) return [];
  const rows = [lines[start]];

  for (let index = start + 1; index < lines.length; index++) {
    const line = lines[index];
    const previous = rows.at(-1)!;
    if (previous.y - line.y > TABLE_ROW_GAP * Math.max(previous.size, line.size)) break;
    if (headingLevel(line) !== null) break; // a heading ends the table above it

    if (line.cells.length >= 2) {
      rows.push(line);
      continue;
    }
    const lastFullRow = rows.findLast((row) => row.cells.length >= 2)!;
    const next = lines[index + 1];
    const isRowLabel = next !== undefined && next.cells.length >= 2 && line.cells[0].end <= lastFullRow.cells[1].x;
    if (!isRowLabel) break;
    rows.push(line);
  }
  // A table does not end on a row label.
  while (rows.length && rows.at(-1)!.cells.length < 2) rows.pop();
  return rows.filter((row) => row.cells.length >= 2).length >= 2 ? rows : [];
}

function toTable(rows: readonly Line[]): string | null {
  const columns = columnRanges(rows);
  if (columns.length < 2) return null;

  // Put every cell in the column it overlaps most.
  const grid = rows.map((row) => {
    const cells: string[] = columns.map(() => "");
    for (const cell of row.cells) {
      const column = bestColumn(cell, columns);
      cells[column] = cells[column] ? `${cells[column]} ${cell.text}` : cell.text;
    }
    return cells;
  });

  const [header, ...body] = grid;
  const alignRight = columns.map((_, column) => {
    const filled = body.map((row) => row[column]).filter(Boolean);
    return filled.length > 0 && filled.filter((value) => NUMERIC.test(value)).length / filled.length > 0.6;
  });
  const toRow = (cells: string[]) => `| ${cells.map((cell) => cell.replace(/\|/g, "\\|")).join(" | ")} |`;
  const divider = `| ${alignRight.map((right) => (right ? "---:" : "---")).join(" | ")} |`;
  return [toRow(header), divider, ...body.map(toRow)].join("\n");
}

/** The horizontal ranges of the columns, taken from the rows that have the usual number of cells. */
function columnRanges(rows: readonly Line[]): { x: number; end: number }[] {
  const counts = new Map<number, number>();
  for (const row of rows) counts.set(row.cells.length, (counts.get(row.cells.length) ?? 0) + 1);
  const usual = [...counts].sort((a, b) => b[1] - a[1] || b[0] - a[0])[0][0];

  const ranges = rows
    .filter((row) => row.cells.length === usual)
    .flatMap((row) => row.cells.map((cell) => ({ x: cell.x, end: cell.end })))
    .sort((a, b) => a.x - b.x);

  const merged: { x: number; end: number }[] = [];
  for (const range of ranges) {
    const last = merged.at(-1);
    if (last && range.x < last.end) last.end = Math.max(last.end, range.end);
    else merged.push({ ...range });
  }
  return merged;
}

function bestColumn(cell: Cell, columns: readonly { x: number; end: number }[]): number {
  let best = 0;
  let bestScore = -Infinity;
  columns.forEach((column, index) => {
    const overlap = Math.min(cell.end, column.end) - Math.max(cell.x, column.x);
    // With no overlap this is negative: the nearest column wins.
    if (overlap > bestScore) {
      best = index;
      bestScore = overlap;
    }
  });
  return best;
}

/** Turns ordinary lines into headings, list items and paragraphs. */
function textBlocks(lines: readonly Line[], headingLevel: (line: Line) => number | null): string[] {
  if (lines.length === 0) return [];
  const right = Math.max(...lines.map(endOf));
  // A line was wrapped when the first word of the next line would not have
  // fitted behind it. Then the next line continues the same sentence.
  const wasWrapped = (line: Line, next: Line) => {
    const text = textOf(next);
    const characterWidth = (endOf(next) - next.cells[0].x) / Math.max(text.length, 1);
    const firstWord = text.split(" ")[0].length + 1;
    // Very short lines (an address, a list of skills) are never wrapped text.
    return textOf(line).length >= WRAPPED_LENGTH && endOf(line) + firstWord * characterWidth > right;
  };

  const blocks: string[] = [];
  let current = "";
  let previous: Line | null = null;
  let previousLevel: number | null = null;
  const flush = () => {
    if (current) blocks.push(current);
    current = "";
  };

  for (const line of lines) {
    // Cells left over on a text line were columns without a table: keep them apart.
    let text = line.cells.map((cell) => cell.text).join("   ");
    const level = headingLevel(line);
    const isBullet = BULLET.test(text);
    const startsItem = isBullet || NUMBERED.test(text);
    if (isBullet) text = `- ${text.replace(BULLET, "")}`;

    const gap = previous ? previous.y - line.y : 0;
    const closeTogether = previous !== null && gap >= 0 && gap <= BLOCK_GAP * Math.max(previous.size, line.size);
    const sameSize = previous !== null && Math.abs(previous.size - line.size) <= 0.6;

    if (level !== null) {
      // A heading wrapped over two lines stays one heading.
      if (previousLevel === level && closeTogether) current += ` ${text}`;
      else {
        flush();
        current = `${"#".repeat(level)} ${text}`;
      }
    } else if (previous === null || previousLevel !== null || !closeTogether || !sameSize) {
      flush();
      current = text;
    } else if (!startsItem && wasWrapped(previous, line)) {
      current += current.endsWith("-") && /^\p{Ll}/u.test(text) ? text : ` ${text}`;
    } else {
      current += `\n${text}`;
    }
    previous = line;
    previousLevel = level;
  }
  flush();
  return blocks;
}
