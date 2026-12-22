import { useEffect, useRef } from "react";
import { REMINDERS } from "../content/home";
import { useScrollLock } from "../hooks/useScrollLock";
import { BookOpen, Close, PrayingHands } from "./Icons";
import { cn } from "../utils/cn";

type ReminderSheetProps = {
  open: boolean;
  onClose: () => void;
  onOpenPrayerDevotions?: () => void;
};

/** Bottom sheet previewing mock prayer & devotion reminders. */
export function ReminderSheet({
  open,
  onClose,
  onOpenPrayerDevotions,
}: ReminderSheetProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-layer fixed inset-0 z-50 flex items-end justify-center" role="presentation">
      <button
        type="button"
        aria-label="Close reminders"
        onClick={onClose}
        className="anim-backdrop absolute inset-0 bg-ink/35 backdrop-blur-[2px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reminders-title"
        className="anim-sheet relative w-full max-w-[480px] rounded-t-[28px] bg-white px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-20px_50px_-20px_rgba(15,23,42,0.35)]"
      >
        <div className="mx-auto h-1 w-10 rounded-full bg-slate-200" aria-hidden="true" />

        <div className="mt-4 flex items-center justify-between">
          <h2 id="reminders-title" className="text-[17px] font-bold tracking-[-0.02em] text-ink">
            Reminders
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 place-items-center rounded-full bg-canvas text-slate-500 transition-colors hover:text-ink"
          >
            <Close className="h-4 w-4" />
          </button>
        </div>

        <ul className="mt-4 space-y-2.5">
          {REMINDERS.map((reminder, i) => {
            const Icon = reminder.kind === "prayer" ? PrayingHands : BookOpen;
            return (
              <li
                key={reminder.id}
                className={cn(
                  "flex items-start gap-3 rounded-2xl border p-3.5",
                  i === 0 ? "border-royal/15 bg-royal-soft/60" : "border-line bg-white",
                )}
              >
                <span
                  className={cn(
                    "grid h-10 w-10 shrink-0 place-items-center rounded-xl",
                    i === 0 ? "bg-royal text-white" : "bg-sky-50 text-skybrand",
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[14px] font-bold tracking-[-0.015em] text-ink">
                      {reminder.title}
                    </p>
                    <span
                      className={cn(
                        "shrink-0 text-[11px] font-semibold",
                        i === 0 ? "text-royal" : "text-muted",
                      )}
                    >
                      {reminder.time}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12.5px] font-medium leading-snug text-muted">
                    {reminder.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 space-y-2">
          {onOpenPrayerDevotions && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenPrayerDevotions();
              }}
              className="flex h-[46px] w-full items-center justify-center gap-1.5 rounded-xl border border-line bg-canvas text-[13px] font-bold text-ink transition-colors hover:border-slate-300 hover:bg-slate-100 active:scale-[0.99]"
            >
              <PrayingHands className="h-4 w-4 text-royal" />
              View all Prayer & Devotions
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="flex h-[48px] w-full items-center justify-center rounded-xl bg-royal text-[13.5px] font-bold tracking-[-0.01em] text-white shadow-[0_14px_28px_-14px_rgba(0,56,255,0.75)] transition-colors hover:bg-royal-deep active:scale-[0.99]"
          >
            Amen, got it
          </button>
        </div>
      </div>
    </div>
  );
}
