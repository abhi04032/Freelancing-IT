import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  FileText,
  Megaphone,
  MessageSquare,
  Rocket,
  TrendingUp,
  UploadCloud,
} from 'lucide-react';
import { CAREER_JOURNEY_STAGES } from '../../config/constants.js';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.js';
import { PublicLayout } from '../../components/layout/PublicLayout.jsx';
import {
  ConsultationIllustration,
  WorkspaceIllustration,
} from '../../components/ui/BrandAssets.jsx';
import { Button } from '../../components/ui/Button.jsx';

const MILESTONES = [
  {
    step: 1,
    pillLabel: 'Submit Your Profile',
    badge: 'Step 1 • Intake',
    title: 'Submit Your Profile',
    subtitle: 'Share your resume, technology stack, and career goals securely.',
    icon: UploadCloud,
  },
  {
    step: 2,
    pillLabel: 'Profile Review',
    badge: 'Step 2 • Evaluation',
    title: 'Profile Review',
    subtitle: 'Our team reviews your background, experience, and target direction.',
    icon: ClipboardCheck,
  },
  {
    step: 3,
    pillLabel: 'Discuss Requirements',
    badge: 'Step 3 • Alignment',
    title: 'Discuss Your Requirements',
    subtitle: 'Connect 1-on-1 to align on search strategy, timeline, and support scope.',
    icon: MessageSquare,
  },
  {
    step: 4,
    pillLabel: 'Receive Support',
    badge: 'Step 4 • Execution',
    title: 'Receive Career Support',
    subtitle: 'Get tailored resume enhancement, consent-based profile marketing, interview prep, or technical guidance.',
    icon: Rocket,
  },
  {
    step: 5,
    pillLabel: 'Ongoing Guidance',
    badge: 'Step 5 • Continuity',
    title: 'Ongoing Guidance',
    subtitle: 'Continuous support, debriefs, and structured feedback throughout your recruitment journey.',
    icon: TrendingUp,
  },
];

export default function HowItWorksPage() {
  useDocumentMeta({
    title: 'How It Works',
    description:
      'See our structured onboarding workflow and 6-stage career journey for US IT professionals.',
  });

  const [activeStep, setActiveStep] = useState(1);

  const handleSelectStep = (stepNumber) => {
    setActiveStep(stepNumber);
    const el = document.getElementById(`step-card-${stepNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <PublicLayout>
      {/* Top Editorial Header */}
      <section className="relative overflow-hidden bg-surface-container-low py-14 lg:py-20 border-b border-surface-container-high">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white shadow-sm">
              <span className="w-2 h-2 rounded-full bg-brand-accent" />
              <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                Process Overview • 05 Intake Milestones
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-navy-primary leading-tight tracking-tight">
              How Our Career Support Process Works
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              From initial confidential profile submission to ongoing interview
              guidance, our structured workflow supports US IT candidates across
              every stage of their career progression.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button href="#timeline" variant="primary">
                <span>Explore the 5 Milestones</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button to="/submit-profile" variant="secondary">
                <span>Submit Your Profile</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-md border border-surface-container-high space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                    Candidate Journey
                  </span>
                  <h2 className="text-xl font-semibold text-navy-primary mt-1">
                    Structured Support Velocity
                  </h2>
                </div>
                <div className="w-11 h-11 rounded-lg bg-secondary-container flex items-center justify-center text-navy-primary">
                  <TrendingUp className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>

              <div className="bg-surface-container-low rounded-xl p-4">
                <svg
                  aria-hidden="true"
                  className="w-full h-auto text-brand-accent"
                  fill="none"
                  viewBox="0 0 360 110"
                >
                  <path
                    d="M24 72 C 90 20, 150 95, 210 42 C 255 5, 300 65, 336 28"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeOpacity="0.22"
                    strokeWidth="4"
                  />
                  <path
                    d="M24 72 C 90 20, 150 95, 210 42 C 255 5, 300 65, 336 28"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="4"
                  />
                  {[
                    [24, 72],
                    [102, 48],
                    [180, 64],
                    [258, 26],
                  ].map(([cx, cy]) => (
                    <circle key={cx} cx={cx} cy={cy} fill="currentColor" r="7" />
                  ))}
                  <circle className="text-navy-primary" cx="336" cy="28" fill="currentColor" r="9" />
                  {['01', '02', '03', '04', '05'].map((num, idx) => (
                    <text
                      key={num}
                      className="fill-current text-[11px] font-semibold"
                      x={16 + idx * 78}
                      y="98"
                    >
                      {num}
                    </text>
                  ))}
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center sm:text-left">
                <div className="bg-surface-container-low rounded-lg p-3">
                  <div className="text-base font-bold text-navy-primary tabular-nums">
                    1–2 Days
                  </div>
                  <div className="text-xs text-on-surface-variant">
                    Initial Review
                  </div>
                </div>
                <div className="bg-surface-container-low rounded-lg p-3">
                  <div className="text-base font-bold text-navy-primary">
                    1-on-1
                  </div>
                  <div className="text-xs text-on-surface-variant">
                    Strategy Alignment
                  </div>
                </div>
                <div className="bg-surface-container-low rounded-lg p-3">
                  <div className="text-base font-bold text-navy-primary">
                    Ongoing
                  </div>
                  <div className="text-xs text-on-surface-variant">
                    Interview Prep
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 5-Step Timeline */}
      <section id="timeline" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                Step-by-Step Roadmap
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy-primary mt-1">
                Five Clear Milestones
              </h2>
            </div>
            <p className="text-sm sm:text-base text-on-surface-variant max-w-md">
              Select any milestone below to jump to its details, or scroll
              through the complete vertical workflow.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {MILESTONES.map((m) => {
              const Icon = m.icon;
              const isSelected = activeStep === m.step;
              return (
                <button
                  key={m.step}
                  type="button"
                  onClick={() => handleSelectStep(m.step)}
                  className={`text-left p-4 rounded-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                    isSelected
                      ? 'bg-navy-primary text-white shadow-md'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        isSelected ? 'text-primary-fixed' : 'text-on-surface-variant'
                      }`}
                    >
                      Step 0{m.step}
                    </span>
                    <Icon
                      className={`w-4 h-4 ${
                        isSelected ? 'text-white' : 'text-brand-accent'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="text-sm font-semibold leading-snug">
                    {m.pillLabel}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="relative space-y-10">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-10 top-10 bottom-10 w-0.5 bg-surface-container-high"
            />

            {/* Step 1 */}
            <article id="step-card-1" className="relative lg:pl-24">
              <div className="hidden lg:flex absolute left-4 top-8 w-12 h-12 rounded-full bg-brand-accent text-white items-center justify-center font-bold shadow-md z-10">
                01
              </div>
              <div className="bg-white rounded-2xl p-6 lg:p-10 shadow-md border border-surface-container-high grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light text-brand-accent text-xs font-semibold">
                    Step 1 • Onboarding
                  </span>
                  <h3 className="text-2xl font-bold text-navy-primary">
                    Submit Your Profile
                  </h3>
                  <p className="text-base text-on-surface-variant">
                    Share your resume, technology stack, US location, and career
                    goals confidentially through our private intake form.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="flex items-center gap-2.5 bg-surface-container-low rounded-lg p-3 text-sm text-on-surface">
                      <FileText className="w-4 h-4 text-brand-accent shrink-0" aria-hidden="true" />
                      <span>PDF / DOCX Resume (Max 5 MB)</span>
                    </div>
                    <div className="flex items-center gap-2.5 bg-surface-container-low rounded-lg p-3 text-sm text-on-surface">
                      <Code2 className="w-4 h-4 text-brand-accent shrink-0" aria-hidden="true" />
                      <span>Core Stack &amp; Consent Choices</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <WorkspaceIllustration className="w-full h-56 rounded-xl shadow-sm" />
                </div>
              </div>
            </article>

            {/* Step 2 */}
            <article id="step-card-2" className="relative lg:pl-24">
              <div className="hidden lg:flex absolute left-4 top-8 w-12 h-12 rounded-full bg-navy-primary text-white items-center justify-center font-bold shadow-md z-10">
                02
              </div>
              <div className="bg-surface-container-low rounded-2xl p-6 lg:p-10 border border-surface-container-high grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-3">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-navy-primary text-xs font-semibold shadow-sm">
                    Step 2 • Evaluation
                  </span>
                  <h3 className="text-2xl font-bold text-navy-primary">
                    Profile Review
                  </h3>
                  <p className="text-base text-on-surface-variant">
                    Our team reviews your background, project depth, and target
                    roles privately inside our internal operations workflow.
                  </p>
                  <p className="text-sm text-on-surface-variant">
                    We evaluate resume readability, ATS keyword coverage, and
                    role alignment to identify the strongest next improvements.
                  </p>
                </div>
                <div className="lg:col-span-4 bg-white rounded-xl p-5 shadow-sm space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                    Review Checklist
                  </div>
                  {[
                    'Technical skill alignment',
                    'Resume clarity & ATS audit',
                    'Target US role mapping',
                  ].map((check) => (
                    <div
                      key={check}
                      className="flex items-center gap-2 text-sm text-on-surface"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-brand-accent shrink-0"
                        aria-hidden="true"
                      />
                      <span>{check}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* Step 3 */}
            <article id="step-card-3" className="relative lg:pl-24">
              <div className="hidden lg:flex absolute left-4 top-8 w-12 h-12 rounded-full bg-navy-primary text-white items-center justify-center font-bold shadow-md z-10">
                03
              </div>
              <div className="bg-white rounded-2xl p-6 lg:p-10 shadow-md border border-surface-container-high grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <ConsultationIllustration className="w-full h-56" />
                </div>
                <div className="lg:col-span-7 space-y-4 order-1 lg:order-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-navy-primary text-xs font-semibold">
                    Step 3 • Alignment
                  </span>
                  <h3 className="text-2xl font-bold text-navy-primary">
                    Discuss Your Requirements
                  </h3>
                  <p className="text-base text-on-surface-variant">
                    Connect 1-on-1 via email, call, or WhatsApp to align on your
                    search strategy, timeline, and which support services best
                    fit your goals.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Full-Time & Contract Fit',
                      'US Remote / Hybrid Preferences',
                      'Consent Verification',
                    ].map((chip) => (
                      <span
                        key={chip}
                        className="px-3 py-1.5 rounded-lg bg-surface-container-low text-xs font-semibold text-on-surface"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            {/* Step 4 */}
            <article id="step-card-4" className="relative lg:pl-24">
              <div className="hidden lg:flex absolute left-4 top-8 w-12 h-12 rounded-full bg-navy-primary text-white items-center justify-center font-bold shadow-md z-10">
                04
              </div>
              <div className="bg-surface-container-low rounded-2xl p-6 lg:p-10 border border-surface-container-high space-y-6">
                <div className="max-w-3xl space-y-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-navy-primary text-xs font-semibold shadow-sm">
                    Step 4 • Execution
                  </span>
                  <h3 className="text-2xl font-bold text-navy-primary">
                    Receive Career Support
                  </h3>
                  <p className="text-base text-on-surface-variant">
                    Active assistance begins across the tracks you need—always
                    with clear communication and consent control.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      icon: FileText,
                      title: 'Resume Enhancement',
                      desc: 'ATS-friendly formatting and impact-driven technical bullets.',
                    },
                    {
                      icon: Megaphone,
                      title: 'Profile Marketing',
                      desc: 'Opt-in outreach to relevant US recruitment contacts.',
                    },
                    {
                      icon: MessageSquare,
                      title: 'Interview Prep',
                      desc: 'Mock technical & behavioral rounds with structured feedback.',
                    },
                    {
                      icon: Code2,
                      title: 'Technical Training',
                      desc: 'Focused skill-gap guidance aligned with US enterprise stacks.',
                    },
                  ].map((card) => {
                    const Icon = card.icon;
                    return (
                      <div
                        key={card.title}
                        className="bg-white rounded-xl p-5 shadow-sm space-y-2"
                      >
                        <Icon
                          className="w-5 h-5 text-brand-accent"
                          aria-hidden="true"
                        />
                        <h4 className="text-base font-semibold text-navy-primary">
                          {card.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-on-surface-variant">
                          {card.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>

            {/* Step 5 */}
            <article id="step-card-5" className="relative lg:pl-24">
              <div className="hidden lg:flex absolute left-4 top-8 w-12 h-12 rounded-full bg-brand-accent text-white items-center justify-center font-bold shadow-md z-10">
                05
              </div>
              <div className="bg-white rounded-2xl p-6 lg:p-10 shadow-md border border-surface-container-high space-y-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light text-brand-accent text-xs font-semibold">
                  Step 5 • Continuity
                </span>
                <h3 className="text-2xl font-bold text-navy-primary">
                  Ongoing Guidance &amp; Career Growth
                </h3>
                <p className="text-base text-on-surface-variant max-w-3xl">
                  We support you through post-interview debriefs, recruitment
                  communication, and continuous skill growth—aligned with all 6
                  stages of our career journey model:
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {CAREER_JOURNEY_STAGES.map((stage, idx) => (
                    <span
                      key={stage.step}
                      className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-surface-container-low text-navy-primary"
                    >
                      <span>{stage.title}</span>
                      {idx < CAREER_JOURNEY_STAGES.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-12 lg:py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="relative overflow-hidden rounded-2xl bg-navy-primary text-white p-8 lg:p-14 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary-fixed-dim">
                Ready to Get Started?
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold">
                Take the First Step Toward Your Next US IT Role
              </h2>
              <p className="text-sm sm:text-base text-primary-fixed-dim">
                Submit your profile privately today and our independent career
                support team will review your background within 1–2 business
                days.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Button to="/submit-profile" variant="accent">
                <span>Submit Your Profile</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="ghostDark">
                Contact Our Team
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
