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
