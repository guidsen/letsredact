// The privacy page. Its text is in src/pages/legal, once per language.

import { renderLegalPage } from "./LegalPage";
import { PrivacyEn } from "./legal/privacy.en";
import { PrivacyNl } from "./legal/privacy.nl";

renderLegalPage({
  heading: (t) => t.legal.privacy,
  tabTitle: (t) => t.meta.privacyTitle,
  content: { en: <PrivacyEn />, nl: <PrivacyNl /> },
});
