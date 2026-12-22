import { cn } from "../utils/cn";
import { GridIcon, HeartHand, HomeIcon, PlayCircle } from "./Icons";

export type TabKey = "home" | "sermons" | "giving" | "more";

const TABS: { key: TabKey; label: string; Icon: typeof HomeIcon }[] = [
  { key: "home", label: "Home", Icon: HomeIcon },
  { key: "sermons", label: "Sermons", Icon: PlayCircle },
  { key: "giving", label: "Giving", Icon: HeartHand },
  { key: "more", label: "More", Icon: GridIcon },
];

type BottomNavProps = {
  active: TabKey;
  onChange: (tab: TabKey) => void;
};

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav
      aria-label="Main"
      className="shrink-0 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl"
    >
      <ul className="mx-auto grid h-[64px] max-w-[480px] grid-cols-4 px-2">
        {TABS.map(({ key, label, Icon }) => {
          const selected = key === active;
          return (
            <li key={key} className="flex">
              <button
                type="button"
                onClick={() => onChange(key)}
                aria-current={selected ? "page" : undefined}
                className={cn(
                  "group flex flex-1 flex-col items-center justify-center gap-1 rounded-xl transition-colors",
                  selected ? "text-royal" : "text-slate-400 hover:text-slate-600",
                )}
              >
                <span
                  className={cn(
                    "grid h-7 w-12 place-items-center rounded-full transition-all duration-200",
                    selected ? "bg-royal-soft" : "bg-transparent",
                  )}
                >
                  <Icon filled={selected} className="h-[21px] w-[21px]" />
                </span>
                <span
                  className={cn(
                    "text-[10.5px] tracking-[-0.005em]",
                    selected ? "font-bold" : "font-semibold",
                  )}
                >
                  {label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
