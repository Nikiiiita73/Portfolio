import { useEffect, useState } from 'react';
import { Globe, SlidersHorizontal } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface HeroCanvasProps {
  ambientGrid: boolean;
  onToggleGrid: () => void;
}

function useIstClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const datePart = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(now);

  const timePart = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now);

  return { datePart, timePart };
}

export function HeroCanvas({ ambientGrid, onToggleGrid }: HeroCanvasProps) {
  const { datePart, timePart } = useIstClock();

  return (
    <section id="home" className="w-full pb-12">
      {/* Top Header Bar aligned across full width of right column */}
      <header className="flex w-full flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-3.5">
          <img
            src="/profile.jpeg"
            alt={PROFILE.name}
            className="h-10 w-10 rounded-full border border-[#22C55E]/50 object-cover object-top"
          />
          <div>
            <p className="font-display text-sm font-semibold text-[#F8FAFC] sm:text-base">
              {PROFILE.name}
            </p>
            <p className="text-xs text-[#9CA3AF]">{PROFILE.roleSubtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            className="flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#111412] px-4 py-2 font-mono text-xs text-[#9CA3AF]"
            aria-label="Current date and time in IST"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
            <span>{datePart}</span>
            <span className="text-white/20">/</span>
            <span className="text-[#F8FAFC]">{timePart} IST</span>
          </div>

          <button
            type="button"
            onClick={onToggleGrid}
            aria-label={ambientGrid ? 'Disable subtle grid overlay' : 'Enable subtle grid overlay'}
            title={ambientGrid ? 'Grid overlay: On' : 'Grid overlay: Off'}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              ambientGrid
                ? 'border-[#22C55E]/40 bg-[#111412] text-[#22C55E]'
                : 'border-white/[0.08] bg-[#111412] text-[#9CA3AF] hover:text-[#F8FAFC]'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Spacious Full-Desktop Hero Card */}
      <div className="relative mt-7 flex min-h-[520px] w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111412]/75 p-8 xl:min-h-[580px] xl:p-12">
        {/* Flowing 3D-style glowing emerald SVG wave positioned cleanly on right/background */}
        <svg
          viewBox="0 0 1100 520"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-85"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient
              id="emeraldRibbonMain"
              x1="120"
              y1="470"
              x2="1080"
              y2="90"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#16A34A" stopOpacity="0.06" />
              <stop offset="32%" stopColor="#22C55E" stopOpacity="0.45" />
              <stop offset="68%" stopColor="#4ADE80" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#16A34A" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient
              id="emeraldRibbonAccent"
              x1="200"
              y1="490"
              x2="1100"
              y2="140"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#16A34A" stopOpacity="0" />
              <stop offset="52%" stopColor="#22C55E" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
            </linearGradient>
            <filter id="ribbonGlow" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="14" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            d="M80 465C265 430 390 270 590 300C775 328 875 415 1135 160"
            stroke="url(#emeraldRibbonMain)"
            strokeWidth="26"
            strokeLinecap="round"
            filter="url(#ribbonGlow)"
          />
          <path
            d="M110 495C295 455 418 302 615 332C798 360 898 442 1140 192"
            stroke="url(#emeraldRibbonAccent)"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>

        {/* Top Hero Content Row */}
        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Headline & Highlight Pills */}
          <div className="lg:col-span-8 xl:col-span-9">
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#F8FAFC] lg:text-5xl xl:text-[3.4rem]">
              I&apos;m turning ideas into{' '}
              <span className="my-1 inline-block rounded-2xl bg-gradient-to-r from-[#16A34A] to-[#22C55E] px-3.5 py-0.5 text-[#090B0A] shadow-[0_0_28px_rgba(34,197,94,0.35)]">
                impactful software
              </span>{' '}
              <span className="my-1 inline-block rounded-2xl bg-gradient-to-r from-[#16A34A] to-[#22C55E] px-3.5 py-0.5 text-[#090B0A] shadow-[0_0_28px_rgba(34,197,94,0.35)]">
                &amp; intelligent technology
              </span>{' '}
              solutions.
            </h1>

            {/* Truthful Profile Counters */}
            <div className="mt-10 flex flex-wrap items-center gap-10 sm:gap-14">
              <div>
                <p className="font-display text-4xl font-extrabold tracking-tight text-[#F8FAFC] xl:text-5xl">
                  6<span className="text-[#22C55E]">+</span>
                </p>
                <p className="mt-1.5 text-xs font-medium text-[#9CA3AF] sm:text-sm">
                  Certifications &amp; Simulations
                </p>
              </div>

              <div className="h-12 w-px bg-white/[0.08]" aria-hidden="true" />

              <div>
                <p className="font-display text-4xl font-extrabold tracking-tight text-[#F8FAFC] xl:text-5xl">
                  {PROFILE.topSkillsCount}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[#9CA3AF] sm:text-sm">
                  Core Top Skills
                </p>
              </div>
            </div>
          </div>

          {/* Rotating Circular Badge positioned cleanly on right */}
          <div className="flex justify-start lg:col-span-4 lg:justify-end xl:col-span-3">
            <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-white/[0.08] bg-[#090B0A]/85 shadow-2xl shadow-black/60 backdrop-blur-sm xl:h-52 xl:w-52">
              <svg
                viewBox="0 0 180 180"
                className="animate-spin-slow h-full w-full"
                aria-label="Zeal College Pune B.Tech IT 2024"
              >
                <defs>
                  <path
                    id="badgeCirclePath"
                    d="M 90, 90 m -66, 0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0"
                  />
                </defs>
                <text
                  fill="#9CA3AF"
                  fontSize="10.2"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="2.8"
                >
                  <textPath href="#badgeCirclePath" startOffset="0%">
                    ZEAL COLLEGE • PUNE • B.TECH IT • 2024 •
                  </textPath>
                </text>
              </svg>

              {/* Center Wireframe Globe / Ring */}
              <div className="absolute flex h-20 w-20 items-center justify-center rounded-full border border-[#22C55E]/40 bg-[#111412] shadow-[0_0_24px_rgba(34,197,94,0.2)] xl:h-24 xl:w-24">
                <svg
                  viewBox="0 0 64 64"
                  className="h-11 w-11 text-[#22C55E] xl:h-12 xl:w-12"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1.6" />
                  <ellipse cx="32" cy="32" rx="10" ry="22" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M10 32H54" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M14 21H50" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.65" />
                  <path d="M14 43H50" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.65" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Credentials & Skills Strip */}
        <div className="relative z-10 mt-10 flex flex-col gap-4 border-t border-white/[0.08] pt-6">
          <div className="flex items-center gap-2 font-mono text-xs text-[#9CA3AF]">
            <Globe className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
            <span>Credentials, Simulations &amp; Core Stack (2024–2026)</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PROFILE.heroStripTags.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/[0.08] bg-[#090B0A]/85 px-3 py-1 font-mono text-[11px] text-[#9CA3AF] transition-colors hover:border-[#22C55E]/40 hover:text-[#F8FAFC]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
