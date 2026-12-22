// The documents open in this tab. They live in React state only: closing or
// reloading the tab discards them, and nothing is written to browser storage.

import { useCallback, useState } from "react";
import { ExtractError, extractText, type ExtractProblem } from "../lib/extract";
import { detect } from "../lib/model";
import { addManual, type Detection, type Range } from "../lib/redaction";

export interface RedactionDocument {
  id: string;
  name: string;
  status: "reading" | "detecting" | "done" | "error";
  /** A known problem with the file, or `"unknown"` for anything else. */
  error?: { problem: ExtractProblem | "unknown"; fileName: string };
  text: string;
  detections: Detection[];
  /** Detections the user chose to leave readable. */
  keptIds: ReadonlySet<string>;
  /** The built-in sample letter, which is shown being redacted. */
  isSample: boolean;
}

export function useDocuments() {
  const [documents, setDocuments] = useState<RedactionDocument[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const update = useCallback((id: string, change: (document: RedactionDocument) => RedactionDocument) => {
    setDocuments((all) => all.map((document) => (document.id === id ? change(document) : document)));
  }, []);

  /** Reads the text (if it is a file) and runs the model over it. */
  const process = useCallback(
    async (id: string, name: string, source: File | string) => {
      try {
        const text = typeof source === "string" ? source : await extractText(source);
        update(id, (document) => ({ ...document, text, status: "detecting" }));
        const detections = await detect(text);
        update(id, (document) => ({ ...document, detections, status: "done" }));
      } catch (error) {
        const problem = error instanceof ExtractError ? error.problem : "unknown";
        if (problem === "unknown") console.error(error);
        update(id, (document) => ({ ...document, status: "error", error: { problem, fileName: name } }));
      }
    },
    [update],
  );

  /** Opens a document in a new tab and starts work on it. */
  const add = useCallback(
    (name: string, source: File | string, isSample = false) => {
      const id = crypto.randomUUID();
      const blank: RedactionDocument = { id, name, status: "reading", text: "", detections: [], keptIds: new Set(), isSample };
      setDocuments((all) => [...all, blank]);
      setActiveId(id);
      void process(id, name, source);
    },
    [process],
  );

  const addFiles = useCallback((files: Iterable<File>) => {
    for (const file of files) add(file.name, file);
  }, [add]);

  /** Opens pasted text, or the sample letter. */
  const addText = useCallback((text: string, name: string, isSample = false) => add(name, text, isSample), [add]);

  const remove = useCallback((id: string) => {
    setDocuments((all) => {
      const remaining = all.filter((document) => document.id !== id);
      setActiveId((current) => (current === id ? (remaining.at(-1)?.id ?? null) : current));
      return remaining;
    });
  }, []);

  /** Flips one detection between redacted and readable. */
  const toggleKept = useCallback(
    (id: string, detectionId: string) => {
      update(id, (document) => {
        const keptIds = new Set(document.keptIds);
        if (!keptIds.delete(detectionId)) keptIds.add(detectionId);
        return { ...document, keptIds };
      });
    },
    [update],
  );

  const redactRanges = useCallback(
    (id: string, ranges: readonly Range[]) => {
      update(id, (document) => ({ ...document, detections: addManual(document.detections, ranges) }));
    },
    [update],
  );

  const active = documents.find((document) => document.id === activeId) ?? null;
  return { documents, active, setActiveId, addFiles, addText, remove, toggleKept, redactRanges };
}
