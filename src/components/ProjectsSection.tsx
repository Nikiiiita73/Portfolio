import { Calendar, FolderGit2, Sparkles, Users } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function ProjectsSection() {
  return (
    <section id="projects" className="w-full py-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">
              05 // PROJECTS
            </p>
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Featured Projects
          </h2>
        </div>

        <span className="rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#22C55E]">
          {PROFILE.projects.length} Projects
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {PROFILE.projects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#111412] p-7 transition-all hover:-translate-y-0.5 hover:border-[#22C55E]/50 xl:p-8"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/[0.08] bg-[#090B0A] text-[#22C55E] transition-colors group-hover:border-[#22C55E]/40">
                  <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                </span>

                <div className="flex flex-wrap items-center justify-end gap-1.5">
                  {project.badge && (
                    <span className="rounded-full border border-white/15 bg-[#090B0A] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                      {project.badge}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#22C55E]">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {project.period}
                  </span>
                </div>
              </div>

              <p className="mt-5 font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                {project.code}
              </p>

              <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#F8FAFC]">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                {project.description}
              </p>

              {project.impact && (
                <div className="mt-4 rounded-2xl border border-[#22C55E]/20 bg-[#090B0A] p-3.5">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#22C55E]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Impact
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#F8FAFC]/90">
                    {project.impact}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-5 border-t border-white/[0.06] pt-4">
              {project.contributors && (
                <p className="mb-3 flex items-center gap-2 font-mono text-[11px] text-[#9CA3AF]">
                  <Users className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                  <span>Contributors: {project.contributors}</span>
                </p>
              )}

              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/[0.08] bg-[#090B0A] px-2.5 py-0.5 font-mono text-[11px] text-[#9CA3AF] transition-colors group-hover:border-[#22C55E]/30 group-hover:text-[#F8FAFC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
