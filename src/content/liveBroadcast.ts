/**
 * Shared live-broadcast state driven by the Leadership & Admin → Media Team
 * OBS control card. Home and Sermons read `live` to reflect the broadcast.
 */
export type LiveBroadcast = {
  live: boolean;
  startedAt: number | null;
};

export const IDLE_BROADCAST: LiveBroadcast = { live: false, startedAt: null };

/** RTMP ingest endpoint shown in the admin control card. */
export const RTMP_SERVER_URL = "rtmps://live.cloudflare.com:443/live/";

/** Initial mock stream key. The masked preview shows 16 dots + the last 4 characters. */
export const INITIAL_STREAM_KEY = "wswo_live_a3f1c9d2e7b64f088f9a";

const randomHex = (byteLength: number): string => {
  const bytes = new Uint8Array(byteLength);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < byteLength; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
};

/** Simulates rotating the key through the Cloudflare / Mux API. */
export function generateStreamKey(): string {
  return `wswo_live_${randomHex(8)}${randomHex(2)}`;
}

export function maskStreamKey(key: string): string {
  const tail = key.slice(-4);
  return `wswo_live_${"•".repeat(16)}${tail}`;
}

/** Formats elapsed seconds as HH:MM:SS for the broadcast timer. */
export function formatHms(totalSeconds: number): string {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainder = seconds % 60;
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(hours)}:${pad(minutes)}:${pad(remainder)}`;
}
