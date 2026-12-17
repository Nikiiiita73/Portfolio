import { useMemo, useState } from 'react';
import { Award, Briefcase, Cpu, Trophy } from 'lucide-react';
import { type CredentialFilter, PROFILE } from '../data/profile';

const FILTER_PILLS: CredentialFilter[] = [
  'All',
  'Job Simulations',
  'AI & Data',
  'Competitions',
];

const TYPE_ICONS = {
  'Job Simulations': Briefcase,
  'AI & Data': Cpu,
  Competitions: Trophy,
} as const;

export function CredentialsSection() {
  const [activeFilter, setActiveFilter] = useState<CredentialFilter>('All');

  const counts = useMemo(
    () => ({
      All: PROFILE.credentials.length,
      'Job Simulations': PROFILE.credentials.filter((c) =>
        c.categories.includes('Job Simulations'),
      ).length,
      'AI & Data': PROFILE.credentials.filter((c) =>
        c.categories.includes('AI & Data'),
      ).length,
      Competitions: PROFILE.credentials.filter((c) =>
        c.categories.includes('Competitions'),
      ).length,
    }),
    [],
  );

  const visibleCredentials = useMemo(() => {
    if (activeFilter === 'All') {
      return PROFILE.credentials;
    }
    return PROFILE.credentials.filter((item) =>
      item.categories.includes(activeFilter),
    );
  }, [activeFilter]);

  return (
    <section id="credentials" className="w-full py-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">
              03 // CREDENTIALS &amp; SIMULATIONS
            </p>
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Certifications &amp; Job Simulations
          </h2>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter credentials"
        >
          {FILTER_PILLS.map((pill) => {
            const isActive = activeFilter === pill;
            return (
              <button
                key={pill}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(pill)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all ${
                  isActive
                    ? 'border-[#22C55E] bg-gradient-to-r from-[#16A34A] to-[#22C55E] font-semibold text-[#090B0A] shadow-[0_0_18px_rgba(34,197,94,0.28)]'
                    : 'border-white/[0.08] bg-[#111412] text-[#9CA3AF] hover:border-white/20 hover:text-[#F8FAFC]'
                }`}
              >
                <span>{pill}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isActive
                      ? 'bg-[#090B0A]/20 text-[#090B0A]'
                      : 'bg-[#090B0A] text-[#9CA3AF]'
                  }`}
                >
                  {counts[pill]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibleCredentials.map((item) => {
          const Icon = TYPE_ICONS[item.type] ?? Award;

          return (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#111412] p-7 transition-all hover:-translate-y-0.5 hover:border-[#22C55E]/50 xl:p-9"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/[0.08] bg-[#090B0A] text-[#22C55E] transition-colors group-hover:border-[#22C55E]/40">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>

                  {item.issuer && (
                    <span className="rounded-full border border-white/[0.08] bg-[#090B0A] px-3 py-1 font-mono text-[11px] font-medium text-[#F8FAFC]">
                      {item.issuer}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-[#F8FAFC]">
                  {item.issuer ? `${item.issuer} — ${item.title}` : item.title}
                </h3>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                {item.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-[#22C55E]/25 bg-[#22C55E]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#22C55E]"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
