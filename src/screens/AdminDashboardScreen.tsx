import { useState, type FormEvent } from "react";
import { ScreenHeader } from "../components/ScreenHeader";
import {
  BookOpen,
  Check,
  Close,
  Megaphone,
  Play,
  PrayingHands,
} from "../components/Icons";
import {
  CheckCircle,
  Coin,
  Edit3,
  FileSpreadsheet,
  Globe2,
  RefreshCw,
  Search,
  Seed,
  Send,
  Shield,
  UploadCloud,
  UserPlus,
  UsersGroup,
  Volume,
} from "../components/Icons.extra";
import {
  ADMIN_ROLES,
  INITIAL_BAPTISM,
  INITIAL_CONVERTS,
  INITIAL_DUBBING_QUEUE,
  INITIAL_PASSOVER,
  MOCK_MEMBER_DATABASE,
  type AdminRole,
  type BaptismSubmission,
  type ConvertSubmission,
  type DubbingQueueItem,
  type PassoverSubmission,
} from "../content/admin";
import { type Revelation } from "../content/revelations";
import { type LiveBroadcast } from "../content/liveBroadcast";
import {
  type AnnouncementCategory,
  type DetailedAnnouncement,
  type ProgramSchedule,
} from "../content/fellowship";
import { useScrollLock } from "../hooks/useScrollLock";
import { ObsBroadcastControl } from "./media/ObsBroadcastControl";
import { cn } from "../utils/cn";

type AdminDashboardScreenProps = {
  onBack: () => void;
  revelations: Revelation[];
  onUpdateRevelation: (updated: Revelation) => void;
  announcements: DetailedAnnouncement[];
  onAddAnnouncement: (announcement: DetailedAnnouncement) => void;
  programs: ProgramSchedule[];
  onBroadcastAlert: (title: string, message: string) => void;
  live: LiveBroadcast;
  onStartBroadcast: () => void;
  onStopBroadcast: () => void;
};

export function AdminDashboardScreen({
  onBack,
  revelations,
  onUpdateRevelation,
  announcements,
  onAddAnnouncement,
  programs,
  onBroadcastAlert,
  live,
  onStartBroadcast,
  onStopBroadcast,
}: AdminDashboardScreenProps) {
  const [role, setRole] = useState<AdminRole>("pastor");

  // Global Toast / Notice state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 4000);
  };

  // --- Head Pastor State ---
  const [alertText, setAlertText] = useState(
    "PUSH Altar: Midnight prayers for divine breakthrough & family covenants across 18 nations.",
  );
  const [editingRevelation, setEditingRevelation] = useState<Revelation | null>(null);

  // --- Media Team State ---
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState("12 mins ago");
  const [dubbingQueue, setDubbingQueue] = useState<DubbingQueueItem[]>(INITIAL_DUBBING_QUEUE);

  // Upload sermon simulation state
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadStepName, setUploadStepName] = useState("");

  // --- Finance Committee State ---
  const [financeCurrency, setFinanceCurrency] = useState<"GHS" | "USD" | "ALL">("GHS");
  const [memberSearchQuery, setMemberSearchQuery] = useState("");
  const [isExporting, setIsExporting] = useState(false);

  // --- Administration State ---
  const [inboxTab, setInboxTab] = useState<"converts" | "baptism" | "passover">("converts");
  const [converts, setConverts] = useState<ConvertSubmission[]>(INITIAL_CONVERTS);
  const [baptisms, setBaptisms] = useState<BaptismSubmission[]>(INITIAL_BAPTISM);
  const [passovers, setPassovers] = useState<PassoverSubmission[]>(INITIAL_PASSOVER);

  // Post announcement state
  const [showPostAnnouncementModal, setShowPostAnnouncementModal] = useState(false);
  const [annTitle, setAnnTitle] = useState("");
  const [annCategory, setAnnCategory] = useState<AnnouncementCategory>("General");
  const [annSummary, setAnnSummary] = useState("");

  useScrollLock(Boolean(editingRevelation) || showPostAnnouncementModal);

  // 1. Head Pastor Handlers
  const handleBroadcastAlert = () => {
    if (!alertText.trim()) return;
    onBroadcastAlert("Time to Pray • Apostle Amofah", alertText.trim());
    showToast("Global prayer alert dispatched to 4,820 member devices ✓");
  };

  const handleSaveRevelation = (e: FormEvent) => {
    e.preventDefault();
    if (!editingRevelation) return;
    onUpdateRevelation(editingRevelation);
    showToast(`${editingRevelation.title} saved & published live to app ✓`);
    setEditingRevelation(null);
  };

  // 2. Media Team Handlers
  const handleSyncYouTube = () => {
    if (isSyncing) return;
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setLastSyncTime("Just now");
      showToast("Synced 2 recent broadcasts from @ApostleLawrenceAmofahTv ✓");
    }, 1200);
  };

  const handleUploadSermon = (e: FormEvent) => {
    e.preventDefault();
    if (!uploadTitle.trim() || uploadProgress !== null) return;

    setUploadProgress(10);
    setUploadStepName("Uploading 1080p Master to YouTube...");

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev === null) return 10;
        const next = prev + 30;
        if (next === 40) {
          setUploadStepName("Generating 64kbps Diaspora Audio Package...");
        } else if (next === 70) {
          setUploadStepName("Packaging for data-free offline streaming...");
        } else if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setUploadProgress(null);
            setUploadStepName("");
            setDubbingQueue((q) => [
              {
                id: `upload-${Date.now()}`,
                title: uploadTitle.trim(),
                date: "Today",
                duration: "1:45:00",
                status: "ready",
              },
              ...q,
            ]);
            showToast(`Sermon "${uploadTitle.trim()}" published & packaged for diaspora ✓`);
            setUploadTitle("");
          }, 400);
          return 100;
        }
        return next;
      });
    }, 450);
  };

  const toggleDubbingStatus = (id: string) => {
    setDubbingQueue((queue) =>
      queue.map((item) => {
        if (item.id === id) {
          const nextStatus = item.status === "ready" ? "translating" : "ready";
          showToast(
            nextStatus === "ready"
              ? `Marked "${item.title.slice(0, 30)}..." as English Audio Ready ✓`
              : `Set "${item.title.slice(0, 30)}..." to Translating`,
          );
          return { ...item, status: nextStatus };
        }
        return item;
      }),
    );
  };

  // 3. Finance Committee Handlers
  const filteredMembers = MOCK_MEMBER_DATABASE.filter((m) => {
    if (!memberSearchQuery.trim()) return true;
    const q = memberSearchQuery.toLowerCase();
    return (
      m.memberId.toLowerCase().includes(q) ||
      m.fullName.toLowerCase().includes(q) ||
      m.branch.toLowerCase().includes(q)
    );
  });

  const handleExportFinanceReport = () => {
    if (isExporting) return;
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      showToast("Finance Committee Audit Report (Nov 2026) exported as CSV/PDF ✓");
    }, 1000);
  };

  // 4. Admin Handlers
  const toggleConvertStatus = (id: string) => {
    setConverts((list) =>
      list.map((c) => {
        if (c.id === id) {
          const next = c.status === "Followed Up ✓" ? "Pending Follow-up" : "Followed Up ✓";
          showToast(`Convert ${c.name} status updated to: ${next}`);
          return { ...c, status: next };
        }
        return c;
      }),
    );
  };

  const toggleBaptismStatus = (id: string) => {
    setBaptisms((list) =>
      list.map((b) => {
        if (b.id === id) {
          const next =
            b.status === "Approved for Immersion ✓" ? "Pending Interview" : "Approved for Immersion ✓";
          showToast(`Baptism candidate ${b.name}: ${next}`);
          return { ...b, status: next };
        }
        return b;
      }),
    );
  };

  const togglePassoverStatus = (id: string) => {
    setPassovers((list) =>
      list.map((p) => {
        if (p.id === id) {
          const next = p.status === "Pass Confirmed ✓" ? "Awaiting Check-in" : "Pass Confirmed ✓";
          showToast(`Passover Pass for ${p.name}: ${next}`);
          return { ...p, status: next };
        }
        return p;
      }),
    );
  };

  const handleCreateAnnouncement = (e: FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annSummary.trim()) return;

    const newAnn: DetailedAnnouncement = {
      id: `ann-${Date.now()}`,
      category: annCategory === "All" ? "General" : annCategory,
      title: annTitle.trim(),
      dateBadge: "Today",
      timeInfo: "Published by Church Administration",
      summary: annSummary.trim(),
      fullBody: [annSummary.trim(), "Official directive endorsed by Church Administration."],
    };

    onAddAnnouncement(newAnn);
    showToast(`Announcement "${annTitle.trim()}" published live to members ✓`);
    setShowPostAnnouncementModal(false);
    setAnnTitle("");
    setAnnSummary("");
  };

  const currentRole = ADMIN_ROLES.find((r) => r.id === role) ?? ADMIN_ROLES[0];

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-canvas">
      <ScreenHeader
        title="Leadership & Admin"
        subtitle="Worldwide Soul Winners Outreach"
        onBack={onBack}
      />

      {/* Role Switcher Pill Bar (For Easy Pitch Demo) */}
      <section className="shrink-0 border-b border-line/70 bg-canvas px-4 pb-2 pt-3 sm:px-5">
        <div className="mx-auto w-full max-w-[520px]">
          <div className="flex items-center justify-between pb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
              Select Committee View:
            </span>
            <span className="rounded-full bg-royal-soft px-2 py-0.5 text-[9px] font-extrabold text-royal">
              Pitch Demo
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Committee Roles"
            className="flex gap-1.5 overflow-x-auto pb-1 hide-scrollbar"
          >
            {ADMIN_ROLES.map((r) => {
              const active = role === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRole(r.id)}
                  className={cn(
                    "inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-[11.5px] font-bold transition-all active:scale-95",
                    active
                      ? "border-royal bg-royal text-white shadow-sm"
                      : "border-line bg-white text-muted hover:border-slate-300 hover:text-ink",
                  )}
                >
                  <span>{r.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Role Meta Subtitle */}
          <div className="mt-2 flex items-center justify-between gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-sm border border-line">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="shrink-0 rounded bg-royal-soft px-1.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-royal">
                  {currentRole.badge}
                </span>
                <p className="truncate text-[12px] font-bold text-ink">
                  {currentRole.title}
                </p>
              </div>
              <p className="mt-0.5 text-[10.5px] font-medium text-muted line-clamp-1">
                {currentRole.description}
              </p>
            </div>
            <span className="shrink-0 flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[8.5px] font-extrabold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live
            </span>
          </div>
        </div>
      </section>

      {/* Main Role Content Area */}
      <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-12 pt-4 hide-scrollbar sm:px-5 [scrollbar-gutter:stable]">
        <div className="mx-auto w-full max-w-[520px] space-y-5">
          {/* ========================================================= */}
          {/* VIEW 1: HEAD PASTOR (Apostle Paul Lawrence Amofah)        */}
          {/* ========================================================= */}
          {role === "pastor" && (
            <div className="anim-fade-in space-y-5">
              {/* 3 Clean KPI Cards */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-[20px] border border-line bg-white p-3 text-center shadow-sm">
                  <span className="grid h-8 w-8 mx-auto place-items-center rounded-xl bg-royal-soft text-royal">
                    <UsersGroup className="h-4 w-4" />
                  </span>
                  <p className="mt-2 text-[18px] font-extrabold tracking-[-0.03em] text-ink">
                    4,820
                  </p>
                  <p className="text-[10px] font-bold text-muted">Active Global</p>
                  <span className="mt-1 inline-block rounded-full bg-emerald-50 px-1.5 py-0.5 text-[8px] font-extrabold text-emerald-700">
                    +312 qtr
                  </span>
                </div>

                <div className="rounded-[20px] border border-line bg-white p-3 text-center shadow-sm">
                  <span className="grid h-8 w-8 mx-auto place-items-center rounded-xl bg-sky-50 text-skybrand">
                    <UserPlus className="h-4 w-4" />
                  </span>
                  <p className="mt-2 text-[18px] font-extrabold tracking-[-0.03em] text-ink">
                    142
                  </p>
                  <p className="text-[10px] font-bold text-muted">New Converts</p>
                  <span className="mt-1 inline-block rounded-full bg-sky-50 px-1.5 py-0.5 text-[8px] font-extrabold text-skybrand">
                    86% assigned
                  </span>
                </div>

                <div className="rounded-[20px] border border-line bg-white p-3 text-center shadow-sm">
                  <span className="grid h-8 w-8 mx-auto place-items-center rounded-xl bg-amber-50 text-amber-600">
                    <Globe2 className="h-4 w-4" />
                  </span>
                  <p className="mt-2 text-[18px] font-extrabold tracking-[-0.03em] text-ink">
                    18
                  </p>
                  <p className="text-[10px] font-bold text-muted">Countries</p>
                  <span className="mt-1 inline-block rounded-full bg-amber-50 px-1.5 py-0.5 text-[8px] font-extrabold text-amber-700">
                    Diaspora
                  </span>
                </div>
              </div>

              {/* 5 Revelations Editor Card */}
              <div className="rounded-[24px] border border-line bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-royal-soft text-royal">
                      <BookOpen className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                        5 Revelations Editor
                      </h3>
                      <p className="text-[11.5px] font-medium text-muted">
                        Live apostolic teaching notes in prototype
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-royal-soft px-2.5 py-1 text-[9.5px] font-extrabold text-royal">
                    5 of 5 Active
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  {revelations.map((rev) => (
                    <button
                      key={rev.number}
                      type="button"
                      onClick={() => setEditingRevelation({ ...rev })}
                      className="group flex w-full items-center justify-between gap-3 rounded-xl border border-line/80 bg-canvas p-3 text-left transition-colors hover:border-slate-300 hover:bg-white"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-[11px] font-extrabold text-royal border border-line">
                          {rev.number}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[12.5px] font-bold text-ink">
                            {rev.title}
                          </p>
                          <p className="truncate text-[10.5px] font-medium text-muted">
                            {rev.summary}
                          </p>
                        </div>
                      </div>
                      <span className="flex items-center gap-1 text-[11px] font-bold text-royal shrink-0">
                        <Edit3 className="h-3.5 w-3.5" />
                        Edit
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Send Global Prayer Alert Quick-Action Card */}
              <div className="rounded-[24px] border border-line bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                    <PrayingHands className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                      Send Global Prayer Alert
                    </h3>
                    <p className="text-[11.5px] font-medium text-muted">
                      Broadcast apostolic push reminder to all members
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="prayer-alert-input" className="block text-[11px] font-bold text-ink">
                    Alert Message / Prophetic Decree:
                  </label>
                  <textarea
                    id="prayer-alert-input"
                    rows={2}
                    value={alertText}
                    onChange={(e) => setAlertText(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-line bg-canvas p-3 text-[12.5px] font-medium text-ink outline-none focus:border-royal focus:ring-4 focus:ring-royal/10"
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {[
                      "PUSH Midnight Altar tonight",
                      "Consecration & Fasting reminder",
                      "Healing mantle prayer now",
                    ].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAlertText(`Apostle Amofah: ${preset}. Join our global prayer chain.`)}
                        className="rounded-lg border border-line bg-white px-2 py-1 text-[10px] font-semibold text-muted hover:border-slate-300 hover:text-ink"
                      >
                        + {preset}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleBroadcastAlert}
                    className="mt-4 flex h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-royal text-[13.5px] font-bold text-white shadow-[0_12px_24px_-12px_rgba(0,56,255,0.7)] transition-all hover:bg-royal-deep active:scale-95"
                  >
                    <Send className="h-4 w-4" />
                    Broadcast Global Prayer Alert
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* VIEW 2: MEDIA TEAM                                        */}
          {/* ========================================================= */}
          {role === "media" && (
            <div className="anim-fade-in space-y-5">
              {/* OBS Live Broadcast Control (Cloudflare / Mux Stream) */}
              <ObsBroadcastControl
                live={live}
                onStart={onStartBroadcast}
                onStop={onStopBroadcast}
                onToast={showToast}
              />

              {/* YouTube Sync & Archive Card */}
              <div className="rounded-[24px] border border-line bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-red-50 text-red-600">
                      <Play className="h-5 w-5 fill-current" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                        YouTube Sync & Archive
                      </h3>
                      <p className="text-[11.5px] font-medium text-muted">
                        Connected to @ApostleLawrenceAmofahTv
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-extrabold text-emerald-700">
                    <Check className="h-3 w-3" /> Live
                  </span>
                </div>

                <div className="mt-4 rounded-xl border border-line bg-canvas p-3.5 flex items-center justify-between">
                  <div>
                    <p className="text-[16px] font-extrabold tracking-[-0.02em] text-ink">
                      2,214 Videos Synced
                    </p>
                    <p className="text-[10.5px] font-medium text-muted">
                      Last synchronized: {lastSyncTime}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleSyncYouTube}
                    disabled={isSyncing}
                    className="flex h-9 items-center gap-1.5 rounded-xl border border-line bg-white px-3 text-[11.5px] font-bold text-ink shadow-sm transition-all hover:bg-slate-50 active:scale-95"
                  >
                    <RefreshCw className={cn("h-3.5 w-3.5 text-royal", isSyncing && "animate-spin")} />
                    {isSyncing ? "Syncing..." : "Sync Latest"}
                  </button>
                </div>
              </div>

              {/* Upload & Offline Packaging Card */}
              <div className="rounded-[24px] border border-line bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-skybrand">
                    <UploadCloud className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                      Upload & Offline Packaging
                    </h3>
                    <p className="text-[11.5px] font-medium text-muted">
                      Publish to YouTube & compress for members
                    </p>
                  </div>
                </div>

                <form onSubmit={handleUploadSermon} className="mt-4 space-y-3">
                  <div>
                    <label htmlFor="sermon-upload-title" className="block text-[11px] font-bold text-ink">
                      Sermon Title:
                    </label>
                    <input
                      id="sermon-upload-title"
                      type="text"
                      required
                      value={uploadTitle}
                      onChange={(e) => setUploadTitle(e.target.value)}
                      placeholder="e.g. WALKING IN REVELATION POWER || APOSTLE AMOFAH"
                      className="mt-1 h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-[13px] font-medium text-ink outline-none focus:border-royal focus:ring-4 focus:ring-royal/10"
                    />
                  </div>

                  {uploadProgress !== null && (
                    <div className="rounded-xl border border-royal/15 bg-royal-soft/40 p-3">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span className="text-royal">{uploadStepName}</span>
                        <span className="tabular-nums text-royal">{uploadProgress}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full bg-royal rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={uploadProgress !== null || !uploadTitle.trim()}
                    className="flex h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-royal text-[13.5px] font-bold text-white shadow-[0_12px_24px_-12px_rgba(0,56,255,0.7)] transition-all hover:bg-royal-deep active:scale-95 disabled:opacity-50"
                  >
                    <UploadCloud className="h-4 w-4" />
                    {uploadProgress !== null ? "Processing Package..." : "Publish & Package for Members"}
                  </button>
                </form>
              </div>

              {/* English Diaspora Dubbing Queue */}
              <div className="rounded-[24px] border border-line bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-royal-soft text-royal">
                      <Volume className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                        English Diaspora Dubbing Queue
                      </h3>
                      <p className="text-[11.5px] font-medium text-muted">
                        Translation track status for abroad members
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[9px] font-extrabold text-skybrand">
                    Active Queue
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {dubbingQueue.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-line bg-canvas p-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[12.5px] font-bold text-ink">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[10.5px] font-medium text-muted">
                          {item.date} • {item.duration}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleDubbingStatus(item.id)}
                        className={cn(
                          "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-extrabold transition-all active:scale-95",
                          item.status === "ready"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : item.status === "translating"
                            ? "bg-sky-50 text-skybrand border border-skybrand/30 animate-pulse"
                            : "bg-slate-100 text-slate-500",
                        )}
                      >
                        {item.status === "ready"
                          ? "English Ready ✓"
                          : item.status === "translating"
                          ? "Translating..."
                          : "Queued"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* VIEW 3: FINANCE COMMITTEE                                 */}
          {/* ========================================================= */}
          {role === "finance" && (
            <div className="anim-fade-in space-y-5">
              {/* Currency Mode Filter */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-bold text-ink">Collection Breakdown:</span>
                <div className="flex rounded-lg border border-line bg-white p-0.5">
                  {[
                    { id: "GHS", label: "Local (GHS ₵)" },
                    { id: "USD", label: "Diaspora ($/£)" },
                    { id: "ALL", label: "Combined" },
                  ].map((curr) => (
                    <button
                      key={curr.id}
                      type="button"
                      onClick={() => setFinanceCurrency(curr.id as "GHS" | "USD" | "ALL")}
                      className={cn(
                        "rounded-md px-2.5 py-1 text-[10.5px] font-bold transition-colors",
                        financeCurrency === curr.id
                          ? "bg-royal text-white shadow-xs"
                          : "text-muted hover:text-ink",
                      )}
                    >
                      {curr.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4 Category Breakdown Cards (2x2 Grid) */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[20px] border border-line bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-royal-soft text-royal">
                      <Coin className="h-5 w-5" />
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">Tithe</span>
                  </div>
                  <p className="mt-3 text-[18px] font-extrabold tracking-[-0.03em] text-ink">
                    {financeCurrency === "USD" ? "$18,400" : "₵142,500"}
                  </p>
                  <p className="mt-0.5 text-[10.5px] font-medium text-muted">
                    {financeCurrency === "GHS" ? "+$18.4K diaspora" : "₵142.5K local"}
                  </p>
                </div>

                <div className="rounded-[20px] border border-line bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-50 text-skybrand">
                      <Seed className="h-5 w-5" />
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">Offering</span>
                  </div>
                  <p className="mt-3 text-[18px] font-extrabold tracking-[-0.03em] text-ink">
                    {financeCurrency === "USD" ? "$9,150" : "₵68,200"}
                  </p>
                  <p className="mt-0.5 text-[10.5px] font-medium text-muted">
                    Seed & thanksgiving
                  </p>
                </div>

                <div className="rounded-[20px] border border-line bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                      <Shield className="h-5 w-5" />
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">Welfare</span>
                  </div>
                  <p className="mt-3 text-[18px] font-extrabold tracking-[-0.03em] text-ink">
                    {financeCurrency === "USD" ? "$4,800" : "₵34,100"}
                  </p>
                  <p className="mt-0.5 text-[10.5px] font-medium text-muted">
                    ₵50/mo support dues
                  </p>
                </div>

                <div className="rounded-[20px] border border-line bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-50 text-amber-600">
                      <FileSpreadsheet className="h-5 w-5" />
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">Church Dues</span>
                  </div>
                  <p className="mt-3 text-[18px] font-extrabold tracking-[-0.03em] text-ink">
                    {financeCurrency === "USD" ? "$6,900" : "₵52,800"}
                  </p>
                  <p className="mt-0.5 text-[10.5px] font-medium text-muted">
                    Annual / Harvest dues
                  </p>
                </div>
              </div>

              {/* Monthly Verified Total Banner */}
              <div className="rounded-[22px] border border-royal/15 bg-gradient-to-r from-royal via-[#0044FF] to-skybrand p-4 text-white shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/75">
                    Monthly Covenant Total (Nov 2026)
                  </p>
                  <p className="mt-1 text-[22px] font-extrabold tracking-[-0.03em]">
                    ₵398,600 <span className="text-[13px] font-medium text-white/80">($26,500 eqv)</span>
                  </p>
                </div>
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[9px] font-extrabold tracking-wide uppercase ring-1 ring-white/20">
                  Verified ✓
                </span>
              </div>

              {/* Verify Welfare & Dues Standing Member Lookup */}
              <div className="rounded-[24px] border border-line bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-royal-soft text-royal">
                    <Search className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                      Verify Welfare & Dues Standing
                    </h3>
                    <p className="text-[11.5px] font-medium text-muted">
                      Member covenant compliance lookup
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex h-11 items-center gap-2 rounded-xl border border-line bg-canvas px-3 focus-within:border-royal focus-within:ring-4 focus-within:ring-royal/10">
                    <Search className="h-4 w-4 text-slate-400" />
                    <input
                      type="search"
                      value={memberSearchQuery}
                      onChange={(e) => setMemberSearchQuery(e.target.value)}
                      placeholder="Search Member ID (e.g. WSWO-0419) or Name..."
                      className="w-full bg-transparent text-[13px] font-medium text-ink outline-none placeholder:text-slate-400"
                    />
                    {memberSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setMemberSearchQuery("")}
                        className="text-slate-400 hover:text-ink text-xs font-bold"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  <div className="mt-3 space-y-2.5">
                    {filteredMembers.map((m) => (
                      <div
                        key={m.memberId}
                        className="rounded-2xl border border-line bg-canvas/70 p-3.5 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="font-extrabold text-[13.5px] text-ink truncate">
                              {m.fullName}
                            </span>
                            <span className="shrink-0 font-mono text-[10.5px] font-bold text-royal bg-royal-soft px-1.5 py-0.5 rounded whitespace-nowrap">
                              {m.memberId}
                            </span>
                          </div>
                          <span
                            className={cn(
                              "shrink-0 rounded-full px-2 py-0.5 text-[9px] font-extrabold whitespace-nowrap",
                              m.status.includes("Good")
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-700",
                            )}
                          >
                            {m.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-line/60">
                          <div>
                            <span className="text-muted">Branch: </span>
                            <span className="font-bold text-ink">{m.branch}</span>
                          </div>
                          <div>
                            <span className="text-muted">Welfare: </span>
                            <span className="font-bold text-ink">{m.welfareStanding}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Export Committee Report Button */}
                <button
                  type="button"
                  onClick={handleExportFinanceReport}
                  disabled={isExporting}
                  className="mt-5 flex h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-line bg-white text-[13px] font-bold text-ink shadow-xs transition-colors hover:bg-slate-50 active:scale-95"
                >
                  <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
                  {isExporting ? "Generating Spreadsheet Report..." : "Export Committee Report (CSV / PDF)"}
                </button>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* VIEW 4: ADMINISTRATION COMMITTEE                          */}
          {/* ========================================================= */}
          {role === "admin" && (
            <div className="anim-fade-in space-y-5">
              {/* Form Submissions Inbox */}
              <div className="rounded-[24px] border border-line bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                      Form Submissions Inbox
                    </h3>
                    <p className="text-[11.5px] font-medium text-muted">
                      Member follow-ups & sacred ordinances
                    </p>
                  </div>
                  <span className="rounded-full bg-royal-soft px-2 py-0.5 text-[9.5px] font-extrabold text-royal">
                    395 Total
                  </span>
                </div>

                {/* Inbox Sub-Tabs */}
                <div className="mt-3.5 flex rounded-xl border border-line bg-canvas p-1">
                  {[
                    { id: "converts", label: `Converts (${converts.length})` },
                    { id: "baptism", label: `Baptism (${baptisms.length})` },
                    { id: "passover", label: `Passover (${passovers.length})` },
                  ].map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setInboxTab(sub.id as "converts" | "baptism" | "passover")}
                      className={cn(
                        "flex-1 h-8 rounded-lg text-[11px] font-bold transition-all",
                        inboxTab === sub.id
                          ? "bg-white text-royal shadow-xs"
                          : "text-muted hover:text-ink",
                      )}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>

                {/* Submissions List */}
                <div className="mt-3.5 space-y-3">
                  {inboxTab === "converts" &&
                    converts.map((c) => (
                      <div
                        key={c.id}
                        className="rounded-2xl border border-line bg-white p-3.5 space-y-2.5 shadow-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-extrabold text-[13.5px] text-ink">{c.name}</p>
                            <p className="text-[11px] font-medium text-muted">
                              {c.phone} • {c.branch}
                            </p>
                          </div>
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[9px] font-extrabold",
                              c.status === "Followed Up ✓"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-700",
                            )}
                          >
                            {c.status}
                          </span>
                        </div>

                        {c.prayerRequest && (
                          <p className="rounded-lg bg-canvas p-2 text-[11px] font-medium italic text-slate-600">
                            &quot;{c.prayerRequest}&quot;
                          </p>
                        )}

                        <div className="flex items-center justify-between pt-1 border-t border-line/60">
                          <span className="text-[10px] font-semibold text-muted">
                            Decided: {c.date}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleConvertStatus(c.id)}
                            className={cn(
                              "h-7 rounded-lg px-2.5 text-[10.5px] font-bold transition-colors",
                              c.status === "Followed Up ✓"
                                ? "border border-line bg-canvas text-slate-600 hover:bg-slate-100"
                                : "bg-royal text-white hover:bg-royal-deep",
                            )}
                          >
                            {c.status === "Followed Up ✓" ? "Mark Pending" : "Approve / Follow Up ✓"}
                          </button>
                        </div>
                      </div>
                    ))}

                  {inboxTab === "baptism" &&
                    baptisms.map((b) => (
                      <div
                        key={b.id}
                        className="rounded-2xl border border-line bg-white p-3.5 space-y-2.5 shadow-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-extrabold text-[13.5px] text-ink">{b.name}</p>
                            <p className="text-[11px] font-medium text-muted">
                              {b.phone} • {b.branch}
                            </p>
                          </div>
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[9px] font-extrabold",
                              b.status === "Approved for Immersion ✓"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-sky-50 text-skybrand",
                            )}
                          >
                            {b.status}
                          </span>
                        </div>

                        {b.testimony && (
                          <p className="rounded-lg bg-canvas p-2 text-[11px] font-medium italic text-slate-600">
                            &quot;{b.testimony}&quot;
                          </p>
                        )}

                        <div className="flex items-center justify-end pt-1 border-t border-line/60">
                          <button
                            type="button"
                            onClick={() => toggleBaptismStatus(b.id)}
                            className="h-7 rounded-lg bg-royal px-2.5 text-[10.5px] font-bold text-white hover:bg-royal-deep transition-colors"
                          >
                            {b.status === "Approved for Immersion ✓" ? "Reopen Candidate" : "Approve Candidate ✓"}
                          </button>
                        </div>
                      </div>
                    ))}

                  {inboxTab === "passover" &&
                    passovers.map((p) => (
                      <div
                        key={p.id}
                        className="rounded-2xl border border-line bg-white p-3.5 space-y-2 shadow-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-extrabold text-[13.5px] text-ink">{p.name}</p>
                            <p className="text-[11px] font-medium text-muted">
                              Contact: {p.contact} • {p.branch}
                            </p>
                          </div>
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-extrabold text-emerald-700">
                            {p.status}
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-1 border-t border-line/60">
                          <span className="text-[11px] font-bold text-royal">
                            Household Count: {p.count}
                          </span>
                          <button
                            type="button"
                            onClick={() => togglePassoverStatus(p.id)}
                            className="h-7 rounded-lg border border-line bg-canvas px-2.5 text-[10.5px] font-bold text-slate-700 hover:bg-slate-100"
                          >
                            Toggle Pass Status
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Announcements & Program Outlines Manager */}
              <div className="rounded-[24px] border border-line bg-white p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-50 text-amber-600">
                      <Megaphone className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                        Announcements & Outlines
                      </h3>
                      <p className="text-[11.5px] font-medium text-muted">
                        Post bulletins & review orders of service
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowPostAnnouncementModal(true)}
                    className="flex h-8 items-center gap-1 rounded-xl bg-royal px-2.5 text-[11px] font-bold text-white shadow-xs hover:bg-royal-deep transition-all active:scale-95"
                  >
                    + Post Bulletin
                  </button>
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                    Recent Bulletins ({announcements.length}):
                  </p>
                  {announcements.slice(0, 3).map((a) => (
                    <div
                      key={a.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas p-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[12.5px] font-bold text-ink">{a.title}</p>
                        <p className="text-[10px] font-medium text-muted">
                          {a.category} • {a.dateBadge}
                        </p>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[8.5px] font-extrabold text-emerald-700 shrink-0">
                        Published Live
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-line/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                      Service Program Outlines ({programs.length}):
                    </p>
                    <span className="text-[10px] font-bold text-emerald-600">Active in App</span>
                  </div>
                  {programs.slice(0, 3).map((prog) => (
                    <div
                      key={prog.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas p-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[12px] font-bold text-ink">{prog.title}</p>
                        <p className="text-[10px] font-medium text-muted">{prog.timeRange}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => showToast(`Program outline for "${prog.title}" verified & live ✓`)}
                        className="rounded-lg bg-white border border-line px-2 py-1 text-[10px] font-bold text-royal hover:bg-royal-soft active:scale-95"
                      >
                        Verify ✓
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Global Interactive Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 inset-x-4 z-50 flex justify-center pointer-events-none">
          <div className="anim-toast pointer-events-auto flex items-center gap-2.5 rounded-2xl bg-ink px-4 py-3 text-white shadow-2xl border border-white/10 max-w-[420px] w-full">
            <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
            <p className="text-[12px] font-semibold leading-snug flex-1 truncate">
              {toastMessage}
            </p>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="text-white/60 hover:text-white"
            >
              <Close className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Revelation Editor Modal */}
      {editingRevelation && (
        <div className="modal-layer fixed inset-0 z-50 flex items-center justify-center px-4">
          <button
            type="button"
            onClick={() => setEditingRevelation(null)}
            aria-label="Close editor"
            className="anim-backdrop absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            className="anim-modal relative max-h-[92dvh] w-full max-w-[460px] overflow-y-auto overscroll-contain rounded-[26px] bg-white p-5 shadow-2xl hide-scrollbar"
          >
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-royal-soft font-mono text-[12px] font-extrabold text-royal">
                  {editingRevelation.number}
                </span>
                <div>
                  <h3 className="text-[15px] font-extrabold text-ink">
                    Edit Revelation {editingRevelation.number}
                  </h3>
                  <p className="text-[10.5px] font-medium text-muted">
                    Updates live in the user reader immediately
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingRevelation(null)}
                className="grid h-8 w-8 place-items-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-ink"
              >
                <Close className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveRevelation} className="mt-4 space-y-3.5 text-left">
              <div>
                <label className="block text-[11px] font-bold text-ink">Title:</label>
                <input
                  type="text"
                  required
                  value={editingRevelation.title}
                  onChange={(e) =>
                    setEditingRevelation({ ...editingRevelation, title: e.target.value })
                  }
                  className="mt-1 h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-[13px] font-bold text-ink outline-none focus:border-royal focus:ring-4 focus:ring-royal/10"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-ink">Summary (1-line):</label>
                <input
                  type="text"
                  required
                  value={editingRevelation.summary}
                  onChange={(e) =>
                    setEditingRevelation({ ...editingRevelation, summary: e.target.value })
                  }
                  className="mt-1 h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-[12.5px] font-medium text-ink outline-none focus:border-royal focus:ring-4 focus:ring-royal/10"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-ink">Scripture Reference:</label>
                <input
                  type="text"
                  required
                  value={editingRevelation.scripture}
                  onChange={(e) =>
                    setEditingRevelation({ ...editingRevelation, scripture: e.target.value })
                  }
                  className="mt-1 h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-[12.5px] font-medium text-ink outline-none focus:border-royal focus:ring-4 focus:ring-royal/10"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-ink">Primary Teaching Note:</label>
                <textarea
                  rows={3}
                  required
                  value={editingRevelation.notes[0]?.body ?? ""}
                  onChange={(e) => {
                    const nextNotes = [...editingRevelation.notes];
                    nextNotes[0] = {
                      heading: nextNotes[0]?.heading || "The revelation",
                      body: e.target.value,
                    };
                    setEditingRevelation({ ...editingRevelation, notes: nextNotes });
                  }}
                  className="mt-1 w-full rounded-xl border border-line bg-canvas p-3 text-[12.5px] font-medium text-ink outline-none focus:border-royal focus:ring-4 focus:ring-royal/10"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditingRevelation(null)}
                  className="h-11 flex-1 rounded-xl border border-line bg-canvas text-[13px] font-bold text-muted hover:text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-11 flex-1 rounded-xl bg-royal text-[13px] font-bold text-white shadow-sm hover:bg-royal-deep transition-colors"
                >
                  Save & Publish Live
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Post Announcement Modal */}
      {showPostAnnouncementModal && (
        <div className="modal-layer fixed inset-0 z-50 flex items-center justify-center px-4">
          <button
            type="button"
            onClick={() => setShowPostAnnouncementModal(false)}
            aria-label="Close modal"
            className="anim-backdrop absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            className="anim-modal relative max-h-[92dvh] w-full max-w-[460px] overflow-y-auto overscroll-contain rounded-[26px] bg-white p-5 shadow-2xl hide-scrollbar"
          >
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div>
                <h3 className="text-[15px] font-extrabold text-ink">Post Church Announcement</h3>
                <p className="text-[10.5px] font-medium text-muted">
                  Broadcasts immediately to member feeds
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPostAnnouncementModal(false)}
                className="grid h-8 w-8 place-items-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-ink"
              >
                <Close className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateAnnouncement} className="mt-4 space-y-3.5 text-left">
              <div>
                <label className="block text-[11px] font-bold text-ink">Announcement Title:</label>
                <input
                  type="text"
                  required
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="e.g. All-Night Deliverance Vigil This Friday"
                  className="mt-1 h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-[13px] font-bold text-ink outline-none focus:border-royal focus:ring-4 focus:ring-royal/10"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-ink">Category:</label>
                <select
                  value={annCategory}
                  onChange={(e) => setAnnCategory(e.target.value as AnnouncementCategory)}
                  className="mt-1 h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-[13px] font-semibold text-ink outline-none focus:border-royal focus:ring-4 focus:ring-royal/10"
                >
                  <option value="General">General</option>
                  <option value="Harvest">Harvest</option>
                  <option value="Youth & Evangelism">Youth & Evangelism</option>
                  <option value="Diaspora">Diaspora</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-ink">Summary / Notice:</label>
                <textarea
                  rows={3}
                  required
                  value={annSummary}
                  onChange={(e) => setAnnSummary(e.target.value)}
                  placeholder="Detailed notice for congregation and diaspora fellowship..."
                  className="mt-1 w-full rounded-xl border border-line bg-canvas p-3 text-[12.5px] font-medium text-ink outline-none focus:border-royal focus:ring-4 focus:ring-royal/10"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowPostAnnouncementModal(false)}
                  className="h-11 flex-1 rounded-xl border border-line bg-canvas text-[13px] font-bold text-muted hover:text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-11 flex-1 rounded-xl bg-royal text-[13px] font-bold text-white shadow-sm hover:bg-royal-deep transition-colors"
                >
                  Publish Bulletin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
