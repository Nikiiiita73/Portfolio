import { Briefcase, Calendar } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function InternshipsSection() {
  return (
    <section id="internships" className="w-full py-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">
              04 // INTERNSHIP EXPERIENCE
            </p>
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Internship Experience
          </h2>
        </div>

        <span className="rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#22C55E]">
          {PROFILE.internships.length} Internships
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {PROFILE.internships.map((item, idx) => (
          <article
            key={item.id}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111412] p-7 transition-all hover:-translate-y-0.5 hover:border-[#22C55E]/50 xl:p-8"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/[0.08] bg-[#090B0A] text-[#22C55E] transition-colors group-hover:border-[#22C55E]/40">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#22C55E]">
                  <Calendar className="h-3 w-3" aria-hidden="true" />
                  {item.period}
                </span>
              </div>

              <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                0{idx + 1} // {item.organization}
              </p>

              <h3 className="mt-1.5 font-display text-lg font-bold text-[#F8FAFC]">
                {item.organization} — {item.role}
              </h3>

              <ul className="mt-4 border-t border-white/[0.06] pt-4">
                <li className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]"
                  />
                  <span>{item.summary}</span>
                </li>
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
