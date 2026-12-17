import {
  ArrowUp,
  Award,
  Briefcase,
  Cpu,
  FolderGit2,
  GraduationCap,
  Home,
  MessageSquare,
  User,
} from 'lucide-react';

export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'credentials'
  | 'internships'
  | 'projects'
  | 'education'
  | 'connect';

interface FloatingDockProps {
  activeSection: SectionId;
}

const DOCK_ITEMS: { id: SectionId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'credentials', label: 'Credentials', icon: Award },
  { id: 'internships', label: 'Internships', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'connect', label: 'Connect', icon: MessageSquare },
];

export function FloatingDock({ activeSection }: FloatingDockProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Right-Edge Vertical Floating Dock */}
      <nav
        aria-label="Section dock navigation"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#111412]/90 p-2 shadow-2xl shadow-black/60 backdrop-blur-md lg:right-6 lg:flex"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={item.label}
              title={item.label}
              className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                isActive
                  ? 'bg-gradient-to-br from-[#16A34A] to-[#22C55E] text-[#0B0D0C] shadow-[0_0_16px_rgba(34,197,94,0.4)]'
                  : 'text-[#9CA3AF] hover:bg-white/[0.06] hover:text-[#F8FAFC]'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span className="pointer-events-none absolute right-13 whitespace-nowrap rounded-lg border border-white/[0.08] bg-[#111412] px-2.5 py-1 font-mono text-[11px] text-[#F8FAFC] opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                {item.label}
              </span>
            </a>
          );
        })}

        <div className="my-1 h-px w-5 bg-white/[0.08]" />

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Scroll to top"
          className="flex h-10 w-10 items-center justify-center rounded-full text-[#9CA3AF] transition-colors hover:bg-white/[0.06] hover:text-[#22C55E]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      </nav>

      {/* Mobile / Tablet Bottom Floating Pill Dock */}
      <nav
        aria-label="Mobile dock navigation"
        className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/[0.1] bg-[#111412]/95 p-1.5 shadow-2xl shadow-black/70 backdrop-blur-md lg:hidden"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={item.label}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-all ${
                isActive
                  ? 'bg-gradient-to-br from-[#16A34A] to-[#22C55E] text-[#0B0D0C]'
                  : 'text-[#9CA3AF] hover:text-[#F8FAFC]'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          );
        })}

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="flex h-9 w-9 items-center justify-center rounded-full border-l border-white/[0.08] pl-1 text-[#9CA3AF] hover:text-[#22C55E]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      </nav>
    </>
  );
}
