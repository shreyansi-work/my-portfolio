import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;
const stroke = (props: P) => ({
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  ...props,
});
const filled = (props: P) => ({ width: 20, height: 20, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true, ...props });

export const GithubIcon = (p: P) => (
  <svg {...filled(p)}>
    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
  </svg>
);
export const LinkedinIcon = (p: P) => (
  <svg {...filled(p)}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);
export const MailIcon = (p: P) => (
  <svg {...stroke(p)}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
export const PhoneIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);
export const MapPinIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);
export const DownloadIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M12 3v12m0 0-4-4m4 4 4-4M4 21h16" />
  </svg>
);
export const ArrowRightIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);
export const ArrowUpRightIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const ArrowDownIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M12 4v16m0 0 6-6m-6 6-6-6" />
  </svg>
);
export const ArrowUpIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M12 20V4m0 0-6 6m6-6 6 6" />
  </svg>
);
export const ExternalIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);
export const ChevronDownIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
export const ChevronRightIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);
export const ChevronLeftIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="m15 6-6 6 6 6" />
  </svg>
);
export const GridIcon = (p: P) => (
  <svg {...stroke(p)}>
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);
export const SunIcon = (p: P) => (
  <svg {...stroke(p)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);
export const MoonIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);
export const MenuIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const CloseIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
export const CheckIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="m5 13 4 4L19 7" />
  </svg>
);
export const SparkIcon = (p: P) => (
  <svg {...filled(p)}>
    <path d="M12 1.5c.3 4.9 2.6 7.2 7.5 7.5-4.9.3-7.2 2.6-7.5 7.5-.3-4.9-2.6-7.2-7.5-7.5 4.9-.3 7.2-2.6 7.5-7.5Z" />
    <path d="M19 15.5c.15 2.35 1.15 3.35 3.5 3.5-2.35.15-3.35 1.15-3.5 3.5-.15-2.35-1.15-3.35-3.5-3.5 2.35-.15 3.35-1.15 3.5-3.5Z" opacity=".55" />
  </svg>
);
export const TerminalIcon = (p: P) => (
  <svg {...stroke(p)}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="m7 9 3 3-3 3M13 15h4" />
  </svg>
);
export const CodeIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
  </svg>
);
export const LayersIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 13 9 5 9-5M3 17l9 5 9-5" />
  </svg>
);
export const CpuIcon = (p: P) => (
  <svg {...stroke(p)}>
    <rect x="7" y="7" width="10" height="10" rx="1.5" />
    <path d="M9 3v4m6-4v4M9 17v4m6-4v4M3 9h4m-4 6h4m10-6h4m-4 6h4" />
  </svg>
);
export const DatabaseIcon = (p: P) => (
  <svg {...stroke(p)}>
    <ellipse cx="12" cy="5.5" rx="8" ry="3" />
    <path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
  </svg>
);
export const CloudIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17.2 8.4 4.8 4.8 0 0 1 18 18H7Z" />
  </svg>
);
export const BeakerIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M9 3h6M10 3v6l-5.5 9.2A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.8L14 9V3" />
    <path d="M7.5 15h9" />
  </svg>
);
export const BriefcaseIcon = (p: P) => (
  <svg {...stroke(p)}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
  </svg>
);
export const GraduationIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="m2 9 10-5 10 5-10 5L2 9Z" />
    <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9v6" />
  </svg>
);
export const CalendarIcon = (p: P) => (
  <svg {...stroke(p)}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M8 3v4m8-4v4M3 10h18" />
  </svg>
);
export const CopyIcon = (p: P) => (
  <svg {...stroke(p)}>
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M15 9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h4" />
  </svg>
);
export const QuoteIcon = (p: P) => (
  <svg {...filled(p)}>
    <path d="M10 6C6.5 7.6 4 10.6 4 14.4 4 17.5 5.9 19 8 19c1.9 0 3.4-1.4 3.4-3.3 0-1.8-1.3-3.1-3-3.1-.3 0-.6 0-.8.1.4-1.7 1.7-3.2 3.4-4.1L10 6Zm9 0c-3.5 1.6-6 4.6-6 8.4 0 3.1 1.9 4.6 4 4.6 1.9 0 3.4-1.4 3.4-3.3 0-1.8-1.3-3.1-3-3.1-.3 0-.6 0-.8.1.4-1.7 1.7-3.2 3.4-4.1L19 6Z" />
  </svg>
);
export const PlusIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const SendIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="m22 2-7 20-4-9-9-4 20-7Z" />
    <path d="M22 2 11 13" />
  </svg>
);
export const GlobeIcon = (p: P) => (
  <svg {...stroke(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" />
  </svg>
);
export const LeetCodeIcon = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M14.5 4.5 8 11a3 3 0 0 0 0 4.2l4.4 4.3M13 8l3-3M13 16l3 3M10 12h9" />
  </svg>
);
