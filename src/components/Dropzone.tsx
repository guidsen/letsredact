import { useCallback, useEffect, useRef, useState } from "react";
import { ModelProgress } from "./ModelProgress";
import { useLanguage } from "../i18n";
import { ACCEPTED_EXTENSIONS } from "../lib/extract";
import { SAMPLE_DOCUMENTS } from "../lib/sample";

interface Props {
  onFiles: (files: File[]) => void;
  onText: (text: string, name: string) => void;
  /** A slim version, shown above a document that is already open. */
  compact?: boolean;
}

/**
 * The way documents get in: drop anywhere on the page, click to browse, or
 * paste. Drops and pastes are handled on the window, so there is no small
 * target to aim for.
 */
export function Dropzone({ onFiles, onText, compact = false }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const { language, t } = useLanguage();
  const dragging = useWindowDrop(onFiles);
  const pastedName = t.dropzone.pastedName;
  usePaste(onFiles, useCallback((text: string) => onText(text, pastedName), [onText, pastedName]));

  return (
    <>
      <input
        ref={input}
        type="file"
        multiple
        hidden
        accept={ACCEPTED_EXTENSIONS.join(",")}
        onChange={(event) => {
          onFiles([...(event.target.files ?? [])]);
          event.target.value = "";
        }}
      />

      {compact ? (
        <button
          onClick={() => input.current?.click()}
          className="rounded-full border border-dashed border-ink/40 px-4 py-1.5 text-sm text-muted transition hover:border-ink hover:text-ink"
        >
          {t.dropzone.add}
        </button>
      ) : (
        <div className="rounded-2xl border border-dashed border-ink/40 bg-card p-2 text-ink transition hover:border-ink">
          <button
            onClick={() => input.current?.click()}
            className="flex w-full flex-col items-center gap-3 rounded-xl px-4 py-7 text-center sm:px-6 sm:py-9"
          >
            <span aria-hidden className="flex flex-col gap-1.5">
              <span className="h-2 w-16 rounded-[2px] bg-ink" />
              <span className="h-2 w-24 rounded-[2px] bg-ink/15" />
              <span className="h-2 w-12 rounded-[2px] bg-ink" />
            </span>
            <span className="mt-2 text-lg font-medium">
              {/* A phone has nothing to drag from, so the wording follows the pointer. */}
              <span className="pointer-coarse:hidden">{t.dropzone.dropTitle}</span>
              <span className="hidden pointer-coarse:inline">{t.dropzone.tapTitle}</span>
            </span>
            <span className="text-sm text-muted">
              {t.dropzone.hint}
            </span>
          </button>
          <div className="border-t border-line px-5 py-3.5 text-left">
            <ModelProgress />
          </div>
          <div className="flex items-center justify-center gap-2 border-t border-line py-3 text-sm text-muted">
            {t.dropzone.noFile}
            <button
              onClick={() => onText(SAMPLE_DOCUMENTS[language], t.dropzone.sampleName)}
              className="font-medium text-ink underline decoration-mark decoration-2 underline-offset-4 hover:decoration-ink"
            >
              {t.dropzone.trySample}
            </button>
          </div>
        </div>
      )}

      {dragging && (
        <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center bg-ink/85 text-paper">
          <p className="font-display text-5xl">{t.dropzone.overlay}</p>
        </div>
      )}
    </>
  );
}

/** True while a file is being dragged over the window. Calls `onFiles` on drop. */
function useWindowDrop(onFiles: (files: File[]) => void): boolean {
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    // dragenter and dragleave fire for every element crossed, so count them.
    let depth = 0;
    const carriesFiles = (event: DragEvent) => event.dataTransfer?.types.includes("Files") ?? false;

    const enter = (event: DragEvent) => {
      if (!carriesFiles(event)) return;
      depth++;
      setDragging(true);
    };
    const leave = (event: DragEvent) => {
      if (!carriesFiles(event)) return;
      depth = Math.max(0, depth - 1);
      if (depth === 0) setDragging(false);
    };
    const over = (event: DragEvent) => {
      if (carriesFiles(event)) event.preventDefault(); // allow the drop
    };
    const drop = (event: DragEvent) => {
      if (!carriesFiles(event)) return;
      event.preventDefault();
      depth = 0;
      setDragging(false);
      onFiles([...(event.dataTransfer?.files ?? [])]);
    };

    window.addEventListener("dragenter", enter);
    window.addEventListener("dragleave", leave);
    window.addEventListener("dragover", over);
    window.addEventListener("drop", drop);
    return () => {
      window.removeEventListener("dragenter", enter);
      window.removeEventListener("dragleave", leave);
      window.removeEventListener("dragover", over);
      window.removeEventListener("drop", drop);
    };
  }, [onFiles]);

  return dragging;
}

/** Accepts a paste anywhere on the page, except inside a text field. */
function usePaste(onFiles: (files: File[]) => void, onText: (text: string) => void) {
  useEffect(() => {
    const paste = (event: ClipboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, [contenteditable]")) return;

      const files = [...(event.clipboardData?.files ?? [])];
      const text = event.clipboardData?.getData("text/plain") ?? "";
      if (files.length) onFiles(files);
      else if (text.trim()) onText(text);
    };
    window.addEventListener("paste", paste);
    return () => window.removeEventListener("paste", paste);
  }, [onFiles, onText]);
}
