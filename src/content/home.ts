export type Access = "google" | "phone" | "guest";

export type PlaceholderKey =
  | "live"
  | "revelations"
  | "sermons"
  | "giving"
  | "forms"
  | "outlines"
  | "prayer"
  | "announcements"
  | "notifications"
  | "admin";

export const PLACEHOLDER_TITLES: Record<PlaceholderKey, string> = {
  live: "Sermons & Live",
  revelations: "The 5 Revelations",
  sermons: "Sermons & Live",
  giving: "Give & Dues",
  forms: "Church Forms",
  outlines: "Program Outlines",
  prayer: "Time to Pray & Devotions",
  announcements: "Church Announcements",
  notifications: "Notifications",
  admin: "Leadership & Admin Portal Next",
};

export type ModuleCard = {
  key: Extract<PlaceholderKey, "revelations" | "sermons" | "giving" | "forms">;
  title: string;
  subtitle: string;
  icon: "sparkles" | "video" | "wallet" | "file";
  tone: "royal" | "sky" | "emerald" | "amber";
};

export const MODULES: ModuleCard[] = [
  { key: "revelations", title: "5 Revelations", subtitle: "Core teachings", icon: "sparkles", tone: "royal" },
  { key: "sermons", title: "2,200+ Sermons", subtitle: "Video archive", icon: "video", tone: "sky" },
  { key: "giving", title: "Give & Dues", subtitle: "Tithes & welfare", icon: "wallet", tone: "emerald" },
  { key: "forms", title: "Forms & Outlines", subtitle: "Baptism, passover & programs", icon: "file", tone: "amber" },
];

export type Announcement = {
  id: string;
  tag: string;
  title: string;
  meta: string;
  tone: "royal" | "amber";
};

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "passover",
    tag: "Program",
    title: "Passover Service registration is open",
    meta: "Fri, 18 Apr · 6:00 PM",
    tone: "royal",
  },
  {
    id: "baptism",
    tag: "Baptism",
    title: "Water baptism outline now available",
    meta: "Sun, 27 Apr · After service",
    tone: "amber",
  },
];

export type Reminder = {
  id: string;
  title: string;
  body: string;
  time: string;
  kind: "prayer" | "devotion";
};

export const REMINDERS: Reminder[] = [
  {
    id: "pray",
    title: "Time to Pray",
    body: "Take a quiet moment for your 6:00 AM morning prayer.",
    time: "Now",
    kind: "prayer",
  },
  {
    id: "devotion",
    title: "Today’s Devotion",
    body: "“Walking in the light of revelation.” — 5 min read",
    time: "7:30 AM",
    kind: "devotion",
  },
];

export function displayName(access: Access): string {
  if (access === "google") return "Kwame";
  if (access === "phone") return "Member";
  return "Guest";
}

export function greeting(date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
