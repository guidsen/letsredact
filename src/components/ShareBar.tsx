import { useEffect, useMemo, useState } from "react";
import { useT } from "../i18n";

interface Props {
  name: string;
  output: string;
  redactedCount: number;
}

const CLAUDE_URL = "https://claude.ai/new";

/** The ways to take the redacted text away: copy, download, or drag it out. */
export function ShareBar({ name, output, redactedCount }: Props) {
  const t = useT();
  const [copied, setCopied] = useState(false);
  // PDF and Word files come out as Markdown, so the download says so.
  const extension = /\.(pdf|docx|md|markdown)$/i.test(name) ? "md" : "txt";
  const fileName = `${name.replace(/\.[^.]+$/, "")}.${t.share.fileSuffix}.${extension}`;
  const fileUrl = useObjectUrl(output);

  const copy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <p className="mr-auto w-full text-sm text-muted sm:w-auto">
        <span className="font-medium text-ink">{redactedCount}</span> {t.workspace.valuesRedacted(redactedCount)}
      </p>

      <span
        draggable
        onDragStart={(event) => {
          event.dataTransfer.effectAllowed = "copy";
          // Dropped on a chat box, this is the text. Dropped on the desktop in
          // Chrome or Edge, `DownloadURL` makes it a file.
          event.dataTransfer.setData("text/plain", output);
          event.dataTransfer.setData("DownloadURL", `text/plain:${fileName}:${fileUrl}`);
        }}
        title={t.share.dragTitle}
        className="cursor-grab select-none rounded-full pointer-coarse:hidden border border-dashed border-ink/50 px-3.5 py-1.5 text-sm active:cursor-grabbing"
      >
        ⠿ {t.share.drag}
      </span>

      <a href={fileUrl} download={fileName} className="rounded-full border border-line bg-card px-3.5 py-1.5 text-sm hover:border-ink">
        {t.share.download}
      </a>
      <button onClick={copy} className="rounded-full border border-line bg-card px-3.5 py-1.5 text-sm hover:border-ink">
        {copied ? t.share.copied : t.share.copy}
      </button>
      <button
        onClick={async () => {
          await copy();
          window.open(CLAUDE_URL, "_blank", "noopener,noreferrer");
        }}
        className="rounded-full bg-ink px-4 py-1.5 text-sm font-medium text-paper hover:bg-ink/85"
        title={t.share.copyOpenTitle}
      >
        {t.share.copyOpen}
      </button>
    </div>
  );
}

/** A `blob:` URL for the text, kept in step with it and released when it changes. */
function useObjectUrl(text: string): string {
  const url = useMemo(() => URL.createObjectURL(new Blob([text], { type: "text/plain" })), [text]);
  useEffect(() => () => URL.revokeObjectURL(url), [url]);
  return url;
}
