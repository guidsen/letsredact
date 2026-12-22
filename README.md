# Let's Redact

[![A cover letter on letsredact.com with names, address, email, phone number and IBAN replaced by placeholders](docs/screenshot.png)](https://letsredact.com/sample/)

**Share any document with AI. Minus the personal data.** Redact documents in your browser before you share them with an AI model.

**[Try it at letsredact.com](https://letsredact.com)** · [Watch a sample being redacted](https://letsredact.com/sample/) · Built by Guido Schmitz: [LinkedIn](https://www.linkedin.com/in/guidschmitz/) · [X](https://x.com/guidsen)

Drop a PDF, Word or text file. A small AI model running inside the page finds names, addresses, emails, phone numbers, IBANs and national IDs in 27 languages and replaces them with placeholders such as `[GIVEN_NAME_1]`. Copy the result into Claude, then paste the answer back to restore the real values.

The document never leaves the browser. There is no backend.

Built on [Redact](https://desertant.com/models/redact/), an on-device model by [Desert Ant Labs](https://desertant.com).

## Run it

Requires Node 22 or later.

```bash
npm install
npm run dev
```

`npm run dev` first runs `scripts/prepare-assets.mjs`, which downloads the model (25 MB) from Hugging Face, checks it against the SHA-256 the SDK pins, and copies the WebAssembly runtime into `public/`. After that the site serves everything itself.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serves `dist/` with the production security headers |
| `npm test` | Unit tests for the redaction logic |

## How it works

```
file ──► extract.ts ──► text ──► model.ts ──► detections ──► redaction.ts ──► redacted text
         (pdf.js,                (Desert Ant Redact,          (placeholders,
          mammoth)                WebAssembly worker)          restore table)
```

| File | Job |
| --- | --- |
| `src/lib/extract.ts` | Turns a PDF, .docx or text file into text. PDF and Word become Markdown |
| `src/lib/pdf-layout.ts` | Rebuilds headings, paragraphs, tables and columns of a PDF from text positions |
| `src/lib/html-markdown.ts` | Turns the HTML from the Word parser into Markdown |
| `src/lib/model.ts` | Loads the model and returns detections. The only file that touches the SDK |
| `src/lib/redaction.ts` | Pure functions: placeholders, redacted text, restore. Covered by tests |
| `src/lib/labels.ts` | Groups the model's 22 labels into the categories the interface shows |
| `src/hooks/useDocuments.ts` | The open documents, held in memory only |
| `src/components/` | The interface |
| `src/pages/` | Privacy and terms pages |
| `src/site.ts` | Name, operator and hosting details. A fork edits this one file |
| `security-headers.ts` | The Content Security Policy and other response headers |

## Languages

The site is in English and Dutch. It picks the first language in the visitor's browser settings that it has, falls
back to English, and remembers a language the visitor chooses with the switch in the header.

- All interface text is in `src/i18n/en.tsx` and `src/i18n/nl.tsx`. The English file defines the shape, so a missing
  translation in another language is a compile error.
- The privacy and terms pages are in `src/pages/legal/`, one file per language.
- To add a language: copy `en.tsx`, translate it, add it to `LANGUAGES` in `src/i18n/index.tsx`, add a sample letter in
  `src/lib/sample.ts`, and add the two legal pages.

The page titles and descriptions in the `.html` files are English only. Link previews do not run JavaScript, so they
show the English text.

## What leaves the browser

Documents, redacted text and the restore table stay in the tab's memory. They are not sent anywhere and not written to storage.

The page makes network requests to two places:

1. **Its own origin**, for the page, fonts, model weights and runtime. No third-party CDN is used.
2. **`events.desertant.com`**, the Desert Ant licence server. The SDK contacts it to count active devices for licensing. This request is made by the SDK's compiled core, so its exact contents are not visible in this repository.

The Content Security Policy in `security-headers.ts` limits `connect-src` to those two, so the browser blocks anything else, including from the model's worker. Check it yourself: open the Network tab in your browser's developer tools and drop a document.

The policy only works if your host sends the headers. The build writes `dist/_headers`, which Cloudflare Pages, Netlify and some other static hosts read. On any other host, set the same headers by hand.

## Deploying

`dist/` is a static site and runs on any static host. The public site runs on Cloudflare Workers as static assets
(`wrangler.jsonc`). To deploy your own copy there, sign in with `npx wrangler login`, change `name` in
`wrangler.jsonc`, and run:

```bash
npm run deploy
```

Cloudflare reads the security headers from `dist/_headers`. On another host, check that it sends those headers; the
"browser blocks leaks" claim depends on them. Cloudflare serves files from its worldwide network. For an EU-only
setup, pick a host that is based in the EU and serves from EU locations. Either way, update `hosting` in
`src/site.ts` and the privacy pages so they say where the files come from.

Before going live:

- Fill in every `TODO` in `src/site.ts`.
- Have the privacy and terms pages reviewed by a lawyer. They are drafts.
- Get a free API key at [platform.desertant.com](https://platform.desertant.com) and set `VITE_DESERT_ANT_API_KEY` (see `.env.example`). Desert Ant asks for one in production.
- Read the [Desert Ant licence](https://license.desertant.com/). The model is free up to a usage threshold and needs a commercial licence above it.

## Limits

- Detection is not perfect. By Desert Ant's own figures roughly one personal data item in ten gets through. The interface asks the user to review, and lets them redact any selected text by hand.
- The output is text. PDF and Word files become Markdown, with headings, lists and tables. For a PDF that structure is worked out from the position of the text, so it is right for tidy documents and approximate for unusual layouts. You do not get a PDF or Word file back.
- Scanned PDFs and images are not supported.
- Redacted text is pseudonymised, not anonymous. It can still be personal data under the GDPR.

## Licence

The code in this repository is MIT licensed. The Redact model and the Desert Ant SDK are not: they are licensed by Desert Ant Labs under their [source-available licence](https://license.desertant.com/).
