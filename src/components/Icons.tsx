import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export const GoogleIcon = (p: IconProps) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" {...p}>
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59A14.5 14.5 0 0 1 9.77 24c0-1.6.28-3.14.76-4.59l-7.97-6.19A23.94 23.94 0 0 0 0 24c0 3.88.93 7.54 2.56 10.78l7.97-6.19z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
    />
  </svg>
);

export const ChevronDown = (p: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...p}
  >
    <path d="m6 9.5 6 6 6-6" />
  </svg>
);

export const Check = (p: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...p}
  >
    <path d="m5 12.5 4.5 4.5L19 7" />
  </svg>
);

export const ArrowRight = (p: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...p}
  >
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const AlertCircle = (p: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...p}
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.5" />
    <path d="M12 16.5h.01" />
  </svg>
);

function line(p: IconProps, strokeWidth = 1.8) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...p,
  };
}

export const Bell = (p: IconProps) => (
  <svg {...line(p)}>
    <path d="M6 9.5a6 6 0 0 1 12 0c0 4.2 1.6 6 2.3 6.7.3.3.1.8-.3.8H4c-.4 0-.6-.5-.3-.8C4.4 15.5 6 13.7 6 9.5z" />
    <path d="M10 20a2.2 2.2 0 0 0 4 0" />
  </svg>
);

export const HomeIcon = (p: IconProps & { filled?: boolean }) => {
  const { filled, ...rest } = p;
  return (
    <svg {...line(rest)}>
      <path
        d="M4 10.2 11.1 4a1.4 1.4 0 0 1 1.8 0L20 10.2V19a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 19z"
        fill={filled ? "currentColor" : "none"}
      />
      <path d="M9.5 20.8v-5.6h5v5.6" stroke={filled ? "#fff" : "currentColor"} />
    </svg>
  );
};

export const PlayCircle = (p: IconProps & { filled?: boolean }) => {
  const { filled, ...rest } = p;
  return (
    <svg {...line(rest)}>
      <rect x="3" y="5" width="18" height="14" rx="3.5" fill={filled ? "currentColor" : "none"} />
      <path
        d="M10.3 9.4v5.2l4.3-2.6z"
        fill={filled ? "#fff" : "currentColor"}
        stroke={filled ? "#fff" : "currentColor"}
        strokeWidth={1.2}
      />
    </svg>
  );
};

export const HeartHand = (p: IconProps & { filled?: boolean }) => {
  const { filled, ...rest } = p;
  return (
    <svg {...line(rest)}>
      <path
        d="M12 19.5c-1.7-1.3-7.5-5.1-7.5-9.7A4.1 4.1 0 0 1 12 7.3a4.1 4.1 0 0 1 7.5 2.5c0 4.6-5.8 8.4-7.5 9.7z"
        fill={filled ? "currentColor" : "none"}
      />
    </svg>
  );
};

export const GridIcon = (p: IconProps & { filled?: boolean }) => {
  const { filled, ...rest } = p;
  const f = filled ? "currentColor" : "none";
  return (
    <svg {...line(rest)}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.8" fill={f} />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8" fill={f} />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8" fill={f} />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="3.25" fill={f} />
    </svg>
  );
};

export const Sparkles = (p: IconProps) => (
  <svg {...line(p)}>
    <path d="M11 3.5 12.7 9l5.3 1.7-5.3 1.7L11 17.8l-1.7-5.4L4 10.7 9.3 9z" />
    <path d="M18.5 15.5 19.2 18l2.3.7-2.3.7-.7 2.4-.7-2.4-2.3-.7 2.3-.7z" />
  </svg>
);

export const VideoLibrary = (p: IconProps) => (
  <svg {...line(p)}>
    <rect x="3" y="7" width="15" height="13" rx="2.8" />
    <path d="M7 3.8h11.2A2.8 2.8 0 0 1 21 6.6V16" />
    <path d="M9 11v5l4.2-2.5z" fill="currentColor" strokeWidth={1.2} />
  </svg>
);

export const Wallet = (p: IconProps) => (
  <svg {...line(p)}>
    <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H17a1 1 0 0 1 1 1v2" />
    <rect x="4" y="7.5" width="16.5" height="12" rx="2.6" />
    <path d="M16 13.5h1.5" strokeWidth={2.4} />
  </svg>
);

export const FileText = (p: IconProps) => (
  <svg {...line(p)}>
    <path d="M14 3.5H7.5A2.5 2.5 0 0 0 5 6v12a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 18V8.5z" />
    <path d="M14 3.5v5h5" />
    <path d="M8.8 13h6.4M8.8 16.5h4.2" />
  </svg>
);

export const Headphones = (p: IconProps) => (
  <svg {...line(p)}>
    <path d="M4 15v-2.5a8 8 0 0 1 16 0V15" />
    <rect x="3.5" y="14" width="4.5" height="6.5" rx="1.8" />
    <rect x="16" y="14" width="4.5" height="6.5" rx="1.8" />
  </svg>
);

export const ChevronRight = (p: IconProps) => (
  <svg {...line(p, 2)}>
    <path d="m9.5 6 6 6-6 6" />
  </svg>
);

export const ArrowLeft = (p: IconProps) => (
  <svg {...line(p, 2)}>
    <path d="M19 12H5" />
    <path d="m11 18-6-6 6-6" />
  </svg>
);

export const Close = (p: IconProps) => (
  <svg {...line(p, 2)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const Megaphone = (p: IconProps) => (
  <svg {...line(p)}>
    <path d="M4 10v4a1.5 1.5 0 0 0 1.5 1.5H8l7 4V4.5l-7 4H5.5A1.5 1.5 0 0 0 4 10z" />
    <path d="M18.5 9.5a3.5 3.5 0 0 1 0 5" />
  </svg>
);

export const Calendar = (p: IconProps) => (
  <svg {...line(p)}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.6" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
);

export const PrayingHands = (p: IconProps) => (
  <svg {...line(p)}>
    <path d="M12 4.5c-.9 0-1.6.7-1.6 1.6v6.2L7 16.1V20" />
    <path d="M12 4.5c.9 0 1.6.7 1.6 1.6v6.2l3.4 3.8V20" />
    <path d="M12 6v8.5" />
    <path d="M10.4 9.5 7.6 8.3a1.3 1.3 0 0 0-1.7.8L4.7 13" />
    <path d="M13.6 9.5l2.8-1.2a1.3 1.3 0 0 1 1.7.8l1.2 3.9" />
  </svg>
);

export const BookOpen = (p: IconProps) => (
  <svg {...line(p)}>
    <path d="M12 6.5C10.5 5 8.5 4.3 4 4.5v13c4.5-.2 6.5.5 8 2 1.5-1.5 3.5-2.2 8-2v-13c-4.5-.2-6.5.5-8 2z" />
    <path d="M12 6.5v13" />
  </svg>
);

export const Play = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M8 5.6a1 1 0 0 1 1.53-.85l8.6 5.6a1.1 1.1 0 0 1 0 1.8l-8.6 5.6A1 1 0 0 1 8 16.9z" />
  </svg>
);

export const Clock = (p: IconProps) => (
  <svg {...line(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);
