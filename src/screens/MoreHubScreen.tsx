import { useEffect, useState } from "react";
import {
  Calendar,
  ChevronRight,
  FileText,
  Megaphone,
  PrayingHands,
  Sparkles,
} from "../components/Icons";
import {
  Download,
  ClipboardList,
  ListOrdered,
  ShieldUser,
} from "../components/Icons.extra";
import { cn } from "../utils/cn";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

let deferredInstallPrompt: InstallPromptEvent | null = null;
let appInstalled = false;
const installStateListeners = new Set<() => void>();

function isStandalone() {
  if (typeof window === "undefined") return false;
  const navigatorWithStandalone = navigator as Navigator & { standalone?: boolean };
  return window.matchMedia("(display-mode: standalone)").matches || navigatorWithStandalone.standalone === true;
}

function notifyInstallState() {
  installStateListeners.forEach((listener) => listener());
}

if (typeof window !== "undefined") {
  appInstalled = isStandalone();
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event as InstallPromptEvent;
    notifyInstallState();
  });
  window.addEventListener("appinstalled", () => {
    appInstalled = true;
    deferredInstallPrompt = null;
    notifyInstallState();
  });
}

export type MoreNavigationTarget =
  | "forms"
  | "outlines"
  | "prayer"
  | "announcements"
  | "admin";

type MoreHubScreenProps = {
  onNavigate: (target: MoreNavigationTarget) => void;
};

type MenuCardItem = {
  id: MoreNavigationTarget;
  title: string;
  subtitle: string;
  badge?: string;
  icon: typeof FileText;
  tone: "royal" | "sky" | "amber" | "emerald" | "slate";
};

const MENU_ITEMS: MenuCardItem[] = [
  {
    id: "forms",
    title: "Church Forms",
    subtitle: "New Converts, Baptism & Passover",
    icon: ClipboardList,
    tone: "royal",
  },
  {
    id: "outlines",
    title: "Program Outlines",
    subtitle: "Service schedules & order of worship",
    icon: ListOrdered,
    tone: "sky",
  },
  {
    id: "prayer",
    title: "Time to Pray & Devotions",
    subtitle: "Daily prayer alerts & devotionals",
    badge: "Daily",
    icon: PrayingHands,
    tone: "emerald",
  },
  {
    id: "announcements",
    title: "Church Announcements",
    subtitle: "Official notices & upcoming events",
    badge: "New",
    icon: Megaphone,
    tone: "amber",
  },
  {
    id: "admin",
    title: "Leadership & Admin Portal",
    subtitle: "Head Pastor, Media, Finance & Admin roles",
    badge: "Executive",
    icon: ShieldUser,
    tone: "royal",
  },
];

const toneStyles = {
  royal: "bg-royal-soft text-royal ring-royal/10",
  sky: "bg-sky-50 text-skybrand ring-skybrand/10",
  emerald: "bg-emerald-50 text-emerald-600 ring-emerald-600/10",
  amber: "bg-amber-50 text-amber-600 ring-amber-600/10",
  slate: "bg-slate-100 text-slate-500 ring-slate-200",
};

export function MoreHubScreen({ onNavigate }: MoreHubScreenProps) {
  const [installAvailable, setInstallAvailable] = useState(() => deferredInstallPrompt !== null);
  const [installed, setInstalled] = useState(() => appInstalled || isStandalone());
  const [installMessage, setInstallMessage] = useState("");

  useEffect(() => {
    const updateInstallState = () => {
      setInstallAvailable(deferredInstallPrompt !== null);
      setInstalled(appInstalled || isStandalone());
    };
    installStateListeners.add(updateInstallState);
    updateInstallState();
    return () => {
      installStateListeners.delete(updateInstallState);
    };
  }, []);

  const installApp = async () => {
    if (appInstalled || isStandalone()) {
      setInstalled(true);
      setInstallMessage("Installed ✓");
      return;
    }

    if (!deferredInstallPrompt) {
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
        || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      setInstallMessage(isIOS
        ? "Share → Add to Home Screen"
        : "App installation is not available in this browser.");
      return;
    }

    const prompt = deferredInstallPrompt;
    deferredInstallPrompt = null;
    notifyInstallState();
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === "accepted") {
        appInstalled = true;
        setInstalled(true);
        setInstallMessage("Installed ✓");
      }
    } catch (error) {
      console.error("Unable to start PWA installation:", error);
      setInstallMessage("Unable to start installation in this browser.");
    }
  };

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-canvas">
      {/* Top Header */}
      <header className="shrink-0 border-b border-line/70 bg-canvas/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[520px] items-center justify-between px-5 py-4">
          <div>
            <h1 className="text-[20px] font-extrabold leading-tight tracking-[-0.03em] text-ink">
              Fellowship & Resources
            </h1>
            <p className="mt-0.5 text-[11.5px] font-medium text-muted">
              Outreach tools, schedules & community forms
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-royal/10 bg-royal-soft px-2.5 py-1 text-[10px] font-bold text-royal">
            <Sparkles className="h-3 w-3 text-skybrand" />
            Hub
          </span>
        </div>
      </header>

      {/* Main card menu list */}
      <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-8 pt-4 hide-scrollbar sm:px-5">
        <div className="mx-auto w-full max-w-[520px]">
          <div className="space-y-3">
            <button
              type="button"
              onClick={installApp}
              disabled={installed}
              className="group flex min-h-[82px] w-full items-center gap-3.5 rounded-[20px] border border-line bg-white p-4 text-left shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-200 hover:border-slate-300 hover:shadow-card active:scale-[0.99] disabled:cursor-default"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-royal-soft text-royal ring-1 ring-royal/10">
                <Download className="h-6 w-6" />
              </span>
              <span className="min-w-0 flex-1 py-0.5">
                <span className="block text-[14px] font-bold tracking-[-0.015em] text-ink">
                  {installed ? "Installed ✓" : "Install App (PWA)"}
                </span>
                <span className="mt-1 block truncate text-[11.5px] font-medium text-muted" aria-live="polite">
                  {installMessage || (installAvailable ? "Add WSWO to your home screen" : "Install on this device")}
                </span>
              </span>
              {!installed && <ChevronRight className="h-5 w-5 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-500" />}
            </button>
            {MENU_ITEMS.map((item) => {
              const Icon = item.icon;
              const isComingSoon = item.id === "admin";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="group flex min-h-[82px] w-full items-center gap-3.5 rounded-[20px] border border-line bg-white p-4 text-left shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-200 hover:border-slate-300 hover:shadow-card active:scale-[0.99]"
                >
                  <span
                    className={cn(
                      "grid h-12 w-12 shrink-0 place-items-center rounded-2xl ring-1",
                      toneStyles[item.tone],
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </span>

                  <span className="min-w-0 flex-1 py-0.5">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[14px] font-bold tracking-[-0.015em] text-ink">
                        {item.title}
                      </span>
                      {item.badge && (
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-[0.06em]",
                            isComingSoon
                              ? "bg-slate-100 text-slate-500"
                              : "bg-royal-soft text-royal",
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                    </span>
                    <span className="mt-1 block truncate text-[11.5px] font-medium text-muted">
                      {item.subtitle}
                    </span>
                  </span>

                  <ChevronRight className="h-5 w-5 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-500" />
                </button>
              );
            })}
          </div>

          {/* Quick Ministry Info Footer Card */}
          <div className="mt-6 rounded-[22px] border border-line bg-white p-4.5 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-royal text-white shadow-sm">
                <Calendar className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[12.5px] font-bold text-ink">
                  Worldwide Soul Winners Outreach
                </p>
                <p className="text-[11px] font-medium text-muted">
                  Reaching Souls Globally • Apostle Paul Lawrence Amofah
                </p>
              </div>
            </div>
            <p className="mt-3 border-t border-line/70 pt-2.5 text-[11px] font-medium leading-relaxed text-muted">
              Need pastoral assistance or counselling? Please speak with your local
              coordinator or submit a form above for prompt follow-up.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
