import { useState } from "react";
import { ScreenHeader } from "../components/ScreenHeader";
import { useScrollLock } from "../hooks/useScrollLock";
import {
  Calendar,
  ChevronRight,
  Clock,
  Close,
  Sparkles,
} from "../components/Icons";
import { ListOrdered, MapPin } from "../components/Icons.extra";
import { PROGRAMS, type ProgramSchedule } from "../content/fellowship";
import { cn } from "../utils/cn";

type ProgramOutlinesScreenProps = {
  onBack: () => void;
};

const badgeStyles = {
  royal: "bg-royal-soft text-royal border-royal/15",
  sky: "bg-sky-50 text-skybrand border-skybrand/20",
  amber: "bg-amber-50 text-amber-700 border-amber-200",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export function ProgramOutlinesScreen({ onBack }: ProgramOutlinesScreenProps) {
  const [selectedProgram, setSelectedProgram] = useState<ProgramSchedule | null>(null);
  useScrollLock(Boolean(selectedProgram));

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-canvas">
      <ScreenHeader
        title="Program Outlines"
        subtitle="Service schedules & order of worship"
        onBack={onBack}
      />

      <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-8 pt-4 hide-scrollbar sm:px-5">
        <div className="mx-auto w-full max-w-[520px]">
          <div className="space-y-3.5">
            {PROGRAMS.map((program) => (
              <button
                key={program.id}
                type="button"
                onClick={() => setSelectedProgram(program)}
                className="group flex w-full flex-col rounded-[22px] border border-line bg-white p-4 text-left shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-200 hover:border-slate-300 hover:shadow-card active:scale-[0.99]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.06em]",
                      badgeStyles[program.accent],
                    )}
                  >
                    <Calendar className="h-3 w-3" />
                    {program.dayBadge}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-bold text-royal">
                    Order of Service
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>

                <h3 className="mt-2.5 text-[16px] font-extrabold tracking-[-0.02em] text-ink">
                  {program.title}
                </h3>
                <p className="mt-1 text-[12.5px] font-medium leading-snug text-muted">
                  {program.subtitle}
                </p>

                <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-line/70 pt-2.5 text-[11px] font-medium text-muted">
                  <span className="inline-flex items-center gap-1.5 text-slate-600">
                    <Clock className="h-3.5 w-3.5 text-royal" />
                    {program.timeRange}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-skybrand" />
                    {program.location.split("&")[0].trim()}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Apostolic Guidance Notice */}
          <div className="mt-6 rounded-[22px] border border-line bg-royal-soft/50 p-4 text-[11.5px] font-medium leading-relaxed text-slate-700">
            <span className="font-bold text-royal">Note:</span> All outreach services
            commence punctually. Live streaming begins 15 minutes before call-to-worship
            under the Sermons tab.
          </div>
        </div>
      </main>

      {/* Order of Service Modal / Drawer */}
      {selectedProgram && (
        <div className="modal-layer fixed inset-0 z-50 flex items-end justify-center">
          <button
            type="button"
            onClick={() => setSelectedProgram(null)}
            aria-label="Close order of service"
            className="anim-backdrop absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="outline-title"
            className="anim-sheet relative max-h-[90dvh] w-full max-w-[520px] overflow-y-auto rounded-t-[28px] bg-white px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-20px_50px_-20px_rgba(15,23,42,0.35)] hide-scrollbar"
          >
            <div className="mx-auto h-1 w-10 rounded-full bg-slate-200" aria-hidden="true" />

            <div className="mt-3.5 flex items-start justify-between gap-3">
              <div>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.06em]",
                    badgeStyles[selectedProgram.accent],
                  )}
                >
                  <ListOrdered className="h-3 w-3" />
                  Structured Outline
                </span>
                <h2
                  id="outline-title"
                  className="mt-1.5 text-[18px] font-extrabold tracking-[-0.025em] text-ink"
                >
                  {selectedProgram.title}
                </h2>
                <p className="mt-0.5 text-[12px] font-medium text-muted">
                  {selectedProgram.timeRange} • {selectedProgram.location}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                aria-label="Close"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-canvas text-slate-500 hover:text-ink"
              >
                <Close className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 rounded-2xl bg-canvas p-3 text-[12px] font-medium leading-relaxed text-muted">
              {selectedProgram.overview}
            </p>

            <div className="mt-4">
              <h3 className="text-[13px] font-bold tracking-[-0.01em] text-ink">
                Order of Service
              </h3>

              <ol className="mt-3 space-y-2.5">
                {selectedProgram.orderOfService.map((item, idx) => (
                  <li
                    key={item.time}
                    className="flex items-start gap-3 rounded-2xl border border-line bg-white p-3 text-left shadow-[0_1px_2px_rgba(15,23,42,0.02)]"
                  >
                    <span className="grid h-8 w-16 shrink-0 place-items-center rounded-xl bg-royal-soft text-[10.5px] font-extrabold tabular-nums text-royal">
                      {item.time.replace(" AM", "a").replace(" PM", "p")}
                    </span>

                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[13px] font-bold leading-snug tracking-[-0.01em] text-ink">
                          {item.activity}
                        </p>
                        <span className="text-[10px] font-bold text-slate-400">
                          #{idx + 1}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11.5px] font-semibold text-slate-500">
                        {item.leader}
                      </p>
                      {item.notes && (
                        <p className="mt-1 text-[11px] font-bold text-royal">
                          • {item.notes}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <button
              type="button"
              onClick={() => setSelectedProgram(null)}
              className="mt-5 flex h-[48px] w-full items-center justify-center gap-1.5 rounded-xl bg-royal text-[13.5px] font-bold text-white shadow-[0_12px_24px_-12px_rgba(0,56,255,0.7)] transition-colors hover:bg-royal-deep active:scale-[0.99]"
            >
              <Sparkles className="h-4 w-4" />
              Close Outline
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
