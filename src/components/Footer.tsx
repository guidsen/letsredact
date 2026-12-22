import { useT } from "../i18n";
import { model, site } from "../site";
import { Logo } from "./Header";

export function Footer() {
  const t = useT().footer;
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="text-ink">
          <Logo />
        </div>
        <p>
          {t.openSource}{" "}
          <a href={model.makerUrl} rel="noreferrer" className="text-ink underline underline-offset-4">
            {model.maker}
          </a>
          .
        </p>
        <nav className="flex gap-5">
          <a href="/privacy/" className="hover:text-ink">{t.privacy}</a>
          <a href="/terms/" className="hover:text-ink">{t.terms}</a>
          <a href={site.repoUrl} rel="noreferrer" className="hover:text-ink">GitHub</a>
        </nav>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto w-full max-w-6xl px-5 py-5 text-xs leading-5 text-muted">
          {t.disclaimer}
        </p>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            {t.builtBy} <span className="text-ink">{site.author.name}</span>
            <span aria-hidden className="mx-2">·</span>
            <a href={site.author.linkedinUrl} rel="noreferrer" className="underline underline-offset-4 hover:text-ink">LinkedIn</a>
            <span aria-hidden className="mx-2">·</span>
            <a href={site.author.xUrl} rel="noreferrer" className="underline underline-offset-4 hover:text-ink">X</a>
          </p>
          <p className="flex items-center gap-2">
            {t.builtFrom}
            <DutchFlag label={t.flagLabel} />
          </p>
        </div>
      </div>
    </footer>
  );
}

function DutchFlag({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 24 16" className="h-4 w-6 rounded-[4px] ring-1 ring-ink/10" role="img" aria-label={label}>
      <rect width="24" height="16" fill="#fff" />
      <rect width="24" height="5.34" fill="#ae1c28" />
      <rect y="10.66" width="24" height="5.34" fill="#21468b" />
    </svg>
  );
}
