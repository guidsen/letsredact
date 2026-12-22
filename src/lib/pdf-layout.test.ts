import { describe, expect, it } from "vitest";
import { pagesToMarkdown, type PdfItem, type PdfPage } from "./pdf-layout";

/** One piece of text. Every character is half the font size wide, as in a typical typeface. */
function piece(x: number, y: number, text: string, size = 10): PdfItem {
  return { text, x, y, width: text.length * size * 0.5, size };
}

function page(...items: PdfItem[]): PdfPage {
  return { height: 800, items };
}

const FULL_LINE = "x".repeat(100); // reaches from the left margin (50) to the right one (550)

describe("pagesToMarkdown", () => {
  it("makes larger text a heading, by size", () => {
    const markdown = pagesToMarkdown([
      page(piece(50, 700, "Annual report", 20), piece(50, 660, "Engagement", 14), piece(50, 640, "Body text, which is what most of the document is set in.")),
    ]);
    expect(markdown).toBe("# Annual report\n\n## Engagement\n\nBody text, which is what most of the document is set in.");
  });

  it("joins a wrapped line to the next one, and keeps short lines apart", () => {
    const markdown = pagesToMarkdown([
      page(
        piece(50, 700, FULL_LINE),
        piece(50, 686, "and the sentence ends here."),
        piece(50, 640, "Keizersgracht 214"),
        piece(50, 626, "1016 DZ Amsterdam"),
      ),
    ]);
    expect(markdown).toBe(`${FULL_LINE} and the sentence ends here.\n\nKeizersgracht 214\n1016 DZ Amsterdam`);
  });

  it("starts a new paragraph after a wide gap", () => {
    const markdown = pagesToMarkdown([page(piece(50, 700, "First paragraph."), piece(50, 660, "Second paragraph."))]);
    expect(markdown).toBe("First paragraph.\n\nSecond paragraph.");
  });

  it("rebuilds a table, with numbers aligned right and row labels kept", () => {
    const markdown = pagesToMarkdown([
      page(
        piece(50, 700, "Assets"), piece(380, 700, "2025"), piece(480, 700, "2024"),
        piece(50, 686, "Fixed assets"),
        piece(50, 672, "Tangible fixed assets"), piece(365, 672, "318,250"), piece(465, 672, "295,100"),
        piece(50, 658, "Receivables"), piece(370, 658, "88,730"), piece(470, 658, "74,020"),
      ),
    ]);
    expect(markdown).toBe(
      [
        "| Assets | 2025 | 2024 |",
        "| --- | ---: | ---: |",
        "| Fixed assets |  |  |",
        "| Tangible fixed assets | 318,250 | 295,100 |",
        "| Receivables | 88,730 | 74,020 |",
      ].join("\n"),
    );
  });

  it("does not treat a single line with a gap as a table", () => {
    const markdown = pagesToMarkdown([page(piece(50, 700, "Invoice date"), piece(300, 700, "3 February 2026"))]);
    expect(markdown).toBe("Invoice date   3 February 2026");
  });

  it("turns bullet characters into list items", () => {
    const markdown = pagesToMarkdown([page(piece(50, 700, "• First point"), piece(50, 686, "• Second point"))]);
    expect(markdown).toBe("- First point\n- Second point");
  });

  it("reads two columns of text one after the other", () => {
    const left = ["The valuation of assets and liabilities takes", "place under the historical cost convention and", "is carried at nominal value unless stated."];
    const right = ["Losses originating before the end of the year", "are taken into account if they became known", "before the statements were prepared."];
    const items = left.flatMap((text, row) => [piece(50, 700 - row * 14, text), piece(320, 703 - row * 14, right[row])]);
    const markdown = pagesToMarkdown([page(...items)]);
    expect(markdown.indexOf("nominal value")).toBeLessThan(markdown.indexOf("Losses originating"));
    expect(markdown).not.toContain("|");
  });

  it("drops a footer that comes back on every page", () => {
    const pages = [1, 2, 3].map((number) =>
      page(piece(50, 700, `Content of page ${number}.`), piece(50, 30, `Brightside Logistics - page ${number}`)),
    );
    expect(pagesToMarkdown(pages)).toBe("Content of page 1.\n\nContent of page 2.\n\nContent of page 3.");
  });

  it("escapes a pipe inside a table cell", () => {
    const markdown = pagesToMarkdown([
      page(piece(50, 700, "Name"), piece(300, 700, "Value"), piece(50, 686, "a|b"), piece(300, 686, "1")),
    ]);
    expect(markdown).toContain("| a\\|b | 1 |");
  });
});
