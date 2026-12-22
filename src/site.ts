// Everything about who runs this site lives here, so a fork only edits one file.
// The legal pages read these values. Fill in the TODOs before going live.

export const site = {
  /** Working name. Change it here and it changes everywhere. */
  name: "Let's Redact",
  tagline: "Redact documents in your browser before you share them with AI.",
  repoUrl: "https://github.com/guidsen/letsredact",

  /** Shown as "Built by" in the footer. */
  author: {
    name: "Guido Schmitz",
    linkedinUrl: "https://www.linkedin.com/in/guidschmitz/",
    xUrl: "https://x.com/guidsen",
  },

  /**
   * Who runs the site and answers for it (the GDPR "controller"). This is a
   * personal initiative, so it is a person, not a company. A reachable contact
   * address is the one thing the privacy page cannot do without.
   */
  operator: {
    name: "Guido Schmitz",
    email: "TODO: contact email",
  },

  /** Where the static files are served from. Shown on the privacy page. */
  hosting: {
    provider: "Cloudflare",
    privacyUrl: "https://www.cloudflare.com/privacypolicy/",
  },

  /** ISO date. Shown on the legal pages in the visitor's language. */
  legalLastUpdated: "2026-12-22",
} as const;

/** The model this tool is built on. */
export const model = {
  maker: "Desert Ant Labs",
  makerUrl: "https://desertant.com",
  name: "Redact",
  url: "https://desertant.com/models/redact/",
  licenseUrl: "https://license.desertant.com/",
  /** The one third-party address the page contacts. See "What leaves the browser" in the README. */
  licenseHost: "events.desertant.com",
} as const;
