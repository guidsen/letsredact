// The HTTP headers every response should carry, shared by the Vite dev and
// preview servers and written to `dist/_headers` for static hosts that read it
// (Cloudflare Pages, Netlify, statichost.eu and others). On any other host,
// configure these same headers by hand.

/** The only third-party address the page may contact: the model's licence check. */
const LICENSE_SERVER = "https://events.desertant.com";

export const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'wasm-unsafe-eval'",
  "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  // The browser itself refuses any other destination, including for the model's worker.
  `connect-src 'self' ${LICENSE_SERVER}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join("; ");

export const securityHeaders = {
  "Content-Security-Policy": contentSecurityPolicy,
  // Cross-origin isolation lets the model use more than one thread.
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Embedder-Policy": "require-corp",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
};
