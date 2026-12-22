import { useEffect } from "react";
import { Logo } from "./Logo";
import { Close } from "./Icons";

type PushNotificationBannerProps = {
  visible: boolean;
  title?: string;
  message?: string;
  onDismiss: () => void;
  onTap?: () => void;
};

export function PushNotificationBanner({
  visible,
  title = "Time to Pray",
  message = "Join the global prayer altar now",
  onDismiss,
  onTap,
}: PushNotificationBannerProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(onDismiss, 5000);
    return () => window.clearTimeout(timer);
  }, [visible, onDismiss]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-[max(0.6rem,env(safe-area-inset-top))]"
    >
      <div
        onClick={onTap}
        className="anim-toast pointer-events-auto flex w-full max-w-[420px] cursor-pointer items-start gap-3 rounded-[22px] border border-line bg-white/95 p-3.5 shadow-[0_18px_44px_-16px_rgba(15,23,42,0.28)] backdrop-blur-xl transition-transform active:scale-[0.99]"
      >
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-royal-soft p-1.5 ring-1 ring-royal/10">
          <Logo className="h-full w-full" label="" />
        </div>

        <div className="min-w-0 flex-1 pt-0.5">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[11px] font-extrabold uppercase tracking-[0.1em] text-royal">
              Worldwide Soul Winners
            </p>
            <span className="shrink-0 text-[10px] font-semibold text-slate-400">now</span>
          </div>
          <p className="mt-0.5 text-[13px] font-extrabold leading-snug tracking-[-0.015em] text-ink">
            {title}
          </p>
          <p className="mt-0.5 text-[12px] font-medium leading-snug text-muted">
            {message}
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDismiss();
          }}
          aria-label="Dismiss alert"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-ink active:scale-95"
        >
          <Close className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
