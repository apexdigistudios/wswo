import { ArrowLeft } from "./Icons";

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
};

/** Shared native-style header for full-screen pushed views. */
export function ScreenHeader({ title, subtitle, onBack }: ScreenHeaderProps) {
  return (
    <header className="shrink-0 border-b border-line/70 bg-canvas/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[520px] items-center gap-3 px-5 py-3.5">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-slate-50 active:scale-95"
          >
            <ArrowLeft className="h-[18px] w-[18px]" />
          </button>
        )}
        <div className="min-w-0">
          <h1 className="truncate text-[17px] font-bold leading-tight tracking-[-0.025em] text-ink">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-0.5 truncate text-[11px] font-medium text-muted">{subtitle}</p>
          )}
        </div>
      </div>
    </header>
  );
}
