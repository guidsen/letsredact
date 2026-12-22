import { useMemo, useState } from "react";
import type { RedactionDocument } from "../hooks/useDocuments";
import { useT } from "../i18n";
import { groupOf } from "../lib/labels";
import { buildSegments, redactedText, restoreTable, type Range } from "../lib/redaction";
import { useModelStatus } from "../hooks/useModelStatus";
import { CategoryList } from "./CategoryList";
import { DocumentView } from "./DocumentView";
import { ModelProgress } from "./ModelProgress";
import { RestorePanel } from "./RestorePanel";
import { ShareBar } from "./ShareBar";

interface Props {
  document: RedactionDocument;
  /** Show the text with its real values first, then redact them one by one (the sample page). */
  reveal?: boolean;
  disabledGroups: ReadonlySet<string>;
  onToggleGroup: (groupId: string) => void;
  onToggleDetection: (detectionId: string) => void;
  onRedact: (ranges: Range[]) => void;
}

/** One open document: the redacted text, what was found, and the ways to take it away. */
export function Workspace({ document, reveal = false, disabledGroups, onToggleGroup, onToggleDetection, onRedact }: Props) {
  const modelStatus = useModelStatus();
  const t = useT();
  // The category under the pointer in the list; its values light up in the document.
  const [highlightedGroup, setHighlightedGroup] = useState<string | null>(null);
  const segments = useMemo(
    () =>
      buildSegments(
        document.text,
        document.detections,
        (detection) => !disabledGroups.has(groupOf(detection.label).id) && !document.keptIds.has(detection.id),
      ),
    [document, disabledGroups],
  );
  const output = useMemo(() => redactedText(segments), [segments]);
  const table = useMemo(() => restoreTable(segments), [segments]);

  if (document.status === "error") {
    const problem = document.error?.problem ?? "unknown";
    return (
      <Notice title={t.workspace.errorTitle}>
        {problem === "unknown" ? t.workspace.unknownError : t.errors[problem](document.error?.fileName ?? document.name)}
      </Notice>
    );
  }
  if (document.status !== "done" && reveal && document.text) {
    // The sample is readable while the model gets ready, so the change is visible.
    return (
      <div className="flex flex-col gap-3">
        <div className="rounded-xl border border-line bg-card px-4 py-3 text-sm" role="status">
          {modelStatus.phase === "ready" ? <span className="text-muted">{t.workspace.detecting}…</span> : <ModelProgress />}
        </div>
        <DocumentView text={document.text} segments={segments} readOnly />
      </div>
    );
  }
  if (document.status !== "done") {
    // A document dropped before the model has arrived waits here, on the device.
    if (modelStatus.phase !== "ready") {
      return (
        <Notice title={t.workspace.almostReady}>
          <span className="mx-auto mt-4 block max-w-sm text-left text-ink">
            <ModelProgress />
          </span>
          <span className="mt-4 block">{t.workspace.waiting}</span>
        </Notice>
      );
    }
    return (
      <Notice title={document.status === "reading" ? t.workspace.reading : t.workspace.detecting}>
        {t.workspace.onDevice}
      </Notice>
    );
  }

  return (
    <div className="rise grid gap-5 lg:grid-cols-[1fr_17rem]">
      <div className="flex min-w-0 flex-col gap-3">
        <ShareBar name={document.name} output={output} redactedCount={table.size} />
        <DocumentView text={document.text} segments={segments} animate={reveal} highlightedGroup={highlightedGroup} onToggle={onToggleDetection} onRedact={onRedact} />
        <p className="rounded-lg bg-mark/40 px-4 py-2.5 text-sm">
          <strong className="font-medium">{t.workspace.reviewStrong}</strong> {t.workspace.reviewRest}
        </p>
        <RestorePanel table={table} />
      </div>
      <CategoryList segments={segments} disabledGroups={disabledGroups} onToggleGroup={onToggleGroup} onHighlightGroup={setHighlightedGroup} />
    </div>
  );
}

function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-card px-6 py-14 text-center" role="status">
      <p className="font-display text-3xl">{title}</p>
      <div className="mx-auto mt-2 max-w-md text-sm text-muted">{children}</div>
    </div>
  );
}
