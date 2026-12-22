import { SERMONS, type Sermon } from "../../content/sermons";

// ─────────────────────────────────────────────────────────────
// Paired local MP4 sermon assets (featured sermon example).
// Drop your two video files into the project folder in VS Code:
//   public/videos/sermon-twi.mp4       → Twi (Original) version
//   public/videos/sermon-english.mp4   → English (Abroad) version
// The Sermons tab plays these with an HTML5 <video> element when the
// featured sermon is active; every other item keeps its YouTube iframe.
// ─────────────────────────────────────────────────────────────
export const LOCAL_SERMON_TWI_SRC = "/videos/sermon-twi.mp4";
export const LOCAL_SERMON_ENGLISH_SRC = "/videos/sermon-english.mp4";

/** Edition badge copy shown across the channel feed and featured panel. */
export const EDITION_BADGE = {
  twi: "Original Twi Broadcast",
  english: "English Translated Version (Diaspora)",
} as const;

export const MINISTER = "Apostle Paul Lawrence Amofah";
export const CHANNEL_NAME = "Apostle Lawrence Amofah TV";
export const CHANNEL_HANDLE = "@ApostleLawrenceAmofahTv";
export const CHANNEL_URL = `https://www.youtube.com/${CHANNEL_HANDLE}`;
export const UPLOADS_PLAYLIST = "UUl1WG8K11ctaCkvvvbpkPhQ";
export const CHANNEL_TABS = ["Live", "Sermons", "Downloadable Audios"] as const;
export type ChannelTab = (typeof CHANNEL_TABS)[number];

export type ChannelRecording = Sermon & {
  name: string;
  englishName: string;
  fileSize: string;
  serviceDay?: string;
  /** Local MP4 pair. When set, the player renders <video> instead of a YouTube iframe. */
  isLocal?: boolean;
  localTwiSrc?: string;
  localEnglishSrc?: string;
};

const editions: Record<string, [string, string, string, string?]> = {
  ZiMdhFIrU58: ["Sermon Time with Apostle Paul Lawrence Amofah", "Sermon Time: 14 November", "183.5 MB"],
  haKEuDuX8KU: ["Sermon Time with Apostle Paul Lawrence Amofah", "Sermon Time: 21 November", "18.4 MB"],
  ccw3gP2UIUA: ["Holy Sabbath Worship", "Sabbath worship service", "94.9 MB", "Saturday"],
  ucfzT7Ak4M8: ["Tuesday Teachings Service", "Tuesday teaching session", "69.0 MB", "Tuesday"],
  vJPE8BO88z8: ["Annual Harvest Teachings Service", "Annual harvest teaching", "53.8 MB"],
};

/** Featured local sermon pinned to the top of the Sermons tab (Twi + English MP4 pair). */
export const FEATURED_LOCAL_SERMON: ChannelRecording = {
  id: "local-featured-sermon",
  title: "FEATURED SERMON — Walking in Covenant Light (Local Twi & English MP4)",
  name: "Walking in Covenant Light — Featured Sermon",
  englishName: "Walking in Covenant Light — Featured Sermon",
  duration: "58:24",
  date: "Featured local sermon",
  fileSize: "186.2 MB",
  views: "Local MP4 · Featured",
  categories: ["Sermon Time"],
  english: true,
  englishSummary:
    "English summary: A featured sermon on walking in covenant light, available here as a paired local MP4 in Twi and English for members at home and abroad.",
  englishVideoId: null,
  isLocal: true,
  localTwiSrc: LOCAL_SERMON_TWI_SRC,
  localEnglishSrc: LOCAL_SERMON_ENGLISH_SRC,
};

export const LIBRARY: ChannelRecording[] = [
  FEATURED_LOCAL_SERMON,
  ...SERMONS.map((sermon) => {
    const [name, englishName, fileSize, serviceDay] = editions[sermon.id];
    return { ...sermon, name, englishName, fileSize, serviceDay };
  }),
];

/** Active local file for a local recording, swapped by the Twi/English toggle. */
export const localSourceFor = (video: ChannelRecording, english: boolean): string =>
  english ? (video.localEnglishSrc ?? "") : (video.localTwiSrc ?? "");

// A Thursday replay from the ministry's own channel, not an unrelated live feed.
const thursday: ChannelRecording = {
  id: "yaWV3O3XMNY",
  title: "THURSDAY PRAYER AND DELIVERANCE SERVICE || 02-07-26",
  name: "Thursday Prayer & Deliverance",
  englishName: "Thursday prayer and deliverance service",
  serviceDay: "Thursday",
  englishSummary: "The Thursday prayer and deliverance service, recorded on 2 July 2026.",
  duration: "1:49:49", date: "02 Jul 2026", fileSize: "52.7 MB", views: "Broadcast replay",
  english: false, englishVideoId: null, categories: ["Live Stream"],
};

export const BROADCASTS = [...LIBRARY.filter((video) => video.serviceDay), thursday];
export const RECORDINGS = [...LIBRARY, thursday];
export const editionName = (video: ChannelRecording, english: boolean) =>
  english ? `${video.englishName} (English)` : video.name;

export const mp3Name = (video: ChannelRecording, english: boolean) => english
  ? editionName(video, true)
  : video.name.startsWith("Sermon Time") ? `Sermon Time: ${video.date}` : video.name;

export const TRACK_DURATIONS = [42 * 60 + 15, 38 * 60 + 40, 45 * 60 + 12, 36 * 60 + 8, 41 * 60 + 32];

export function clockTime(seconds: number) {
  const value = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`;
}