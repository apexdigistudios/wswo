import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { Close } from "../../components/Icons";

type Language = "twi" | "english";

type SermonVideoPlayerProps = {
  language: Language;
  title: string;
  miniTitle: string;
  autoplay: boolean;
  playRequest: number;
  viewport: RefObject<HTMLDivElement | null>;
  scroller: RefObject<HTMLDivElement | null>;
  slot: RefObject<HTMLDivElement | null>;
  onClose: () => void;
};

const SOURCES: Record<Language, string> = {
  twi: "/videos/sermon-twi.mp4",
  english: "/videos/sermon-english.mp4",
};
const POSTER_CANDIDATES = [
  "/videos/sermon-thumb.jpg",
  "/logo.png",
  "/media/channels4_profile.jpg",
  "/favicon.svg",
];
const MINI_WIDTH = 164;

export function SermonVideoPlayer({
  language,
  title,
  miniTitle,
  autoplay,
  playRequest,
  viewport,
  scroller,
  slot,
  onClose,
}: SermonVideoPlayerProps) {
  const position = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const previousLanguage = useRef<Language | null>(null);
  const previousPlayRequest = useRef(playRequest);
  const [mini, setMini] = useState(false);
  const [needsUnmute, setNeedsUnmute] = useState(false);
  const [poster, setPoster] = useState(POSTER_CANDIDATES[0]);

  useEffect(() => {
    let active = true;
    let index = 0;
    const image = new Image();
    const loadPoster = () => {
      image.src = POSTER_CANDIDATES[index];
    };
    image.onload = () => {
      if (active) setPoster(POSTER_CANDIDATES[index]);
    };
    image.onerror = () => {
      index += 1;
      if (index < POSTER_CANDIDATES.length) {
        loadPoster();
      } else if (active) {
        setPoster("");
      }
    };
    loadPoster();
    return () => {
      active = false;
    };
  }, []);

  const playWithAudio = (el: HTMLVideoElement) => {
    el.muted = false;
    el.volume = 1;
    setNeedsUnmute(false);
    el.play().catch(() => setNeedsUnmute(true));
  };

  useLayoutEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    el.muted = false;
    el.volume = 1;
    const switching = previousLanguage.current !== null;
    const resumeAt = switching && Number.isFinite(el.currentTime) ? el.currentTime : 0;
    const resumePlayback = switching && !el.paused;
    previousLanguage.current = language;
    setNeedsUnmute(false);

    const onLoadedMetadata = () => {
      el.muted = false;
      el.volume = 1;
      if (resumeAt > 0) {
        try {
          el.currentTime = Math.min(resumeAt, el.duration || resumeAt);
        } catch {
          // Keep the new edition at its start if seeking is unavailable.
        }
      }
      if (resumePlayback) {
        el.play().catch(() => setNeedsUnmute(true));
      }
    };

    el.addEventListener("loadedmetadata", onLoadedMetadata, { once: true });
    el.src = SOURCES[language];
    el.load();
    return () => el.removeEventListener("loadedmetadata", onLoadedMetadata);
  }, [language]);

  useEffect(() => {
    const el = videoRef.current;
    const requested = previousPlayRequest.current !== playRequest;
    previousPlayRequest.current = playRequest;
    if (!el || (!autoplay && !requested)) return;

    if (el.readyState >= HTMLMediaElement.HAVE_METADATA) {
      playWithAudio(el);
      return;
    }

    const onLoadedMetadata = () => playWithAudio(el);
    el.addEventListener("loadedmetadata", onLoadedMetadata, { once: true });
    return () => el.removeEventListener("loadedmetadata", onLoadedMetadata);
  }, [autoplay, playRequest]);

  useLayoutEffect(() => {
    const view = viewport.current ?? position.current?.parentElement;
    const scroll = scroller.current;
    const anchor = slot.current;
    const layer = position.current;
    if (!view || !scroll || !anchor || !layer) return;

    let raf = 0;
    let compact = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const place = () => {
      raf = 0;
      const rect = anchor.getBoundingClientRect();
      const bounds = view.getBoundingClientRect();
      if (!rect.width) return;

      const naturalTop = rect.top - bounds.top;
      const maxScroll = scroll.scrollHeight - scroll.clientHeight;
      const threshold = Math.max(48, Math.min(naturalTop + scroll.scrollTop - 12, maxScroll - 1));
      const dock = scroll.scrollTop >= threshold - (compact ? 12 : 0);
      const scale = dock ? MINI_WIDTH / rect.width : 1;
      const x = dock ? Math.max(12, (bounds.width - 1000) / 2 + 12) : rect.left - bounds.left;
      const y = dock ? 12 : naturalTop;

      layer.style.width = `${rect.width}px`;
      layer.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      layer.style.setProperty("--player-radius", `${(dock ? 8 : 12) / scale}px`);
      layer.style.visibility = "visible";
      layer.style.transition = reduced.matches ? "none" : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)";

      if (compact !== dock) {
        compact = dock;
        setMini(dock);
        scroll.style.setProperty("--dock-clearance", dock ? "116px" : "0px");
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(place);
    };

    place();
    const observer = new ResizeObserver(schedule);
    observer.observe(anchor);
    observer.observe(view);
    if (scroll.firstElementChild) observer.observe(scroll.firstElementChild);
    scroll.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      scroll.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      scroll.style.removeProperty("--dock-clearance");
    };
  }, [viewport, scroller, slot]);

  const expand = () => {
    scroller.current?.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  return (
    <>
      <div ref={position} className="channel-floating-player sermon-video-floating" data-mini={mini}>
        <div className="channel-player-surface">
          <video
            ref={videoRef}
            poster={poster}
            controls
            playsInline
            preload="metadata"
            aria-label={`Sermon video player: ${title}`}
            onPlay={(event) => {
              const el = event.currentTarget;
              el.muted = false;
              el.volume = 1;
              setNeedsUnmute(el.muted);
            }}
            onVolumeChange={(event) => {
              const el = event.currentTarget;
              setNeedsUnmute(el.muted && !el.paused);
            }}
          />
          {needsUnmute && (
            <button type="button" className="sermon-video-unmute" onClick={() => {
              if (videoRef.current) playWithAudio(videoRef.current);
            }}>
              Tap to Unmute
            </button>
          )}
          {mini && (
            <button type="button" className="sermon-video-expand" onClick={expand} aria-label="Expand video player">↗</button>
          )}
        </div>
      </div>
      {mini && <div aria-hidden="true" className="channel-mini-backplate" />}
      {mini && (
        <aside className="channel-mini-shelf anim-fade-in" aria-label="Mini video player">
          <div className="channel-mini-inner">
            <div className="min-w-0 flex-1">
              <p className="media-eyebrow text-royal">Mini player</p>
              <p className="mt-1 line-clamp-2 text-xs font-bold text-ink">{miniTitle}</p>
            </div>
            <button type="button" className="media-icon-button" onClick={onClose} aria-label="Close video player"><Close /></button>
          </div>
        </aside>
      )}
    </>
  );
}
