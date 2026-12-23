import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, X } from 'lucide-react';
import type { LoveLetter } from '../data/letters';

interface LetterReaderProps {
  letter: LoveLetter;
  letterIndex: number;
  totalLetters: number;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

interface TextSegment {
  key: string;
  kind: 'salutation' | 'paragraph' | 'closing' | 'signature' | 'postscript';
  text: string;
  start: number;
  end: number;
}

export function LetterReader({
  letter,
  letterIndex,
  totalLetters,
  onClose,
  onNavigate,
}: LetterReaderProps) {
  const [isClosing, setIsClosing] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [replaySeed, setReplaySeed] = useState(0);
  const [failedPhotoUrl, setFailedPhotoUrl] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const hasPhoto =
    Boolean(letter.backgroundImage) && letter.backgroundImage !== failedPhotoUrl;
  const clampedPhotoOpacity = Math.min(
    0.45,
    Math.max(0.08, letter.backgroundOpacity ?? 0.24)
  );

  // Build sequential character ranges so the typing animation flows naturally across sections
  const { segments, totalChars } = useMemo(() => {
    const built: TextSegment[] = [];
    let cursor = 0;

    const push = (kind: TextSegment['kind'], text: string) => {
      const start = cursor;
      const end = cursor + text.length;
      built.push({ key: `${kind}-${start}`, kind, text, start, end });
      cursor = end;
    };

    push('salutation', letter.salutation);
    letter.paragraphs.forEach((p) => push('paragraph', p));
    push('closing', letter.closing);
    push('signature', letter.signature);
    if (letter.postscript) {
      push('postscript', letter.postscript);
    }

    return { segments: built, totalChars: cursor };
  }, [letter]);

  // Reset typing animation when switching letters or clicking Replay
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setCharCount(totalChars);
      return;
    }

    setCharCount(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    let timeoutId: number;
    let current = 0;

    // Flatten the full text purely to pause gently on natural punctuation
    const fullText = segments.map((s) => s.text).join('');

    const step = () => {
      current += 1;
      setCharCount(current);

      if (current < totalChars) {
        const ch = fullText[current - 1];
        let delay = 22;
        if (ch === '.' || ch === '!' || ch === '?') {
          delay = 165;
        } else if (ch === ',' || ch === '—' || ch === ';') {
          delay = 85;
        } else if (ch === ' ') {
          delay = 14;
        }
        timeoutId = window.setTimeout(step, delay);
      }
    };

    timeoutId = window.setTimeout(step, 340);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [letter, segments, totalChars, replaySeed]);

  // Close with smooth animation and Escape key support
  const handleRequestClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => {
      onClose();
    }, 300);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleRequestClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Prevent background page scrolling while reading a letter
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const isTypingDone = charCount >= totalChars;

  const getVisibleSlice = (seg: TextSegment) => {
    if (charCount <= seg.start) return '';
    return seg.text.slice(0, Math.min(seg.text.length, charCount - seg.start));
  };

  const isCursorIn = (seg: TextSegment) =>
    !isTypingDone && charCount >= seg.start && charCount < seg.end;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 sm:p-6 ${
        isClosing ? 'opacity-0' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="letter-reader-title"
    >
      {/* Dim warm candlelit backdrop (with softly blurred letter photo when set) */}
      <div
        className="absolute inset-0 overflow-hidden bg-[#05100c]/78 backdrop-blur-[4px]"
        onClick={handleRequestClose}
        aria-hidden="true"
      >
        {hasPhoto && (
          <>
            <img
              src={letter.backgroundImage}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setFailedPhotoUrl(letter.backgroundImage ?? null)}
              className="h-full w-full scale-105 object-cover object-center opacity-32 blur-[8px] transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#06120e]/70 via-[#081611]/58 to-[#06120e]/78" />
          </>
        )}
      </div>

      {/* Soft cream stationery paper sheet */}
      <article
        className={`paper-surface relative z-10 flex max-h-[90vh] w-full max-w-[680px] flex-col overflow-hidden rounded-[8px] border border-[#d6be91]/80 text-[#2b211a] shadow-[0_32px_70px_-18px_rgba(0,0,0,0.8)] ${
          isClosing ? 'animate-letter-close' : 'animate-letter-open'
        }`}
      >
        {/* Optional romantic photo layered gently beneath the stationery ink */}
        {hasPhoto && (
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <img
              src={letter.backgroundImage}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setFailedPhotoUrl(letter.backgroundImage ?? null)}
              className="h-full w-full object-cover object-center transition-opacity duration-500"
              style={{ opacity: clampedPhotoOpacity }}
            />
            {/* Warm cream wash ensures dark handwritten ink stays effortless to read */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#fbf6ee]/78 via-[#fbf6ee]/64 to-[#f7efe1]/84" />
          </div>
        )}

        {/* Delicate inner gold hairline frame */}
        <div
          className="pointer-events-none absolute inset-[10px] rounded-[4px] border border-[#be9543]/30"
          aria-hidden="true"
        />

        {/* Top stationery header */}
        <header className="relative flex shrink-0 items-start justify-between gap-4 px-7 pt-7 pb-4 sm:px-10 sm:pt-9">
          <div>
            <p className="font-serif text-xs tracking-[0.2em] text-[#8c6b32] uppercase">
              {letter.number} · {letter.dateLabel}
            </p>
            <h2
              id="letter-reader-title"
              className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-[#5e1719] sm:text-[2.1rem]"
            >
              {letter.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleRequestClose}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#be9543]/35 bg-[#fdfaf5]/80 text-[#5e1719] transition-colors duration-200 hover:border-[#8c2424]/50 hover:bg-[#f5e9d7]"
            aria-label="Close letter"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        {/* Quiet holly/star divider */}
        <div className="relative mx-7 flex shrink-0 items-center gap-3 sm:mx-10" aria-hidden="true">
          <span className="h-px flex-1 bg-[#be9543]/30" />
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#8c2424]/75">
            <path
              fill="currentColor"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </svg>
          <span className="h-px flex-1 bg-[#be9543]/30" />
        </div>

        {/* Scrollable handwritten letter prose */}
        <div
          ref={scrollContainerRef}
          className="stationery-lines relative flex-1 overflow-y-auto px-7 py-6 sm:px-10 sm:py-8"
        >
          <div className="font-handwriting space-y-5 text-[1.52rem] leading-[1.6] text-[#2f231b] sm:text-[1.72rem] sm:leading-[1.55]">
            {segments.map((seg) => {
              const visible = getVisibleSlice(seg);
              const showCaret = isCursorIn(seg);

              if (!visible && !showCaret) return null;

              if (seg.kind === 'salutation') {
                return (
                  <p key={seg.key} className="font-semibold text-[#7c1f22]">
                    {visible}
                    {showCaret && <TypingCaret />}
                  </p>
                );
              }

              if (seg.kind === 'paragraph') {
                return (
                  <p key={seg.key} className="text-pretty">
                    {visible}
                    {showCaret && <TypingCaret />}
                  </p>
                );
              }

              if (seg.kind === 'closing') {
                return (
                  <p key={seg.key} className="pt-4 text-[#4c3b2f]">
                    {visible}
                    {showCaret && <TypingCaret />}
                  </p>
                );
              }

              if (seg.kind === 'signature') {
                return (
                  <p
                    key={seg.key}
                    className="!mt-1 text-[1.95rem] font-semibold text-[#7c1f22] sm:text-[2.15rem]"
                  >
                    {visible}
                    {showCaret && <TypingCaret />}
                  </p>
                );
              }

              return (
                <p
                  key={seg.key}
                  className="border-t border-[#be9543]/25 pt-4 text-[1.35rem] text-[#5b4839] sm:text-[1.48rem]"
                >
                  {visible}
                  {showCaret && <TypingCaret />}
                </p>
              );
            })}
          </div>
        </div>

        {/* Footer controls */}
        <footer className="relative flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#be9543]/25 bg-[#f7efe1]/70 px-7 py-4 sm:px-10">
          <div className="flex items-center gap-3">
            {!isTypingDone ? (
              <button
                type="button"
                onClick={() => setCharCount(totalChars)}
                className="cursor-pointer font-serif text-sm font-medium text-[#7c1f22] underline decoration-[#7c1f22]/35 underline-offset-4 transition-colors hover:text-[#581214] whitespace-nowrap"
              >
                Show full letter
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setReplaySeed((s) => s + 1)}
                className="inline-flex cursor-pointer items-center gap-1.5 font-serif text-sm font-medium text-[#5c4838] transition-colors hover:text-[#7c1f22] whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {totalLetters > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-full border border-[#be9543]/40 bg-[#fdfaf5] px-3.5 py-1.5 font-serif text-sm font-medium text-[#4c3b2f] transition-colors hover:border-[#7c1f22]/50 hover:text-[#7c1f22] whitespace-nowrap"
                  aria-label="Previous letter"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Previous</span>
                </button>

                <span className="px-1 font-serif text-xs text-[#736050] tabular-nums">
                  {letterIndex + 1} / {totalLetters}
                </span>

                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-full border border-[#be9543]/40 bg-[#fdfaf5] px-3.5 py-1.5 font-serif text-sm font-medium text-[#4c3b2f] transition-colors hover:border-[#7c1f22]/50 hover:text-[#7c1f22] whitespace-nowrap"
                  aria-label="Next letter"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={handleRequestClose}
              className="ml-1 inline-flex min-h-[40px] cursor-pointer items-center rounded-full bg-[#7c1f22] px-4 py-1.5 font-serif text-sm font-medium text-[#fdf8ef] transition-colors hover:bg-[#96262a] whitespace-nowrap"
            >
              Close
            </button>
          </div>
        </footer>
      </article>
    </div>
  );
}

function TypingCaret() {
  return (
    <span
      className="animate-caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] bg-[#7c1f22]/80 align-baseline"
      aria-hidden="true"
    />
  );
}
