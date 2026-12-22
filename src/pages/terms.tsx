// The terms page. Its text is in src/pages/legal, once per language.

import { renderLegalPage } from "./LegalPage";
import { TermsEn } from "./legal/terms.en";
import { TermsNl } from "./legal/terms.nl";

renderLegalPage({
  heading: (t) => t.legal.terms,
  tabTitle: (t) => t.meta.termsTitle,
  content: { en: <TermsEn />, nl: <TermsNl /> },
});
