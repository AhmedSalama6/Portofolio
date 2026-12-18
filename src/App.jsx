import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SECTIONS } from './data/content';
import Navbar from './components/Navbar';
import PipelineSection from './components/PipelineSection';
import HeroSection from './components/HeroSection';
import ProfileSection from './components/ProfileSection';
import SkillsSection from './components/SkillsSection';
import WorkSection from './components/WorkSection';
import PathSection from './components/PathSection';
import ServeSection from './components/ServeSection';

const SECTION_COMPONENTS = {
  raw: HeroSection,
  profile: ProfileSection,
  skills: SkillsSection,
  work: WorkSection,
  path: PathSection,
  serve: ServeSection,
};

export default function App() {
  const [activeSection, setActiveSection] = useState('raw');

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas text-ink">
        {/* Transparent data engineering schematic background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <img
            src="/data-engineering-bg.svg"
            alt=""
            className="h-full w-full object-cover object-right opacity-45"
          />
        </div>

        <a
          href="#raw"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-teal focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-canvas"
        >
          Skip to content
        </a>

        <Navbar activeSection={activeSection} />

        <main className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {SECTIONS.map((section, index) => {
            const SectionComponent = SECTION_COMPONENTS[section.id];
            return (
              <PipelineSection
                key={section.id}
                id={section.id}
                code={section.code}
                isActive={activeSection === section.id}
                isFirst={index === 0}
                isLast={index === SECTIONS.length - 1}
              >
                <SectionComponent />
              </PipelineSection>
            );
          })}
        </main>
      </div>
    </MotionConfig>
  );
}
