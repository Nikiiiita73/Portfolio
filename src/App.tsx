import { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { CredentialsSection } from './components/CredentialsSection';
import { EducationConnectSection } from './components/EducationConnectSection';
import { FloatingDock, type SectionId } from './components/FloatingDock';
import { HeroCanvas } from './components/HeroCanvas';
import { InternshipsSection } from './components/InternshipsSection';
import { ProfileCard } from './components/ProfileCard';
import { ProjectsSection } from './components/ProjectsSection';

const SECTION_IDS: SectionId[] = [
  'home',
  'about',
  'skills',
  'credentials',
  'internships',
  'projects',
  'education',
  'connect',
];

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [ambientGrid, setAmbientGrid] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const handleNotify = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.32;
      let current: SectionId = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        current = 'connect';
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  return (
    <div
      className={`min-h-screen w-full bg-[#090B0A] text-[#F8FAFC] ${
        ambientGrid ? 'bg-subtle-grid' : ''
      }`}
    >
      <div className="mx-auto grid w-full max-w-[1640px] items-start gap-8 px-6 py-5 lg:grid-cols-[360px_minmax(0,1fr)] lg:px-10 lg:pr-24 xl:grid-cols-[400px_minmax(0,1fr)] xl:gap-10">
        {/* Left Sticky Full-Height Profile Card */}
        <ProfileCard onNotify={handleNotify} />

        {/* Right Scrollable Full-Width Main Canvas */}
        <main className="w-full min-w-0">
          <HeroCanvas
            ambientGrid={ambientGrid}
            onToggleGrid={() => setAmbientGrid((prev) => !prev)}
          />
          <AboutSection />
          <CapabilitiesSection />
          <CredentialsSection />
          <InternshipsSection />
          <ProjectsSection />
          <EducationConnectSection onNotify={handleNotify} />
        </main>
      </div>

      {/* Right-Edge Vertical Floating Dock (Bottom Pill on Mobile) */}
      <FloatingDock activeSection={activeSection} />

      {/* Emerald Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#22C55E]/40 bg-[#111412]/95 px-4 py-2.5 font-mono text-xs text-[#F8FAFC] shadow-2xl shadow-black/70 backdrop-blur-md lg:bottom-6 lg:left-auto lg:right-24 lg:translate-x-0"
        >
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#22C55E] text-[#090B0A]">
            <Check className="h-3 w-3" aria-hidden="true" />
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
