import { useState, type CSSProperties } from 'react';
import christmasNightBg from '../assets/images/christmas_night_bg_1798047999595.jpg';

interface Snowflake {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  crystal: boolean;
}

interface StarSpec {
  id: number;
  top: string;
  left: string;
  size: number;
  duration: string;
  delay: string;
}

interface LightBulb {
  id: number;
  x: number;
  y: number;
  color: string;
  glow: string;
  duration: string;
  delay: string;
}

const SNOWFLAKES: Snowflake[] = [
  { id: 1, left: '4%', size: 12, duration: '14s', delay: '-2s', drift: '28px', opacity: 0.72, crystal: true },
  { id: 2, left: '9%', size: 5, duration: '11s', delay: '-6s', drift: '-18px', opacity: 0.55, crystal: false },
  { id: 3, left: '15%', size: 8, duration: '16s', delay: '-1s', drift: '36px', opacity: 0.65, crystal: true },
  { id: 4, left: '21%', size: 4, duration: '10s', delay: '-8s', drift: '-22px', opacity: 0.48, crystal: false },
  { id: 5, left: '27%', size: 11, duration: '15s', delay: '-4s', drift: '24px', opacity: 0.7, crystal: true },
  { id: 6, left: '33%', size: 5, duration: '12s', delay: '-9s', drift: '-30px', opacity: 0.52, crystal: false },
  { id: 7, left: '39%', size: 7, duration: '17s', delay: '-3s', drift: '20px', opacity: 0.58, crystal: false },
  { id: 8, left: '44%', size: 13, duration: '13s', delay: '-7s', drift: '-26px', opacity: 0.68, crystal: true },
  { id: 9, left: '51%', size: 4, duration: '11s', delay: '-5s', drift: '18px', opacity: 0.5, crystal: false },
  { id: 10, left: '56%', size: 10, duration: '15s', delay: '-11s', drift: '-20px', opacity: 0.62, crystal: true },
  { id: 11, left: '62%', size: 6, duration: '13s', delay: '-1.5s', drift: '34px', opacity: 0.58, crystal: false },
  { id: 12, left: '68%', size: 12, duration: '16s', delay: '-6.5s', drift: '-24px', opacity: 0.66, crystal: true },
  { id: 13, left: '74%', size: 5, duration: '10.5s', delay: '-3.5s', drift: '22px', opacity: 0.5, crystal: false },
  { id: 14, left: '79%', size: 9, duration: '14.5s', delay: '-9.5s', drift: '-32px', opacity: 0.64, crystal: true },
  { id: 15, left: '84%', size: 5, duration: '12.5s', delay: '-4.5s', drift: '16px', opacity: 0.54, crystal: false },
  { id: 16, left: '89%', size: 11, duration: '15.5s', delay: '-8.5s', drift: '-28px', opacity: 0.72, crystal: true },
  { id: 17, left: '94%', size: 6, duration: '11.5s', delay: '-0.5s', drift: '-14px', opacity: 0.56, crystal: false },
  { id: 18, left: '12%', size: 6, duration: '13.5s', delay: '-12s', drift: '30px', opacity: 0.45, crystal: false },
  { id: 19, left: '47%', size: 9, duration: '18s', delay: '-13s', drift: '26px', opacity: 0.5, crystal: true },
  { id: 20, left: '71%', size: 4, duration: '12s', delay: '-10s', drift: '-18px', opacity: 0.46, crystal: false },
  { id: 21, left: '24%', size: 5, duration: '14s', delay: '-14s', drift: '28px', opacity: 0.48, crystal: false },
  { id: 22, left: '65%', size: 7, duration: '16.5s', delay: '-7.5s', drift: '14px', opacity: 0.5, crystal: false },
];

const STARS: StarSpec[] = [
  { id: 1, top: '12%', left: '18%', size: 12, duration: '3.8s', delay: '0s' },
  { id: 2, top: '16%', left: '34%', size: 9, duration: '4.6s', delay: '-1.2s' },
  { id: 3, top: '11%', left: '52%', size: 14, duration: '3.4s', delay: '-2.1s' },
  { id: 4, top: '19%', left: '69%', size: 10, duration: '4.2s', delay: '-0.6s' },
  { id: 5, top: '14%', left: '84%', size: 12, duration: '5.0s', delay: '-1.8s' },
  { id: 6, top: '28%', left: '24%', size: 8, duration: '4.4s', delay: '-2.8s' },
  { id: 7, top: '26%', left: '76%', size: 9, duration: '3.9s', delay: '-1.4s' },
  { id: 8, top: '36%', left: '14%', size: 10, duration: '4.8s', delay: '-0.9s' },
  { id: 9, top: '38%', left: '88%', size: 8, duration: '4.1s', delay: '-2.4s' },
  { id: 10, top: '22%', left: '46%', size: 7, duration: '3.6s', delay: '-1.7s' },
  { id: 11, top: '32%', left: '60%', size: 8, duration: '5.2s', delay: '-0.4s' },
  { id: 12, top: '48%', left: '20%', size: 7, duration: '4.5s', delay: '-3.1s' },
];

// Coordinates along the scalloped top garland SVG (viewBox 0 0 1440 110)
const LIGHT_BULBS: LightBulb[] = [
  { id: 1, x: 58, y: 31, color: '#f7d58b', glow: 'rgba(247,213,139,0.65)', duration: '3.1s', delay: '0s' },
  { id: 2, x: 142, y: 50, color: '#d4494d', glow: 'rgba(212,73,77,0.58)', duration: '3.8s', delay: '-0.9s' },
  { id: 3, x: 230, y: 56, color: '#f7d58b', glow: 'rgba(247,213,139,0.65)', duration: '2.9s', delay: '-1.4s' },
  { id: 4, x: 316, y: 46, color: '#5fa87c', glow: 'rgba(95,168,124,0.55)', duration: '4.2s', delay: '-0.4s' },
  { id: 5, x: 400, y: 27, color: '#f7d58b', glow: 'rgba(247,213,139,0.65)', duration: '3.5s', delay: '-2.1s' },
  { id: 6, x: 488, y: 47, color: '#d4494d', glow: 'rgba(212,73,77,0.58)', duration: '3.2s', delay: '-1.1s' },
  { id: 7, x: 576, y: 55, color: '#f7d58b', glow: 'rgba(247,213,139,0.65)', duration: '4.0s', delay: '-0.6s' },
  { id: 8, x: 662, y: 44, color: '#f4e3b8', glow: 'rgba(244,227,184,0.65)', duration: '3.3s', delay: '-2.4s' },
  { id: 9, x: 744, y: 26, color: '#5fa87c', glow: 'rgba(95,168,124,0.55)', duration: '3.7s', delay: '-1.6s' },
  { id: 10, x: 836, y: 48, color: '#f7d58b', glow: 'rgba(247,213,139,0.65)', duration: '3.0s', delay: '-0.3s' },
  { id: 11, x: 924, y: 55, color: '#d4494d', glow: 'rgba(212,73,77,0.58)', duration: '3.9s', delay: '-1.9s' },
  { id: 12, x: 1012, y: 44, color: '#f7d58b', glow: 'rgba(247,213,139,0.65)', duration: '3.4s', delay: '-2.7s' },
  { id: 13, x: 1094, y: 25, color: '#f4e3b8', glow: 'rgba(244,227,184,0.65)', duration: '4.1s', delay: '-0.8s' },
  { id: 14, x: 1184, y: 46, color: '#5fa87c', glow: 'rgba(95,168,124,0.55)', duration: '3.3s', delay: '-1.3s' },
  { id: 15, x: 1272, y: 54, color: '#f7d58b', glow: 'rgba(247,213,139,0.65)', duration: '3.6s', delay: '-2.2s' },
  { id: 16, x: 1362, y: 42, color: '#d4494d', glow: 'rgba(212,73,77,0.58)', duration: '3.0s', delay: '-0.5s' },
];

export function WinterAtmosphere() {
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#081511] via-[#0e231c] to-[#091713]"
      aria-hidden="true"
    >
      {/* Cozy winter evergreen & bokeh background image */}
      {!bgFailed && (
        <img
          src={christmasNightBg}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setBgFailed(true)}
          className="h-full w-full object-cover object-center opacity-90"
        />
      )}

      {/* Measured contrast scrim so cream & gold type remains effortlessly legible */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#071410]/65 via-[#0a1c16]/45 to-[#071410]/78" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(11,27,21,0.18)_0%,rgba(6,16,12,0.62)_100%)]" />

      {/* Sparkling four-point stars */}
      {STARS.map((star) => (
        <svg
          key={star.id}
          viewBox="0 0 24 24"
          width={star.size}
          height={star.size}
          className="animate-twinkle absolute text-[#f0d89a]"
          style={
            {
              top: star.top,
              left: star.left,
              '--star-duration': star.duration,
              '--star-delay': star.delay,
            } as CSSProperties
          }
        >
          <path
            fill="currentColor"
            d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z"
          />
        </svg>
      ))}

      {/* Delicate string of warm Christmas fairy lights draped across the top */}
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="xMidYMin slice"
        className="absolute inset-x-0 top-0 h-[76px] w-full sm:h-[92px] md:h-[104px]"
      >
        <defs>
          <radialGradient id="bulb-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde4a2" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fde4a2" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft pine wire cord */}
        <path
          d="M-20 8 Q 200 94 400 20 Q 575 88 744 18 Q 925 88 1094 18 Q 1275 88 1460 12"
          fill="none"
          stroke="rgba(16, 36, 26, 0.92)"
          strokeWidth="2.4"
        />

        {LIGHT_BULBS.map((bulb) => (
          <g
            key={bulb.id}
            transform={`translate(${bulb.x}, ${bulb.y})`}
            className="animate-bulb"
            style={
              {
                transformOrigin: `${bulb.x}px ${bulb.y}px`,
                '--bulb-duration': bulb.duration,
                '--bulb-delay': bulb.delay,
              } as CSSProperties
            }
          >
            {/* Socket */}
            <rect x="-2.4" y="-5" width="4.8" height="6" rx="1" fill="#182e24" />
            {/* Warm radial halo */}
            <circle cx="0" cy="8" r="19" fill={bulb.glow} opacity="0.28" />
            {/* Teardrop glass bulb */}
            <path
              d="M0 1 C 4.2 1 5.4 6 4.5 9.8 C 3.8 12.6 2 14.5 0 14.5 C -2 14.5 -3.8 12.6 -4.5 9.8 C -5.4 6 -4.2 1 0 1 Z"
              fill={bulb.color}
            />
            {/* Tiny specular glint */}
            <ellipse cx="-1.6" cy="6.2" rx="1" ry="2.2" fill="rgba(255,255,255,0.6)" />
          </g>
        ))}
      </svg>

      {/* Cute gently falling snowflakes */}
      {SNOWFLAKES.map((flake) => (
        <div
          key={flake.id}
          className="animate-snowfall absolute -top-6"
          style={
            {
              left: flake.left,
              '--snow-duration': flake.duration,
              '--snow-delay': flake.delay,
              '--snow-drift': flake.drift,
              '--snow-opacity': flake.opacity,
            } as CSSProperties
          }
        >
          {flake.crystal ? (
            <svg
              viewBox="0 0 24 24"
              width={flake.size}
              height={flake.size}
              className="text-[#fdf9f2]"
            >
              <g
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                fill="none"
              >
                <line x1="12" y1="2" x2="12" y2="22" />
                <line x1="3.3" y1="7" x2="20.7" y2="17" />
                <line x1="20.7" y1="7" x2="3.3" y2="17" />
                <path d="M10 5l2 2 2-2M10 19l2-2 2 2" />
              </g>
            </svg>
          ) : (
            <span
              className="block rounded-full bg-[#fdf9f2]"
              style={{
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                boxShadow: '0 0 6px rgba(253,249,242,0.55)',
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
