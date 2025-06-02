/**
 * Helmet security middleware configuration.
 * 
 * - Content Security Policy restricts resource loading to self-origin.
 * - Frameguard denies framing to prevent clickjacking.
 * - Hides X-Powered-By header to avoid leaking tech stack info.
 * - Prevents MIME sniffing with noSniff.
 */
import helmet from "helmet";

export const helmetConfig = [
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'"],
    },
  }),
  helmet.frameguard({ action: "deny" }),
  helmet.hidePoweredBy(),
  helmet.noSniff(),
  helmet.hsts({ maxAge: 63072000, includeSubDomains: true, preload: true }),
];
