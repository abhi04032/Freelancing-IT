import {
  ArrowRight,
  Briefcase,
  Check,
  Eye,
  FileEdit,
  MessageSquare,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.js';
import { PublicLayout } from '../../components/layout/PublicLayout.jsx';
import { RevealOnScroll } from '../../components/motion/RevealOnScroll.jsx';
import {
  ConsultationIllustration,
  WorkspaceIllustration,
} from '../../components/ui/BrandAssets.jsx';
import { Button } from '../../components/ui/Button.jsx';

const APPROACH_PILLARS = [
  {
    icon: Search,
    span: 'lg:col-span-2',
    title: 'Personalized Candidate Assistance',
    desc: 'One-on-one attention tailored to your technical stack, seniority level, and US location or remote preferences.',
  },
  {
    icon: FileEdit,
    span: 'lg:col-span-2',
    title: 'Profile & Resume Improvement',
    desc: 'Actionable feedback to refine your resume and technical summary so your core competencies stand out clearly.',
  },
  {
    icon: Briefcase,
    span: 'lg:col-span-2',
    title: 'Recruitment Process Support',
    desc: 'Structured guidance navigating relevant US contract, consulting, and full-time technical opportunities.',
  },
  {
    icon: MessageSquare,
    span: 'lg:col-span-3',
    title: 'Interview Preparation',
    desc: 'Focused mock preparation covering role expectations, technical communication, and clear articulation of past project impact.',
  },
  {
    icon: Eye,
    span: 'lg:col-span-3',
    title: 'Transparent Communication',
    desc: 'Direct, timely updates on where things stand—without vague promises, automated runarounds, or radio silence.',
  },
];

const CORE_VALUES = [
  {
    num: '01',
    title: 'Integrity',
    desc: 'We represent your skills and experience accurately and never misstate role details, timelines, or expectations.',
  },
  {
    num: '02',
    title: 'Candidate-First Focus',
    desc: 'Your career goals and long-term fit come first. We prioritize quality alignment and explicit sharing consent.',
  },
  {
    num: '03',
    title: 'Clear Communication',
    desc: 'Straightforward, jargon-free updates so you always know what step comes next.',
  },
  {
    num: '04',
    title: 'Honest Expectations',
    desc: 'We provide dedicated career support and guidance, but we do not guarantee jobs or interviews. Hiring decisions rest solely with employers.',
  },
];

export default function AboutPage() {
  useDocumentMeta({
    title: 'About Our Team',
    description:
      'Learn about Independent IT Career Support—an independent freelance IT career support team serving professionals in the USA.',
  });

  return (
    <PublicLayout>
      {/* Section 1: Asymmetric Intro + Clear Role & Scope */}
      <section className="w-full py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent">
                01 / Who We Are
              </span>
              <span className="w-8 h-px bg-outline-variant/60" />
              <span className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
                US IT Career Support
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-navy-primary leading-tight tracking-tight">
              Independent, Candidate-Focused IT Career Support
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Independent IT Career Support is an independent freelance IT career
              support and recruitment assistance team serving IT professionals
              across the United States. We work directly with technology
              practitioners to bring clarity, preparation, and structured
              guidance to their job search.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Button to="/submit-profile" variant="accent">
                <span>Submit Your Profile</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="secondary">
                Contact Us
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-navy-primary text-white rounded-2xl p-6 sm:p-7 shadow-lg space-y-4 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-brand-accent/20 blur-2xl pointer-events-none"
            />
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-6 h-6 text-brand-accent" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-white">
                Clear Role &amp; Scope
              </h2>
            </div>
            <p className="text-sm text-primary-fixed-dim leading-relaxed">
              To set accurate expectations from day one, we are transparent about
              what our independent team does—and does not—represent:
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-navy-deep/70 rounded-xl p-4 border border-white/10">
                <X className="w-5 h-5 text-red-300 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-white/95">
                  We are <strong>not</strong> a software development company, IT
                  services provider, direct employer, or conventional large
                  staffing corporation.
                </p>
              </div>
              <div className="flex items-start gap-3 bg-navy-deep/70 rounded-xl p-4 border border-white/10">
                <Check
                  className="w-5 h-5 text-brand-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-sm text-white/95">
                  We <strong>are</strong> an independent freelance IT career
                  support and recruitment assistance team dedicated to helping US
                  IT candidates strengthen profiles and navigate opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Focused Guidance */}
      <section className="w-full py-12 lg:py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <WorkspaceIllustration className="w-full h-80 rounded-2xl shadow-md" />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent">
              Focused Guidance
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-primary">
              Built for IT Professionals Seeking Clarity Over Noise
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              Large staffing firms often treat candidates like numbers in an
              impersonal volume pipeline. Because we operate independently, we
              focus on direct, practical support tailored to your technical
              background and career goals across all US time zones.
            </p>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-surface-container-high space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-navy-primary">
                  Direct Support Model
                </span>
                <span className="text-[11px] font-semibold uppercase text-on-surface-variant">
                  US-Wide Remote
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center text-xs font-semibold text-navy-primary">
                <div className="py-2.5 px-2 rounded-lg bg-surface-container-low">
                  Profile Review
                </div>
                <div className="py-2.5 px-2 rounded-lg bg-brand-light text-brand-accent">
                  Role Alignment
                </div>
                <div className="py-2.5 px-2 rounded-lg bg-surface-container-low">
                  Interview Prep
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: 5-Pillar Bento Grid */}
      <section className="w-full py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent">
              02 / Our Approach
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-primary">
              Practical Support at Every Stage
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant">
              We combine hands-on recruitment understanding with structured
              candidate preparation so you feel ready for every conversation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {APPROACH_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <RevealOnScroll
                  key={item.title}
                  delayMs={idx * 45}
                  className={item.span}
                >
                  <div className="h-full bg-white rounded-2xl p-6 border border-surface-container-high shadow-sm hover:shadow-md transition-shadow space-y-3">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-low text-brand-accent flex items-center justify-center">
                      <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-navy-primary">
                      {item.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Core Values */}
      <section className="w-full py-14 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent">
              03 / Core Values
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-primary">
              Standards We Never Compromise
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant">
              Trust is earned through consistency and honesty. Every interaction
              with our team is guided by four foundational principles.
            </p>
            <ConsultationIllustration className="w-full h-56" />
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CORE_VALUES.map((val) => (
              <div
                key={val.num}
                className="bg-white rounded-2xl p-6 shadow-sm border border-surface-container-high space-y-2"
              >
                <span className="text-xs font-semibold text-brand-accent">
                  {val.num}
                </span>
                <h3 className="text-lg font-semibold text-navy-primary">
                  {val.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Bottom CTA */}
      <section className="w-full py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="bg-navy-primary text-white rounded-2xl p-8 sm:p-10 shadow-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold">
                Ready for Straightforward IT Career Support?
              </h2>
              <p className="text-sm sm:text-base text-primary-fixed-dim">
                Share your profile for a private initial review, or reach out
                directly to our team with questions about how we work.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Button to="/submit-profile" variant="accent">
                <span>Submit Your Profile</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="secondary">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
