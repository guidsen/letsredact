// The model reports 22 fine-grained labels. People think in broader categories,
// so the interface groups them. Their display names are in src/i18n. A group can be switched on or off as a whole.

export const MANUAL_LABEL = "CUSTOM";

/** The ids double as keys for the group names in the message files and for the colours in index.css. */
export type GroupId = "people" | "contact" | "address" | "financial" | "ids" | "org" | "custom";

export interface LabelGroup {
  id: GroupId;
  labels: readonly string[];
  /** Whether detections in this group are redacted until the user says otherwise. */
  onByDefault: boolean;
}

export const LABEL_GROUPS: readonly LabelGroup[] = [
  {
    id: "people",
    labels: ["GIVEN_NAME", "SURNAME"],
    onByDefault: true,
  },
  {
    id: "contact",
    labels: ["EMAIL", "PHONE", "URL", "IP_ADDRESS"],
    onByDefault: true,
  },
  {
    id: "address",
    labels: ["STREET_NAME", "BUILDING_NUMBER", "SECONDARY_ADDRESS", "CITY", "STATE", "ZIP_CODE"],
    onByDefault: true,
  },
  {
    id: "financial",
    labels: ["CREDIT_CARD", "BANK_ACCOUNT", "ROUTING_NUMBER", "TAX_ID"],
    onByDefault: true,
  },
  {
    id: "ids",
    labels: ["GOVERNMENT_ID", "PASSPORT", "DRIVERS_LICENSE", "SSN", "IMEI"],
    onByDefault: true,
  },
  {
    id: "org",
    labels: ["ORG"],
    onByDefault: false,
  },
  {
    id: "custom",
    labels: [MANUAL_LABEL],
    onByDefault: true,
  },
];

const groupByLabel = new Map(LABEL_GROUPS.flatMap((group) => group.labels.map((label) => [label, group])));

export function groupOf(label: string): LabelGroup {
  return groupByLabel.get(label) ?? LABEL_GROUPS[LABEL_GROUPS.length - 1];
}

export function defaultDisabledGroups(): Set<string> {
  return new Set(LABEL_GROUPS.filter((group) => !group.onByDefault).map((group) => group.id));
}
