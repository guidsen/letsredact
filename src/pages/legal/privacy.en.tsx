// DRAFT. This text describes what the code does. It has not been reviewed by a
// lawyer. Have it reviewed, and fill in src/site.ts, before the site goes live.
// Keep the Dutch version (the .nl.tsx file next to this one) in step with it.
//
// UNVERIFIED: the description of the licence request below (what it carries and
// what it stores) is inferred from the SDK, whose licensing code is compiled.
// Confirm the exact contents with Desert Ant Labs before publishing this page.

import { model, site } from "../../site";

export function PrivacyEn() {
  return (
    <>
      <p>
        The short version: {site.name} redacts your documents inside your own browser. We do not receive them, so we
        cannot read, store or share them.
      </p>

      <h2>Who is responsible</h2>
      <p>
        {site.name} is an independent, non-commercial initiative of {site.operator.name}, based in the Netherlands.
        There is no company behind it. For any question about privacy, write to {site.operator.email}.
      </p>

      <h2>Your documents</h2>
      <ul>
        <li>A file you drop, choose or paste is opened by your browser and kept in the memory of this tab.</li>
        <li>Text extraction and the detection of personal data run on your device, in WebAssembly.</li>
        <li>The document, the redacted text and the list of original values are never sent to us or to anyone else.</li>
        <li>
          Nothing about your documents is written to cookies or browser storage. Closing or reloading the tab discards
          it.
        </li>
      </ul>
      <p>
        Because the processing happens on your device and under your control, we are not a processor of the personal
        data in your documents. You remain responsible for what you do with a document, including the redacted version.
      </p>

      <h2>What your browser does connect to</h2>
      <ul>
        <li>
          <strong>This website.</strong> To load the page, the model files and the fonts. The files are hosted by{" "}
          <a href={site.hosting.privacyUrl} rel="noreferrer">{site.hosting.provider}</a>, a company based in the United
          States that serves them from the data centre in its worldwide network that is closest to you. As with any
          website, the host processes your IP address and basic request data to deliver the files and keep the service
          secure. That can happen outside the European Union.
        </li>
        <li>
          <strong>{model.maker}'s licence server</strong> (<code>{model.licenseHost}</code>). The {model.name} model
          contacts it to register an active device for licensing. The request carries a random installation identifier
          and licensing data, and, like any request, your IP address. It does not contain your document or anything
          taken from it. The identifier and licence are stored in your browser's site storage so the request is not
          repeated on every visit. {model.maker} is responsible for that processing. See their terms at{" "}
          <a href={model.licenseUrl} rel="noreferrer">{model.licenseUrl}</a>.
        </li>
      </ul>
      <p>
        The site sends a Content Security Policy that instructs your browser to block connections to any other address.
      </p>

      <h2>What we do not do</h2>
      <ul>
        <li>No accounts and no sign-up.</li>
        <li>No analytics, advertising or tracking cookies.</li>
        <li>No third-party fonts, scripts or embeds.</li>
      </ul>

      <h2>Browser storage</h2>
      <p>
        The model files (about 25 MB) are cached in your browser's private storage for this site so they do not have to
        be downloaded again. If you switch the site to another language, that choice is also stored in your browser, so
        the site remembers it. You can remove both at any time by clearing the site data in your browser settings.
      </p>

      <h2>Sharing the result</h2>
      <p>
        When you copy, download or drag the redacted text into another service, such as Claude, that service's own
        terms and privacy policy apply. Redaction lowers the risk but does not make a document anonymous: automatic
        detection misses some values, and the remaining text can still identify a person. Review the result before you
        share it.
      </p>

      <h2>Your rights</h2>
      <p>
        Under the GDPR you have the right to access, correct, delete and object to the processing of your personal
        data, and to complain to your data protection authority. As we hold no documents and no accounts, the only data
        that can relate to you is the request data described above. Contact {site.operator.email} for any request.
      </p>

      <h2>Changes</h2>
      <p>
        If the way the tool handles data changes, this page changes first. The full history is public in the{" "}
        <a href={site.repoUrl} rel="noreferrer">source repository</a>.
      </p>
    </>
  );
}
