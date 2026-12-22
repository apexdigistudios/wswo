import { Check } from "../../components/Icons";
import { Download } from "../../components/Icons.extra";

export function PlayPause({ playing = false }: { playing?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      {playing ? <path d="M6 5h4v14H6zm8 0h4v14h-4z" /> : <path d="M7 4.8c0-.7.7-1.1 1.3-.7l11 7.2a.85.85 0 0 1 0 1.4l-11 7.2c-.6.4-1.3 0-1.3-.7z" />}
    </svg>
  );
}

export function SkipSeconds({ forward = false }: { forward?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 28 28" width="28" height="28" fill="none">
      <g transform={forward ? "translate(28 0) scale(-1 1)" : undefined} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 5.3A9.6 9.6 0 1 1 4.4 14" /><path d="m11 1.7-3.5 4 4.6 2.5" />
      </g>
      <text x="14" y="17.7" fill="currentColor" textAnchor="middle" fontSize="9" fontWeight="750">15</text>
    </svg>
  );
}

export function SoundWave({ moving = false }: { moving?: boolean }) {
  return <span aria-hidden="true" className={`media-sound-wave${moving ? " is-moving" : ""}`}><i /><i /><i /><i /></span>;
}

type SaveButtonProps = {
  label: string;
  saved: boolean;
  progress?: number;
  onSave: () => void;
  name: string;
};

export function SaveButton({ label, saved, progress, onSave, name }: SaveButtonProps) {
  const saving = progress !== undefined;
  const text = saved ? "Saved Offline" : saving ? `Saving ${progress}%` : label;
  return (
    <button
      type="button" className={`media-save-button${saved ? " is-saved" : ""}`}
      disabled={saving || saved} onClick={onSave}
      aria-label={`${text}: ${name}`} title={saved ? "Saved to this device's demo library" : "Simulate an offline download"}
    >
      {saved ? <Check className="h-3.5 w-3.5" /> : <Download className="h-3.5 w-3.5" />}
      <span>{text}</span>
      {saving && <span className="media-save-progress" style={{ transform: `scaleX(${progress / 100})` }} />}
    </button>
  );
}