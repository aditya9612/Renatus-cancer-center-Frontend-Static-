import { ArrowRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CarePathwaysExplorer } from '@/components/animations/CarePathwaysExplorer';
import { LiquidAuroraBackground } from '@/components/animations/LiquidAuroraBackground';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';

export function TreatmentsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [explorerAccent, setExplorerAccent] = useState('#167C80');

  return (
    <section
      ref={sectionRef}
      className="section-padding relative overflow-hidden bg-gradient-to-b from-white via-soft-white to-white"
      style={{ '--pathway-accent': explorerAccent } as CSSProperties}
    >
      {/* Liquid Aurora + Flowing Silk Waves + Floating Motes Backdrop */}
      <div className="renatus-aurora-ambient" aria-hidden="true">
        <div className="renatus-aurora-mesh" />
        <div className="renatus-aurora-ribbon renatus-aurora-ribbon-1" />
        <div className="renatus-aurora-ribbon renatus-aurora-ribbon-2" />
        <div className="renatus-liquid-orb renatus-liquid-orb-1" />
        <div className="renatus-liquid-orb renatus-liquid-orb-2" />
        <div className="renatus-liquid-orb renatus-liquid-orb-3" />
        <LiquidAuroraBackground containerRef={sectionRef} accentColor={explorerAccent} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal direction="left">
            <SectionHeading
              eyebrow="Treatments & Specialities"
              title="Integrated Oncology & Supportive Care"
              description="Explore the confirmed clinical and supportive care departments offered at Renatus Cancer Centre through our interactive pathway guide below."
            />
          </Reveal>

          <Reveal direction="right" delay={0.08}>
            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal transition hover:text-navy"
            >
              <span>View All Departments</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Interactive 3D Stacked Pathways Explorer */}
        <Reveal delay={0.06}>
          <CarePathwaysExplorer onAccentChange={setExplorerAccent} />
        </Reveal>
      </div>
    </section>
  );
}
