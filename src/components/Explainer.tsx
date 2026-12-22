import { useT } from "../i18n";
import { model } from "../site";

/** The part of the landing page that explains what happens and why it is safe. The wording is in src/i18n. */
export function Explainer() {
  const t = useT().explainer;
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-5 py-14 md:gap-20 md:py-20">
      <section id="how" className="scroll-mt-10">
        <Eyebrow>{t.howEyebrow}</Eyebrow>
        <ol className="mt-8 grid gap-10 md:grid-cols-3">
          {t.steps.map((step, index) => (
            <Step key={step.title} number={index + 1} title={step.title}>
              {step.text}
            </Step>
          ))}
        </ol>
      </section>

      <section className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <Eyebrow>{t.onDeviceEyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl">{t.onDeviceTitle}</h2>
        </div>
        <div className="flex flex-col gap-4 text-[15px] leading-7 text-ink/85">
          {t.onDeviceParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-ink p-6 text-paper sm:p-8 md:p-12">
        <p className="text-xs font-medium uppercase tracking-wider text-mark">{t.poweredBy}</p>
        <div className="mt-4 grid gap-8 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl">{t.modelTitle}</h2>
          <div className="flex flex-col gap-4 text-[15px] leading-7 text-paper/80">
            <p>{t.modelText}</p>
            <p>
              <a href={model.url} rel="noreferrer" className="font-medium text-mark underline underline-offset-4">
                {t.modelLink}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section>
        <Eyebrow>{t.faqEyebrow}</Eyebrow>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {t.faq.map((question) => (
            <Question key={question.title} title={question.title}>
              {question.text}
            </Question>
          ))}
        </div>
      </section>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-medium uppercase tracking-wider text-muted">{children}</p>;
}

function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <li className="border-t border-ink pt-5">
      <span className="font-display text-5xl">{number}</span>
      <h3 className="mt-3 text-lg font-medium">{title}</h3>
      <p className="mt-2 text-[15px] leading-7 text-muted">{children}</p>
    </li>
  );
}

function Question({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
        {title}
        <span aria-hidden className="text-2xl font-light text-muted transition group-open:rotate-45">+</span>
      </summary>
      <p className="mt-3 max-w-3xl text-[15px] leading-7 text-muted">{children}</p>
    </details>
  );
}
