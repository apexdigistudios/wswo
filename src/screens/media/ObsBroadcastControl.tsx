import { useEffect, useRef, useState } from "react";
import { Eye, EyeOff, Radio, RefreshCw } from "../../components/Icons.extra";
import {
  INITIAL_STREAM_KEY,
  RTMP_SERVER_URL,
  formatHms,
  generateStreamKey,
  maskStreamKey,
  type LiveBroadcast,
} from "../../content/liveBroadcast";
import { copyText } from "../../utils/clipboard";
import { cn } from "../../utils/cn";

type ObsBroadcastControlProps = {
  live: LiveBroadcast;
  onStart: () => void;
  onStop: () => void;
  onToast: (message: string) => void;
};

/**
 * Mock Cloudflare / Mux OBS ingest card. The stream key never leaves the
 * browser: copy and rotation are local simulations for demo purposes.
 */
export function ObsBroadcastControl({ live, onStart, onStop, onToast }: ObsBroadcastControlProps) {
  const [streamKey, setStreamKey] = useState(INITIAL_STREAM_KEY);
  const [showKey, setShowKey] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  // Tick once per second while on air; derived from startedAt so the elapsed
  // time stays correct after switching admin roles or navigating away.
  useEffect(() => {
    if (!live.live) return;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [live.live]);

  const elapsed =
    live.live && live.startedAt ? Math.max(0, Math.floor((now - live.startedAt) / 1000)) : 0;

  const handleCopy = async (value: string, setCopied: (value: boolean) => void) => {
    const copied = await copyText(value);
    if (!copied) {
      onToast("Copy blocked — select the text manually");
      return;
    }
    setCopied(true);
    const timer = window.setTimeout(() => setCopied(false), 1800);
    timers.current.push(timer);
  };

  const handleGenerateKey = () => {
    if (generating) return;
    setGenerating(true);
    const timer = window.setTimeout(() => {
      const next = generateStreamKey();
      setStreamKey(next);
      setShowKey(false);
      setGenerating(false);
      onToast(`New stream key issued · ${next.slice(0, 16)}…`);
    }, 950);
    timers.current.push(timer);
  };

  const handleToggle = () => {
    if (live.live) {
      onStop();
      onToast("OBS stream stopped · encoder offline");
    } else {
      onStart();
      onToast("OBS connected · 1080p60 HLS live ✓");
    }
  };

  return (
    <section aria-label="OBS live broadcast control" className="rounded-[24px] border border-line bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2.5">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-royal-soft text-royal">
          <Radio className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h3 className="text-[15px] font-extrabold tracking-[-0.02em] text-ink">
            OBS Live Broadcast Control
          </h3>
          <p className="text-[11.5px] font-medium text-muted">Cloudflare / Mux Stream</p>
        </div>
      </div>

      {/* Status badge + elapsed broadcast timer */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span
          role="status"
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold",
            live.live
              ? "bg-red-50 text-red-600 ring-1 ring-red-100"
              : "bg-amber-50 text-amber-700 ring-1 ring-amber-100",
          )}
        >
          <span className="relative flex h-1.5 w-1.5">
            {live.live && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
            )}
            <span
              className={cn(
                "relative inline-flex h-1.5 w-1.5 rounded-full",
                live.live ? "bg-red-500" : "bg-amber-500",
              )}
            />
          </span>
          {live.live ? "LIVE ON AIR • 1080p60 HLS Active" : "OBS Standby (Waiting for Encoder)"}
        </span>
        {live.live && (
          <span className="inline-flex items-baseline gap-1.5 rounded-full bg-canvas px-2.5 py-1 ring-1 ring-line">
            <span className="text-[8.5px] font-extrabold uppercase tracking-[0.12em] text-muted">
              Elapsed
            </span>
            <span className="font-mono text-[12px] font-extrabold tabular-nums text-ink">
              {formatHms(elapsed)}
            </span>
          </span>
        )}
      </div>

      {/* Stream key & RTMP ingest box */}
      <div className="mt-4 rounded-xl border border-line bg-canvas p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
            RTMP Server URL
          </span>
          <button
            type="button"
            onClick={() => handleCopy(RTMP_SERVER_URL, setCopiedUrl)}
            className={cn(
              "h-7 shrink-0 rounded-lg border px-2.5 text-[10.5px] font-bold transition-colors",
              copiedUrl
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-line bg-white text-ink hover:bg-slate-50",
            )}
          >
            {copiedUrl ? "Copied ✓" : "Copy"}
          </button>
        </div>
        <p className="mt-1.5 break-all rounded-lg bg-white px-2.5 py-2 font-mono text-[11.5px] font-semibold text-ink ring-1 ring-line">
          {RTMP_SERVER_URL}
        </p>

        <div className="mt-3.5 flex items-center justify-between gap-2">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
            Stream Key
          </span>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowKey((value) => !value)}
              aria-label={showKey ? "Hide stream key" : "Show stream key"}
              aria-pressed={showKey}
              title={showKey ? "Hide" : "Show"}
              className="grid h-7 w-7 place-items-center rounded-lg border border-line bg-white text-slate-500 transition-colors hover:text-royal"
            >
              {showKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => handleCopy(streamKey, setCopiedKey)}
              className={cn(
                "h-7 rounded-lg border px-2.5 text-[10.5px] font-bold transition-colors",
                copiedKey
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-line bg-white text-ink hover:bg-slate-50",
              )}
            >
              {copiedKey ? "Copied ✓" : "Copy Key"}
            </button>
          </div>
        </div>
        <p className="mt-1.5 break-all rounded-lg bg-white px-2.5 py-2 font-mono text-[11.5px] font-semibold text-ink ring-1 ring-line">
          {showKey ? streamKey : maskStreamKey(streamKey)}
        </p>

        <button
          type="button"
          onClick={handleGenerateKey}
          disabled={generating}
          className="mt-2.5 flex h-9 w-full items-center justify-center gap-2 rounded-xl border border-royal/20 bg-royal-soft text-[12px] font-bold text-royal transition-colors hover:bg-royal/10 disabled:opacity-70"
        >
          <RefreshCw className={cn("h-3.5 w-3.5", generating && "animate-spin")} />
          {generating ? "Calling Cloudflare API…" : "Generate New Stream Key"}
        </button>
      </div>

      {/* OBS connection & Go Live simulator */}
      <div className="mt-4 rounded-xl border border-line bg-canvas p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "h-2 w-2 shrink-0 rounded-full",
                live.live ? "bg-red-500" : "bg-slate-300",
              )}
            />
            <p className="text-[11.5px] font-bold text-ink">Encoder connection</p>
          </div>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[9.5px] font-extrabold",
              live.live
                ? "bg-emerald-50 text-emerald-700"
                : "bg-slate-100 text-slate-500",
            )}
          >
            {live.live ? "OBS Connected" : "No encoder"}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-line bg-white px-3 py-2.5">
          <div className="min-w-0">
            <p className="truncate text-[11.5px] font-bold text-ink">
              English Diaspora AI Audio Relay
            </p>
            <p className="truncate text-[10px] text-muted">
              {live.live ? "Real-time translation active" : "Idle — waiting for encoder"}
            </p>
          </div>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-[9.5px] font-extrabold",
              live.live ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500",
            )}
          >
            {live.live ? "Active ✓" : "Standby"}
          </span>
        </div>

        <button
          type="button"
          onClick={handleToggle}
          className={cn(
            "mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[13px] font-bold transition-all active:scale-[0.99]",
            live.live
              ? "border border-red-200 bg-white text-red-600 hover:bg-red-50"
              : "bg-royal text-white shadow-[0_12px_24px_-12px_rgba(0,56,255,0.7)] hover:bg-royal-deep",
          )}
        >
          <Radio className="h-4 w-4" />
          {live.live ? "Stop Broadcast" : "Simulate OBS Stream Start"}
        </button>
        {live.live && (
          <p className="mt-2 text-center font-mono text-[11px] font-bold tabular-nums text-royal">
            {formatHms(elapsed)} on air
          </p>
        )}
      </div>
    </section>
  );
}
