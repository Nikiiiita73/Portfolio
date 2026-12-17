import { PROFILE } from '../data/profile';

const HIGHLIGHT_PHRASES = [
  'Content Lead at Apna Coding',
  'Greenfich',
  'Technical Research Intern at Brixs',
  'Technology Job Simulation with Deloitte',
  'Software Engineering, Cloud Engineering, and Technology',
];

function renderHighlightedParagraph(text: string) {
  const escaped = HIGHLIGHT_PHRASES.map((phrase) =>
    phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
  );
  const pattern = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = text.split(pattern);

  return parts.map((part, idx) =>
    HIGHLIGHT_PHRASES.includes(part) ? (
      <strong key={idx} className="font-semibold text-[#F8FAFC]">
        {part}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    ),
  );
}

export function AboutSection() {
  return (
    <section id="about" className="w-full py-10">
      <div className="mb-5 flex items-center gap-3">
        <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">
          01 // ABOUT
        </p>
      </div>

      <div className="w-full rounded-3xl border border-white/[0.08] bg-[#111412] p-7 xl:p-9">
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Aspiring Software &amp; Cloud Engineer
          </h2>
          <span className="font-mono text-xs text-[#22C55E]">{PROFILE.location}</span>
        </div>

        <div className="mt-6 space-y-4 border-l-2 border-[#22C55E]/60 pl-5">
          {PROFILE.summaryParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-sm leading-relaxed text-[#9CA3AF] sm:text-base sm:leading-7"
            >
              {renderHighlightedParagraph(paragraph)}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
