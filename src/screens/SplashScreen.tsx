import { useCallback, useEffect, useRef } from "react";
import { Logo } from "../components/Logo";

type SplashScreenProps = {
  onFinish: () => void;
};

/**
 * Logo-only launch screen. Pure white, perfectly centred emblem, nothing else.
 * Advances automatically after 2 seconds, or immediately on tap.
 */
export function SplashScreen({ onFinish }: SplashScreenProps) {
  const finished = useRef(false);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    onFinish();
  }, [onFinish]);

  useEffect(() => {
    const timer = window.setTimeout(finish, 2000);
    return () => window.clearTimeout(timer);
  }, [finish]);

  return (
    <button
      type="button"
      onClick={finish}
      aria-label="Open Worldwide Soul Winners Outreach"
      className="flex h-[100dvh] min-h-[100dvh] w-full cursor-pointer items-center justify-center overflow-hidden bg-white p-0 focus-visible:outline-none"
    >
      <span className="relative grid place-items-center">
        <span
          aria-hidden="true"
          className="absolute h-[min(64vw,340px)] w-[min(64vw,340px)] rounded-full bg-[radial-gradient(circle,rgba(0,56,255,0.10)_0%,rgba(14,165,233,0.05)_55%,transparent_72%)] blur-2xl"
        />
        <span className="anim-logo-in relative block">
        <Logo
          label="Worldwide Soul Winners Outreach"
          className="h-auto w-[min(64vw,340px)] drop-shadow-[0_22px_38px_rgba(2,32,120,0.18)]"
        />
        </span>
      </span>
    </button>
  );
}
