// DRAFT. This text describes what the code does. It has not been reviewed by a
// lawyer. Have it reviewed, and fill in src/site.ts, before the site goes live.
// Keep the Dutch version (the .nl.tsx file next to this one) in step with it.
// The governing-law clause in particular is a TODO.

import { model, site } from "../../site";

export function TermsEn() {
  return (
    <>
      <p>
        {site.name} is a free tool that helps you remove personal data from documents before you share them. It is an
        independent, non-commercial initiative of {site.operator.name}, based in the Netherlands. By using it you agree
        to these terms.
      </p>

      <h2>A personal project</h2>
      <p>
        {site.name} is built and maintained by one person in his own time, without payment and without a company behind
        it. It is offered to help, with no promise that it is complete, correct, available or fit for your purpose. If
        that is not acceptable for your situation, for example because you handle sensitive data professionally, do not
        rely on this tool alone.
      </p>

      <h2>What the tool does</h2>
      <p>
        The tool runs an AI model in your browser that looks for personal data and replaces it with placeholders. Your
        documents stay on your device. How data is handled is described on the <a href="/privacy/">privacy page</a>.
      </p>

      <h2>Detection is not perfect</h2>
      <p>
        Automatic detection misses some personal data and sometimes marks ordinary words. The tool is an aid, not a
        guarantee. You must review the result yourself before sharing it. A redacted document can still be personal
        data under the GDPR and can still contain confidential information.
      </p>

      <h2>Your responsibilities</h2>
      <ul>
        <li>You decide whether you are allowed to process and share a document, redacted or not.</li>
        <li>You follow the rules of your organisation and of the service you share the result with.</li>
        <li>You do not use the tool for anything unlawful.</li>
      </ul>

      <h2>Not legal advice</h2>
      <p>
        Nothing on this site is legal or compliance advice. Using the tool does not make a workflow GDPR-compliant by
        itself.
      </p>

      <h2>No warranty</h2>
      <p>
        The tool is provided free of charge and "as is", without warranties of any kind. You use it at your own risk.
        To the extent the law allows, {site.operator.name} is not liable for any damage that results from using the
        tool or from relying on its output, including personal data that was not detected, data that was wrongly
        marked, or the tool being unavailable. Nothing in these terms limits liability that cannot be limited by law,
        such as liability for intent or deliberate recklessness.
      </p>

      <h2>Software and licences</h2>
      <p>
        The source code of this site is open source and available at{" "}
        <a href={site.repoUrl} rel="noreferrer">{site.repoUrl}</a> under the licence stated there. The {model.name}{" "}
        model and its runtime are made by {model.maker} and are licensed separately under the{" "}
        <a href={model.licenseUrl} rel="noreferrer">{model.maker} Source-Available License</a>.
      </p>

      <h2>Availability and changes</h2>
      <p>
        The tool can change or stop at any time, and these terms can be updated. The current version is always on this
        page.
      </p>

      <h2>Governing law</h2>
      <p>TODO: governing law and competent court, to be set with legal counsel.</p>

      <h2>Contact</h2>
      <p>{site.operator.email}</p>
    </>
  );
}
