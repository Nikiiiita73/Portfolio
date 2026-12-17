import { ArrowUpRight, Copy, GraduationCap, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { LinkedInIcon } from './BrandIcons';

interface EducationConnectSectionProps {
  onNotify: (message: string) => void;
}

export function EducationConnectSection({ onNotify }: EducationConnectSectionProps) {
  const email = PROFILE.optionalChannels.email.trim();

  const handleCopyLinkedIn = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.linkedinUrl);
      onNotify('LinkedIn URL copied to clipboard');
    } catch {
      onNotify('LinkedIn: linkedin.com/in/nikita-awari-a4a981332');
    }
  };

  const handleCopyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      onNotify(`Email copied: ${email}`);
    } catch {
      onNotify(`Email: ${email}`);
    }
  };

  return (
    <>
      {/* 06 // EDUCATION */}
      <section id="education" className="w-full py-10">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">
            06 // EDUCATION
          </p>
        </div>

        <div className="relative w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111412] p-7 xl:p-9">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#22C55E] to-[#16A34A]"
          />

          <div className="flex flex-col justify-between gap-4 pl-2 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#22C55E]/30 bg-[#090B0A] text-[#22C55E]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                  {PROFILE.education.institution}
                </h2>
                <p className="mt-1 text-sm text-[#9CA3AF] sm:text-base">
                  {PROFILE.education.degree}
                </p>
              </div>
            </div>

            <span className="inline-flex w-fit items-center rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-4 py-1.5 font-mono text-xs font-medium text-[#22C55E]">
              {PROFILE.education.dateLabel}
            </span>
          </div>
        </div>
      </section>

      {/* 07 // CONNECT */}
      <section id="connect" className="w-full pb-20 pt-10 lg:pb-12">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">
            07 // CONNECT
          </p>
        </div>

        <div className="w-full rounded-3xl border border-white/[0.08] bg-[#111412] p-7 xl:p-9">
          <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#090B0A] px-3.5 py-1 font-mono text-xs text-[#9CA3AF]">
                <MapPin className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                {PROFILE.location}
              </span>

              <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                Let&apos;s connect for internship opportunities
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#9CA3AF]">
                Actively seeking opportunities in Software Engineering, Cloud Engineering,
                and Technology where I can apply my skills and learn from industry professionals.
              </p>

              {email && (
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/35 bg-[#090B0A] px-4 py-2 font-mono text-xs text-[#F8FAFC] transition-colors hover:border-[#22C55E] hover:text-[#22C55E]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                    <span>{email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#090B0A] px-3 py-2 font-mono text-[11px] text-[#9CA3AF] transition-colors hover:border-[#22C55E]/40 hover:text-[#F8FAFC]"
                  >
                    <Copy className="h-3 w-3 text-[#22C55E]" aria-hidden="true" />
                    <span>Copy Email</span>
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#16A34A] to-[#22C55E] px-5 py-3 text-sm font-semibold text-[#090B0A] shadow-[0_0_24px_rgba(34,197,94,0.28)] transition-all hover:brightness-110"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyLinkedIn}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#090B0A] px-4 py-3 font-mono text-xs text-[#9CA3AF] transition-colors hover:border-[#22C55E]/50 hover:text-[#F8FAFC]"
              >
                <Copy className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                <span>Copy LinkedIn URL</span>
              </button>
            </div>
          </div>

          <footer className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/[0.08] pt-5 font-mono text-xs text-[#9CA3AF] sm:flex-row sm:items-center">
            <span>{PROFILE.name}</span>
            <span>
              {email ? `${email} · ` : ''}
              {PROFILE.education.institution}
            </span>
          </footer>
        </div>
      </section>
    </>
  );
}
