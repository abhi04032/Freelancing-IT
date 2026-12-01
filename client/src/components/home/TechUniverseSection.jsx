import { useState } from 'react';
import { TECH_STACKS } from '../../config/constants.js';
import { RevealOnScroll } from '../motion/RevealOnScroll.jsx';

const FILTERS = [
  { key: 'all', label: 'All Disciplines' },
  { key: 'engineering', label: 'Backend & Full Stack' },
  { key: 'cloud', label: 'Cloud & DevOps' },
  { key: 'data', label: 'Data & Analysis' },
];

export function TechUniverseSection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered =
    activeFilter === 'all'
      ? TECH_STACKS
      : TECH_STACKS.filter((item) => item.category === activeFilter);

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-surface-container-high/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
        <RevealOnScroll className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-xs font-bold uppercase tracking-wider text-secondary">
            <span>Specialization Stacks</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-primary tracking-tight">
            Your Technology Skills Deserve Clear Positioning
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant">
            We support IT professionals across core US engineering stacks
            (supported career advisory focus areas, not confirmed openings).
          </p>
        </RevealOnScroll>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter technology stacks">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveFilter(filter.key)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                  active
                    ? 'bg-navy-primary text-white shadow-sm'
                    : 'bg-surface-container-low text-secondary hover:bg-surface-container'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3.5">
          {filtered.map((stack) => (
            <div
              key={stack.name}
              className="bg-white p-3.5 rounded-xl border border-surface-container-high hover:border-brand-accent shadow-sm hover:shadow-md transition-all flex items-center gap-2.5"
            >
              <span className={`w-2.5 h-2.5 rounded-full ${stack.dotColor} shrink-0`} />
              <div className="min-w-0">
                <p className="font-bold text-xs text-navy-primary leading-tight truncate">
                  {stack.name}
                </p>
                <p className="text-[10px] text-outline truncate">{stack.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
