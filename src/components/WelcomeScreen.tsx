import { greetingConfig } from '../data/letters';

interface WelcomeScreenProps {
  onOpenGift: () => void;
  isExiting: boolean;
}

export function WelcomeScreen({ onOpenGift, isExiting }: WelcomeScreenProps) {
  return (
    <main
      className={`relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-6 pt-24 pb-16 text-center transition-all duration-700 ease-out ${
        isExiting
          ? 'pointer-events-none -translate-y-6 scale-[0.98] opacity-0'
          : 'translate-y-0 scale-100 opacity-100'
      }`}
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center">
        {/* Quiet unboxed date kicker */}
        <p
          className="animate-gentle-rise text-xs font-medium tracking-[0.22em] text-[#e6cb88]/90 uppercase sm:text-[13px]"
          style={{ animationDelay: '80ms' }}
        >
          {greetingConfig.kicker}
        </p>

        {/* Delicate gold ornamental hairline */}
        <div
          className="animate-gentle-rise my-6 flex items-center gap-4 text-[#d5b263]"
          style={{ animationDelay: '160ms' }}
          aria-hidden="true"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#d5b263]/75 sm:w-16" />
          <svg viewBox="0 0 24 24" className="h-4 w-4">
            <path
              fill="currentColor"
              d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
            />
          </svg>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d5b263]/75 sm:w-16" />
        </div>

        {/* Hero Greeting */}
        <h1
          className="animate-gentle-rise text-balance font-serif text-[clamp(2.6rem,7vw,4.9rem)] leading-[1.08] font-medium tracking-tight text-[#fdf8ef] drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
          style={{ animationDelay: '240ms' }}
        >
          {greetingConfig.headline}
        </h1>

        {/* Sweet subtitle */}
        <p
          className="animate-gentle-rise mt-6 max-w-lg text-balance font-serif text-xl leading-relaxed italic text-[#f3e9d8]/92 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-2xl"
          style={{ animationDelay: '360ms' }}
        >
          {greetingConfig.subtitle}
        </p>

        {/* Single primary focal CTA */}
        <div
          className="animate-gentle-rise mt-11"
          style={{ animationDelay: '480ms' }}
        >
          <button
            type="button"
            onClick={onOpenGift}
            className="group relative inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full border border-[#e6cb88]/55 bg-gradient-to-b from-[#96262a] to-[#741b1e] px-9 py-3.5 text-lg font-medium tracking-[0.03em] text-[#fdf8ef] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.65),0_0_0_1px_rgba(230,203,136,0.16)_inset] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#f0d89a]/80 hover:from-[#a82d31] hover:to-[#7f1f22] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.75),0_0_26px_rgba(213,178,99,0.22)] active:translate-y-0 whitespace-nowrap"
          >
            {greetingConfig.buttonLabel}
          </button>
        </div>
      </div>
    </main>
  );
}
