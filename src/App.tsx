import { useCallback, useEffect, useRef, useState } from "react";
import { Detective } from "./components/Detective";
import { Dropzone } from "./components/Dropzone";
import { Explainer } from "./components/Explainer";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { TrustChips, TrustStrip } from "./components/TrustPoints";
import { Workspace } from "./components/Workspace";
import { useDocuments } from "./hooks/useDocuments";
import { useLanguage, usePageTitle, useT } from "./i18n";
import { preloadParsers } from "./lib/extract";
import { defaultDisabledGroups } from "./lib/labels";
import { loadModel } from "./lib/model";
import { SAMPLE_IDS, SAMPLES, sampleFromAddress } from "./lib/sample";

interface Props {
  /** Open a sample document straight away and show it being redacted (the /sample/ page). */
  sample?: boolean;
}

export default function App({ sample = false }: Props) {
  const { documents, active, setActiveId, addFiles, addText, remove, toggleKept, redactRanges } = useDocuments();
  const [disabledGroups, setDisabledGroups] = useState(defaultDisabledGroups);
  const { language, t } = useLanguage();
  usePageTitle((messages) => messages.meta.title);

  // On the sample page, open the chosen fictional document once, in the visitor's language.
  const sampleOpened = useRef(false);
  useEffect(() => {
    if (!sample || sampleOpened.current) return;
    sampleOpened.current = true;
    const chosen = SAMPLES[sampleFromAddress(window.location.search)][language];
    addText(chosen.text, chosen.name, true);
  }, [sample, addText, language]);

  // Fetch the model while the visitor reads the page, so the first drop is fast.
  useEffect(() => {
    loadModel().then(preloadParsers, () => {}); // the header shows a failure
  }, []);

  const toggleGroup = useCallback((groupId: string) => {
    setDisabledGroups((current) => {
      const next = new Set(current);
      if (!next.delete(groupId)) next.add(groupId);
      return next;
    });
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <section className="mx-auto w-full max-w-6xl px-5">
          {active ? (
            <div className="flex flex-col gap-4 pb-6 pt-2 sm:pt-4">
              {sample && <SamplePicker />}
              <div className="flex flex-wrap items-center gap-2">
                {documents.map((document) => (
                  <Tab
                    key={document.id}
                    name={document.name}
                    selected={document.id === active.id}
                    onSelect={() => setActiveId(document.id)}
                    onClose={() => remove(document.id)}
                  />
                ))}
                <Dropzone compact onFiles={addFiles} onText={addText} />
              </div>
              <Workspace
                document={active}
                reveal={active.isSample}
                disabledGroups={disabledGroups}
                onToggleGroup={toggleGroup}
                onToggleDetection={(detectionId) => toggleKept(active.id, detectionId)}
                onRedact={(ranges) => redactRanges(active.id, ranges)}
              />
            </div>
          ) : (
            <div className="relative mt-2 grid items-end gap-x-8 overflow-hidden rounded-3xl bg-night px-5 pt-8 text-cream sm:px-8 sm:pt-12 md:grid-cols-[1.5fr_1fr] lg:grid-cols-[1.25fr_1fr] lg:px-12">
              {/* light through window blinds, and a warm glow behind the detective */}
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.06]"
                style={{ background: "repeating-linear-gradient(168deg, #fff 0 26px, transparent 26px 64px)" }}
              />
              <div aria-hidden className="absolute -right-24 -top-10 h-[34rem] w-[34rem] rounded-full bg-mark opacity-[0.12] blur-3xl" />

              <div className="relative pb-2 md:pb-12">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mark sm:text-xs sm:tracking-[0.25em]">{t.hero.eyebrow}</p>
                <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl">
                  {t.hero.headlineStart}
                  <span className="marked">{t.hero.headlineMarked}</span>
                  {t.hero.headlineEnd}
                </h1>
                <p className="mt-4 max-w-xl text-base leading-7 text-cream/70 sm:mt-5 sm:text-lg sm:leading-8">
                  {t.hero.lead}
                </p>
                <div className="mt-5">
                  <TrustChips />
                </div>
                <div className="mt-7 max-w-xl">
                  <Dropzone onFiles={addFiles} onText={addText} />
                </div>
              </div>
              <Detective className="relative mx-auto -mt-2 w-44 md:mt-0 md:w-full" />
            </div>
          )}
          {!active && (
            <div className="mt-5">
              <TrustStrip />
            </div>
          )}
        </section>
        <Explainer />
      </main>

      <Footer />
    </div>
  );
}

/** Links to the other sample documents. Each is its own address, so it can be shared. */
function SamplePicker() {
  const { language, t } = useLanguage();
  const current = sampleFromAddress(window.location.search);
  return (
    <nav aria-label={t.dropzone.samples} className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
      <span className="font-mono text-[11px] uppercase tracking-[0.18em]">{t.dropzone.samples}</span>
      {SAMPLE_IDS.map((id) => (
        <a
          key={id}
          href={id === "letter" ? "/sample/" : `/sample/?doc=${id}`}
          aria-current={id === current ? "page" : undefined}
          className={
            id === current
              ? "font-medium text-ink underline decoration-mark decoration-2 underline-offset-4"
              : "underline-offset-4 hover:text-ink hover:underline"
          }
        >
          {SAMPLES[id][language].name}
        </a>
      ))}
    </nav>
  );
}

function Tab(props: { name: string; selected: boolean; onSelect: () => void; onClose: () => void }) {
  const t = useT();
  return (
    <span
      className={`flex items-center gap-1 rounded-full border py-1 pl-3.5 pr-1.5 text-sm ${
        props.selected ? "border-ink bg-ink text-paper" : "border-line bg-card text-muted hover:border-ink"
      }`}
    >
      <button onClick={props.onSelect} className="max-w-48 truncate">
        {props.name}
      </button>
      <button
        onClick={props.onClose}
        aria-label={t.workspace.closeTab(props.name)}
        className="grid h-5 w-5 place-items-center rounded-full opacity-60 hover:opacity-100"
      >
        ×
      </button>
    </span>
  );
}
