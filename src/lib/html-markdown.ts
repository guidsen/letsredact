// Turns the HTML that the Word parser produces into Markdown.
//
// Structure is kept, because a language model reads it well: headings, lists
// and tables. Bold and italic are dropped on purpose. They add little for a
// model, and their markers would sit inside names ("**Sanne** de Vries"),
// which makes those harder to detect.

export function htmlToMarkdown(html: string): string {
  const body = new DOMParser().parseFromString(html, "text/html").body;
  return blocks(body).join("\n\n").replace(/\n{3,}/g, "\n\n").trim();
}

const HEADING = /^H([1-6])$/;
const CONTAINERS = new Set(["DIV", "SECTION", "ARTICLE", "MAIN", "HEADER", "FOOTER", "BLOCKQUOTE", "BODY"]);

/** The block-level content of an element, one Markdown block per entry. */
function blocks(parent: Element): string[] {
  const result: string[] = [];
  for (const node of parent.childNodes) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = collapse(node.textContent ?? "").trim();
      if (text) result.push(text);
      continue;
    }
    if (!(node instanceof Element)) continue;

    const heading = HEADING.exec(node.tagName);
    if (heading) {
      const text = inline(node, " ");
      if (text) result.push(`${"#".repeat(Number(heading[1]))} ${text}`);
    } else if (node.tagName === "UL" || node.tagName === "OL") {
      const text = list(node, 0);
      if (text) result.push(text);
    } else if (node.tagName === "TABLE") {
      result.push(...table(node));
    } else if (CONTAINERS.has(node.tagName)) {
      result.push(...blocks(node));
    } else {
      const text = inline(node, "\n");
      if (text) result.push(text);
    }
  }
  return result;
}

function list(element: Element, depth: number): string {
  const ordered = element.tagName === "OL";
  const lines: string[] = [];
  let number = 1;
  for (const item of element.children) {
    if (item.tagName !== "LI") continue;
    const marker = ordered ? `${number++}.` : "-";
    lines.push(`${"  ".repeat(depth)}${marker} ${inline(item, " ")}`);
    for (const child of item.children) {
      if (child.tagName === "UL" || child.tagName === "OL") lines.push(list(child, depth + 1));
    }
  }
  return lines.join("\n");
}

/** A Markdown table. A table with a single column was only used for layout, so its cells become plain blocks. */
function table(element: Element): string[] {
  const rows = [...element.querySelectorAll("tr")].filter((row) => row.closest("table") === element);
  const cellsOf = (row: Element) => [...row.children].filter((cell) => cell.tagName === "TD" || cell.tagName === "TH");
  const width = Math.max(0, ...rows.map((row) => cellsOf(row).length));
  if (width <= 1) return rows.flatMap((row) => cellsOf(row).flatMap(blocks));

  const grid = rows.map((row) => {
    const cells = cellsOf(row).map((cell) => blocks(cell).join("\n").replace(/\n+/g, "<br>").replace(/\|/g, "\\|"));
    return [...cells, ...Array<string>(width - cells.length).fill("")];
  });
  const toRow = (cells: string[]) => `| ${cells.join(" | ")} |`;
  const [header, ...body] = grid;
  return [[toRow(header), toRow(header.map(() => "---")), ...body.map(toRow)].join("\n")];
}

/** The text of an element on one line. `lineBreak` is what a line break or a paragraph boundary turns into. */
function inline(element: Element, lineBreak: string): string {
  let text = "";
  for (const node of element.childNodes) {
    if (node.nodeType === Node.TEXT_NODE) {
      text += collapse(node.textContent ?? "");
    } else if (node instanceof Element) {
      const tag = node.tagName;
      if (tag === "BR") text += lineBreak;
      else if (tag === "IMG" || tag === "UL" || tag === "OL" || tag === "TABLE") continue;
      else if (tag === "P") text += `${lineBreak}${inline(node, lineBreak)}${lineBreak}`;
      else if (tag === "A") text += link(node, lineBreak);
      else text += inline(node, lineBreak);
    }
  }
  return text
    .replace(/[ \t]*\n[ \t]*/g, "\n")
    .replace(/\n{2,}/g, "\n")
    .replace(/ {2,}/g, " ")
    .trim();
}

/** A link as its text, followed by the address when the text does not already show it. */
function link(element: Element, lineBreak: string): string {
  const text = inline(element, lineBreak);
  const href = element.getAttribute("href") ?? "";
  const address = href.replace(/^mailto:/, "");
  const external = /^(https?:|mailto:)/.test(href);
  if (!external || !address || text.includes(address) || address.includes(text)) return text || address;
  return `${text} (${address})`;
}

const collapse = (text: string) => text.replace(/\s+/g, " ");
