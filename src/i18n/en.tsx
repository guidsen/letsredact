// English. This file is the reference: its shape is the type every other
// language must match, so a missing translation is a compile error.

import { model, site } from "../site";
import { Code, Link } from "./parts";

export const en = {
  meta: {
    title: `${site.name}: redact documents in your browser before sharing them with AI`,
    privacyTitle: `Privacy: ${site.name}`,
    termsTitle: `Terms: ${site.name}`,
  },

  /** How dates are written, as a BCP 47 locale. */
  dateLocale: "en-GB",

  header: {
    howItWorks: "How it works",
    modelLoading: (percent: number) => `Loading model ${percent}%`,
    modelReady: "Model ready on this device",
    modelError: "Model failed to load",
    language: "Language",
  },

  hero: {
    eyebrow: "Free. Open source. On your device.",
    headlineStart: "Share any document with AI. ",
    headlineMarked: "Minus the personal data",
    headlineEnd: ".",
    lead: "Drop a CV, contract or export. An AI model that runs inside your browser swaps names, addresses, IBANs and IDs for placeholders, ready to paste into Claude.",
  },

  /** Order matters: the component pairs these with its icons. */
  trust: [
    {
      title: "Nothing is uploaded",
      text: "Your file is opened and redacted by your own browser. There is no server that receives it.",
    },
    {
      title: "No account, no tracking",
      text: "No sign-up, no analytics, no cookies. Close the tab and your document is gone.",
    },
    {
      title: "The browser blocks leaks",
      text: "A security policy forbids this page from sending data to other servers. Check the Network tab yourself.",
    },
    {
      title: "Open source",
      text: `Every line is public. The model is ${model.name} by ${model.maker}, built to run on your device.`,
    },
  ],

  dropzone: {
    add: "+ Add document",
    dropTitle: "Drop a document anywhere on this page",
    tapTitle: "Tap to choose a document",
    hint: "PDF, Word and text files. You can also click to browse, or paste text.",
    noFile: "No file at hand?",
    trySample: "Try a sample",
    samples: "Samples",
    pastedName: "Pasted text",
    overlay: "Drop it. It stays on this device.",
  },

  modelProgress: {
    error: "The model could not be loaded.",
    retry: "Try again",
    ready: "The model is on your device. Ready when you are.",
    downloading: "Downloading the model to your device",
    once: "25 MB, one time only. You can already drop a document.",
  },

  workspace: {
    errorTitle: "That did not work",
    unknownError: "Something went wrong while reading this document.",
    almostReady: "Almost ready",
    waiting: "Your document is waiting on this device. Redaction starts the moment the model arrives.",
    reading: "Reading the file",
    detecting: "Looking for personal data",
    onDevice: "This happens on your device. Nothing is being uploaded.",
    reviewStrong: "Read it through before you share it.",
    reviewRest:
      "The model finds most personal data, not all of it. Select any text it missed to redact it, or click a bar to keep that value readable.",
    valuesRedacted: (count: number): string => (count === 1 ? "value redacted" : "values redacted"),
    found: "Found in this document",
    nothingFound: "Nothing found. Select text to redact it yourself.",
    redactGroup: (name: string) => `Redact ${name}`,
    closeTab: (name: string) => `Close ${name}`,
  },

  share: {
    drag: "Drag into Claude",
    dragTitle: "Drag this into a Claude chat, another app, or your desktop",
    download: "Download",
    copy: "Copy",
    copied: "Copied",
    copyOpen: "Copy and open Claude",
    copyOpenTitle: "Copies the redacted text and opens Claude in a new tab. Paste it there.",
    fileSuffix: "redacted",
  },

  document: {
    redactSelection: "Redact selection",
    redactAll: (count: number) => `Redact all ${count} matches`,
    addedByYou: "added by you",
    sure: (percent: number) => `${percent}% sure`,
    keepTitle: (original: string, confidence: string) => `${original} (${confidence}). Click to keep readable.`,
    redactTitle: (confidence: string) => `Click to redact (${confidence}).`,
  },

  restore: {
    summary: "Got an answer back? Put the real values in again",
    placeholder: "Paste the AI answer here. For example: “[GIVEN_NAME_1] has four years of experience.”",
    empty: "The answer with the original values appears here.",
  },

  groups: {
    people: { name: "Names", description: "Given names and surnames" },
    contact: { name: "Contact details", description: "Email, phone, URLs, IP addresses" },
    address: { name: "Addresses", description: "Street, number, city, postcode" },
    financial: { name: "Financial", description: "Cards, IBANs, tax and VAT numbers" },
    ids: { name: "Identity numbers", description: "National IDs, passports, licences" },
    org: { name: "Organisations", description: "Company names. Off by default: a company is not a person" },
    custom: { name: "Added by you", description: "Text you selected and redacted yourself" },
  },

  errors: {
    tooLarge: (file: string) => `${file} is larger than 25 MB.`,
    unsupported: (file: string) => `${file} is not a supported type. Use PDF, Word (.docx) or a text file.`,
    noText: (file: string) =>
      `${file} has no selectable text. It is probably a scan, and scanned pages are not supported yet.`,
    empty: (file: string) => `${file} is empty.`,
  },

  explainer: {
    howEyebrow: "How it works",
    steps: [
      {
        title: "Drop a document",
        text: "A CV, a contract, a customer export. The file is opened by your browser, on your device. It is not uploaded.",
      },
      {
        title: "The model reads it locally",
        text: "A small AI model, already downloaded into this page, finds names, addresses, emails, phone numbers, IBANs and national IDs in 27 languages.",
      },
      {
        title: "Share the safe version",
        text: (
          <>
            Each value becomes a placeholder like <Code>[GIVEN_NAME_1]</Code>. Copy it, download it, or drag it into
            Claude. Paste the answer back to restore the real values.
          </>
        ),
      },
    ],

    onDeviceEyebrow: "What is an on-device model?",
    onDeviceTitle: "The AI comes to your document. Your document goes nowhere.",
    onDeviceParagraphs: [
      "Most AI runs in a data centre: you send your text there and get an answer back. An on-device model works the other way round. The model itself, about 25 MB, is downloaded into your browser once. From then on it runs on your own processor.",
      "That is why this tool has no upload step, no account and no server that receives your file. There is nothing on our side to breach, subpoena or leak, because your document never arrives there.",
      "You can check this yourself. Load the page, switch off your Wi-Fi, and drop a document. It still works.",
    ],

    poweredBy: `Powered by ${model.maker}`,
    modelTitle: `Built on ${model.name}, a privacy model small enough to run in a browser tab.`,
    modelText: `${model.name} is made by ${model.maker}, a company that builds AI models for phones, laptops and browsers instead of the cloud. It combines a language model for names and addresses with strict checks for structured data: a card number or IBAN only counts if its checksum is valid.`,
    modelLink: `Read about the ${model.name} model`,

    faqEyebrow: "Straight answers",
    faq: [
      {
        title: "Does my document really stay on my device?",
        text: "Yes. Reading the file, finding personal data and building the redacted text all happen in your browser. The site is a set of static files with no upload endpoint, and its security policy tells the browser to refuse connections to any other server, with one exception described below.",
      },
      {
        title: "What does the page connect to?",
        text: (
          <>
            Two things. This site, to load the page and the model. And {model.maker}'s licence server (
            <Code>{model.licenseHost}</Code>), which the model contacts to count active devices. That request does not
            contain your document. The details are on the <Link href="/privacy/">privacy page</Link>.
          </>
        ),
      },
      {
        title: "Does it catch everything?",
        text: `No, and no redaction tool does. By ${model.maker}'s own figures, roughly one personal data item in ten gets through, mostly unusual names and addresses. Always read the result. You can select anything it missed and redact it with one click.`,
      },
      {
        title: "Is redacted data still personal data under the GDPR?",
        text: "Often, yes. Replacing names with placeholders is pseudonymisation, and the rest of the text can still point to a person. This tool lowers the risk of sharing a document. It does not decide for you whether sharing it is allowed. If you are unsure, ask your privacy officer.",
      },
      {
        title: "Which files work?",
        text: "PDFs with selectable text, Word documents (.docx) and plain text formats such as .txt, .md, .csv and .json. PDF and Word files come back as Markdown text: headings, lists and tables are kept where they can be recognised, which helps an AI model understand the document. You do not get a PDF with black boxes. Scanned pages and images are not supported yet.",
      },
      {
        title: "Why is it free?",
        text: (
          <>
            It costs almost nothing to run, because your device does the work. The code is open source, so you can read
            it, host it yourself, or <Link href={site.repoUrl}>improve it on GitHub</Link>.
          </>
        ),
      },
    ],
  },

  footer: {
    openSource: "Open source. Model by",
    privacy: "Privacy",
    terms: "Terms",
    disclaimer: (
      <>
        {site.name} is a free, non-commercial personal project, provided as is and without any warranty. Automatic
        redaction can miss personal data. Always review the result before you share it. You remain responsible for what
        you share and for whether you are allowed to share it. See the <Link href="/terms/">terms</Link>.
      </>
    ),
    builtBy: "Built by",
    builtFrom: "Built from Holland",
    flagLabel: "Flag of the Netherlands",
  },

  legal: {
    privacy: "Privacy",
    terms: "Terms",
    lastUpdated: "Last updated",
  },
};

export type Messages = typeof en;
