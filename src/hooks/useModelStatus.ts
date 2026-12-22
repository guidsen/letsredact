import { useSyncExternalStore } from "react";
import { getModelStatus, subscribeToModel, type ModelStatus } from "../lib/model";

/** The model's loading state, kept in step with the loader in lib/model.ts. */
export function useModelStatus(): ModelStatus {
  return useSyncExternalStore(subscribeToModel, getModelStatus);
}
