import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function base(props: IconProps, strokeWidth = 1.8) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export const Search = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="10.8" cy="10.8" r="6.3" />
    <path d="m15.5 15.5 4.2 4.2" />
  </svg>
);

export const Sliders = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
    <circle cx="15" cy="7" r="2" />
    <circle cx="9" cy="17" r="2" />
  </svg>
);

export const Radio = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    <path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7" />
    <path d="M5.8 5.8a8.8 8.8 0 0 0 0 12.4M18.2 5.8a8.8 8.8 0 0 1 0 12.4" />
  </svg>
);

export const Languages = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3.5 6h8M7.5 4v2M9.5 6c-.5 3.6-2.8 6.4-6 8" />
    <path d="M5.2 10.1c1.2 2.2 3.1 3.8 5.3 4.8" />
    <path d="m13 20 3.8-9 3.8 9M14.5 17h4.7" />
  </svg>
);

export const Volume = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 9.5h3l4-3.2v11.4l-4-3.2H5z" />
    <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
  </svg>
);

export const CheckCircle = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m8.5 12 2.4 2.4 4.6-4.8" />
  </svg>
);

export const Info = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 11v5M12 8h.01" />
  </svg>
);

export const Coin = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M14.5 9.3c-.6-.8-1.5-1.2-2.6-1.2-1.7 0-2.8.8-2.8 2s1 1.7 2.8 2c1.8.3 2.8.9 2.8 2.1s-1.1 2-2.9 2c-1.2 0-2.2-.4-2.8-1.3" />
    <path d="M12 6.5v11" />
  </svg>
);

export const Seed = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 20v-7" />
    <path d="M12 13c-4.5 0-7-2.4-7-7 4.5 0 7 2.4 7 7z" />
    <path d="M12 13c4.5 0 7-2.4 7-7-4.5 0-7 2.4-7 7z" />
  </svg>
);

export const Shield = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3.2 4.8 6v6c0 4.3 2.9 7.5 7.2 8.8 4.3-1.3 7.2-4.5 7.2-8.8V6z" />
    <path d="M12 8.5v4M12 15.5h.01" />
  </svg>
);

export const Receipt = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5.5 3.5h13v17l-2.2-1.5-2.2 1.5-2.1-1.5-2.2 1.5-2.2-1.5-2.1 1.5z" />
    <path d="M9 8h6M9 11.5h6M9 15h3.5" />
  </svg>
);

export const Phone = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="7" y="2.5" width="10" height="19" rx="2.3" />
    <path d="M11 18.5h2" />
  </svg>
);

export const CreditCard = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="2.8" y="5.5" width="18.4" height="13" rx="2.5" />
    <path d="M2.8 10h18.4M6.5 14.5h3" />
  </svg>
);

export const Lock = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    <path d="M12 14.5v2" />
  </svg>
);

export const Download = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 4.5v10.5" />
    <path d="m7.8 11.2 4.2 4.2 4.2-4.2" />
    <path d="M4.5 17.5v1a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-1" />
  </svg>
);

export const Expand = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M9.5 4.5h-5v5M14.5 4.5h5v5M9.5 19.5h-5v-5M14.5 19.5h5v-5" />
  </svg>
);

export const ClipboardList = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="5" y="4" width="14" height="17" rx="2.4" />
    <path d="M9 3h6a1 1 0 0 1 1 1v1H8V4a1 1 0 0 1 1-1z" />
    <path d="M9 10h6M9 14h6M9 18h3.5" />
  </svg>
);

export const ListOrdered = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M10 6h10M10 12h10M10 18h10" />
    <path d="M4 6h1.5M4 12h2M4 18h2.5" strokeWidth={2} />
  </svg>
);

export const ShieldUser = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3.2 4.8 6v6c0 4.3 2.9 7.5 7.2 8.8 4.3-1.3 7.2-4.5 7.2-8.8V6z" />
    <circle cx="12" cy="10" r="2.2" />
    <path d="M8.5 15.5c.8-1.5 2.1-2.2 3.5-2.2s2.7.7 3.5 2.2" />
  </svg>
);

export const MapPin = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 21.5s-6-5.8-6-11a6 6 0 0 1 12 0c0 5.2-6 11-6 11z" />
    <circle cx="12" cy="10.5" r="2.2" />
  </svg>
);

export const UserPlus = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 19c0-3.3 2.8-5.5 6.5-5.5s6.5 2.2 6.5 5.5" />
    <path d="M18 8v4M16 10h4" strokeWidth={2} />
  </svg>
);

export const Droplets = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 2.5c-3 4-6 7.5-6 10.5a6 6 0 0 0 12 0c0-3-3-6.5-6-10.5z" />
    <path d="M9.5 13a3 3 0 0 0 3 3" />
  </svg>
);

export const UsersGroup = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="9" cy="8" r="3" />
    <path d="M3 18c0-3 2.5-4.8 6-4.8s6 1.8 6 4.8" />
    <circle cx="16.5" cy="8" r="2.5" />
    <path d="M16.5 13.2c2.2.3 4.5 1.8 4.5 4.8" />
  </svg>
);

export const Share = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
  </svg>
);

export const RefreshCw = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
    <path d="M16 16h5v5" />
  </svg>
);

export const UploadCloud = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
    <path d="M12 12v9" />
    <path d="m8 16 4-4 4 4" />
  </svg>
);

export const Edit3 = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
  </svg>
);

export const Send = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>
);

export const FileSpreadsheet = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M8 13h2M8 17h2M14 13h2M14 17h2" />
  </svg>
);

export const Activity = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);

export const Globe2 = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </svg>
);

export const Eye = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const EyeOff = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3 3l18 18" />
    <path d="M10.6 5.7A10.9 10.9 0 0 1 12 5.5c6.4 0 10 6.5 10 6.5a17.6 17.6 0 0 1-3.3 4.2M6.6 7.6A17.4 17.4 0 0 0 2 12s3.6 6.5 10 6.5c1.5 0 2.9-.3 4.1-.8" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </svg>
);

export const Copy = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);
