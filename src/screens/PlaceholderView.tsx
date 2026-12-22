import { ArrowLeft } from "../components/Icons";

type PlaceholderViewProps = {
  title: string;
  /** When provided, renders a native-style back button (pushed view). */
  onBack?: () => void;
};

/** Clean "coming next" view used while modules are built step by step. */
export function PlaceholderView({ title, onBack }: PlaceholderViewProps) {
  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-canvas">
      {onBack && (
        <div className="mx-auto flex w-full max-w-[480px] shrink-0 items-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-slate-50 active:scale-95"
          >
            <ArrowLeft className="h-[18px] w-[18px]" />
          </button>
        </div>
      )}
      <div className="flex flex-1 items-center justify-center px-6">
        <h1 className="text-center text-[18px] font-bold tracking-[-0.02em] text-ink sm:text-[20px]">
          {title}
        </h1>
      </div>
    </div>
  );
}
