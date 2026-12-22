import { useCallback, useState } from "react";
import { BottomNav, type TabKey } from "../components/BottomNav";
import { ReminderSheet } from "../components/ReminderSheet";
import { PushNotificationBanner } from "../components/PushNotificationBanner";
import {
  PLACEHOLDER_TITLES,
  displayName,
  greeting,
  type Access,
  type PlaceholderKey,
} from "../content/home";
import { SERMONS } from "../content/sermons";
import { INITIAL_SUBMISSIONS, type SubmissionRecord } from "../content/giving";
import { REVELATIONS, type Revelation } from "../content/revelations";
import { IDLE_BROADCAST, type LiveBroadcast } from "../content/liveBroadcast";
import {
  ANNOUNCEMENT_LIST,
  PROGRAMS,
  type DetailedAnnouncement,
  type ProgramSchedule,
} from "../content/fellowship";
import { HomeScreen } from "./HomeScreen";
import { PlaceholderView } from "./PlaceholderView";
import { RevelationList, RevelationReader } from "./RevelationsScreen";
import { SermonsScreen } from "./SermonsScreen";
import { GivingScreen } from "./GivingScreen";
import { MoreHubScreen, type MoreNavigationTarget } from "./MoreHubScreen";
import { ChurchFormsScreen, type FormTab } from "./ChurchFormsScreen";
import { ProgramOutlinesScreen } from "./ProgramOutlinesScreen";
import { PrayerDevotionsScreen } from "./PrayerDevotionsScreen";
import { AnnouncementsScreen } from "./AnnouncementsScreen";
import { AdminDashboardScreen } from "./AdminDashboardScreen";

const LIVE_VIDEO_ID = "ccw3gP2UIUA";
const DEFAULT_VIDEO_ID = SERMONS[0].id;

type AppShellProps = {
  access: Access;
};

type PushedPage =
  | { type: "placeholder"; key: PlaceholderKey }
  | { type: "revelations" }
  | { type: "revelation-reader"; index: number }
  | { type: "sermons"; initialVideoId: string }
  | { type: "giving" }
  | { type: "forms"; initialTab?: FormTab }
  | { type: "outlines" }
  | { type: "prayer" }
  | { type: "announcements" }
  | { type: "admin" };

export function AppShell({ access }: AppShellProps) {
  const [tab, setTab] = useState<TabKey>("home");
  const [stack, setStack] = useState<PushedPage[]>([]);
  const [remindersOpen, setRemindersOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [audioOn, setAudioOn] = useState(false);
  const [savedOfflineIds, setSavedOfflineIds] = useState<string[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>(INITIAL_SUBMISSIONS);

  // Dynamic shared data across user screens and admin portal
  const [revelations, setRevelations] = useState<Revelation[]>(REVELATIONS);
  const [announcements, setAnnouncements] = useState<DetailedAnnouncement[]>(ANNOUNCEMENT_LIST);
  const [programs] = useState<ProgramSchedule[]>(PROGRAMS);

  // Global broadcast state, driven by the Media Team OBS control and read by
  // the Home hero and Sermons channel so their LIVE badges stay in sync.
  const [broadcast, setBroadcast] = useState<LiveBroadcast>(IDLE_BROADCAST);
  const startBroadcast = useCallback(() => setBroadcast({ live: true, startedAt: Date.now() }), []);
  const stopBroadcast = useCallback(() => setBroadcast(IDLE_BROADCAST), []);

  // Push notification banner state
  const [pushAlertVisible, setPushAlertVisible] = useState(false);
  const [pushAlertData, setPushAlertData] = useState<{ title?: string; message?: string }>({});

  const currentPage = stack.at(-1);

  const openReminders = useCallback(() => {
    setRemindersOpen(true);
    setHasUnread(false);
  }, []);
  const closeReminders = useCallback(() => setRemindersOpen(false), []);

  const handleSaveOffline = useCallback((id: string) => {
    setSavedOfflineIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const handleRecordSubmission = useCallback((record: SubmissionRecord) => {
    setSubmissions((prev) => [record, ...prev]);
  }, []);

  const handleUpdateRevelation = useCallback((updated: Revelation) => {
    setRevelations((prev) =>
      prev.map((r) => (r.number === updated.number ? updated : r)),
    );
  }, []);

  const handleAddAnnouncement = useCallback((newAnn: DetailedAnnouncement) => {
    setAnnouncements((prev) => [newAnn, ...prev]);
  }, []);

  const triggerPushAlert = useCallback((title?: string, message?: string) => {
    setPushAlertData({ title, message });
    setPushAlertVisible(true);
  }, []);

  const goBack = () => setStack((pages) => pages.slice(0, -1));

  const handleMoreNavigate = (target: MoreNavigationTarget) => {
    if (target === "forms") {
      setStack((pages) => [...pages, { type: "forms" }]);
    } else if (target === "outlines") {
      setStack((pages) => [...pages, { type: "outlines" }]);
    } else if (target === "prayer") {
      setStack((pages) => [...pages, { type: "prayer" }]);
    } else if (target === "announcements") {
      setStack((pages) => [...pages, { type: "announcements" }]);
    } else if (target === "admin") {
      setStack((pages) => [...pages, { type: "admin" }]);
    }
  };

  const openPageFromHome = (key: PlaceholderKey) => {
    if (key === "revelations") {
      setStack([{ type: "revelations" }]);
    } else if (key === "sermons") {
      setStack([{ type: "sermons", initialVideoId: DEFAULT_VIDEO_ID }]);
    } else if (key === "live") {
      setStack([{ type: "sermons", initialVideoId: LIVE_VIDEO_ID }]);
    } else if (key === "giving") {
      setStack([{ type: "giving" }]);
    } else if (key === "forms") {
      setStack([{ type: "forms" }]);
    } else if (key === "announcements") {
      setStack([{ type: "announcements" }]);
    } else if (key === "notifications") {
      openReminders();
    } else if (key === "admin") {
      setStack([{ type: "admin" }]);
    } else {
      setStack([{ type: "placeholder", key }]);
    }
  };

  if (currentPage) {
    return (
      <div
        key={stack
          .map((page) =>
            page.type === "placeholder"
              ? `placeholder-${page.key}`
              : page.type === "revelation-reader"
                ? `reader-${page.index}`
                : page.type === "sermons"
                  ? `sermons-${page.initialVideoId}`
                  : page.type,
          )
          .join("-")}
        className="anim-push h-[100dvh] w-full bg-canvas"
      >
        {currentPage.type === "sermons" ? (
          <SermonsScreen
            onBack={goBack}
            initialVideoId={currentPage.initialVideoId}
            english={audioOn}
            onEnglishChange={setAudioOn}
            savedIds={savedOfflineIds}
            onSaveOffline={handleSaveOffline}
            isLive={broadcast.live}
          />
        ) : currentPage.type === "giving" ? (
          <GivingScreen
            onBack={goBack}
            submissions={submissions}
            onRecordSubmission={handleRecordSubmission}
          />
        ) : currentPage.type === "revelations" ? (
          <RevelationList
            items={revelations}
            onBack={goBack}
            onSelect={(index) =>
              setStack((pages) => [...pages, { type: "revelation-reader", index }])
            }
          />
        ) : currentPage.type === "revelation-reader" ? (
          <RevelationReader
            items={revelations}
            index={currentPage.index}
            onBack={goBack}
            onWatchRelated={() =>
              setStack((pages) => [
                ...pages,
                { type: "sermons", initialVideoId: DEFAULT_VIDEO_ID },
              ])
            }
          />
        ) : currentPage.type === "forms" ? (
          <ChurchFormsScreen
            initialTab={currentPage.initialTab}
            onBack={goBack}
          />
        ) : currentPage.type === "outlines" ? (
          <ProgramOutlinesScreen onBack={goBack} />
        ) : currentPage.type === "prayer" ? (
          <PrayerDevotionsScreen
            onBack={goBack}
            onTriggerPushAlert={() =>
              triggerPushAlert(
                "Time to Pray • Apostle Amofah",
                "Join the global prayer altar now",
              )
            }
          />
        ) : currentPage.type === "announcements" ? (
          <AnnouncementsScreen
            items={announcements}
            onBack={goBack}
            onNavigateAction={(route) => {
              if (route === "forms") {
                setStack((pages) => [...pages, { type: "forms", initialTab: "passover" }]);
              } else if (route === "giving") {
                setStack((pages) => [...pages, { type: "giving" }]);
              } else if (route === "prayer") {
                setStack((pages) => [...pages, { type: "prayer" }]);
              }
            }}
          />
        ) : currentPage.type === "admin" ? (
          <AdminDashboardScreen
            onBack={goBack}
            revelations={revelations}
            onUpdateRevelation={handleUpdateRevelation}
            announcements={announcements}
            onAddAnnouncement={handleAddAnnouncement}
            programs={programs}
            onBroadcastAlert={triggerPushAlert}
            live={broadcast}
            onStartBroadcast={startBroadcast}
            onStopBroadcast={stopBroadcast}
          />
        ) : (
          <PlaceholderView title={PLACEHOLDER_TITLES[currentPage.key]} onBack={goBack} />
        )}

        <PushNotificationBanner
          visible={pushAlertVisible}
          title={pushAlertData.title}
          message={pushAlertData.message}
          onDismiss={() => setPushAlertVisible(false)}
          onTap={() => {
            setPushAlertVisible(false);
            setStack((pages) => [...pages, { type: "prayer" }]);
          }}
        />
      </div>
    );
  }

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-canvas">
      <main key={tab} className="anim-fade-in relative min-h-0 flex-1">
        {tab === "home" ? (
          <HomeScreen
            name={displayName(access)}
            greetingText={greeting()}
            hasUnread={hasUnread}
            audioOn={audioOn}
            onToggleAudio={() => setAudioOn((on) => !on)}
            onOpenReminders={openReminders}
            onOpen={openPageFromHome}
            isLive={broadcast.live}
          />
        ) : tab === "sermons" ? (
          <SermonsScreen
            initialVideoId={DEFAULT_VIDEO_ID}
            english={audioOn}
            onEnglishChange={setAudioOn}
            savedIds={savedOfflineIds}
            onSaveOffline={handleSaveOffline}
            isLive={broadcast.live}
          />
        ) : tab === "giving" ? (
          <GivingScreen
            submissions={submissions}
            onRecordSubmission={handleRecordSubmission}
          />
        ) : (
          <MoreHubScreen onNavigate={handleMoreNavigate} />
        )}
      </main>

      <BottomNav active={tab} onChange={setTab} />

      <ReminderSheet
        open={remindersOpen}
        onClose={closeReminders}
        onOpenPrayerDevotions={() => setStack([{ type: "prayer" }])}
      />

      <PushNotificationBanner
        visible={pushAlertVisible}
        title={pushAlertData.title}
        message={pushAlertData.message}
        onDismiss={() => setPushAlertVisible(false)}
        onTap={() => {
          setPushAlertVisible(false);
          setStack([{ type: "prayer" }]);
        }}
      />
    </div>
  );
}
