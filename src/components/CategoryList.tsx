import { useT } from "../i18n";
import { LABEL_GROUPS, groupOf } from "../lib/labels";
import type { Segment } from "../lib/redaction";

interface Props {
  segments: readonly Segment[];
  disabledGroups: ReadonlySet<string>;
  onToggleGroup: (groupId: string) => void;
  /** Called with a category while the pointer or keyboard focus is on it, and with null when it leaves. */
  onHighlightGroup: (groupId: string | null) => void;
}

/** What the model found, per category, with a switch to redact that category or not. */
export function CategoryList({ segments, disabledGroups, onToggleGroup, onHighlightGroup }: Props) {
  const t = useT();
  const counts = new Map<string, number>();
  for (const segment of segments) {
    if (segment.kind !== "detection") continue;
    const id = groupOf(segment.detection.label).id;
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  const found = LABEL_GROUPS.filter((group) => counts.has(group.id));

  return (
    <aside className="h-fit rounded-xl border border-line bg-card p-4">
      <h2 className="text-xs font-medium uppercase tracking-wider text-muted">{t.workspace.found}</h2>
      {found.length === 0 && <p className="mt-3 text-sm text-muted">{t.workspace.nothingFound}</p>}
      <ul className="mt-3 flex flex-col gap-1">
        {found.map((group) => {
          const on = !disabledGroups.has(group.id);
          const { name, description } = t.groups[group.id];
          return (
            <li
              key={group.id}
              onMouseEnter={() => onHighlightGroup(group.id)}
              onMouseLeave={() => onHighlightGroup(null)}
              onFocus={() => onHighlightGroup(group.id)}
              onBlur={() => onHighlightGroup(null)}
            >
              <label className="flex cursor-pointer items-start gap-3 rounded-lg p-2 hover:bg-paper">
                <span
                  aria-hidden
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                  style={{ background: `var(--color-group-${group.id})` }}
                />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2 text-sm font-medium">
                    {name}
                    <span className="font-mono text-xs text-muted">{counts.get(group.id)}</span>
                  </span>
                  <span className="block text-xs text-muted">{description}</span>
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  checked={on}
                  onChange={() => onToggleGroup(group.id)}
                  className="mt-1 h-4 w-4 accent-ink"
                  aria-label={t.workspace.redactGroup(name)}
                />
              </label>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
