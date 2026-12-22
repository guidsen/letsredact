import { useState } from "react";
import { useT } from "../i18n";
import { restore } from "../lib/redaction";

/**
 * The way back. An AI answer about the redacted document still contains the
 * placeholders. Pasted here, they turn back into the real values, on this
 * device, for as long as the tab stays open.
 */
export function RestorePanel({ table }: { table: ReadonlyMap<string, string> }) {
  const t = useT();
  const [reply, setReply] = useState("");
  const [copied, setCopied] = useState(false);
  const restored = restore(reply, table);

  return (
    <details className="group rounded-xl border border-line bg-card">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium">
        {t.restore.summary}
        <span aria-hidden className="text-muted transition group-open:rotate-45">+</span>
      </summary>
      <div className="grid gap-3 border-t border-line p-4 md:grid-cols-2">
        <textarea
          value={reply}
          onChange={(event) => setReply(event.target.value)}
          placeholder={t.restore.placeholder}
          className="min-h-36 resize-y rounded-lg border border-line bg-paper p-3 font-mono text-xs leading-6 placeholder:text-muted/70"
        />
        <div className="relative min-h-36 whitespace-pre-wrap break-words rounded-lg border border-line bg-paper p-3 font-mono text-xs leading-6">
          {reply ? restored : <span className="text-muted/70">{t.restore.empty}</span>}
          {reply && (
            <button
              onClick={async () => {
                await navigator.clipboard.writeText(restored);
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              }}
              className="absolute right-2 top-2 rounded-full bg-ink px-3 py-1 font-sans text-xs text-paper"
            >
              {copied ? t.share.copied : t.share.copy}
            </button>
          )}
        </div>
      </div>
    </details>
  );
}
