export type SermonCategory = "Live Stream" | "Sermon Time" | "Tuesday Teachings" | "English";

export type Sermon = {
  id: string;
  title: string;
  duration: string;
  views: string;
  categories: SermonCategory[];
  english: boolean;
  englishSummary: string;
  /** A separate translated/dubbed embed id when one is available; null means English notes only. */
  englishVideoId: string | null;
  date: string;
};

export const CHANNEL = "Apostle Lawrence Amofah TV • 2.2K Videos";

export const SERMONS: Sermon[] = [
  {
    id: "ZiMdhFIrU58",
    title: "SERMON TIME WITH APOSTLE PAUL LAWRENCE AMOFAH || 14-11-2026",
    duration: "6:22:23",
    views: "1.5K views",
    categories: ["Sermon Time", "English"],
    english: true,
    englishSummary:
      "English summary: A call to steadfast faith, prayerful living, and sharing the message with every nation. Study notes are prepared for members abroad.",
    englishVideoId: null,
    date: "14 Nov 2026",
  },
  {
    id: "haKEuDuX8KU",
    title: "SERMON TIME WITH APOSTLE PAUL LAWRENCE AMOFAH || 21-11-26",
    duration: "25:15",
    views: "761 views",
    categories: ["Sermon Time", "English"],
    english: true,
    englishSummary:
      "English summary: A short exhortation on walking in revelation and keeping the heart anchored in the Word through the week.",
    englishVideoId: null,
    date: "21 Nov 2026",
  },
  {
    id: "ccw3gP2UIUA",
    title: "LIVE BROADCAST • HOLY SABBATH WORSHIP",
    duration: "3:17:46",
    views: "Live / Recent",
    categories: ["Live Stream"],
    english: false,
    englishSummary:
      "English summary: Holy Sabbath worship, congregational praise, and the day's teaching. An English audio interpretation is prepared for diaspora members.",
    englishVideoId: null,
    date: "Recent broadcast",
  },
  {
    id: "ucfzT7Ak4M8",
    title: "TUESDAY TEACHINGS SERVICE || APOSTLE PAUL LAWRENCE AMOFAH || 08-09-2026",
    duration: "2:23:50",
    views: "1.5K views",
    categories: ["Tuesday Teachings", "English"],
    english: true,
    englishSummary:
      "English summary: Midweek teaching on the core revelations, practical discipleship, and questions from the congregation.",
    englishVideoId: null,
    date: "08 Sep 2026",
  },
  {
    id: "vJPE8BO88z8",
    title: "ANNUAL HARVEST TEACHINGS SERVICE || WITH APOSTLE PAUL LAWRENCE AMOFAH",
    duration: "1:52:08",
    views: "1.2K views",
    categories: ["Sermon Time"],
    english: false,
    englishSummary:
      "English summary: Annual harvest teachings on thanksgiving, stewardship, and the church's mission to reach souls globally.",
    englishVideoId: null,
    date: "Annual harvest",
  },
];

export const FILTERS = [
  "All (2,200+)",
  "Live Stream",
  "Sermon Time",
  "Tuesday Teachings",
  "English",
  "Saved Offline",
] as const;

export type SermonFilter = (typeof FILTERS)[number];

export function thumbnail(id: string) {
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

export function embedUrl(id: string) {
  return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&playsinline=1`;
}
