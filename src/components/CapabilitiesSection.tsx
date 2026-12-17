import {
  BookOpenCheck,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Globe2,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

const PILLAR_ICONS = {
  'AI & Machine Learning': BrainCircuit,
  'C++ & Java': Code2,
  'DSA & Problem Solving': Cpu,
  'Data Technologies': Database,
  'Content & Research': BookOpenCheck,
  'Web3 Research': Globe2,
} as const;

export function CapabilitiesSection() {
  return (
    <section id="skills" className="w-full py-10">
      <div className="mb-5 flex items-center gap-3">
        <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">
          02 // CAPABILITIES &amp; TOP SKILLS
        </p>
      </div>

      {/* Core Technical Pillars Grid */}
      <div className="w-full rounded-3xl border border-white/[0.08] bg-[#111412] p-7 xl:p-9">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">
            Core Technical Pillars
          </p>
          <p className="font-mono text-[11px] text-[#22C55E]">
            Engineering &amp; Research Domains
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {PROFILE.corePillars.map((pillar) => {
            const Icon =
              PILLAR_ICONS[pillar.title as keyof typeof PILLAR_ICONS] ?? BrainCircuit;

            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-white/[0.07] bg-[#090B0A] p-5 transition-colors hover:border-[#22C55E]/45"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                  <span className="font-mono text-[10px] text-[#9CA3AF]">
                    {pillar.code}
                  </span>
                </div>
                <h4 className="mt-3.5 font-display text-base font-semibold text-[#F8FAFC]">
                  {pillar.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">
                  {pillar.focus}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
