import { useEffect, useReducer, useRef, type CSSProperties } from "react";
import { ArrowLeft, BookOpen, Headphones } from "../../components/Icons";
import type { Revelation } from "../../content/revelations";
import { clockTime, MINISTER, TRACK_DURATIONS } from "./catalogue";
import { PlayPause, SaveButton, SkipSeconds, SoundWave } from "./MediaControls";
import { useDemoDownloads } from "./useDemoDownloads";
import "./media.css";
import "./revelation-audio.css";

const RATES = [1, 1.25, 1.5];
const SESSION_KEY = "wwso.revelations.player.v1";
const durationOf = (index: number) => TRACK_DURATIONS[index] ?? TRACK_DURATIONS[0];
const titleOf = (track: Revelation) => /^Revelation \d+: \[Title Placeholder\]$/.test(track.title)
  ? `Revelation ${track.number}: [Title Placeholder]` : track.title;

type Transport = { index: number; position: number; playing: boolean; speed: number; continuous: boolean };
type Action = { type: "select"; index: number } | { type: "toggle" | "speed" | "series" } | { type: "tick" | "skip" | "seek"; seconds: number };

function restore(trackCount: number): Transport {
  const initial: Transport = { index: 0, position: 0, playing: false, speed: 1, continuous: false };
  try {
    const saved = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
    if (saved && Number.isInteger(saved.index) && saved.index >= 0 && saved.index < trackCount) {
      initial.index = saved.index;
      initial.position = Number.isFinite(saved.position) ? Math.max(0, Math.min(durationOf(saved.index), saved.position)) : 0;
      initial.speed = RATES.includes(saved.speed) ? saved.speed : 1;
    }
  } catch { /* Playback also works without browser storage. */ }
  return initial;
}

function transport(state: Transport, action: Action): Transport {
  const duration = durationOf(state.index);
  switch (action.type) {
    case "select":
      return action.index === state.index ? transport(state, { type: "toggle" })
        : { ...state, index: action.index, position: 0, playing: true, continuous: false };
    case "toggle": return { ...state, playing: !state.playing, position: state.position >= duration ? 0 : state.position };
    case "series": return { ...state, playing: true, index: 0, position: 0, continuous: true };
    case "speed": return { ...state, speed: RATES[(RATES.indexOf(state.speed) + 1) % RATES.length] };
    case "skip": return transport(state, { type: "seek", seconds: state.position + action.seconds });
    case "seek": return { ...state, position: Math.min(duration, Math.max(0, action.seconds)), playing: state.playing && action.seconds < duration };
    case "tick": {
      if (!state.playing) return state;
      const next = state.position + action.seconds * state.speed;
      if (next >= duration && state.continuous && state.index < TRACK_DURATIONS.length - 1) {
        return { ...state, index: state.index + 1, position: 0 };
      }
      return { ...state, position: Math.min(next, duration), playing: next < duration };
    }
  }
}

function AlbumArt({ small = false }: { small?: boolean }) {
  return <div aria-hidden="true" className={`revelation-art${small ? " miniature" : ""}`}>
    <img src="/media/revelations-cover.jpg" alt="" width="240" height="240" />
    <div className="revelation-art-type"><span>THE FIVE</span><strong>Revelations</strong><i /></div>
  </div>;
}

type Props = { items: Revelation[]; onBack: () => void; onReadNotes: (index: number) => void };

export function RevelationAudioCollection({ items, onBack, onReadNotes }: Props) {
  const [state, dispatch] = useReducer(transport, items.length, restore);
  const latest = useRef(state);
  const downloads = useDemoDownloads();
  const track = items[state.index];
  const duration = durationOf(state.index);
  const title = titleOf(track);
  const downloadKey = `revelation-audio:${track.number}`;
  const totalMinutes = Math.round(TRACK_DURATIONS.reduce((sum, value) => sum + value, 0) / 60);

  useEffect(() => { latest.current = state; }, [state]);
  useEffect(() => {
    const remember = () => {
      const { index, position, speed } = latest.current;
      try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({ index, position, speed })); } catch { /* Optional session resume. */ }
    };
    window.addEventListener("pagehide", remember);
    return () => { remember(); window.removeEventListener("pagehide", remember); };
  }, []);
  useEffect(() => {
    if (!state.playing) return;
    // Use elapsed wall time rather than counting callbacks; background throttling won't slow the clock.
    let previous = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      dispatch({ type: "tick", seconds: (now - previous) / 1000 });
      previous = now;
    }, 200);
    return () => window.clearInterval(timer);
  }, [state.playing, state.index, state.speed]);

  return (
    <section className="revelation-audio-screen" aria-label="The 5 Revelations audio collection">
      <div className="revelation-topbar"><div className="revelation-width">
        <button type="button" onClick={onBack} className="media-back" aria-label="Back to Home"><ArrowLeft />Back</button>
        <span><Headphones />Audio library</span>
      </div></div>

      <main className="revelation-scroll hide-scrollbar">
        <div className="revelation-width revelation-layout">
          <header className="revelation-album">
            <AlbumArt />
            <div className="revelation-description">
              <p className="media-eyebrow text-royal"><span className="media-short-rule" />Teaching series</p>
              <h1>The 5 Revelations</h1>
              <p className="revelation-author">{MINISTER}</p>
              <p className="revelation-album-meta">{items.length} tracks <span>&middot;</span> {Math.floor(totalMinutes / 60)} hr {totalMinutes % 60} min</p>
              <button type="button" className="revelation-play-series" onClick={() => dispatch({ type: state.playing ? "toggle" : "series" })}>
                <PlayPause playing={state.playing} />{state.playing ? "Pause" : "Play all"}
              </button>
            </div>
          </header>

          <section className="revelation-tracks" aria-labelledby="track-list-title">
            <div className="revelation-list-heading"><h2 id="track-list-title">Teaching tracks</h2><span>{track.number} / {String(items.length).padStart(2, "0")}</span></div>
            <ol aria-label="Revelation audio tracks">
              {items.map((item, index) => {
                const current = index === state.index;
                const playing = current && state.playing;
                const saved = downloads.saved.includes(`revelation-audio:${item.number}`);
                return <li key={item.number}>
                  <button type="button" className={`revelation-track${current ? " current" : ""}`} onClick={() => dispatch({ type: "select", index })}
                    aria-label={`${playing ? "Pause" : "Play"} ${titleOf(item)}`} aria-pressed={playing}>
                    <span className="revelation-track-num">{item.number}</span>
                    <span className="min-w-0 flex-1">
                      <span className="revelation-track-name">{titleOf(item)}</span>
                      <span className="revelation-track-detail">{clockTime(durationOf(index))}<i />{playing ? "Now playing" : saved ? "Saved offline" : "Audio teaching"}</span>
                    </span>
                    <span className="revelation-track-play"><PlayPause playing={playing} /></span>
                  </button>
                </li>;
              })}
            </ol>
          </section>
        </div>
      </main>

      <section className="revelation-player" aria-label="Revelation audio player">
        <div className="revelation-width">
          <div className="revelation-player-info">
            <AlbumArt small />
            <div className="min-w-0 flex-1">
              <p className="revelation-now"><SoundWave moving={state.playing} />{state.playing ? "Now playing" : state.position > 0 ? "Paused" : "Ready to play"}<span>&middot; Audio preview</span></p>
              <h2>{title}</h2><p className="revelation-player-author">{MINISTER}</p>
            </div>
            <button type="button" className="revelation-notes" onClick={() => onReadNotes(state.index)} aria-label={`Read teaching notes for Revelation ${track.number}`} title="Read teaching notes"><BookOpen /></button>
          </div>

          <div className="revelation-seek">
            <input type="range" min={0} max={duration} step={1} value={Math.floor(state.position)}
              style={{ "--track-progress": `${state.position / duration * 100}%` } as CSSProperties}
              aria-label="Playback position" aria-valuetext={`${clockTime(state.position)} of ${clockTime(duration)}`}
              onChange={(event) => dispatch({ type: "seek", seconds: Number(event.target.value) })} />
            <div className="revelation-times"><span>{clockTime(state.position)}</span><span>{clockTime(duration)}</span></div>
          </div>

          <div className="revelation-transport">
            <button type="button" className="revelation-speed" onClick={() => dispatch({ type: "speed" })} aria-label={`Playback speed ${state.speed.toFixed(state.speed === 1.25 ? 2 : 1)}x. Change speed`}>
              {state.speed === 1 ? "1.0" : state.speed}x
            </button>
            <div className="revelation-transport-core">
              <button type="button" className="revelation-skip" onClick={() => dispatch({ type: "skip", seconds: -15 })} aria-label="Rewind 15 seconds" title="Rewind 15 seconds"><SkipSeconds /></button>
              <button type="button" className="revelation-main-play" onClick={() => dispatch({ type: "toggle" })} aria-label={state.playing ? "Pause audio" : "Play audio"}><PlayPause playing={state.playing} /></button>
              <button type="button" className="revelation-skip" onClick={() => dispatch({ type: "skip", seconds: 15 })} aria-label="Forward 15 seconds" title="Forward 15 seconds"><SkipSeconds forward /></button>
            </div>
            <SaveButton label="Save Audio Offline" name={title} saved={downloads.saved.includes(downloadKey)} progress={downloads.progress[downloadKey]} onSave={() => downloads.save(downloadKey)} />
          </div>
        </div>
      </section>
    </section>
  );
}