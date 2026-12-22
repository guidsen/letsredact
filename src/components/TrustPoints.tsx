import { useT } from "../i18n";
import { site } from "../site";

// The wording of each point is in src/i18n, in this order. Each claim is
// something the code enforces. Keep it that way: do not add a point that the
// README section "What leaves the browser" cannot back up.
const ICONS = [
  "M12 16V4m0 0L8 8m4-4l4 4M5 20h14M4 4l16 16", // upload arrow, struck through
  "M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6zm9 2.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM4 4l16 16", // eye, struck through
  "M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3zm-3 9l2 2 4-4", // shield with a check
  "M9 8l-4 4 4 4m6-8l4 4-4 4", // code brackets
];
/** The last point, "Open source", links to the code. */
const LINKS: (string | undefined)[] = [undefined, undefined, undefined, site.repoUrl];

function Icon({ path, className }: { path: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d={path} />
    </svg>
  );
}

/** The short version, for inside the dark hero. */
export function TrustChips() {
  const points = useT().trust;
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-cream/85">
      {points.slice(0, 3).map((point, index) => (
        <li key={point.title} className="flex items-center gap-2">
          <Icon path={ICONS[index]} className="h-4 w-4 text-mark" />
          {point.title}
        </li>
      ))}
    </ul>
  );
}

/** The fuller version, directly under the hero. */
export function TrustStrip() {
  const points = useT().trust;
  return (
    <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {points.map((point, index) => (
        <li key={point.title} className="bg-card p-5">
          <Icon path={ICONS[index]} className="h-5 w-5" />
          <h3 className="mt-3 font-medium">
            {LINKS[index] ? (
              <a href={LINKS[index]} rel="noreferrer" className="underline decoration-mark decoration-2 underline-offset-4">
                {point.title}
              </a>
            ) : (
              point.title
            )}
          </h3>
          <p className="mt-1 text-sm leading-6 text-muted">{point.text}</p>
        </li>
      ))}
    </ul>
  );
}
