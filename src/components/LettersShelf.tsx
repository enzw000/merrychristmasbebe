import { ArrowLeft } from 'lucide-react';
import { greetingConfig, type LoveLetter } from '../data/letters';
import { EnvelopeCard } from './EnvelopeCard';

interface LettersShelfProps {
  letters: LoveLetter[];
  openedIds: string[];
  openingId: string | null;
  onSelectLetter: (letter: LoveLetter) => void;
  onBackToWelcome: () => void;
}

export function LettersShelf({
  letters,
  openedIds,
  openingId,
  onSelectLetter,
  onBackToWelcome,
}: LettersShelfProps) {
  const openedCount = letters.filter((l) => openedIds.includes(l.id)).length;

  return (
    <main className="relative z-10 flex min-h-screen w-full flex-col px-6 pt-20 pb-12 sm:pt-24 sm:pb-16">
      {/* Quiet top return action */}
      <div className="mx-auto w-full max-w-5xl">
        <button
          type="button"
          onClick={onBackToWelcome}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 font-serif text-base text-[#e9decb]/90 transition-colors duration-200 hover:text-[#f0d89a] whitespace-nowrap"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{greetingConfig.backLabel}</span>
        </button>
      </div>

      {/* Centered envelope collection */}
      <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center py-8 sm:py-12">
        <header className="animate-gentle-rise max-w-xl text-center">
          <h1 className="text-balance font-serif text-[clamp(2.2rem,5vw,3.5rem)] leading-tight font-medium tracking-tight text-[#fdf8ef] drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]">
            {greetingConfig.lettersHeading}
          </h1>
          <p className="mt-3 text-balance font-serif text-lg italic text-[#f3e9d8]/88 sm:text-xl">
            {greetingConfig.lettersSubheading}
          </p>
        </header>

        {/* Interactive Christmas envelope(s) */}
        <div
          className={
            letters.length === 1
              ? 'mt-10 flex w-full max-w-[360px] justify-center sm:mt-12'
              : 'mt-12 grid w-full grid-cols-1 items-start gap-12 sm:mt-14 md:grid-cols-3 md:gap-8 lg:gap-10'
          }
        >
          {letters.map((letter, idx) => (
            <EnvelopeCard
              key={letter.id}
              letter={letter}
              isOpened={openedIds.includes(letter.id)}
              isOpening={openingId === letter.id}
              onSelect={onSelectLetter}
              delayMs={140 + idx * 110}
            />
          ))}
        </div>

        {/* Quiet unboxed reading progress (only shown for multiple letters) */}
        {letters.length > 1 && (
          <p className="animate-gentle-rise mt-14 font-serif text-sm tracking-[0.14em] text-[#e6cb88]/85 tabular-nums">
            {openedCount} of {letters.length} letters opened
          </p>
        )}
      </section>

      {/* Minimal heartfelt closing line */}
      <footer className="mx-auto w-full max-w-5xl pt-4 text-center">
        <p className="font-serif text-sm italic text-[#e9decb]/72">
          {greetingConfig.footerNote}
        </p>
      </footer>
    </main>
  );
}
