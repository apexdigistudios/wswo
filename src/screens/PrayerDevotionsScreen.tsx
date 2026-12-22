import { useState } from "react";
import { ScreenHeader } from "../components/ScreenHeader";
import {
  Bell,
  BookOpen,
  Check,
  Clock,
  PrayingHands,
  Sparkles,
} from "../components/Icons";
import { DAILY_DEVOTIONAL } from "../content/fellowship";
import { cn } from "../utils/cn";

type PrayerDevotionsScreenProps = {
  onBack: () => void;
  onTriggerPushAlert: () => void;
};

export function PrayerDevotionsScreen({
  onBack,
  onTriggerPushAlert,
}: PrayerDevotionsScreenProps) {
  const [prayed, setPrayed] = useState(false);

  // Prayer Alert Toggles state
  const [morningAlert, setMorningAlert] = useState(true);
  const [noonAlert, setNoonAlert] = useState(false);
  const [midnightAlert, setMidnightAlert] = useState(true);

  const togglePrayed = () => {
    setPrayed((prev) => !prev);
  };

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-canvas">
      <ScreenHeader
        title="Time to Pray & Devotions"
        subtitle="Daily prayer alerts & devotionals"
        onBack={onBack}
      />

      <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-8 pt-4 hide-scrollbar sm:px-5">
        <div className="mx-auto w-full max-w-[520px] space-y-6">
          {/* Daily Devotion Card */}
          <section
            aria-labelledby="devotion-title"
            className="rounded-[24px] border border-line bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-royal/15 bg-royal-soft px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-royal">
                <BookOpen className="h-3 w-3 text-skybrand" />
                {DAILY_DEVOTIONAL.date}
              </span>
              <span className="text-[11px] font-semibold text-muted">
                {DAILY_DEVOTIONAL.readingTime}
              </span>
            </div>

            <h2
              id="devotion-title"
              className="mt-3 text-[20px] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[22px]"
            >
              {DAILY_DEVOTIONAL.title}
            </h2>
            <p className="mt-1 text-[12px] font-medium text-muted">
              {DAILY_DEVOTIONAL.author}
            </p>

            {/* Scripture Pill Card */}
            <div className="mt-4 rounded-2xl border border-skybrand/15 bg-sky-50/60 p-3.5">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-royal">
                Scripture · {DAILY_DEVOTIONAL.scriptureRef}
              </p>
              <p className="mt-1 text-[13.5px] font-semibold italic leading-snug text-ink">
                {DAILY_DEVOTIONAL.scriptureText}
              </p>
            </div>

            {/* Reflection Body */}
            <div className="mt-4 space-y-3 text-[13px] font-medium leading-[1.7] text-slate-600">
              <p>{DAILY_DEVOTIONAL.reflection}</p>
            </div>

            {/* Prayer of Faith Box */}
            <div className="mt-4 rounded-2xl border border-line bg-canvas p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.1em] text-ink">
                <PrayingHands className="h-3.5 w-3.5 text-royal" />
                Prayer of Faith
              </p>
              <p className="mt-1.5 text-[12.5px] font-medium italic leading-relaxed text-muted">
                “{DAILY_DEVOTIONAL.prayer}”
              </p>
            </div>

            {/* Mark Prayed Button */}
            <button
              type="button"
              onClick={togglePrayed}
              className={cn(
                "mt-5 flex h-[50px] w-full items-center justify-center gap-2 rounded-xl text-[13.5px] font-bold tracking-[-0.01em] transition-all active:scale-[0.99]",
                prayed
                  ? "border border-emerald-200 bg-emerald-50 text-emerald-700 shadow-sm"
                  : "bg-royal text-white shadow-[0_14px_28px_-14px_rgba(0,56,255,0.75)] hover:bg-royal-deep",
              )}
            >
              {prayed ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  Prayed Today ✓
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Mark Prayed ✓
                </>
              )}
            </button>
          </section>

          {/* Prayer Alert Toggles (Grey-Style) */}
          <section
            aria-labelledby="prayer-alerts-title"
            className="rounded-[24px] border border-line bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3
                  id="prayer-alerts-title"
                  className="text-[16px] font-extrabold tracking-[-0.02em] text-ink"
                >
                  Prayer Alerts
                </h3>
                <p className="mt-0.5 text-[12px] font-medium text-muted">
                  Daily reminders to sync with the global altar
                </p>
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-royal-soft text-royal">
                <Bell className="h-5 w-5" />
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {[
                {
                  id: "morning",
                  label: "Morning Devotion (5:00 AM)",
                  detail: "Start the day in consecrated prayer & tongues",
                  checked: morningAlert,
                  onChange: () => setMorningAlert((v) => !v),
                },
                {
                  id: "noon",
                  label: "Noon Hour of Prayer (12:00 PM)",
                  detail: "Midday pause to reignite spiritual fire",
                  checked: noonAlert,
                  onChange: () => setNoonAlert((v) => !v),
                },
                {
                  id: "midnight",
                  label: "PUSH Midnight Prayers (12:00 AM)",
                  detail: "Join global intercessors for midnight warfare",
                  checked: midnightAlert,
                  onChange: () => setMidnightAlert((v) => !v),
                },
              ].map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-line p-3.5 transition-colors hover:bg-slate-50/60"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-bold text-ink">{item.label}</p>
                    <p className="mt-0.5 text-[11px] font-medium text-muted">
                      {item.detail}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={item.checked}
                    onClick={item.onChange}
                    className={cn(
                      "relative h-[28px] w-[50px] shrink-0 rounded-full transition-colors duration-200",
                      item.checked ? "bg-royal" : "bg-slate-200",
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-[3px] h-[22px] w-[22px] rounded-full bg-white shadow-sm transition-all duration-200",
                        item.checked ? "left-[25px]" : "left-[3px]",
                      )}
                    />
                  </button>
                </div>
              ))}
            </div>

            {/* Test Push Alert Button */}
            <div className="mt-5 border-t border-line/70 pt-4">
              <button
                type="button"
                onClick={onTriggerPushAlert}
                className="flex h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-line bg-canvas text-[13px] font-bold text-ink transition-colors hover:border-slate-300 hover:bg-white active:scale-[0.99]"
              >
                <Clock className="h-4 w-4 text-royal" />
                Test Push Alert
              </button>
              <p className="mt-2 text-center text-[10.5px] font-medium text-muted">
                Tapping slides down a live preview of how prayer notifications look on your
                device.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
