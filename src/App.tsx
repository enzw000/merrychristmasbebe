
import { useCallback, useEffect, useRef, useState } from 'react';
import { LetterReader } from './components/LetterReader';
import { LettersShelf } from './components/LettersShelf';
import { WelcomeScreen } from './components/WelcomeScreen';
import { WinterAtmosphere } from './components/WinterAtmosphere';
import { letters, type LoveLetter } from './data/letters';

type View = 'welcome' | 'letters';

const STORAGE_KEY = 'christmas-love-letters-opened';

function loadOpenedLetters(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [view, setView] = useState<View>('welcome');
  const [isLeavingWelcome, setIsLeavingWelcome] = useState(false);
  const [openedIds, setOpenedIds] = useState<string[]>(() =>
    typeof window !== 'undefined' ? loadOpenedLetters() : []
  );
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [activeLetterId, setActiveLetterId] = useState<string | null>(null);

  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const openTimerRef = useRef<number | null>(null);
  const transitionTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(openedIds));
    } catch {
      // Ignore storage errors
    }
  }, [openedIds]);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const markOpened = useCallback((id: string) => {
    setOpenedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const handleOpenGift = () => {
    if (isLeavingWelcome) return;

    // Start music when she clicks Open Your Gift
    if (!audioRef.current) {
      audioRef.current = new Audio('/music/song.mp3');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
    }

    audioRef.current.play()
      .then(() => setIsMusicPlaying(true))
      .catch((error) => {
        console.error('Music playback failed:', error);
      });

    setIsLeavingWelcome(true);
    transitionTimerRef.current = window.setTimeout(() => {
      setView('letters');
      setIsLeavingWelcome(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 520);
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isMusicPlaying) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsMusicPlaying(true))
        .catch((error) => console.error('Music playback failed:', error));
    }
  };

  const handleBackToWelcome = () => {
    setOpeningId(null);
    setActiveLetterId(null);
    setView('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLetter = (letter: LoveLetter) => {
    if (openingId !== null) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      markOpened(letter.id);
      setActiveLetterId(letter.id);
      return;
    }

    setOpeningId(letter.id);
    openTimerRef.current = window.setTimeout(() => {
      markOpened(letter.id);
      setActiveLetterId(letter.id);
    }, 640);
  };

  const handleCloseLetter = () => {
    setActiveLetterId(null);
    window.setTimeout(() => {
      setOpeningId(null);
    }, 180);
  };

  const handleNavigateLetter = (direction: 'prev' | 'next') => {
    if (!activeLetterId) return;
    const currentIndex = letters.findIndex((l) => l.id === activeLetterId);
    if (currentIndex === -1) return;

    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % letters.length
        : (currentIndex - 1 + letters.length) % letters.length;

    const nextLetter = letters[nextIndex];
    markOpened(nextLetter.id);
    setOpeningId(nextLetter.id);
    setActiveLetterId(nextLetter.id);
  };

  const activeLetterIndex = activeLetterId
    ? letters.findIndex((l) => l.id === activeLetterId)
    : -1;

  const activeLetter =
    activeLetterIndex >= 0 ? letters[activeLetterIndex] : null;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0b1b15]">
      <WinterAtmosphere />

      {view === 'welcome' ? (
        <WelcomeScreen
          onOpenGift={handleOpenGift}
          isExiting={isLeavingWelcome}
        />
      ) : (
        <LettersShelf
          letters={letters}
          openedIds={openedIds}
          openingId={openingId}
          onSelectLetter={handleSelectLetter}
          onBackToWelcome={handleBackToWelcome}
        />
      )}

      {activeLetter && (
        <LetterReader
          letter={activeLetter}
          letterIndex={activeLetterIndex}
          totalLetters={letters.length}
          onClose={handleCloseLetter}
          onNavigate={handleNavigateLetter}
        />
      )}

      {/* Music controls */}
      {view === 'letters' && (
        <button
          onClick={toggleMusic}
          className="fixed bottom-5 right-5 z-[100] rounded-full border border-[#e6cb88] bg-[#11261e] px-5 py-3 text-sm text-[#fdfaf5] shadow-lg"
        >
          {isMusicPlaying ? '⏸ Pause Music' : '▶ Play Music'}
        </button>
      )}
    </div>
  );
}
