import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

function buildContentSecurityPolicy(frameAncestors: "'none'" | "'self'" = "'none'") {
  const scriptSrc = [
    "'self'",
    "'unsafe-inline'",
    ...(isDev ? ["'unsafe-eval'"] : []),
    "https://www.googletagmanager.com",
    "https://www.google-analytics.com",
  ];

  const connectSrc = [
    "'self'",
    ...(isDev ? ["ws:", "wss:"] : []),
    "https://www.google-analytics.com",
    "https://region1.google-analytics.com",
  ];

  return [
    "default-src 'self'",
    `script-src ${scriptSrc.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' https://fonts.gstatic.com",
    `connect-src ${connectSrc.join(" ")}`,
    "frame-src 'self'",
    `frame-ancestors ${frameAncestors}`,
    "base-uri 'self'",
    "form-action 'self' mailto:",
    "object-src 'none'",
  ].join("; ");
}

const baseHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  ...(!isDev
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]
    : []),
];

const securityHeaders = [
  ...baseHeaders,
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Content-Security-Policy",
    value: buildContentSecurityPolicy("'none'"),
  },
];

const pdfHeaders = [
  ...baseHeaders,
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Content-Security-Policy",
    value: buildContentSecurityPolicy("'self'"),
  },
];

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      { source: "/papers/:path*.pdf", headers: pdfHeaders },
    ];
  },
  async redirects() {
    return [
      { source: "/projects/01", destination: "/projects/arxos-hardened-linux", permanent: true },
      { source: "/projects/02", destination: "/projects/phishlens-url-scanner", permanent: true },
      { source: "/projects/03", destination: "/projects/soc-log-analyzer", permanent: true },
      { source: "/projects/04", destination: "/projects/triageboard", permanent: true },
      { source: "/projects/05", destination: "/projects/hardened-security-portfolio", permanent: true },
      { source: "/projects/06", destination: "/projects/india-property-intelligence", permanent: true },
      { source: "/projects/07", destination: "/projects/hand-gesture-3d-controller", permanent: true },
      { source: "/projects/08", destination: "/projects/hand-gesture-3d-controller", permanent: true },
    ];
  },
};

export default nextConfig;
