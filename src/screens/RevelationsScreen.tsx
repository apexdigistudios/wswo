import { ArrowLeft, BookOpen, ChevronRight } from "../components/Icons";
import { REVELATIONS, type Revelation } from "../content/revelations";
import { RevelationAudioCollection } from "./media/RevelationAudioCollection";

type RevelationListProps = {
  onBack: () => void;
  onSelect: (index: number) => void;
  items?: Revelation[];
};

type RevelationReaderProps = {
  index: number;
  onBack: () => void;
  onWatchRelated: () => void;
  items?: Revelation[];
};

export function RevelationList({ onBack, onSelect, items = REVELATIONS }: RevelationListProps) {
  return <RevelationAudioCollection items={items} onBack={onBack} onReadNotes={onSelect} />;
}

export function RevelationReader({
  index,
  onBack,
  onWatchRelated,
  items = REVELATIONS,
}: RevelationReaderProps) {
  const revelation = items[index] ?? REVELATIONS[index];

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-canvas">
      <header className="shrink-0 bg-canvas/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[520px] items-center gap-3 px-5 py-3.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to revelations"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-slate-50 active:scale-95"
          >
            <ArrowLeft className="h-[18px] w-[18px]" />
          </button>
          <span className="text-[12px] font-bold tracking-[-0.01em] text-muted">
            The 5 Revelations
          </span>
        </div>
      </header>

      <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-8 hide-scrollbar">
        <article className="mx-auto w-full max-w-[520px] pt-4">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-royal">
            Revelation {revelation.number}
          </p>
          <h1 className="mt-2.5 text-[25px] font-extrabold leading-[1.12] tracking-[-0.035em] text-ink sm:text-[29px]">
            {revelation.title}
          </h1>
          <p className="mt-2 text-[12.5px] font-medium text-muted">
            Apostle Paul Lawrence Amofah
          </p>

          <div className="mt-5 inline-flex max-w-full items-center gap-2 rounded-full border border-royal/10 bg-white px-3.5 py-2 text-[11.5px] font-semibold text-royal shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
            <BookOpen className="h-4 w-4 shrink-0 text-skybrand" />
            <span className="truncate">Key scripture · {revelation.scripture}</span>
          </div>

          <section aria-labelledby="teaching-notes" className="mt-8">
            <h2 id="teaching-notes" className="text-[15px] font-bold tracking-[-0.02em] text-ink">
              Teaching notes
            </h2>
            <div className="mt-4 space-y-5">
              {revelation.notes.map((note, noteIndex) => (
                <section
                  key={note.heading}
                  className="border-b border-line pb-5 last:border-0 last:pb-0"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold tracking-[0.1em] text-skybrand">
                      0{noteIndex + 1}
                    </span>
                    <h3 className="text-[13px] font-bold tracking-[-0.01em] text-ink">
                      {note.heading}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-[13px] font-medium leading-[1.7] text-muted">
                    {note.body}
                  </p>
                </section>
              ))}
            </div>
          </section>
        </article>
      </main>

      <footer className="shrink-0 border-t border-line bg-white/95 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl">
        <div className="mx-auto w-full max-w-[520px]">
          <button
            type="button"
            onClick={onWatchRelated}
            className="flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-royal px-4 text-[13.5px] font-bold tracking-[-0.01em] text-white shadow-[0_14px_28px_-14px_rgba(0,56,255,0.7)] transition-colors hover:bg-royal-deep active:scale-[0.99]"
          >
            Watch Related Sermon
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}