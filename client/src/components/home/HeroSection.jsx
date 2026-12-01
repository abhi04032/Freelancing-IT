import { useEffect, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { Button } from '../ui/Button.jsx';

const HERO_BADGES = [
  {
    label: 'AWS & Cloud',
    dotClass: 'bg-brand-accent',
    posClass: '-top-4 left-0 sm:-left-4',
    animClass: 'animate-float-1',
  },
  {
    label: 'Java & Spring',
    dotClass: 'bg-emerald-500',
    posClass: '-top-6 right-0 sm:-right-2',
    animClass: 'animate-float-2',
  },
  {
    label: 'React & Node',
    dotClass: 'bg-cyan-500',
    posClass: 'top-1/2 -left-4 sm:-left-8',
    animClass: 'animate-float-3',
  },
  {
    label: 'DevOps / CI-CD',
    dotClass: 'bg-indigo-500',
    posClass: '-bottom-4 right-0 sm:-right-4',
    animClass: 'animate-float-1',
  },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return undefined;

    const handleScroll = () => {
      if (window.innerWidth < 768) return;
      setScrollOffset(Math.min(window.scrollY * 0.12, 48));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prefersReducedMotion]);

  return (
    <section className="relative overflow-hidden radial-mesh py-14 sm:py-16 lg:py-24 border-b border-surface-container-high/70">
      {/* Subtle Parallax Ambient Orbs */}
      <div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { transform: `translate3d(0, ${scrollOffset}px, 0)` }
        }
        className="absolute top-10 left-1/4 w-80 sm:w-96 h-80 sm:h-96 bg-secondary-container/40 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { transform: `translate3d(0, ${-scrollOffset * 0.6}px, 0)` }
        }
        className="absolute bottom-8 right-8 w-80 sm:w-96 h-80 sm:h-96 bg-primary-fixed/40 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left: Copy & Primary CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <div
            className="animate-hero-enter inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white shadow-sm border border-surface-container-highest/80"
            style={{ animationDelay: '0ms' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent" />
            </span>
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-secondary">
              Dedicated Career Support • United States IT Market
            </span>
          </div>

          <h1
            className="animate-hero-enter text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-navy-primary leading-[1.12] tracking-tight"
            style={{ animationDelay: '80ms' }}
          >
            Your Next Big Career Move Starts Here.
          </h1>

          <p
            className="animate-hero-enter text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed"
            style={{ animationDelay: '160ms' }}
          >
            We help IT professionals strengthen their profiles, discover career
            opportunities, and navigate their journey toward opportunities with
            leading companies.
          </p>

          <div
            className="animate-hero-enter flex flex-wrap gap-2.5 pt-1 text-xs font-medium text-secondary"
            style={{ animationDelay: '200ms' }}
          >
            {[
              'Independent Candidate Focus',
              'Personalized 1-on-1 Guidance',
              'Consent-Based Profile Sharing',
            ].map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-surface-container-low border border-surface-container-high"
              >
                <CheckCircle2
                  className="w-3.5 h-3.5 text-brand-accent"
                  aria-hidden="true"
                />
                {pill}
              </span>
            ))}
          </div>

          <div
            className="animate-hero-enter flex flex-wrap items-center gap-4 pt-2"
            style={{ animationDelay: '240ms' }}
          >
            <Button to="/submit-profile" variant="primary" className="px-7 py-3.5 group">
              <span>Submit Your Profile</span>
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Button>
            <Button to="/services" variant="secondary" className="px-7 py-3.5">
              Explore Our Services
            </Button>
          </div>

          <div
            className="animate-hero-enter pt-1 flex items-start sm:items-center gap-2 text-xs text-secondary/90"
            style={{ animationDelay: '280ms' }}
          >
            <Info className="w-4 h-4 text-secondary shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span>
              Independent freelance IT career support team serving US IT
              professionals. We are not an employer or staffing corporation, and
              we do not guarantee placements.
            </span>
          </div>
        </div>

        {/* Right: Illustrative Animated Resume & Floating Skill Badges */}
        <div
          className="lg:col-span-5 relative flex justify-center animate-hero-enter"
          style={{ animationDelay: '260ms' }}
        >
          <div className="w-full max-w-md relative py-4 sm:py-0">
            {HERO_BADGES.map((badge) => (
              <div
                key={badge.label}
                aria-hidden="true"
                className={`hidden sm:block absolute ${badge.posClass} z-20 ${badge.animClass}`}
              >
                <div className="glass-card shadow-lg px-3 py-1.5 rounded-lg flex items-center gap-1.5 border border-secondary-container">
                  <span className={`w-2 h-2 rounded-full ${badge.dotClass}`} />
                  <span className="text-xs font-bold text-navy-primary">
                    {badge.label}
                  </span>
                </div>
              </div>
            ))}

            {/* Illustrative Format Preview Card (strictly non-claim sample layout) */}
            <div className="glass-card rounded-2xl p-6 sm:p-7 shadow-xl border border-surface-container-highest relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-32 h-32 bg-primary-fixed/35 rounded-bl-full pointer-events-none"
              />

              <div className="flex items-start justify-between gap-3 pb-4 border-b border-surface-container-high">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-navy-primary to-secondary text-white flex items-center justify-center shadow-sm shrink-0">
                    <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-bold text-navy-primary text-sm sm:text-base">
                        Sample Profile Format
                      </p>
                    </div>
                    <p className="text-xs font-medium text-secondary">
                      Cloud &amp; Full-Stack Track (Illustrative)
                    </p>
                    <p className="text-[11px] text-outline">
                      US Hybrid / Remote Alignment
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-light text-brand-accent border border-brand-accent/25 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                  Enhanced
                </span>
              </div>

              {/* Animated Resume Transformation Preview */}
              <div className="py-4 space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-on-surface-variant">
                      ATS Structure &amp; Clarity
                    </span>
                    <span className="font-semibold text-navy-primary">
                      Target Ready
                    </span>
                  </div>
                  <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-secondary to-brand-accent h-full rounded-full w-11/12 transition-all duration-1000" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                  <div className="p-2.5 rounded-lg bg-surface-container-low border border-surface-container flex flex-col">
                    <span className="text-[11px] text-outline font-medium">
                      Resume Upgrade
                    </span>
                    <span className="font-bold text-navy-primary text-xs flex items-center gap-1 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
                      Impact Framed
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-surface-container-low border border-surface-container flex flex-col">
                    <span className="text-[11px] text-outline font-medium">
                      Interview Readiness
                    </span>
                    <span className="font-bold text-navy-primary text-xs flex items-center gap-1 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
                      Mock Prep Active
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-surface-container-high">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-secondary block mb-2">
                  Sample Competency Tags:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {['Kubernetes', 'Terraform', 'Python', 'React', 'AWS'].map(
                    (skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-medium px-2 py-0.5 rounded bg-surface-container text-navy-primary"
                      >
                        {skill}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="mt-4 p-2.5 rounded-xl bg-surface-container-low border border-surface-container flex items-center justify-between text-xs">
                <span className="text-on-surface-variant font-medium">
                  Illustrative Preview Only
                </span>
                <span className="text-[11px] font-semibold text-brand-accent">
                  Private Review Workflow
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
