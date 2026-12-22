import { useEffect, useRef, useState, type FormEvent } from "react";
import { Logo } from "../components/Logo";
import { AlertCircle, ArrowRight, Check, ChevronDown, GoogleIcon } from "../components/Icons";
import { COUNTRIES, type Country } from "../content/countries";
import { cn } from "../utils/cn";

type Direction = "google" | "phone" | "guest";

type AuthScreenProps = {
  onContinue: (via: Direction) => void;
};

export function AuthScreen({ onContinue }: AuthScreenProps) {
  const [country, setCountry] = useState<Country>(COUNTRIES[0]);
  const [phone, setPhone] = useState("");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<null | "google" | "phone">(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);

  const digits = phone.replace(/\D/g, "");
  const canSubmit = digits.length >= 6 && !busy;

  useEffect(() => {
    const store = timers.current;
    return () => {
      store.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    if (!pickerOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!pickerRef.current?.contains(event.target as Node)) setPickerOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPickerOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [pickerOpen]);

  const schedule = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const handleGoogle = () => {
    if (busy) return;
    setError("");
    setBusy("google");
    schedule(() => onContinue("google"), 850);
  };

  const handlePhoneInput = (value: string) => {
    setPhone(value.replace(/[^\d]/g, "").slice(0, 15));
    if (error) setError("");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit) {
      setError(
        digits.length === 0
          ? "Enter your phone number to continue."
          : "That number looks a little short. Please check it.",
      );
      inputRef.current?.focus();
      return;
    }
    setError("");
    setBusy("phone");
    inputRef.current?.blur();
    schedule(() => onContinue("phone"), 700);
  };

  return (
    <div className="flex min-h-[100dvh] w-full flex-col bg-canvas">
      <div className="flex flex-1 items-center justify-center px-5 pb-2 pt-6 sm:px-6 sm:pb-4">
        <div className="w-full max-w-[392px]">
          <Logo className="h-11 w-11 sm:h-12 sm:w-12" />

          <h1 className="mt-5 text-[30px] font-extrabold leading-none tracking-[-0.035em] text-ink sm:text-[34px]">
            Welcome
          </h1>
          <p className="mt-2 text-[13.5px] font-medium leading-relaxed text-muted sm:text-sm">
            Sign in to continue
          </p>

          <div className="mt-5 rounded-[20px] border border-line bg-white p-4 shadow-card sm:p-5">
            <button
              type="button"
              onClick={handleGoogle}
              disabled={Boolean(busy)}
              className="group relative flex h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-line bg-white px-4 text-[13.5px] font-semibold text-ink shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.99] disabled:cursor-default disabled:opacity-70"
            >
              {busy === "google" ? (
                <Spinner className="text-royal" />
              ) : (
                <GoogleIcon className="h-[18px] w-[18px] shrink-0" />
              )}
              <span>{busy === "google" ? "Connecting…" : "Continue with Google"}</span>
            </button>

            <div className="my-[18px] flex items-center gap-3" aria-hidden="true">
              <span className="h-px flex-1 bg-line" />
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                or
              </span>
              <span className="h-px flex-1 bg-line" />
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <label
                htmlFor="phone"
                className="block text-[12px] font-semibold tracking-[-0.005em] text-ink [word-spacing:2px]"
              >
                Phone number
              </label>

              <div
                className={cn(
                  "mt-2 flex h-[52px] items-stretch overflow-visible rounded-xl border bg-white transition-all duration-200",
                  error
                    ? "border-red-300 ring-4 ring-red-500/10"
                    : "border-line focus-within:border-royal focus-within:ring-4 focus-within:ring-royal/10",
                )}
              >
                <div ref={pickerRef} className="relative flex shrink-0 items-stretch">
                  <button
                    ref={triggerRef}
                    type="button"
                    onClick={() => setPickerOpen((open) => !open)}
                    aria-haspopup="listbox"
                    aria-expanded={pickerOpen}
                    aria-label={`Country code: ${country.name} ${country.dial}`}
                    className="flex items-center gap-1.5 rounded-l-xl pl-3 pr-2 text-ink transition-colors hover:bg-canvas sm:pl-3.5"
                  >
                    <span className="rounded-[5px] bg-slate-100 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.06em] text-slate-500">
                      {country.code}
                    </span>
                    <span className="text-[13px] font-bold tabular-nums tracking-[-0.01em]">
                      {country.dial}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 text-slate-400 transition-transform duration-200",
                        pickerOpen && "rotate-180",
                      )}
                    />
                  </button>

                  {pickerOpen && (
                    <div
                      role="listbox"
                      aria-label="Select country code"
                      className="anim-pop absolute bottom-[calc(100%+8px)] left-0 z-30 max-h-[236px] w-[248px] overflow-y-auto rounded-2xl border border-line bg-white p-1.5 shadow-float hide-scrollbar"
                    >
                      {COUNTRIES.map((option) => {
                        const selected = option.code === country.code;
                        return (
                          <button
                            key={option.code}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onClick={() => {
                              setCountry(option);
                              setPickerOpen(false);
                              triggerRef.current?.focus();
                            }}
                            className={cn(
                              "flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors",
                              selected ? "bg-royal-soft" : "hover:bg-canvas",
                            )}
                          >
                            <span
                              className={cn(
                                "grid w-8 shrink-0 place-items-center rounded-[6px] py-1 text-[9px] font-extrabold uppercase tracking-[0.06em]",
                                selected
                                  ? "bg-white text-royal"
                                  : "bg-slate-100 text-slate-500",
                              )}
                            >
                              {option.code}
                            </span>
                            <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-ink">
                              {option.name}
                            </span>
                            <span className="shrink-0 text-[11.5px] font-semibold tabular-nums text-muted">
                              {option.dial}
                            </span>
                            {selected && <Check className="h-3.5 w-3.5 shrink-0 text-royal" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <span className="my-3 w-px shrink-0 bg-line" aria-hidden="true" />

                <input
                  ref={inputRef}
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  enterKeyHint="go"
                  placeholder={country.example}
                  value={phone}
                  onChange={(event) => handlePhoneInput(event.target.value)}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "phone-error" : undefined}
                  className="min-w-0 flex-1 rounded-r-xl bg-transparent px-3 text-[15px] font-medium tracking-[0.01em] text-ink outline-none placeholder:font-normal placeholder:text-slate-400"
                />
              </div>

              <div aria-live="polite" className={error ? "block" : "hidden"}>
                {error && (
                  <p
                    id="phone-error"
                    className="anim-fade-in mt-2 flex items-start gap-1.5 text-[11px] font-medium leading-snug text-red-500"
                  >
                    <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" />
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={Boolean(busy) || digits.length === 0}
                className={cn(
                  "group mt-3 flex h-[52px] w-full items-center justify-center gap-2 rounded-xl text-[13.5px] font-bold tracking-[-0.01em] text-white transition-all duration-200",
                  digits.length > 0 && !busy
                    ? "bg-royal shadow-[0_14px_28px_-14px_rgba(0,56,255,0.75)] hover:bg-royal-deep active:scale-[0.99]"
                    : "cursor-not-allowed bg-royal/35",
                )}
              >
                {busy === "phone" ? (
                  <>
                    <Spinner />
                    Signing in…
                  </>
                ) : (
                  <>
                    Continue
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 justify-center px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2">
        <button
          type="button"
          onClick={() => onContinue("guest")}
          disabled={Boolean(busy)}
          className="rounded-lg px-4 py-2 text-[12px] font-semibold tracking-[-0.005em] text-muted transition-colors hover:text-ink disabled:opacity-50"
        >
          Skip <span className="px-0.5 text-slate-300">/</span> Preview App
        </button>
      </div>
    </div>
  );
}

function Spinner({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent",
        className,
      )}
    />
  );
}
