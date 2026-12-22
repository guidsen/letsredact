import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { LanguageProvider, useLanguage, usePageTitle, type Language } from "../i18n";
import type { Messages } from "../i18n/en";
import "../index.css";
import { site } from "../site";

interface Page {
  heading: (t: Messages) => string;
  tabTitle: (t: Messages) => string;
  /** The page's text, once per language. */
  content: Record<Language, React.ReactNode>;
}

/** The shared frame of the privacy and terms pages. */
function LegalPage({ heading, tabTitle, content }: Page) {
  const { language, t } = useLanguage();
  usePageTitle(tabTitle);
  const updated = new Intl.DateTimeFormat(t.dateLocale, { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(site.legalLastUpdated),
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-14">
        <h1 className="font-display text-5xl sm:text-6xl">{heading(t)}</h1>
        <p className="mt-3 text-sm text-muted">
          {t.legal.lastUpdated}: {updated}
        </p>
        <div className="mt-10 flex flex-col gap-4 text-[15px] leading-7 text-ink/85 [&_a]:underline [&_h2]:mt-8 [&_h2]:font-sans [&_h2]:text-xl [&_h2]:font-medium [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1.5">
          {content[language]}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function renderLegalPage(page: Page) {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <LanguageProvider>
        <LegalPage {...page} />
      </LanguageProvider>
    </StrictMode>,
  );
}
