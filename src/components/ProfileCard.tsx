import { useEffect, useState } from 'react';
import { ArrowUpRight, FileText, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface ProfileCardProps {
  onNotify: (message: string) => void;
}

function useTypingCycle(phrases: string[]) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(phrases[0]?.length ?? 0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex] ?? '';
    let delay = isDeleting ? 38 : 72;

    if (!isDeleting && charIndex === current.length) {
      delay = 1900;
    } else if (isDeleting && charIndex === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charIndex === current.length) {
        setIsDeleting(true);
        return;
      }
      if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        return;
      }
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex, phrases]);

  return (phrases[phraseIndex] ?? '').slice(0, charIndex);
}

export function ProfileCard({ onNotify }: ProfileCardProps) {
  const typedText = useTypingCycle(PROFILE.typingPhrases);

  const hasEmail = PROFILE.optionalChannels.email.trim().length > 0;
  const hasGithub = PROFILE.optionalChannels.github.trim().length > 0;
  const hasCv = PROFILE.optionalChannels.cvUrl.trim().length > 0;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.linkedinUrl);
      onNotify('LinkedIn profile URL copied to clipboard');
    } catch {
      onNotify('LinkedIn: linkedin.com/in/nikita-awari-a4a981332');
    }
  };

  const handleGithubClick = () => {
    if (hasGithub) {
      window.open(PROFILE.optionalChannels.github, '_blank', 'noopener,noreferrer');
      return;
    }
    onNotify('GitHub slot ready — add your URL in src/data/profile.ts');
  };

  const handleCvClick = () => {
    if (hasCv) {
      window.open(PROFILE.optionalChannels.cvUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    onNotify('CV placeholder — link your resume PDF in src/data/profile.ts');
  };

  return (
    <aside
      className="lg:sticky lg:top-5 lg:h-[calc(100vh-2.5rem)]"
      aria-label="Nikita Awari profile card"
    >
      <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111412] p-6 shadow-2xl shadow-black/60">
        {/* Top Row: Monogram Logo + Vertical Social Stack */}
        <div className="relative z-20 flex shrink-0 items-start justify-between">
          <a
            href="#home"
            className="group flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-[#090B0A]/90 transition-colors hover:border-[#22C55E]/50"
            aria-label="Nikita Awari monogram"
          >
            <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none" aria-hidden="true">
              <path
                d="M7 26V10L16 26V10"
                stroke="#F8FAFC"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M21 26L25.5 10L30 26M22.5 21H28.5"
                stroke="#22C55E"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <div className="flex flex-col gap-2">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-[#090B0A]/85 text-[#9CA3AF] transition-all hover:border-[#22C55E]/60 hover:text-[#22C55E]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleGithubClick}
              aria-label="GitHub Profile Placeholder"
              title={hasGithub ? 'GitHub Profile' : 'GitHub placeholder (add URL in profile.ts)'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-[#090B0A]/85 text-[#9CA3AF] transition-all hover:border-[#22C55E]/60 hover:text-[#F8FAFC]"
            >
              <GitHubIcon className="h-4 w-4" />
            </button>

            {hasEmail ? (
              <a
                href={`mailto:${PROFILE.optionalChannels.email}`}
                aria-label="Send Email"
                title={PROFILE.optionalChannels.email}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-[#090B0A]/85 text-[#9CA3AF] transition-all hover:border-[#22C55E]/60 hover:text-[#22C55E]"
              >
                <Mail className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={handleCopyLink}
                aria-label="Copy LinkedIn URL"
                title="Copy LinkedIn URL"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-[#090B0A]/85 text-[#9CA3AF] transition-all hover:border-[#22C55E]/60 hover:text-[#22C55E]"
              >
                <Mail className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Center Portrait Area — stretches cleanly to fill card height */}
        <div className="group/portrait relative -mt-8 mb-5 min-h-[340px] flex-1 overflow-hidden rounded-2xl border border-white/[0.06] bg-[#090B0A] aspect-[3/4] lg:aspect-auto">
          <img
            src="/profile.jpeg"
            alt={PROFILE.name}
            className="h-full w-full object-cover object-[50%_14%] grayscale-[30%] contrast-105 brightness-95 transition-all duration-500 group-hover/portrait:scale-[1.02] group-hover/portrait:grayscale-0"
          />

          {/* Top & side subtle vignette so overlays remain crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111412]/70 via-transparent to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[#111412]/80 to-transparent"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 top-1/4 h-48 w-48 rounded-full bg-[#22C55E]/10 blur-3xl"
          />

          {/* Left-edge rotated status indicator */}
          <div className="absolute left-3.5 top-1/2 z-20 -translate-y-1/2">
            <div
              className="flex items-center gap-2 whitespace-nowrap font-mono text-[11px] tracking-wider text-[#F8FAFC]/90 drop-shadow"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              <span className="inline-block h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_10px_#22C55E]" />
              <span>{PROFILE.availabilityLabel}</span>
            </div>
          </div>

          {/* Bottom Dark Fade Gradient + Overlay Text */}
          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#111412] via-[#111412]/90 to-transparent px-5 pb-5 pt-24 pl-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#22C55E]">
              Pune · B.Tech IT
            </p>

            <h2 className="mt-1.5 min-h-[2.25rem] font-display text-xl font-bold tracking-tight text-[#F8FAFC] xl:text-2xl">
              <span>{typedText}</span>
              <span
                aria-hidden="true"
                className="animate-cursor ml-0.5 inline-block h-6 w-[2px] translate-y-1 bg-[#22C55E]"
              />
            </h2>

            <p className="mt-2.5 text-xs leading-relaxed text-[#9CA3AF] sm:text-[13px]">
              {PROFILE.cardBio}
            </p>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#connect"
            className="group flex flex-1 items-center justify-between rounded-full bg-gradient-to-r from-[#16A34A] to-[#22C55E] p-1.5 pr-5 text-sm font-semibold text-[#090B0A] shadow-[0_0_24px_rgba(34,197,94,0.25)] transition-all hover:brightness-110"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#090B0A] text-[#22C55E] transition-transform group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>Let&apos;s talk</span>
            <span className="w-2" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleCvClick}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#090B0A] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#22C55E]/50 hover:text-[#22C55E]"
          >
            <FileText className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
            <span>Download CV</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
