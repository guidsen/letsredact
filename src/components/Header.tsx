import { useModelStatus } from "../hooks/useModelStatus";
import { LANGUAGES, useLanguage, useT, type Language } from "../i18n";
import { site } from "../site";

export function Logo() {
  return (
    <a href="/" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-medium tracking-tight">
      <span aria-hidden className="grid h-6 w-6 place-items-center rounded-md bg-ink">
        <span className="h-1.5 w-3.5 rounded-[1px] bg-mark" />
      </span>
      {site.name}
    </a>
  );
}

export function Header() {
  const t = useT();
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-5">
      <Logo />
      <nav className="flex items-center gap-3 text-sm text-muted sm:gap-5">
        <ModelStatusPill />
        <a href="/#how" className="hidden hover:text-ink md:inline">{t.header.howItWorks}</a>
        <a href={site.repoUrl} className="hover:text-ink" rel="noreferrer">GitHub</a>
        <LanguageSwitch />
      </nav>
    </header>
  );
}

/** The site follows the browser's language. This lets the visitor overrule it. */
function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div role="group" aria-label={t.header.language} className="flex rounded-full border border-line p-0.5 text-xs">
      {(Object.keys(LANGUAGES) as Language[]).map((code) => (
        <button
          key={code}
          onClick={() => setLanguage(code)}
          aria-pressed={code === language}
          lang={code}
          title={LANGUAGES[code]}
          className={`rounded-full px-2 py-0.5 uppercase transition ${
            code === language ? "bg-ink text-paper" : "hover:text-ink"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

/** Shows whether the model has arrived in the browser yet. */
function ModelStatusPill() {
  const status = useModelStatus();
  const t = useT().header;
  if (status.phase === "idle") return null;

  const label = {
    loading: t.modelLoading(status.phase === "loading" ? Math.round(status.progress * 100) : 0),
    ready: t.modelReady,
    error: t.modelError,
  }[status.phase];
  const dot = { loading: "bg-mark animate-pulse", ready: "bg-group-address", error: "bg-group-ids" }[status.phase];

  return (
    <span
      className="hidden items-center gap-2 whitespace-nowrap rounded-full border border-line bg-card px-3 py-1 text-xs text-ink sm:flex"
      title={status.phase === "error" ? status.message : undefined}
      role="status"
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}
