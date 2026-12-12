import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true } as const;

export const LinkedInIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="2" y="2" width="20" height="20" rx="4" />
    <g fill="var(--icon-inner, #0a0b09)">
      <circle cx="7.4" cy="7.3" r="1.55" />
      <rect x="6.1" y="9.6" width="2.6" height="8.4" rx=".3" />
      <path d="M10.6 9.6h2.5v1.15c.45-.75 1.4-1.35 2.75-1.35 2.25 0 3.05 1.45 3.05 3.7V18h-2.6v-4.4c0-1.1-.3-1.85-1.35-1.85-1.1 0-1.75.75-1.75 1.95V18h-2.6z" />
    </g>
  </svg>
);

export const FacebookIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="10" />
    <path
      fill="var(--icon-inner, #0a0b09)"
      d="M13.4 22v-7.1h2.35l.4-2.8H13.4v-1.75c0-.8.25-1.35 1.4-1.35h1.45V6.5c-.25-.05-1.1-.1-2.1-.1-2.1 0-3.5 1.25-3.5 3.6v2.1H8.3v2.8h2.35V22z"
    />
  </svg>
);

export const YouTubeIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="1.5" y="4.5" width="21" height="15" rx="4.5" />
    <path fill="var(--icon-inner, #0a0b09)" d="M10 8.8v6.4l5.4-3.2z" />
  </svg>
);
