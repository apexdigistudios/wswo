import { useState, type FormEvent } from "react";
import { ScreenHeader } from "../components/ScreenHeader";
import { useScrollLock } from "../hooks/useScrollLock";
import { Close, Sparkles } from "../components/Icons";
import {
  CheckCircle,
  Droplets,
  MapPin,
  UserPlus,
  UsersGroup,
} from "../components/Icons.extra";
import { CHURCH_BRANCHES } from "../content/fellowship";
import { cn } from "../utils/cn";

export type FormTab = "convert" | "baptism" | "passover";

type ChurchFormsScreenProps = {
  initialTab?: FormTab;
  onBack: () => void;
};

type ConfirmationState = {
  title: string;
  subtitle: string;
  badge: string;
  details: { label: string; value: string }[];
  note: string;
};

export function ChurchFormsScreen({
  initialTab = "convert",
  onBack,
}: ChurchFormsScreenProps) {
  const [tab, setTab] = useState<FormTab>(initialTab);
  const [confirmation, setConfirmation] = useState<ConfirmationState | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useScrollLock(Boolean(confirmation));

  // New Convert Form fields
  const [convertName, setConvertName] = useState("");
  const [convertPhone, setConvertPhone] = useState("");
  const [convertBranch, setConvertBranch] = useState(CHURCH_BRANCHES[0]);
  const [convertDate, setConvertDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [convertPrayer, setConvertPrayer] = useState("");

  // Baptism Form fields
  const [baptismName, setBaptismName] = useState("");
  const [baptismPhone, setBaptismPhone] = useState("");
  const [baptismBranch, setBaptismBranch] = useState(CHURCH_BRANCHES[0]);
  const [baptismTestimony, setBaptismTestimony] = useState("");

  // Passover Form fields
  const [passoverName, setPassoverName] = useState("");
  const [passoverIdOrPhone, setPassoverIdOrPhone] = useState("");
  const [passoverHousehold, setPassoverHousehold] = useState("1");
  const [passoverBranch, setPassoverBranch] = useState(CHURCH_BRANCHES[0]);

  const handleConvertSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!convertName.trim() || !convertPhone.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setConfirmation({
        title: "Welcome to the Family ✓",
        subtitle:
          "Your decision for Christ has been registered with Worldwide Soul Winners Outreach.",
        badge: "New Convert Registered",
        details: [
          { label: "Full Name", value: convertName.trim() },
          { label: "Phone", value: convertPhone.trim() },
          { label: "Branch", value: convertBranch },
          { label: "Decision Date", value: convertDate },
        ],
        note: "Our pastoral follow-up team will call you within 24 hours to pray with you and welcome you.",
      });
      setConvertName("");
      setConvertPhone("");
      setConvertPrayer("");
    }, 650);
  };

  const handleBaptismSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!baptismName.trim() || !baptismPhone.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setConfirmation({
        title: "Registration Received ✓",
        subtitle:
          "You are scheduled for the next sacred water baptism class & immersion.",
        badge: "Baptism Candidate",
        details: [
          { label: "Full Name", value: baptismName.trim() },
          { label: "Phone", value: baptismPhone.trim() },
          { label: "Immersion Branch", value: baptismBranch },
        ],
        note: "Please bring white garments on your scheduled baptism Sunday. You will receive an SMS reminder.",
      });
      setBaptismName("");
      setBaptismPhone("");
      setBaptismTestimony("");
    }, 650);
  };

  const handlePassoverSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!passoverName.trim() || !passoverIdOrPhone.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setConfirmation({
        title: "Passover Pass Confirmed ✓",
        subtitle:
          "Your household attendance for the annual Passover Service has been reserved.",
        badge: "Passover Vigil Pass",
        details: [
          { label: "Household Head", value: passoverName.trim() },
          { label: "Member ID / Phone", value: passoverIdOrPhone.trim() },
          { label: "Household Count", value: `${passoverHousehold} Person(s)` },
          { label: "Designated Branch", value: passoverBranch },
        ],
        note: "Show this confirmation pass at the church sanctuary entrance to receive your holy communion pack.",
      });
      setPassoverName("");
      setPassoverIdOrPhone("");
      setPassoverHousehold("1");
    }, 650);
  };

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-canvas">
      <ScreenHeader
        title="Church Forms"
        subtitle="New Converts, Baptism & Passover"
        onBack={onBack}
      />

      {/* Segmented Pill Switcher */}
      <section className="shrink-0 border-b border-line/70 bg-canvas px-4 pb-2 pt-3 sm:px-5">
        <div className="mx-auto w-full max-w-[520px]">
          <div
            role="tablist"
            aria-label="Church Forms"
            className="flex rounded-2xl border border-line bg-white p-1"
          >
            {[
              { id: "convert", label: "New Convert", icon: UserPlus },
              { id: "baptism", label: "Baptism", icon: Droplets },
              { id: "passover", label: "Passover", icon: UsersGroup },
            ].map((item) => {
              const active = tab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id as FormTab)}
                  className={cn(
                    "flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl text-[12px] font-bold tracking-[-0.01em] transition-all",
                    active
                      ? "bg-royal text-white shadow-sm"
                      : "text-muted hover:text-ink",
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form Content Area */}
      <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-8 pt-4 hide-scrollbar sm:px-5">
        <div className="mx-auto w-full max-w-[520px]">
          {tab === "convert" && (
            <div className="anim-fade-in rounded-[24px] border border-line bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-royal-soft text-royal ring-1 ring-royal/10">
                  <UserPlus className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-[17px] font-extrabold tracking-[-0.02em] text-ink">
                    New Convert Intake
                  </h2>
                  <p className="text-[12px] font-medium text-muted">
                    Welcome to the kingdom of God!
                  </p>
                </div>
              </div>

              <form onSubmit={handleConvertSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="convert-name"
                    className="block text-[12px] font-bold text-ink"
                  >
                    Full Name <span className="text-royal">*</span>
                  </label>
                  <input
                    id="convert-name"
                    type="text"
                    required
                    value={convertName}
                    onChange={(e) => setConvertName(e.target.value)}
                    placeholder="e.g. Emmanuel Mensah"
                    className="mt-1.5 flex h-12 w-full rounded-xl border border-line bg-white px-3.5 text-[14px] font-medium text-ink outline-none transition-all placeholder:text-slate-400 focus:border-royal focus:ring-4 focus:ring-royal/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="convert-phone"
                    className="block text-[12px] font-bold text-ink"
                  >
                    Phone Number <span className="text-royal">*</span>
                  </label>
                  <input
                    id="convert-phone"
                    type="tel"
                    required
                    value={convertPhone}
                    onChange={(e) => setConvertPhone(e.target.value)}
                    placeholder="+233 24 123 4567"
                    className="mt-1.5 flex h-12 w-full rounded-xl border border-line bg-white px-3.5 text-[14px] font-medium text-ink outline-none transition-all placeholder:text-slate-400 focus:border-royal focus:ring-4 focus:ring-royal/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="convert-branch"
                    className="block text-[12px] font-bold text-ink"
                  >
                    Location / Nearest Branch
                  </label>
                  <div className="relative mt-1.5">
                    <select
                      id="convert-branch"
                      value={convertBranch}
                      onChange={(e) => setConvertBranch(e.target.value)}
                      className="flex h-12 w-full appearance-none rounded-xl border border-line bg-white pl-3.5 pr-10 text-[13px] font-semibold text-ink outline-none transition-all focus:border-royal focus:ring-4 focus:ring-royal/10"
                    >
                      {CHURCH_BRANCHES.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                    <MapPin className="pointer-events-none absolute right-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="convert-date"
                    className="block text-[12px] font-bold text-ink"
                  >
                    Date of Decision
                  </label>
                  <input
                    id="convert-date"
                    type="date"
                    value={convertDate}
                    onChange={(e) => setConvertDate(e.target.value)}
                    className="mt-1.5 flex h-12 w-full rounded-xl border border-line bg-white px-3.5 text-[13px] font-semibold text-ink outline-none transition-all focus:border-royal focus:ring-4 focus:ring-royal/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="convert-prayer"
                    className="block text-[12px] font-bold text-ink"
                  >
                    Prayer Request (Optional)
                  </label>
                  <textarea
                    id="convert-prayer"
                    rows={3}
                    value={convertPrayer}
                    onChange={(e) => setConvertPrayer(e.target.value)}
                    placeholder="Tell us what you would like Apostle Paul Lawrence Amofah and the church to pray with you for..."
                    className="mt-1.5 flex w-full rounded-xl border border-line bg-white p-3.5 text-[13px] font-medium text-ink outline-none transition-all placeholder:text-slate-400 focus:border-royal focus:ring-4 focus:ring-royal/10"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-royal text-[14px] font-bold tracking-[-0.01em] text-white shadow-[0_14px_28px_-14px_rgba(0,56,255,0.75)] transition-colors hover:bg-royal-deep active:scale-[0.99] disabled:opacity-60"
                >
                  {submitting ? "Submitting Record..." : "Submit Record"}
                </button>
              </form>
            </div>
          )}

          {tab === "baptism" && (
            <div className="anim-fade-in rounded-[24px] border border-line bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sky-50 text-skybrand ring-1 ring-skybrand/10">
                  <Droplets className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-[17px] font-extrabold tracking-[-0.02em] text-ink">
                    Water Baptism Registration
                  </h2>
                  <p className="text-[12px] font-medium text-muted">
                    Take the public step of identification with Christ
                  </p>
                </div>
              </div>

              <form onSubmit={handleBaptismSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="baptism-name"
                    className="block text-[12px] font-bold text-ink"
                  >
                    Full Name <span className="text-royal">*</span>
                  </label>
                  <input
                    id="baptism-name"
                    type="text"
                    required
                    value={baptismName}
                    onChange={(e) => setBaptismName(e.target.value)}
                    placeholder="e.g. Grace Osei"
                    className="mt-1.5 flex h-12 w-full rounded-xl border border-line bg-white px-3.5 text-[14px] font-medium text-ink outline-none transition-all placeholder:text-slate-400 focus:border-royal focus:ring-4 focus:ring-royal/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="baptism-phone"
                    className="block text-[12px] font-bold text-ink"
                  >
                    Phone Number <span className="text-royal">*</span>
                  </label>
                  <input
                    id="baptism-phone"
                    type="tel"
                    required
                    value={baptismPhone}
                    onChange={(e) => setBaptismPhone(e.target.value)}
                    placeholder="+233 50 123 4567"
                    className="mt-1.5 flex h-12 w-full rounded-xl border border-line bg-white px-3.5 text-[14px] font-medium text-ink outline-none transition-all placeholder:text-slate-400 focus:border-royal focus:ring-4 focus:ring-royal/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="baptism-branch"
                    className="block text-[12px] font-bold text-ink"
                  >
                    Preferred Branch
                  </label>
                  <div className="relative mt-1.5">
                    <select
                      id="baptism-branch"
                      value={baptismBranch}
                      onChange={(e) => setBaptismBranch(e.target.value)}
                      className="flex h-12 w-full appearance-none rounded-xl border border-line bg-white pl-3.5 pr-10 text-[13px] font-semibold text-ink outline-none transition-all focus:border-royal focus:ring-4 focus:ring-royal/10"
                    >
                      {CHURCH_BRANCHES.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                    <MapPin className="pointer-events-none absolute right-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="baptism-testimony"
                    className="block text-[12px] font-bold text-ink"
                  >
                    Brief Testimony / Notes (Optional)
                  </label>
                  <textarea
                    id="baptism-testimony"
                    rows={3}
                    value={baptismTestimony}
                    onChange={(e) => setBaptismTestimony(e.target.value)}
                    placeholder="Share when you accepted the Lord or any prior baptism history..."
                    className="mt-1.5 flex w-full rounded-xl border border-line bg-white p-3.5 text-[13px] font-medium text-ink outline-none transition-all placeholder:text-slate-400 focus:border-royal focus:ring-4 focus:ring-royal/10"
                  />
                </div>

                <div className="rounded-xl border border-skybrand/20 bg-sky-50/70 p-3 text-[11.5px] font-medium leading-relaxed text-sky-900">
                  Baptism takes place by full immersion in water following the biblical
                  pattern preached by Apostle Paul Lawrence Amofah.
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-royal text-[14px] font-bold tracking-[-0.01em] text-white shadow-[0_14px_28px_-14px_rgba(0,56,255,0.75)] transition-colors hover:bg-royal-deep active:scale-[0.99] disabled:opacity-60"
                >
                  {submitting ? "Registering Candidate..." : "Register for Baptism"}
                </button>
              </form>
            </div>
          )}

          {tab === "passover" && (
            <div className="anim-fade-in rounded-[24px] border border-line bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-50 text-amber-600 ring-1 ring-amber-600/10">
                  <UsersGroup className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-[17px] font-extrabold tracking-[-0.02em] text-ink">
                    Passover Service Reservation
                  </h2>
                  <p className="text-[12px] font-medium text-muted">
                    Reserve communion pass for your household
                  </p>
                </div>
              </div>

              <form onSubmit={handlePassoverSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="passover-name"
                    className="block text-[12px] font-bold text-ink"
                  >
                    Full Name (Household Representative) <span className="text-royal">*</span>
                  </label>
                  <input
                    id="passover-name"
                    type="text"
                    required
                    value={passoverName}
                    onChange={(e) => setPassoverName(e.target.value)}
                    placeholder="e.g. Samuel & Sarah Adjei"
                    className="mt-1.5 flex h-12 w-full rounded-xl border border-line bg-white px-3.5 text-[14px] font-medium text-ink outline-none transition-all placeholder:text-slate-400 focus:border-royal focus:ring-4 focus:ring-royal/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="passover-contact"
                    className="block text-[12px] font-bold text-ink"
                  >
                    Member ID or Phone Number <span className="text-royal">*</span>
                  </label>
                  <input
                    id="passover-contact"
                    type="text"
                    required
                    value={passoverIdOrPhone}
                    onChange={(e) => setPassoverIdOrPhone(e.target.value)}
                    placeholder="e.g. WSWO-0419 or +233 24 555 1234"
                    className="mt-1.5 flex h-12 w-full rounded-xl border border-line bg-white px-3.5 text-[14px] font-medium text-ink outline-none transition-all placeholder:text-slate-400 focus:border-royal focus:ring-4 focus:ring-royal/10"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="passover-count"
                      className="block text-[12px] font-bold text-ink"
                    >
                      Household Count
                    </label>
                    <select
                      id="passover-count"
                      value={passoverHousehold}
                      onChange={(e) => setPassoverHousehold(e.target.value)}
                      className="mt-1.5 flex h-12 w-full appearance-none rounded-xl border border-line bg-white px-3.5 text-[13px] font-semibold text-ink outline-none transition-all focus:border-royal focus:ring-4 focus:ring-royal/10"
                    >
                      {[1, 2, 3, 4, 5, 6, "7+"].map((num) => (
                        <option key={num} value={num}>
                          {num} Person(s)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="passover-branch"
                      className="block text-[12px] font-bold text-ink"
                    >
                      Branch
                    </label>
                    <div className="relative mt-1.5">
                      <select
                        id="passover-branch"
                        value={passoverBranch}
                        onChange={(e) => setPassoverBranch(e.target.value)}
                        className="flex h-12 w-full appearance-none rounded-xl border border-line bg-white pl-3.5 pr-8 text-[13px] font-semibold text-ink outline-none transition-all focus:border-royal focus:ring-4 focus:ring-royal/10"
                      >
                        {CHURCH_BRANCHES.map((b) => (
                          <option key={b} value={b}>
                            {b.split(" ")[0]}
                          </option>
                        ))}
                      </select>
                      <MapPin className="pointer-events-none absolute right-2.5 top-3.5 h-4 w-4 text-slate-400" />
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 text-[11.5px] font-medium leading-relaxed text-amber-900">
                  Annual Passover vigil includes family feet washing, covenant communion,
                  and deliverance prayers led by Apostle Paul Lawrence Amofah.
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-royal text-[14px] font-bold tracking-[-0.01em] text-white shadow-[0_14px_28px_-14px_rgba(0,56,255,0.75)] transition-colors hover:bg-royal-deep active:scale-[0.99] disabled:opacity-60"
                >
                  {submitting ? "Confirming Attendance..." : "Confirm Attendance"}
                </button>
              </form>
            </div>
          )}
        </div>
      </main>

      {/* Confirmation Modal Card */}
      {confirmation && (
        <div className="modal-layer fixed inset-0 z-50 flex items-center justify-center px-5">
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            aria-label="Close modal"
            className="anim-backdrop absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            className="anim-modal relative max-h-[90dvh] w-full max-w-[370px] overflow-y-auto overscroll-contain rounded-[26px] bg-white p-6 text-center shadow-[0_30px_70px_-30px_rgba(15,23,42,0.5)] hide-scrollbar"
          >
            <button
              type="button"
              onClick={() => setConfirmation(null)}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-ink"
            >
              <Close className="h-4 w-4" />
            </button>

            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle className="h-7 w-7" />
            </span>

            <span className="mt-4 inline-block rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-emerald-700">
              {confirmation.badge}
            </span>

            <h2 className="mt-2 text-[19px] font-extrabold tracking-[-0.025em] text-ink">
              {confirmation.title}
            </h2>
            <p className="mt-1 text-[12px] font-medium text-muted">
              {confirmation.subtitle}
            </p>

            <dl className="mt-4 space-y-2 rounded-2xl border border-line bg-canvas p-3.5 text-left text-[12px]">
              {confirmation.details.map((d) => (
                <div key={d.label} className="flex justify-between gap-3">
                  <dt className="font-medium text-muted">{d.label}</dt>
                  <dd className="font-bold text-ink text-right truncate">{d.value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-3 text-[11px] font-medium leading-relaxed text-muted">
              {confirmation.note}
            </p>

            <button
              type="button"
              onClick={() => setConfirmation(null)}
              className="mt-5 flex h-[48px] w-full items-center justify-center gap-1.5 rounded-xl bg-royal text-[13.5px] font-bold text-white shadow-[0_12px_24px_-12px_rgba(0,56,255,0.7)] transition-colors hover:bg-royal-deep active:scale-[0.99]"
            >
              <Sparkles className="h-4 w-4" />
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
