import { useId, useRef, useState, type KeyboardEvent, type SyntheticEvent } from "react";
import { ArrowLeft, Bell, Check, Close, Headphones, VideoLibrary } from "../components/Icons";
import { Download, Languages, Radio, Search, Volume } from "../components/Icons.extra";
import { thumbnail } from "../content/sermons";
import { cn } from "../utils/cn";
import { ChannelPlayer } from "./media/ChannelPlayer";
import { SermonVideoPlayer } from "./media/SermonVideoPlayer";
import { SaveButton, SoundWave } from "./media/MediaControls";
import { useDemoDownloads } from "./media/useDemoDownloads";
import {
  BROADCASTS, CHANNEL_HANDLE, CHANNEL_NAME, CHANNEL_TABS, CHANNEL_URL,
  EDITION_BADGE, LIBRARY, RECORDINGS, UPLOADS_PLAYLIST, editionName, mp3Name, type ChannelRecording, type ChannelTab,
} from "./media/catalogue";
import "./media/media.css";

// ─────────────────────────────────────────────────────────────
// Featured local MP4 sermon (Twi + English pair).
// Video files live in `public/videos/` — see LOCAL_SERMON_TWI_SRC and
// LOCAL_SERMON_ENGLISH_SRC at the top of ./media/catalogue.ts.
// When the featured sermon is active, the player below renders an
// HTML5 <video> element; every other item keeps its YouTube iframe.
// ─────────────────────────────────────────────────────────────

type SermonsScreenProps = {
  onBack?: () => void;
  initialVideoId?: string;
  english: boolean;
  onEnglishChange: (value: boolean) => void;
  savedIds: string[];
  onSaveOffline: (id: string) => void;
  /** Mirrors the global OBS broadcast state for the channel LIVE badge. */
  isLive: boolean;
};

function Thumbnail({ video }: { video: ChannelRecording }) {
  const image = video.isLocal ? "/videos/sermon-thumb.jpg" : thumbnail(video.id);
  return (
    <span className={`channel-thumbnail${video.isLocal ? " channel-local-thumb" : ""}`}>
      <img
        src={image} alt="" loading="lazy" width="480" height="270"
        onError={(event) => thumbnailFallback(event, video)}
      />
      {video.isLocal && (
        <>
          <span className="channel-local-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.6a1 1 0 0 1 1.53-.85l8.6 5.6a1.1 1.1 0 0 1 0 1.8l-8.6 5.6A1 1 0 0 1 8 16.9z" />
            </svg>
          </span>
          <span className="channel-local-tag" aria-hidden="true">MP4</span>
        </>
      )}
      <span className="channel-duration">{video.duration}</span>
    </span>
  );
}

function thumbnailFallback(event: SyntheticEvent<HTMLImageElement>, video: ChannelRecording) {
  const image = event.currentTarget;
  const fallbacks = video.isLocal
    ? ["/logo.png", "/media/channels4_profile.jpg", "/favicon.svg"]
    : [`/media/thumbnails/${video.id}.jpg`, "/logo.png", "/media/channels4_profile.jpg", "/favicon.svg"];
  const index = Number(image.dataset.fallbackIndex || 0);
  if (index < fallbacks.length) {
    image.dataset.fallbackIndex = String(index + 1);
    image.src = fallbacks[index];
  }
}

export function SermonsScreen({ onBack, initialVideoId, english, onEnglishChange, savedIds, onSaveOffline, isLive }: SermonsScreenProps) {
  const initial = RECORDINGS.find((video) => video.id === initialVideoId) || LIBRARY[0];
  const [tab, setTab] = useState<ChannelTab>(initial.serviceDay && onBack ? "Live" : "Sermons");
  const [selectedId, setSelectedId] = useState<string | null>(initial.id);
  const [autoplay, setAutoplay] = useState(false);
  const [playRequest, setPlayRequest] = useState(0);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [subscribed, setSubscribed] = useState(() => {
    try { return localStorage.getItem("wwso.channel.following") !== "false"; } catch { return true; }
  });
  const downloads = useDemoDownloads();
  const viewport = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const tablist = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const id = useId();
  const audioTab = tab === "Downloadable Audios";
  const active = !audioTab ? RECORDINGS.find((video) => video.id === selectedId) : undefined;
  const archiveOpen = tab === "Sermons" && selectedId === UPLOADS_PLAYLIST;
  const localActive = Boolean(active?.isLocal);
  const playerTitle = active ? editionName(active, english) : "The complete sermon archive";
  const params = new URLSearchParams({ playsinline: "1", rel: "0" });
  if (autoplay) params.set("autoplay", "1");
  if (archiveOpen) params.set("list", UPLOADS_PLAYLIST);
  const playerSource = archiveOpen
    ? `https://www.youtube.com/embed/videoseries?${params}`
    : `https://www.youtube.com/embed/${(english && active?.englishVideoId) || active?.id}?${params}`;
  const locale = english ? "en" : "tw";
  const editionBadge = english ? EDITION_BADGE.english : EDITION_BADGE.twi;
  const keyFor = (video: ChannelRecording) => audioTab ? `mp3:${locale}:${video.id}` : `video:${video.id}`;
  const isSaved = (video: ChannelRecording) => downloads.saved.includes(keyFor(video)) || (!audioTab && savedIds.includes(video.id));
  const recordings = tab === "Live" ? BROADCASTS : LIBRARY;
  const visible = recordings.filter((video) => {
    const text = [video.title, editionName(video, english), video.serviceDay, video.date, ...video.categories].join(" ").toLowerCase();
    return (!savedOnly || isSaved(video)) && text.includes(query.trim().toLowerCase());
  });

  const selectTab = (next: ChannelTab) => {
    if (next === tab) return;
    setTab(next);
    setQuery("");
    setSearchOpen(false);
    setSavedOnly(false);
    setAutoplay(false);
    setSelectedId(next === "Live" ? BROADCASTS[0].id : next === "Sermons" ? LIBRARY[0].id : null);
  };

  const navigateTabs = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = CHANNEL_TABS.indexOf(tab);
    const next = event.key === "ArrowRight" ? (index + 1) % 3 : event.key === "ArrowLeft" ? (index + 2) % 3 : event.key === "Home" ? 0 : event.key === "End" ? 2 : -1;
    if (next < 0) return;
    event.preventDefault();
    selectTab(CHANNEL_TABS[next]);
    tablist.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus({ preventScroll: true });
  };

  const selectVideo = (videoId: string) => {
    setSelectedId(videoId);
    setAutoplay(true);
    setPlayRequest((request) => request + 1);
    // Return to the expanded slot; no second iframe is created for the mini player.
    requestAnimationFrame(() => {
      const container = scroller.current;
      if (!container || !slot.current) return;
      const top = container.scrollTop + slot.current.getBoundingClientRect().top - container.getBoundingClientRect().top - 30;
      const expandedTop = Math.max(0, Math.min(top, container.scrollHeight - container.clientHeight - 32));
      container.scrollTo({ top: expandedTop, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    });
  };

  const follow = () => {
    const next = !subscribed;
    setSubscribed(next);
    try { localStorage.setItem("wwso.channel.following", String(next)); } catch { /* The in-session setting still works. */ }
  };

  const toggleSearch = () => {
    setSearchOpen(!searchOpen);
    if (searchOpen) setQuery("");
    else requestAnimationFrame(() => search.current?.focus({ preventScroll: true }));
  };

  return (
    <section aria-label="Sermons and live broadcasts" className="channel-screen">
      {onBack && <div className="media-native-bar"><div className="channel-width"><button type="button" onClick={onBack} aria-label="Back" className="media-back"><ArrowLeft /> Back</button><span>Sermons &amp; Live</span></div></div>}
      <div ref={viewport} className="channel-viewport">
        <div ref={scroller} className="channel-scroll hide-scrollbar">
          <div className="channel-width channel-main">
            <header>
              <div className="channel-banner">
                <img
                  className="channel-banner-image"
                  src="/media/channels4_banner.jpg"
                  alt="The Voice of Salvation — Apostle Lawrence Amofah TV"
                  width="2048"
                  height="339"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <div className="channel-identity">
                <div className="channel-avatar">
                  <img
                    src="/media/channels4_profile.jpg"
                    alt={`${CHANNEL_NAME} profile`}
                    width="900"
                    height="900"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
                <div className="min-w-0">
                  <h1>{CHANNEL_NAME}</h1>
                  <p className="channel-handle"><span>{CHANNEL_HANDLE}</span><span aria-hidden="true">&bull;</span><span>2.2K videos</span></p>
                </div>
                <button type="button" onClick={follow} aria-pressed={subscribed} className={`channel-subscribe${subscribed ? " following" : ""}`} title="Channel subscription in this app">
                  {subscribed ? <><span>Subscribed</span><Check /></> : <><Bell /><span>Subscribe</span></>}
                </button>
              </div>
            </header>

            <div className="channel-tab-row">
              <div ref={tablist} role="tablist" aria-label="Channel categories" className="channel-tabs" onKeyDown={navigateTabs}>
                {CHANNEL_TABS.map((name, index) => <button
                  type="button" role="tab" key={name} id={`${id}-tab-${index}`} aria-selected={tab === name}
                  aria-controls={`${id}-content`} tabIndex={tab === name ? 0 : -1} onClick={() => selectTab(name)}
                >{name === "Live" ? <Radio /> : name === "Sermons" ? <VideoLibrary /> : <Headphones />}{name}</button>)}
              </div>
              <button type="button" className="media-icon-button channel-search-trigger" aria-label={searchOpen ? "Close channel search" : "Search channel"} aria-expanded={searchOpen} onClick={toggleSearch}>{searchOpen ? <Close /> : <Search />}</button>
            </div>

            <div id={`${id}-content`} role="tabpanel" aria-labelledby={`${id}-tab-${CHANNEL_TABS.indexOf(tab)}`}>
              <div className="channel-toolbar">
                <div role="group" aria-label="Content language" className="media-language-switch">
                  <button type="button" aria-pressed={!english} onClick={() => onEnglishChange(false)}><Volume />Twi (Original)</button>
                  <button type="button" aria-pressed={english} onClick={() => onEnglishChange(true)}><Languages />English (Abroad)</button>
                </div>
                <div className="channel-toolbar-right">
                  <span
                    role="status"
                    className={cn("channel-live-badge", isLive ? "is-live" : "is-off")}
                  >
                    <i aria-hidden="true" />
                    {isLive ? "LIVE NOW" : "OFF AIR"}
                  </span>
                  <span className="channel-toolbar-caption"><span className="media-dot" />{audioTab ? "Audio library" : tab === "Live" ? "Broadcast archive" : "Official channel"}</span>
                </div>
              </div>
              {searchOpen && <div className="channel-search anim-fade-in"><Search /><input ref={search} type="search" aria-label="Search channel recordings" placeholder="Search channel recordings" value={query} onChange={(event) => setQuery(event.target.value)} />{query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><Close /></button>}</div>}

              {(active || archiveOpen) && (
                <section className="channel-feature" aria-label="Selected video">
                  <div ref={slot} className="channel-player-slot" aria-hidden="true" />
                  <div className="channel-feature-info">
                    <p className="media-eyebrow text-royal"><span className="media-short-rule" />{archiveOpen ? "Channel playlist" : tab === "Live" ? "Broadcast replay" : "Featured sermon"}</p>
                    <h2>{playerTitle}</h2>
                    <p className="media-meta">
                      {active ? (
                        <>{active.date}<span>&middot;</span>{active.duration}{active.isLocal && <><span>&middot;</span>Local MP4</>}</>
                      ) : (
                        "Open the playlist in the player to browse all channel uploads."
                      )}
                    </p>
                    {active && !archiveOpen && (
                      <p className={`media-edition-badge${english ? " is-english" : ""}`}>
                        {english ? <Languages /> : <Volume />}{editionBadge}
                      </p>
                    )}
                    {english && active && <div className="channel-english-note anim-fade-in">
                      <p><Languages />Translated summary</p>
                      <span>{active.englishSummary.replace(/^English summary:\s*/, "").replace(" An English audio interpretation is prepared for diaspora members.", "")}</span>
                    </div>}
                    <div className="channel-feature-actions">
                      {active && <SaveButton name={active.name} label="Save Offline" saved={isSaved(active)} progress={downloads.progress[keyFor(active)]} onSave={() => downloads.save(keyFor(active), () => onSaveOffline(active.id))} />}
                      {active && !active.isLocal && <a href={`https://www.youtube.com/watch?v=${active.id}`} target="_blank" rel="noreferrer" className="media-text-link">YouTube <span aria-hidden="true">&#8599;</span></a>}
                      {archiveOpen && <a href={`https://www.youtube.com/playlist?list=${UPLOADS_PLAYLIST}`} target="_blank" rel="noreferrer" className="media-text-link">YouTube <span aria-hidden="true">&#8599;</span></a>}
                    </div>
                  </div>
                </section>
              )}

              <section aria-label={audioTab ? "MP3 library" : tab === "Live" ? "Weekly broadcasts" : "Sermon library"} className="channel-collection">
                <div className="channel-section-heading">
                  <div>
                    <h2>{audioTab ? "Audio downloads" : tab === "Live" ? "Weekly broadcasts" : "Sermon library"}</h2>
                    <p>{audioTab ? "MP3 recordings. Preview downloads on this device." : tab === "Live" ? "Sabbath, Tuesday and Thursday services." : "Recent recordings from the 2,200+ video archive."}</p>
                  </div>
                  {tab !== "Live" && <button type="button" className="channel-saved-filter" aria-pressed={savedOnly} aria-label="Show saved offline recordings" onClick={() => setSavedOnly(!savedOnly)}><Download />Saved</button>}
                </div>

                {visible.length === 0 ? <div className="media-empty"><Search /><h3>{savedOnly ? "No saved recordings here" : "No matching recordings"}</h3><p>{savedOnly ? "Save a recording, then find it here." : "Try a service name or a different date."}</p><button type="button" onClick={() => { setQuery(""); setSavedOnly(false); }}>Show all recordings</button></div> : audioTab ? (
                  <ul className="channel-audio-list" aria-label="Downloadable MP3 recordings">
                    {visible.map((video) => <li key={video.id}>
                      <span className="channel-audio-art">
                        <img
                          src={video.isLocal ? "/videos/sermon-thumb.jpg" : thumbnail(video.id)}
                          alt=""
                          loading="lazy"
                          width="480"
                          height="270"
                          onError={(event) => thumbnailFallback(event, video)}
                        />
                        <span className="channel-audio-icon"><SoundWave /></span>
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3>{mp3Name(video, english)}</h3>
                        <p className="media-meta"><b>MP3</b><span>&middot;</span>{video.fileSize}<span>&middot;</span>{video.duration}</p>
                        <span className={`media-edition${english ? "" : " media-edition-twi"}`}>{editionBadge}</span>
                      </div>
                      <SaveButton label="Download MP3" name={editionName(video, english)} saved={isSaved(video)} progress={downloads.progress[keyFor(video)]} onSave={() => downloads.save(keyFor(video))} />
                    </li>)}
                  </ul>
                ) : (
                  <ul className="channel-video-list" aria-label="Video feed">
                    {visible.map((video) => <li key={video.id}>
                      <button type="button" className="channel-video-item" onClick={() => selectVideo(video.id)} aria-pressed={active?.id === video.id} aria-label={`Watch ${english ? editionName(video, true) : video.title}`}>
                        <Thumbnail video={video} />
                        <span className="channel-video-copy">
                          <span className="channel-video-kicker">{video.isLocal ? "Featured local MP4" : tab === "Live" ? `${video.serviceDay} broadcast` : video.categories[0]}</span>
                          <span className="channel-video-title">{editionName(video, english)}</span>
                          <span className="media-meta">{video.date}<span>&middot;</span>{video.views}</span>
                          <span className={`media-edition${english ? "" : " media-edition-twi"}`}>{editionBadge}</span>
                        </span>
                      </button>
                    </li>)}
                  </ul>
                )}
                {tab === "Sermons" && <button type="button" className="channel-archive-link" onClick={() => selectVideo(UPLOADS_PLAYLIST)}>Open the full sermon archive <span aria-hidden="true">&#8594;</span></button>}
                {tab === "Live" && <a className="channel-archive-link" href={`${CHANNEL_URL}/streams`} target="_blank" rel="noreferrer">All channel broadcasts <span aria-hidden="true">&#8599;</span></a>}
                {english && <p className="media-preview-note">English edition preview. Video playback uses the original audio until a dubbed recording is available.</p>}
              </section>
            </div>
          </div>
        </div>
        {(active || archiveOpen) && localActive ? (
          <SermonVideoPlayer
            language={english ? "english" : "twi"}
            title={active?.title || playerTitle}
            miniTitle={playerTitle}
            autoplay={autoplay}
            playRequest={playRequest}
            viewport={viewport}
            scroller={scroller}
            slot={slot}
            onClose={() => setSelectedId(null)}
          />
        ) : (active || archiveOpen) ? (
          <ChannelPlayer
            source={playerSource}
            title={active?.title || playerTitle}
            miniTitle={playerTitle}
            viewport={viewport}
            scroller={scroller}
            slot={slot}
            onClose={() => setSelectedId(null)}
          />
        ) : null}
      </div>
    </section>
  );
}