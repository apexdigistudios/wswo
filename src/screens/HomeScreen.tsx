import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Logo } from "../components/Logo";
import {
  Bell,
  Calendar,
  ChevronRight,
  FileText,
  Megaphone,
  Sparkles,
  VideoLibrary,
  Wallet,
} from "../components/Icons";
import {
  ANNOUNCEMENTS,
  MODULES,
  type ModuleCard,
  type PlaceholderKey,
} from "../content/home";
import { cn } from "../utils/cn";

type HomeScreenProps = {
  name: string;
  greetingText: string;
  hasUnread: boolean;
  /** Kept on the contract so the AppShell's audio state stays intact. Unused by the compact hero. */
  audioOn?: boolean;
  /** Kept on the contract so the AppShell's audio state stays intact. Unused by the compact hero. */
  onToggleAudio?: () => void;
  onOpenReminders: () => void;
  onOpen: (key: PlaceholderKey) => void;
  /** Mirrors the global OBS broadcast state for the hero's LIVE badge. */
  isLive: boolean;
};

const moduleIcons = {
  sparkles: Sparkles,
  video: VideoLibrary,
  wallet: Wallet,
  file: FileText,
};

const toneStyles: Record<ModuleCard["tone"], string> = {
  royal: "bg-royal-soft text-royal",
  sky: "bg-sky-50 text-skybrand",
  emerald: "bg-emerald-50 text-emerald-600",
  amber: "bg-amber-50 text-amber-600",
};

export function HomeScreen({
  name,
  greetingText,
  hasUnread,
  onOpenReminders,
  onOpen,
  isLive,
}: HomeScreenProps) {
  const HERO_SLIDE_COUNT = 4;
  const [slide, setSlide] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [carouselHovered, setCarouselHovered] = useState(false);
  const [carouselFocused, setCarouselFocused] = useState(false);
  const [carouselTouching, setCarouselTouching] = useState(false);
  const [carouselTimerKey, setCarouselTimerKey] = useState(0);
  const [expandedAnnouncement, setExpandedAnnouncement] = useState<string | null>(ANNOUNCEMENTS[0]?.id ?? null);
  const [announcementsHovered, setAnnouncementsHovered] = useState(false);
  const [announcementsFocused, setAnnouncementsFocused] = useState(false);
  const [announcementsTouching, setAnnouncementsTouching] = useState(false);
  const [announcementManualPause, setAnnouncementManualPause] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const announcementPauseTimer = useRef<number | null>(null);
  const dragState = useRef({ x: 0, y: 0, active: false, started: 0, moved: false });
  const suppressClick = useRef(false);
  const carouselPaused = dragging || carouselHovered || carouselFocused || carouselTouching;
  const announcementsPaused = announcementsHovered || announcementsFocused || announcementsTouching || announcementManualPause;

  useEffect(() => {
    if (carouselPaused) return;
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % HERO_SLIDE_COUNT);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [carouselPaused, carouselTimerKey, slide]);

  useEffect(() => {
    if (announcementsPaused || ANNOUNCEMENTS.length < 2) return;
    const timer = window.setInterval(() => {
      setExpandedAnnouncement((current) => {
        const index = ANNOUNCEMENTS.findIndex((item) => item.id === current);
        return ANNOUNCEMENTS[(index + 1) % ANNOUNCEMENTS.length]?.id ?? null;
      });
    }, 5500);
    return () => window.clearInterval(timer);
  }, [announcementsPaused, expandedAnnouncement]);

  useEffect(() => () => {
    if (announcementPauseTimer.current !== null) {
      window.clearTimeout(announcementPauseTimer.current);
    }
  }, []);

  // Window-level move/up so a swipe keeps working if the finger leaves the card.
  useEffect(() => {
    if (!dragging) return;

    const onMove = (event: PointerEvent) => {
      const state = dragState.current;
      if (!state.active) return;
      const dx = event.clientX - state.x;
      const dy = event.clientY - state.y;

      // Vertical scrolling wins; hand the gesture back to the page.
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        state.active = false;
        setDragX(0);
        return;
      }
      if (Math.abs(dx) > 8) state.moved = true;

      let offset = dx;
      const atFirst = slide === 0 && dx > 0;
      const atLast = slide === HERO_SLIDE_COUNT - 1 && dx < 0;
      if (atFirst || atLast) offset = dx * 0.26; // edge resistance
      setDragX(offset);
    };

    const finish = (event: PointerEvent) => {
      const state = dragState.current;
      const dx = event.clientX - state.x;
      const elapsed = Math.max(event.timeStamp - state.started, 1);
      const width = cardRef.current?.clientWidth ?? 360;
      const passed = Math.abs(dx) > Math.min(56, width * 0.18);
      const fling = Math.abs(dx) > 30 && elapsed < 300;

      if (state.active && (passed || fling)) {
        setSlide((current) =>
          dx < 0
            ? Math.min(current + 1, HERO_SLIDE_COUNT - 1)
            : Math.max(current - 1, 0),
        );
        setCarouselTimerKey((key) => key + 1);
      } else if (state.moved) {
        setCarouselTimerKey((key) => key + 1);
      }
      if (state.moved) {
        suppressClick.current = true;
        window.setTimeout(() => {
          suppressClick.current = false;
        }, 240);
      }
      setDragX(0);
      setDragging(false);
    };

    const cancel = () => {
      setDragX(0);
      setDragging(false);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", cancel);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", cancel);
    };
  }, [dragging, slide]);

  const onPointerDown = (event: ReactPointerEvent) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragState.current = {
      x: event.clientX,
      y: event.clientY,
      active: true,
      started: event.timeStamp,
      moved: false,
    };
    setDragging(true);
  };

  const goToSlide = (next: number) => {
    setSlide(Math.min(Math.max(next, 0), HERO_SLIDE_COUNT - 1));
    setCarouselTimerKey((key) => key + 1);
  };

  const toggleAnnouncement = (announcementId: string) => {
    setExpandedAnnouncement((current) => current === announcementId ? null : announcementId);
    setAnnouncementManualPause(true);
    if (announcementPauseTimer.current !== null) {
      window.clearTimeout(announcementPauseTimer.current);
    }
    announcementPauseTimer.current = window.setTimeout(() => {
      setAnnouncementManualPause(false);
      announcementPauseTimer.current = null;
    }, 5500);
  };

  return (
    <div className="h-full overflow-y-auto overscroll-contain hide-scrollbar">
      {/* Top app bar */}
      <header className="sticky top-0 z-20 bg-canvas/90 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[480px] items-center gap-3 px-5">
          <Logo className="h-10 w-10 shrink-0" label="" />
          <div className="min-w-0 flex-1">
            <p className="text-[11.5px] font-medium leading-none text-muted">{greetingText}</p>
            <p className="mt-1 truncate text-[17px] font-bold leading-tight tracking-[-0.025em] text-ink">
              Hi, {name}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenReminders}
            aria-label={hasUnread ? "Reminders, 2 new" : "Reminders"}
            className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-slate-50 active:scale-95"
          >
            <Bell className="h-[19px] w-[19px]" />
            {hasUnread && (
              <span className="absolute right-[9px] top-[9px] h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
            )}
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-[480px] px-5 pb-8 pt-2">
        {/* Featured hero carousel — compact app card */}
        <section
          aria-label="Featured highlights"
          aria-roledescription="carousel"
          onMouseEnter={() => setCarouselHovered(true)}
          onMouseLeave={() => setCarouselHovered(false)}
          onFocusCapture={() => setCarouselFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setCarouselFocused(false);
            }
          }}
          onPointerDown={(event) => setCarouselTouching(event.pointerType !== "mouse")}
          onPointerUp={(event) => {
            if (event.pointerType !== "mouse") setCarouselTouching(false);
          }}
          onPointerCancel={() => setCarouselTouching(false)}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") goToSlide(slide + 1);
            if (event.key === "ArrowLeft") goToSlide(slide - 1);
          }}
          className="relative select-none overflow-hidden rounded-2xl bg-royal text-white shadow-[0_16px_32px_-18px_rgba(0,56,255,0.75)]"
        >
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-skybrand/45 blur-3xl" />
            <div className="absolute -bottom-14 -left-8 h-36 w-36 rounded-full bg-[#001A99]/70 blur-3xl" />
          </div>

          <div className="relative h-[148px]">
            {/* Track: one card wide, fixed height, slides never resize the card */}
            <div
              ref={cardRef}
              className="absolute inset-0 touch-pan-y overflow-hidden"
              onPointerDown={onPointerDown}
              onClickCapture={(event) => {
                if (suppressClick.current) {
                  event.preventDefault();
                  event.stopPropagation();
                }
              }}
            >
              <div
                className="flex h-full w-full"
                style={{
                  transform: `translate3d(calc(${-slide * 100}% + ${dragX}px), 0, 0)`,
                  transition: dragging
                    ? "none"
                    : "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)",
                  willChange: "transform",
                }}
              >
                {[
                  {
                    key: "live",
                    badge: isLive ? "LIVE NOW" : "SABBATH DAY",
                    dotClass: isLive ? "bg-red-400" : "bg-white/50",
                    pulse: isLive,
                    title: "Sabbath Service",
                    sub: isLive
                      ? "Apostle Paul Lawrence Amofah • On air now"
                      : "Apostle Paul Lawrence Amofah • English Audio",
                    action: "Watch",
                    onAction: () => onOpen("live"),
                  },
                  {
                    key: "schedule",
                    badge: "LIVE SCHEDULE",
                    dotClass: "bg-skybrand",
                    pulse: false,
                    title: "Saturdays, Tuesdays & Thursdays",
                    sub: "Weekly live services & teachings",
                    action: "Remind",
                    onAction: onOpenReminders,
                  },
                  {
                    key: "events",
                    badge: "UPCOMING EVENTS",
                    dotClass: "bg-amber-300",
                    pulse: false,
                    title: "Fasting, Revival, Harvest & Baptism",
                    sub: "View dates & register online",
                    action: "View",
                    onAction: () => onOpen("forms"),
                  },
                  {
                    key: "announcement",
                    badge: "ANNOUNCEMENT",
                    dotClass: "bg-emerald-300",
                    pulse: false,
                    title: "Global Passover & Convocation",
                    sub: "Latest update from church leadership",
                    action: "Read",
                    onAction: () => onOpen("announcements"),
                  },
                ].map((item, index) => {
                  const isActive = index === slide;
                  return (
                    <div
                      key={item.key}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${index + 1} of ${HERO_SLIDE_COUNT}`}
                      aria-hidden={!isActive}
                      {...(isActive ? {} : { inert: true })}
                      onClick={(event) => {
                        if (suppressClick.current) return;
                        if (event.target instanceof HTMLElement && event.target.closest("button")) {
                          return;
                        }
                        item.onAction();
                      }}
                      className="flex h-full w-full shrink-0 cursor-pointer flex-col p-4"
                    >
                      <div className="flex items-center">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 py-1 pl-2 pr-2.5 text-[9px] font-extrabold uppercase tracking-[0.14em] ring-1 ring-white/15">
                          <span className="relative flex h-1.5 w-1.5 shrink-0">
                            {item.pulse && (
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                            )}
                            <span className={cn("relative inline-flex h-1.5 w-1.5 rounded-full", item.dotClass)} />
                          </span>
                          {item.badge}
                        </span>
                      </div>

                      <h2 className="mt-2.5 truncate text-[17px] font-extrabold leading-tight tracking-[-0.03em]">
                        {item.title}
                      </h2>
                      <p className="mt-1 truncate text-[11px] font-medium text-white/70">
                        {item.sub}
                      </p>

                      <div className="mt-auto flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={item.onAction}
                          aria-label={`${item.action} — ${item.title}`}
                          className="inline-flex h-8 items-center gap-1 rounded-full bg-white pl-3 pr-2 text-[11.5px] font-bold tracking-[-0.01em] text-royal shadow-[0_8px_18px_-10px_rgba(0,0,0,0.45)] transition-transform active:scale-95"
                        >
                          {item.action}
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                        <span className="h-8 w-14" aria-hidden="true" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Shared pagination: sits outside the slides so inert semantics never hide it.
                Pinned to the bottom-right corner, vertically centred with the pill button. */}
            <div
              role="tablist"
              aria-label="Featured highlights"
              className="pointer-events-auto absolute bottom-4 right-4 z-10 flex h-8 items-center gap-1.5"
            >
              {Array.from({ length: HERO_SLIDE_COUNT }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === slide}
                  aria-label={`Slide ${i + 1} of ${HERO_SLIDE_COUNT}`}
                  onClick={() => goToSlide(i)}
                  className="flex h-4 w-4 items-center justify-center"
                >
                  <span
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      i === slide ? "w-3.5 bg-white" : "w-1.5 bg-white/40",
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Modules grid */}
        <section aria-labelledby="quick-access" className="mt-7">
          <h2 id="quick-access" className="text-[15px] font-bold tracking-[-0.02em] text-ink">
            Quick access
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {MODULES.map((module) => {
              const Icon = moduleIcons[module.icon];
              return (
                <button
                  key={module.key}
                  type="button"
                  onClick={() => onOpen(module.key)}
                  className="group flex min-h-[136px] flex-col rounded-[20px] border border-line bg-white p-4 text-left transition-all duration-200 hover:border-slate-300 hover:shadow-card active:scale-[0.98]"
                >
                  <div className="flex w-full items-start justify-between">
                    <span
                      className={cn(
                        "grid h-11 w-11 place-items-center rounded-[14px]",
                        toneStyles[module.tone],
                      )}
                    >
                      <Icon className="h-[22px] w-[22px]" />
                    </span>
                    <ChevronRight className="mt-1 h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-400" />
                  </div>
                  <div className="mt-auto pt-4">
                    <p className="text-[14.5px] font-bold leading-tight tracking-[-0.02em] text-ink">
                      {module.title}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[12px] font-medium leading-snug text-muted">
                      {module.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Announcements */}
        <section
          aria-labelledby="announcements"
          className="mt-7"
          onMouseEnter={() => setAnnouncementsHovered(true)}
          onMouseLeave={() => setAnnouncementsHovered(false)}
          onFocusCapture={() => setAnnouncementsFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setAnnouncementsFocused(false);
            }
          }}
          onPointerDown={(event) => setAnnouncementsTouching(event.pointerType !== "mouse")}
          onPointerUp={(event) => {
            if (event.pointerType !== "mouse") setAnnouncementsTouching(false);
          }}
          onPointerCancel={() => setAnnouncementsTouching(false)}
        >
          <div className="flex items-center justify-between">
            <h2 id="announcements" className="text-[15px] font-bold tracking-[-0.02em] text-ink">
              Announcements
            </h2>
            <button
              type="button"
              onClick={() => onOpen("announcements")}
              className="-mr-2 rounded-lg px-2 py-1 text-[12.5px] font-bold text-royal transition-colors hover:bg-royal-soft"
            >
              See all
            </button>
          </div>

          <ul className="mt-3 overflow-hidden rounded-[20px] border border-line bg-white">
            {ANNOUNCEMENTS.map((item, i) => {
              const isExpanded = expandedAnnouncement === item.id;
              return (
                <li key={item.id} className={cn(i > 0 && "border-t border-line")}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`home-announcement-${item.id}`}
                    onClick={() => toggleAnnouncement(item.id)}
                    className="flex w-full items-center gap-3 p-4 text-left transition-colors hover:bg-slate-50/80"
                  >
                    <span
                      className={cn(
                        "grid h-10 w-10 shrink-0 place-items-center rounded-xl",
                        item.tone === "royal" ? "bg-royal-soft text-royal" : "bg-amber-50 text-amber-600",
                      )}
                    >
                      {item.tone === "royal" ? (
                        <Megaphone className="h-5 w-5" />
                      ) : (
                        <Calendar className="h-5 w-5" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-muted">
                        {item.tag}
                      </p>
                      <p className="mt-0.5 truncate text-[13.5px] font-bold tracking-[-0.015em] text-ink">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[11.5px] font-medium text-muted">{item.meta}</p>
                    </div>
                    <ChevronRight className={cn("h-4 w-4 shrink-0 text-slate-300 transition-transform duration-300", isExpanded && "rotate-90")} />
                  </button>
                  <div
                    id={`home-announcement-${item.id}`}
                    aria-hidden={!isExpanded}
                    {...(!isExpanded ? { inert: true } : {})}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
                      isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-4 pl-[68px] pr-4">
                        <p className="text-[11.5px] leading-relaxed text-muted">
                          Open this announcement for the full notice and related details.
                        </p>
                        <button
                          type="button"
                          onClick={() => onOpen("announcements")}
                          className="mt-2 text-[11px] font-bold text-royal hover:underline"
                        >
                          View announcement details
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
