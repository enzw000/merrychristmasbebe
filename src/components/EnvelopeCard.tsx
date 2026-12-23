import { Heart } from 'lucide-react';
import type { EnvelopeTheme, LoveLetter } from '../data/letters';

interface EnvelopeCardProps {
  letter: LoveLetter;
  isOpened: boolean;
  isOpening: boolean;
  onSelect: (letter: LoveLetter) => void;
  delayMs: number;
}

const THEME_STYLES: Record<
  EnvelopeTheme,
  {
    surface: string;
    pocketLeft: string;
    pocketRight: string;
    pocketBottom: string;
    flap: string;
    flapStroke: string;
    innerBack: string;
    sealBg: string;
    sealRing: string;
    sealHeart: string;
    labelText: string;
    border: string;
  }
> = {
  cream: {
    surface: 'envelope-cream',
    pocketLeft: '#efe2cd',
    pocketRight: '#e9d8be',
    pocketBottom: '#f7efe1',
    flap: '#fcf6ec',
    flapStroke: 'rgba(151,114,44,0.28)',
    innerBack: '#dfd0b8',
    sealBg: 'bg-gradient-to-br from-[#a92f34] via-[#8a2125] to-[#5e1417]',
    sealRing: 'border-[#e6cb88]/45',
    sealHeart: 'text-[#f8e7c2]',
    labelText: 'text-[#6c4f36]',
    border: 'border-[#d8c19d]/70',
  },
  crimson: {
    surface: 'envelope-crimson',
    pocketLeft: '#6f1b1e',
    pocketRight: '#65181b',
    pocketBottom: '#822226',
    flap: '#912529',
    flapStroke: 'rgba(230,203,136,0.3)',
    innerBack: '#4f1114',
    sealBg: 'bg-gradient-to-br from-[#e6cb88] via-[#c79d47] to-[#8f6a24]',
    sealRing: 'border-[#fdf4de]/55',
    sealHeart: 'text-[#5b1518]',
    labelText: 'text-[#f3dfc0]',
    border: 'border-[#c79d47]/45',
  },
  evergreen: {
    surface: 'envelope-evergreen',
    pocketLeft: '#173325',
    pocketRight: '#142d20',
    pocketBottom: '#1e402f',
    flap: '#244b37',
    flapStroke: 'rgba(230,203,136,0.3)',
    innerBack: '#0e2218',
    sealBg: 'bg-gradient-to-br from-[#e6cb88] via-[#c79d47] to-[#8f6a24]',
    sealRing: 'border-[#fdf4de]/55',
    sealHeart: 'text-[#142d20]',
    labelText: 'text-[#e8dfc9]',
    border: 'border-[#c79d47]/40',
  },
};

export function EnvelopeCard({
  letter,
  isOpened,
  isOpening,
  onSelect,
  delayMs,
}: EnvelopeCardProps) {
  const styles = THEME_STYLES[letter.theme];

  return (
    <button
      type="button"
      onClick={() => onSelect(letter)}
      className="animate-gentle-rise group flex w-full cursor-pointer flex-col items-center text-center focus-visible:outline-offset-8"
      style={{ animationDelay: `${delayMs}ms` }}
      aria-label={`Open letter: ${letter.title}${isOpened ? ' (already opened)' : ''}`}
    >
      {/* Interactive 3D Envelope Stage */}
      <div className="envelope-stage relative w-full max-w-[330px] pt-8 transition-transform duration-300 ease-out group-hover:-translate-y-2">
        <div
          className={`relative aspect-[16/11] w-full rounded-[6px] border ${styles.border} ${styles.surface} shadow-[0_22px_42px_-16px_rgba(0,0,0,0.72)]`}
        >
          {/* Inner dark back lining revealed when flap lifts */}
          <div
            className="absolute inset-0 overflow-hidden rounded-[5px]"
            style={{ backgroundColor: styles.innerBack }}
            aria-hidden="true"
          >
            {/* Cream folded letter card that slides up gently on open */}
            <div
              className={`envelope-letter-peek absolute inset-x-[9%] top-[14%] bottom-[8%] flex flex-col items-center justify-start rounded-[3px] border border-[#d9c49d]/60 bg-[#fbf6ee] px-4 pt-5 shadow-[0_4px_14px_rgba(0,0,0,0.18)] ${
                isOpening
                  ? '-translate-y-[52%] opacity-100'
                  : 'translate-y-0 opacity-95 group-hover:-translate-y-[12%]'
              }`}
            >
              <span className="font-handwriting text-base leading-none text-[#7c1f22]">
                {letter.salutation}
              </span>
              <span className="mt-2.5 h-px w-3/4 bg-[#c9b392]/60" />
              <span className="mt-2 h-px w-2/3 bg-[#c9b392]/45" />
              <span className="mt-2 h-px w-1/2 bg-[#c9b392]/35" />
            </div>
          </div>

          {/* Left, right, and bottom envelope pocket folds */}
          <svg
            viewBox="0 0 320 220"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-hidden rounded-[5px]"
            aria-hidden="true"
          >
            <polygon points="0,0 160,118 0,220" fill={styles.pocketLeft} />
            <polygon points="320,0 160,118 320,220" fill={styles.pocketRight} />
            <polygon
              points="0,220 160,104 320,220"
              fill={styles.pocketBottom}
              stroke={styles.flapStroke}
              strokeWidth="1"
            />
          </svg>

          {/* Subtle postage mark & tiny handwritten stamp on front */}
          <span
            className={`pointer-events-none absolute bottom-3 left-4 z-20 font-serif text-[11px] tracking-[0.12em] italic opacity-75 ${styles.labelText}`}
            aria-hidden="true"
          >
            For you
          </span>

          {/* Top 3D folding flap */}
          <div
            className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 z-20 h-[58%] ${
              isOpening ? 'envelope-flap-open' : ''
            }`}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 320 128"
              preserveAspectRatio="none"
              className="h-full w-full drop-shadow-[0_6px_8px_rgba(0,0,0,0.16)]"
            >
              <polygon
                points="0,0 320,0 160,126"
                fill={styles.flap}
                stroke={styles.flapStroke}
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Embossed wax seal centered on the flap point */}
          <div
            className={`envelope-seal pointer-events-none absolute left-1/2 top-[53%] z-30 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border ${styles.sealBg} ${styles.sealRing} shadow-[0_6px_14px_rgba(0,0,0,0.38),0_1px_0_rgba(255,255,255,0.28)_inset] ${
              isOpening
                ? 'scale-110 opacity-0'
                : 'group-hover:scale-105'
            }`}
            aria-hidden="true"
          >
            <Heart
              className={`h-5 w-5 ${styles.sealHeart}`}
              strokeWidth={1.7}
              fill="currentColor"
            />
          </div>
        </div>
      </div>

      {/* Unboxed editorial metadata & letter title beneath envelope */}
      <div className="mt-5 flex flex-col items-center">
        <div className="flex items-center gap-2 text-xs tracking-[0.18em] text-[#e6cb88]/85 uppercase">
          <span>{letter.number}</span>
          {isOpened && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#f3e9d8]/75">Opened</span>
            </>
          )}
        </div>

        <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-[#fdf8ef] transition-colors duration-200 group-hover:text-[#f0d89a]">
          {letter.title}
        </h2>

        <p className="mt-1 max-w-[260px] font-serif text-base italic text-[#e9decb]/82">
          {letter.preview}
        </p>
      </div>
    </button>
  );
}
