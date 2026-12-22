import { useState } from "react";
import { ScreenHeader } from "../components/ScreenHeader";
import {
  Calendar,
  ChevronDown,
  ChevronRight,
  Megaphone,
} from "../components/Icons";
import {
  ANNOUNCEMENT_LIST,
  type AnnouncementCategory,
  type DetailedAnnouncement,
} from "../content/fellowship";
import { cn } from "../utils/cn";

type AnnouncementsScreenProps = {
  onBack: () => void;
  onNavigateAction?: (route: "forms" | "giving" | "prayer") => void;
  items?: DetailedAnnouncement[];
};

const CATEGORIES: AnnouncementCategory[] = [
  "All",
  "General",
  "Harvest",
  "Youth & Evangelism",
  "Diaspora",
];

const categoryBadgeColors = {
  General: "bg-royal-soft text-royal border-royal/15",
  Harvest: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Youth & Evangelism": "bg-amber-50 text-amber-700 border-amber-200",
  Diaspora: "bg-sky-50 text-skybrand border-skybrand/20",
};

export function AnnouncementsScreen({
  onBack,
  onNavigateAction,
  items = ANNOUNCEMENT_LIST,
}: AnnouncementsScreenProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<AnnouncementCategory>("All");
  const [expandedId, setExpandedId] = useState<string | null>(
    items[0]?.id ?? null,
  );

  const filtered = items.filter(
    (item) => selectedCategory === "All" || item.category === selectedCategory,
  );

  const toggleExpand = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-canvas">
      <ScreenHeader
        title="Church Announcements"
        subtitle="Official notices & upcoming events"
        onBack={onBack}
      />

      {/* Category Filter Pills */}
      <section className="shrink-0 border-b border-line/70 bg-canvas px-4 pb-2 pt-3 sm:px-5">
        <div className="mx-auto flex w-full max-w-[520px] gap-2 overflow-x-auto pb-1 hide-scrollbar">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={cn(
                  "h-8.5 shrink-0 whitespace-nowrap rounded-full border px-3 text-[11.5px] font-bold transition-colors",
                  active
                    ? "border-royal bg-royal text-white"
                    : "border-line bg-white text-muted hover:border-slate-300 hover:text-ink",
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Announcements Feed */}
      <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-8 pt-4 hide-scrollbar sm:px-5">
        <div className="mx-auto w-full max-w-[520px] space-y-3.5">
          {filtered.map((item: DetailedAnnouncement) => {
            const isExpanded = expandedId === item.id;
            return (
              <article
                key={item.id}
                className={cn(
                  "overflow-hidden rounded-[22px] border bg-white transition-all duration-200",
                  isExpanded
                    ? "border-royal/30 shadow-card"
                    : "border-line shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:border-slate-300",
                )}
              >
                <button
                  type="button"
                  onClick={() => toggleExpand(item.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full items-start gap-3 p-4 text-left"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-royal-soft text-royal">
                    <Megaphone className="h-5 w-5" />
                  </span>

                  <div className="min-w-0 flex-1 pt-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "rounded-full border px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.06em]",
                          categoryBadgeColors[item.category],
                        )}
                      >
                        {item.category}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-muted">
                        <Calendar className="h-3 w-3" />
                        {item.dateBadge}
                      </span>
                    </div>

                    <h3 className="mt-1.5 text-[14.5px] font-extrabold leading-snug tracking-[-0.015em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[12px] font-medium leading-relaxed text-muted">
                      {item.summary}
                    </p>
                  </div>

                  <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full text-slate-400">
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        isExpanded && "rotate-180 text-royal",
                      )}
                    />
                  </span>
                </button>

                {/* Expanded Details Accordion */}
                {isExpanded && (
                  <div className="anim-fade-in border-t border-line/70 bg-canvas/60 px-4 pb-4 pt-3 sm:px-5">
                    <p className="text-[11px] font-bold text-slate-500">
                      Time & Venue: <span className="text-ink">{item.timeInfo}</span>
                    </p>

                    <div className="mt-2.5 space-y-2 text-[12.5px] font-medium leading-relaxed text-slate-600">
                      {item.fullBody.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>

                    {item.actionLabel && onNavigateAction && (
                      <div className="mt-3.5 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (item.actionRoute) onNavigateAction(item.actionRoute);
                          }}
                          className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-royal px-3.5 text-[12px] font-bold text-white shadow-sm transition-colors hover:bg-royal-deep active:scale-95"
                        >
                          {item.actionLabel}
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
