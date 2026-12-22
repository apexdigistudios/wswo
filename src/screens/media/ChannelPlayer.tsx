import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { Close } from "../../components/Icons";
import { Expand } from "../../components/Icons.extra";

type PlayerProps = {
  source: string;
  title: string;
  miniTitle: string;
  viewport: RefObject<HTMLDivElement | null>;
  scroller: RefObject<HTMLDivElement | null>;
  slot: RefObject<HTMLDivElement | null>;
  onClose: () => void;
};

const MINI_WIDTH = 164;
const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

export function ChannelPlayer({
  source,
  title,
  miniTitle,
  viewport,
  scroller,
  slot,
  onClose,
}: PlayerProps) {
  const position = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const [mini, setMini] = useState(false);

  useLayoutEffect(() => {
    // React attaches the enclosing viewport ref after child layout effects on first mount.
    const view = viewport.current ?? position.current?.parentElement;
    const scroll = scroller.current;
    const anchor = slot.current;
    const layer = position.current;
    const player = surface.current;
    if (!view || !scroll || !anchor || !layer || !player) return;
    let raf = 0;
    let compact = false;
    let initialized = false;
    let motion: Animation | undefined;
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
      const changing = initialized && dock !== compact;
      const previous = changing ? player.getBoundingClientRect() : null;
      const scale = dock ? MINI_WIDTH / rect.width : 1;
      const x = dock ? Math.max(12, (bounds.width - 1000) / 2 + 12) : rect.left - bounds.left;
      const y = dock ? 12 : naturalTop;

      // The in-flow slot keeps its dimensions. Only the persistent media layer moves.
      layer.style.width = `${rect.width}px`;
      layer.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      layer.style.setProperty("--player-radius", `${(dock ? 8 : 12) / scale}px`);
      layer.style.setProperty("--player-frame", `${5 / scale}px`);
      layer.style.visibility = "visible";
      if (previous && !reduced.matches) {
        motion?.cancel();
        motion = player.animate([
          { transform: `translate3d(${(previous.left - bounds.left - x) / scale}px, ${(previous.top - bounds.top - y) / scale}px, 0) scale(${previous.width / (rect.width * scale)})` },
          { transform: "translate3d(0, 0, 0) scale(1)" },
        ], { duration: 320, easing: EASING });
      }
      if (!initialized || compact !== dock) {
        compact = dock;
        setMini(dock);
        scroll.style.setProperty("--dock-clearance", dock ? "116px" : "0px");
      }
      initialized = true;
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(place); };
    place();
    const observer = new ResizeObserver(schedule);
    observer.observe(anchor);
    observer.observe(view);
    if (scroll.firstElementChild) observer.observe(scroll.firstElementChild);
    scroll.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      motion?.cancel();
      observer.disconnect();
      scroll.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      scroll.style.removeProperty("--dock-clearance");
    };
  }, [viewport, scroller, slot, source]);

  const expand = () => {
    scroller.current?.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <>
      <div ref={position} className="channel-floating-player" data-mini={mini}>
        <div ref={surface} className="channel-player-surface">
          <iframe
            src={source}
            title={`YouTube player: ${title}`}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
      {mini && (
        <div aria-hidden="true" className="channel-mini-backplate" />
      )}
      {mini && (
        <aside className="channel-mini-shelf anim-fade-in" aria-label="Mini video player">
          <div className="channel-mini-inner">
            <button type="button" className="channel-mini-expand" onClick={expand} aria-label="Expand video player"><Expand /></button>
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
