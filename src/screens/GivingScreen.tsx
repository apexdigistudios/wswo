import { useEffect, useRef, useState } from "react";
import { ScreenHeader } from "../components/ScreenHeader";
import { useScrollLock } from "../hooks/useScrollLock";
import { Check } from "../components/Icons";
import {
  CheckCircle,
  Coin,
  Lock,
  Receipt as ReceiptIcon,
  Seed,
  Shield,
} from "../components/Icons.extra";
import {
  CURRENCIES,
  GIVING_CATEGORIES,
  MEMBER_ID,
  PAYMENT_METHODS,
  type Currency,
  type GivingCategory,
  type SubmissionRecord,
} from "../content/giving";
import { cn } from "../utils/cn";

type GivingScreenProps = {
  onBack?: () => void;
  submissions: SubmissionRecord[];
  onRecordSubmission: (record: SubmissionRecord) => void;
};

/** Confirmation receipt intentionally omits any monetary amount for privacy. */
type ConfirmationData = {
  category: string;
  dateTime: string;
  reference: string;
  status: "Confirmed";
};

const categoryIcons = {
  coin: Coin,
  seed: Seed,
  shield: Shield,
  receipt: ReceiptIcon,
};

const cardTones: Record<GivingCategory["tone"], string> = {
  royal: "bg-royal-soft text-royal",
  sky: "bg-sky-50 text-skybrand",
  emerald: "bg-emerald-50 text-emerald-600",
  amber: "bg-amber-50 text-amber-600",
};

export function GivingScreen({
  onBack,
  submissions,
  onRecordSubmission,
}: GivingScreenProps) {
  const [currency, setCurrency] = useState<Currency>(CURRENCIES[0]);
  const [category, setCategory] = useState<GivingCategory | null>(null);
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("momo");
  const [processing, setProcessing] = useState(false);
  const [confirmation, setConfirmation] = useState<ConfirmationData | null>(null);
  const timers = useRef<number[]>([]);

  // Keep the page perfectly still while any giving dialog is open.
  useScrollLock(Boolean(category) || Boolean(confirmation));

  useEffect(() => {
    const store = timers.current;
    return () => store.forEach((timer) => window.clearTimeout(timer));
  }, []);

  useEffect(() => {
    if (!category && !confirmation) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (confirmation) setConfirmation(null);
        else if (!processing) setCategory(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [category, confirmation, processing]);

  const openGive = (item: GivingCategory) => {
    setCategory(item);
    setAmount("");
    setMethod(currency.code === "GHS" ? "momo" : "card");
  };

  const handleCurrencyChange = (next: Currency) => {
    setCurrency(next);
    if (next.code !== "GHS") {
      setMethod("card");
    } else if (method === "card") {
      setMethod("momo");
    }
  };

  const parsedAmount = Number(amount) || 0;
  const canSubmit = parsedAmount > 0 && !processing;

  const submitContribution = () => {
    if (!category || !canSubmit) return;

    const now = new Date();
    const dateTime = now.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
    const shortDate = now.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    const reference = `WSWO-${Math.floor(100000 + Math.random() * 900000)}`;
    const chosenCategory = category.title;

    setProcessing(true);
    timers.current.push(
      window.setTimeout(() => {
        onRecordSubmission({
          id: reference,
          category: chosenCategory,
          date: shortDate,
          status: "Sent ✓",
        });
        setConfirmation({
          category: chosenCategory,
          dateTime,
          reference,
          status: "Confirmed",
        });
        setProcessing(false);
        setCategory(null);
        setAmount("");
      }, 850),
    );
  };

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-canvas">
      <ScreenHeader
        title="Giving & Dues"
        subtitle="Private member contributions"
        onBack={onBack}
      />

      <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-8 pt-4 hide-scrollbar sm:px-5">
        <div className="mx-auto w-full max-w-[520px]">
          {/* Privacy-first Royal Blue header card — zero monetary balances */}
          <section
            aria-label="Member Giving and Welfare"
            className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-royal via-[#0A4EFF] to-skybrand p-5 text-white shadow-[0_22px_44px_-24px_rgba(0,56,255,0.8)]"
          >
            <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-white/10 blur-xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-[#001A99]/30 blur-2xl" />

            <div className="relative">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/75">
                    Worldwide Soul Winners
                  </p>
                  <h2 className="mt-1.5 text-[20px] font-extrabold leading-tight tracking-[-0.03em]">
                    Member Giving & Welfare
                  </h2>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[9.5px] font-extrabold tracking-[0.04em] ring-1 ring-white/25">
                  <Check className="h-3 w-3 shrink-0" />
                  Active Member
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-white/12 px-3.5 py-3 ring-1 ring-white/15">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/65">
                    Member ID
                  </p>
                  <p className="mt-0.5 text-[15px] font-extrabold tracking-[0.04em] tabular-nums">
                    {MEMBER_ID}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[10.5px] font-semibold text-white/90">
                  <Lock className="h-3 w-3 shrink-0" />
                  Amounts Private
                </div>
              </div>
            </div>
          </section>

          {/* 4 Category Cards (2x2 Grid) */}
          <h2 className="mt-6 text-[15px] font-bold tracking-[-0.02em] text-ink">
            Select category
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {GIVING_CATEGORIES.map((item) => {
              const Icon = categoryIcons[item.icon];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => openGive(item)}
                  className="flex min-h-[126px] flex-col rounded-[20px] border border-line bg-white p-4 text-left transition-all hover:border-slate-300 hover:shadow-card active:scale-[0.98]"
                >
                  <span
                    className={cn(
                      "grid h-10 w-10 place-items-center rounded-xl",
                      cardTones[item.tone],
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="mt-auto pt-3">
                    <span className="block text-[14px] font-bold tracking-[-0.02em] text-ink">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-[11.5px] font-medium leading-snug text-muted">
                      {item.subtitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Submission Log (strictly no monetary amounts) */}
          <div className="mt-7 flex items-center justify-between">
            <h2 className="text-[15px] font-bold tracking-[-0.02em] text-ink">
              Recent Submissions
            </h2>
            <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-muted">
              <Lock className="h-3 w-3" />
              Private log
            </span>
          </div>
          <ul
            aria-label="Recent Submissions"
            className="mt-3 overflow-hidden rounded-[20px] border border-line bg-white"
          >
            {submissions.map((record, index) => (
              <li key={record.id} className={cn(index > 0 && "border-t border-line")}>
                <div className="flex items-center gap-3 px-4 py-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-royal-soft text-royal">
                    <ReceiptIcon className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-bold tracking-[-0.015em] text-ink">
                      {record.category}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] font-medium text-muted">
                      {record.date}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[10.5px] font-bold text-emerald-700">
                    {record.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[10.5px] font-medium text-slate-400">
            <Lock className="h-3.5 w-3.5" />
            Personal giving figures are never displayed
          </p>
        </div>
      </main>

      {category && (
        <ContributionSheet
          category={category}
          currency={currency}
          onCurrencyChange={handleCurrencyChange}
          amount={amount}
          onAmountChange={(value) => setAmount(value.replace(/[^\d.]/g, "").slice(0, 9))}
          method={method}
          onMethodChange={setMethod}
          processing={processing}
          canSubmit={canSubmit}
          onClose={() => !processing && setCategory(null)}
          onSubmit={submitContribution}
        />
      )}

      {confirmation && (
        <ConfirmationModal
          confirmation={confirmation}
          onDone={() => setConfirmation(null)}
        />
      )}
    </div>
  );
}

type ContributionSheetProps = {
  category: GivingCategory;
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  amount: string;
  onAmountChange: (value: string) => void;
  method: string;
  onMethodChange: (value: string) => void;
  processing: boolean;
  canSubmit: boolean;
  onClose: () => void;
  onSubmit: () => void;
};

function ContributionSheet({
  category,
  currency,
  onCurrencyChange,
  amount,
  onAmountChange,
  method,
  onMethodChange,
  processing,
  canSubmit,
  onClose,
  onSubmit,
}: ContributionSheetProps) {
  const Icon = categoryIcons[category.icon];

  return (
    <div className="modal-layer fixed inset-0 z-40 flex items-end justify-center">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close contribution sheet"
        className="anim-backdrop absolute inset-0 bg-ink/35 backdrop-blur-[2px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="give-sheet-title"
        className="anim-sheet relative max-h-[92dvh] w-full max-w-[520px] overflow-y-auto rounded-t-[28px] bg-white px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-20px_50px_-20px_rgba(15,23,42,0.35)] hide-scrollbar"
      >
        <div className="mx-auto h-1 w-10 rounded-full bg-slate-200" aria-hidden="true" />

        <div className="mt-4 flex items-center gap-3">
          <span className={cn("grid h-11 w-11 place-items-center rounded-xl", cardTones[category.tone])}>
            <Icon className="h-[22px] w-[22px]" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="give-sheet-title" className="text-[16px] font-bold tracking-[-0.02em] text-ink">
              {category.title}
            </h2>
            <p className="mt-0.5 truncate text-[11.5px] font-medium text-muted">
              {category.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-canvas text-slate-500 hover:text-ink"
          >
            <span className="text-[18px] leading-none">×</span>
          </button>
        </div>

        {/* Currency Selector + Desired Amount Input */}
        <div className="mt-5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="give-amount" className="text-[12px] font-bold text-ink">
              Enter amount
            </label>
            <div
              role="group"
              aria-label="Currency"
              className="inline-flex rounded-lg border border-line bg-canvas p-0.5"
            >
              {CURRENCIES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onCurrencyChange(item)}
                  aria-pressed={currency.code === item.code}
                  className={cn(
                    "h-7 rounded-md px-2.5 text-[11px] font-bold transition-colors",
                    currency.code === item.code
                      ? "bg-white text-royal shadow-sm"
                      : "text-muted hover:text-ink",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2.5 flex h-[54px] items-center rounded-xl border border-line bg-white px-4 focus-within:border-royal focus-within:ring-4 focus-within:ring-royal/10">
            <span className="text-[18px] font-bold text-muted">{currency.symbol}</span>
            <input
              id="give-amount"
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={(event) => onAmountChange(event.target.value)}
              placeholder="0.00"
              className="ml-2 min-w-0 flex-1 bg-transparent text-[20px] font-extrabold tabular-nums tracking-[-0.02em] text-ink outline-none placeholder:text-slate-300"
            />
            <span className="shrink-0 text-[11px] font-bold text-muted">{currency.code}</span>
          </div>
          <p className="mt-1.5 text-[10.5px] font-medium text-muted">
            Your contribution amount stays private and won&apos;t appear in logs.
          </p>
        </div>

        {/* Payment Method */}
        <div className="mt-5">
          <p className="text-[12px] font-bold text-ink">Payment method</p>
          <div className="mt-2 space-y-2">
            {PAYMENT_METHODS.map((item) => {
              const selected = item.id === method;
              const recommended = currency.code !== "GHS" && item.id === "card";
              const brands = item.id === "momo"
                ? [{ src: "/icons/mtn-momo.png", label: "MTN MoMo" }]
                : item.id === "telecel"
                  ? [{ src: "/icons/telecel.png", label: "Telecel Cash" }]
                  : [
                    { src: "/icons/visa.svg", label: "Visa" },
                    { src: "/icons/mastercard.svg", label: "Mastercard" },
                  ];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onMethodChange(item.id)}
                  aria-pressed={selected}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors",
                    selected ? "border-royal bg-royal-soft/60" : "border-line bg-white hover:bg-slate-50",
                  )}
                >
                  <span className={cn(
                    "w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center overflow-hidden",
                    item.id === "momo" && "bg-[#FFCC00]",
                    item.id === "telecel" && "bg-[#E32526]",
                    item.id === "card" && "gap-0.5 bg-slate-50 border border-slate-200/80",
                  )}>
                    {brands.map((brand) => (
                      <span key={brand.label} className={cn(
                        "flex shrink-0 items-center justify-center",
                        item.id === "card" ? "h-5 w-5" : item.id === "momo" ? "h-10 w-10" : "h-9 w-9",
                      )}>
                        <img
                          src={brand.src}
                          alt={brand.label}
                          className={cn(
                            "object-contain",
                            item.id === "card"
                              ? "h-5 w-5"
                              : item.id === "momo"
                                ? "w-10 h-10"
                                : "w-9 h-9",
                            item.id === "telecel" && "brightness-0 invert",
                          )}
                          onError={(event) => {
                            const image = event.currentTarget;
                            image.hidden = true;
                            const fallback = image.nextElementSibling;
                            if (fallback instanceof HTMLElement) fallback.hidden = false;
                          }}
                        />
                        <span hidden className={cn(
                          "text-[9px] font-extrabold leading-tight",
                          item.id === "telecel" ? "text-white" : "text-slate-700",
                        )}>
                          {brand.label}
                        </span>
                      </span>
                    ))}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-bold text-ink">{item.name}</span>
                    <span className="mt-0.5 block truncate text-[10.5px] font-medium text-muted">
                      {item.detail}
                    </span>
                  </span>
                  {recommended && (
                    <span className="shrink-0 rounded-full bg-sky-50 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.06em] text-skybrand">
                      Abroad
                    </span>
                  )}
                  <span
                    className={cn(
                      "grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border-2",
                      selected ? "border-royal bg-royal text-white" : "border-slate-300",
                    )}
                  >
                    {selected && <Check className="h-2.5 w-2.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onSubmit}
          disabled={!canSubmit}
          className={cn(
            "mt-5 flex h-[52px] w-full items-center justify-center gap-2 rounded-xl text-[14px] font-bold tracking-[-0.01em] text-white transition-all active:scale-[0.99]",
            canSubmit
              ? "bg-royal shadow-[0_14px_28px_-14px_rgba(0,56,255,0.75)] hover:bg-royal-deep"
              : "cursor-not-allowed bg-royal/35",
          )}
        >
          {processing ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Sending…
            </>
          ) : (
            <>
              <Lock className="h-4 w-4" />
              Send Contribution
            </>
          )}
        </button>
        <p className="mt-2 text-center text-[10.5px] font-medium text-slate-400">
          Secure demo contribution · no real charge is made
        </p>
      </div>
    </div>
  );
}

function ConfirmationModal({
  confirmation,
  onDone,
}: {
  confirmation: ConfirmationData;
  onDone: () => void;
}) {
  return (
    <div className="modal-layer fixed inset-0 z-50 flex items-center justify-center px-5">
      <button
        type="button"
        onClick={onDone}
        aria-label="Close confirmation"
        className="anim-backdrop absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmation-title"
        className="anim-modal relative max-h-[90dvh] w-full max-w-[360px] overflow-y-auto overscroll-contain rounded-[26px] bg-white p-6 text-center shadow-[0_30px_70px_-30px_rgba(15,23,42,0.5)] hide-scrollbar"
      >
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle className="h-7 w-7" />
        </span>

        <h2
          id="confirmation-title"
          className="mt-4 text-[19px] font-extrabold tracking-[-0.025em] text-ink"
        >
          Contribution Sent ✓
        </h2>
        <p className="mt-1 text-[12px] font-medium text-muted">
          Thank you for your faithful support.
        </p>

        {/* Privacy-first confirmation: strictly ONLY Category, Date & Time, Reference ID, Status */}
        <dl className="mt-5 space-y-2.5 rounded-2xl border border-line bg-canvas p-4 text-left">
          <div className="flex items-start justify-between gap-3">
            <dt className="shrink-0 text-[11.5px] font-medium text-muted">Category</dt>
            <dd className="truncate text-right text-[11.5px] font-bold text-ink">
              {confirmation.category}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-3">
            <dt className="shrink-0 text-[11.5px] font-medium text-muted">Date & Time</dt>
            <dd className="truncate text-right text-[11.5px] font-bold text-ink">
              {confirmation.dateTime}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-3">
            <dt className="shrink-0 text-[11.5px] font-medium text-muted">Reference ID</dt>
            <dd className="truncate text-right text-[11.5px] font-bold tabular-nums text-ink">
              {confirmation.reference}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-line pt-2.5">
            <dt className="shrink-0 text-[11.5px] font-medium text-muted">Status</dt>
            <dd className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700">
              <Check className="h-3 w-3" />
              {confirmation.status}
            </dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={onDone}
          className="mt-5 flex h-[50px] w-full items-center justify-center rounded-xl bg-royal text-[14px] font-bold text-white shadow-[0_14px_28px_-14px_rgba(0,56,255,0.75)] transition-colors hover:bg-royal-deep active:scale-[0.99]"
        >
          Done
        </button>
      </div>
    </div>
  );
}
