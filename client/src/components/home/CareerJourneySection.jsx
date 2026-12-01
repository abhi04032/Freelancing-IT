import { useState } from 'react';
import { CAREER_JOURNEY_STAGES } from '../../config/constants.js';
import { RevealOnScroll } from '../motion/RevealOnScroll.jsx';
import { ServiceIcon } from '../ui/IconMap.jsx';

export function CareerJourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="journey"
      className="py-16 sm:py-20 bg-white border-b border-surface-container-high/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-12">
        <RevealOnScroll className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-xs font-bold uppercase tracking-wider text-secondary">
            <span>Career Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-primary tracking-tight">
            A Structured Path From Profile Upgrade to Career Growth
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant">
            An intentional 6-stage pathway built for US IT professionals—from
            initial profile evaluation through interview readiness and ongoing
            growth.
          </p>
        </RevealOnScroll>

        {/* Interactive 6-Stage Progression Bar (Desktop) */}
        <RevealOnScroll delayMs={80}>
          <div className="hidden lg:flex items-center justify-between relative px-4 py-3 rounded-2xl bg-surface-container-low border border-surface-container-high">
            <div
              aria-hidden="true"
              className="absolute left-12 right-12 top-1/2 -translate-y-1/2 h-0.5 bg-surface-container-highest"
            />
            <div
              aria-hidden="true"
              style={{ width: `${(activeIndex / (CAREER_JOURNEY_STAGES.length - 1)) * 84}%` }}
              className="absolute left-12 top-1/2 -translate-y-1/2 h-0.5 bg-brand-accent transition-all duration-300"
            />
            {CAREER_JOURNEY_STAGES.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              const isReached = idx <= activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="relative z-10 flex flex-col items-center gap-1.5 group focus-visible:outline-none"
                >
                  <span
                    className={`w-9 h-9 rounded-full text-xs font-bold flex items-center justify-center transition-all ${
                      isSelected
                        ? 'bg-brand-accent text-white ring-4 ring-brand-accent/20 scale-110'
                        : isReached
                        ? 'bg-navy-primary text-white'
                        : 'bg-white text-navy-primary border border-surface-container-highest'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span
                    className={`text-xs font-semibold transition-colors ${
                      isSelected ? 'text-brand-accent' : 'text-navy-primary'
                    }`}
                  >
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        {/* 6-Stage Interactive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAREER_JOURNEY_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <RevealOnScroll key={stage.step} delayMs={idx * 60}>
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  className={`h-full rounded-2xl p-6 border transition-all duration-200 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                    isActive
                      ? 'bg-white border-brand-accent shadow-[0_12px_28px_-6px_rgba(47,128,237,0.16)] -translate-y-1'
                      : 'bg-white border-surface-container-high shadow-sm hover:border-brand-accent/60 hover:-translate-y-0.5'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center transition-colors ${
                          isActive
                            ? 'bg-brand-accent text-white'
                            : 'bg-surface-container text-navy-primary'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <ServiceIcon
                        name={stage.iconName}
                        className={`w-6 h-6 transition-colors ${
                          isActive ? 'text-brand-accent' : 'text-secondary'
                        }`}
                      />
                    </div>
                    <h3 className="font-bold text-lg text-navy-primary mb-1">
                      {idx + 1}. {stage.title}
                    </h3>
                    <p className="text-xs text-secondary font-semibold uppercase tracking-wider mb-2">
                      {stage.subtitle}
                    </p>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-surface-container-low text-xs font-medium text-secondary">
                    Outcome: {stage.outcome}
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
