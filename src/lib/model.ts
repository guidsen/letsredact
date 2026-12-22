// The on-device model. This is the only file that talks to the Desert Ant SDK.
//
// The model and its WebAssembly runtime are served from this site's own origin
// (see scripts/prepare-assets.mjs), run in a Web Worker, and are given the
// document text in memory. Nothing here sends the text anywhere.

import { ALL_LABELS, DesertAnt, Redact } from "@desert-ant-labs/redact";
import type { Detection } from "./redaction";

export type ModelStatus =
  | { phase: "idle" }
  | { phase: "loading"; progress: number }
  | { phase: "ready" }
  | { phase: "error"; message: string };

// Desert Ant asks production apps to identify themselves with a free API key
// from platform.desertant.com. A key in a web page is public by design.
const apiKey = import.meta.env.VITE_DESERT_ANT_API_KEY as string | undefined;
if (apiKey) DesertAnt.configure({ apiKey });

let status: ModelStatus = { phase: "idle" };
let loading: Promise<Redact> | null = null;
const listeners = new Set<() => void>();

/** For React's `useSyncExternalStore`. */
export function subscribeToModel(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getModelStatus(): ModelStatus {
  return status;
}

/** Starts loading the model if it has not started yet. Safe to call often. */
export function loadModel(): Promise<Redact> {
  if (loading) return loading;
  setStatus({ phase: "loading", progress: 0 });

  loading = Redact.load({
    modelBaseUrl: "/model/",
    assetsUrl: "/vendor/ant-web/",
    onProgress: (progress) => {
      if (status.phase === "loading") setStatus({ phase: "loading", progress });
    },
    // `assetsUrl` is accepted by the browser runtime but missing from the published types.
  } as Parameters<typeof Redact.load>[0]).then(
    (redact) => {
      setStatus({ phase: "ready" });
      return redact;
    },
    (error: unknown) => {
      loading = null; // allow a retry
      setStatus({ phase: "error", message: error instanceof Error ? error.message : String(error) });
      throw error;
    },
  );
  return loading;
}

/**
 * Finds the sensitive values in `text`. We ask for every label, including
 * organisations, and let the interface decide which ones to redact. That way
 * switching a category on or off never needs a second model run.
 */
export async function detect(text: string): Promise<Detection[]> {
  const redact = await loadModel();
  const result = await redact.redaction(text, { labels: ALL_LABELS });
  return result.items.map((item, index) => ({
    id: `model-${index}`,
    start: item.start,
    end: item.end,
    label: item.label,
    confidence: item.confidence,
    source: "model",
  }));
}

function setStatus(next: ModelStatus) {
  status = next;
  for (const listener of listeners) listener();
}
