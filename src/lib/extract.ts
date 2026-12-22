// Turns a dropped file into plain text, in the browser.
//
// The PDF and Word parsers are large, so each is loaded only when a file of
// that type arrives.

export const MAX_FILE_BYTES = 25 * 1024 * 1024;

export const ACCEPTED_EXTENSIONS = [
  ".pdf", ".docx", ".txt", ".md", ".markdown", ".csv", ".tsv", ".json", ".xml", ".html", ".eml", ".log", ".yaml", ".yml",
];

export type ExtractProblem = "tooLarge" | "unsupported" | "noText" | "empty";

/** Why a file could not be read. The interface turns the code into a sentence in the visitor's language. */
export class ExtractError extends Error {
  readonly problem: ExtractProblem;
  readonly fileName: string;

  constructor(problem: ExtractProblem, fileName: string) {
    super(`${problem}: ${fileName}`);
    this.problem = problem;
    this.fileName = fileName;
  }
}

export async function extractText(file: File): Promise<string> {
  if (file.size > MAX_FILE_BYTES) {
    throw new ExtractError("tooLarge", file.name);
  }
  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();

  let text: string;
  if (extension === ".pdf" || file.type === "application/pdf") {
    text = await extractPdf(file);
  } else if (extension === ".docx") {
    text = await extractDocx(file);
  } else if (ACCEPTED_EXTENSIONS.includes(extension) || file.type.startsWith("text/")) {
    text = await file.text();
  } else {
    throw new ExtractError("unsupported", file.name);
  }

  if (!text.trim()) {
    // A PDF without text is almost always a scan.
    throw new ExtractError(extension === ".pdf" ? "noText" : "empty", file.name);
  }
  return text;
}

/**
 * Fetches the PDF and Word parsers ahead of time, so a document dropped later
 * needs no network at all.
 */
export function preloadParsers(): void {
  void import("pdfjs-dist");
  void import("pdfjs-dist/build/pdf.worker.min.mjs?url").then(({ default: url }) => fetch(url));
  void import("mammoth");
}

async function extractPdf(file: File): Promise<string> {
  const [pdfjs, { default: workerUrl }] = await Promise.all([
    import("pdfjs-dist"),
    import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
  ]);
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

  const loading = pdfjs.getDocument({ data: await file.arrayBuffer() });
  const pdf = await loading.promise;
  const pages: string[] = [];
  for (let number = 1; number <= pdf.numPages; number++) {
    const page = await pdf.getPage(number);
    const content = await page.getTextContent();
    let pageText = "";
    for (const item of content.items) {
      if (!("str" in item)) continue;
      pageText += item.str + (item.hasEOL ? "\n" : "");
    }
    pages.push(pageText.trim());
  }
  await loading.destroy();
  return pages.join("\n\n");
}

async function extractDocx(file: File): Promise<string> {
  const mammoth = await import("mammoth");
  const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
  return result.value.trim();
}
