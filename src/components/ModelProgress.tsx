import { useModelStatus } from "../hooks/useModelStatus";
import { useT } from "../i18n";
import { loadModel } from "../lib/model";

/**
 * Tells the visitor what the model is doing while it arrives: a progress bar
 * during the one-time download, a retry if it fails, and a quiet confirmation
 * once it is ready. Used in the dropzone and while a document waits.
 */
export function ModelProgress() {
  const status = useModelStatus();
  const t = useT().modelProgress;

  if (status.phase === "error") {
    return (
      <p className="text-sm" role="alert">
        {t.error}{" "}
        <button onClick={() => void loadModel().catch(() => {})} className="font-medium underline underline-offset-4">
          {t.retry}
        </button>
      </p>
    );
  }

  if (status.phase === "ready") {
    return (
      <p className="flex items-center justify-center gap-2 text-sm text-muted">
        <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-group-address" />
        {t.ready}
      </p>
    );
  }

  const percent = status.phase === "loading" ? Math.round(status.progress * 100) : 0;
  return (
    <div role="status" aria-live="polite">
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span className="font-medium">{t.downloading}</span>
        <span className="font-mono text-xs text-muted">{percent}%</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10">
        <div
          className="h-full rounded-full bg-ink transition-[width] duration-300 ease-out"
          style={{ width: `${Math.max(percent, 4)}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-muted">{t.once}</p>
    </div>
  );
}
