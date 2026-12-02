import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  FileSearch,
  Lock,
  MessageSquare,
  ScanText,
  Share2,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { CORE_SERVICES } from '../../config/constants.js';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.js';
import { PublicLayout } from '../../components/layout/PublicLayout.jsx';
import { RevealOnScroll } from '../../components/motion/RevealOnScroll.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { ServiceIcon } from '../../components/ui/IconMap.jsx';
import { HeroSection } from '../../components/home/HeroSection.jsx';
import { CareerJourneySection } from '../../components/home/CareerJourneySection.jsx';
import { TechUniverseSection } from '../../components/home/TechUniverseSection.jsx';
import { FaqSection } from '../../components/home/FaqSection.jsx';

const WHY_PILLARS = [
  {
    icon: UserCheck,
    title: 'Personalized Candidate Support',
    desc: 'Collaborate directly with an independent career support specialist—no automated ticket queues or one-size-fits-all mass blasts.',
  },
  {
    icon: ScanText,
    title: 'Professional Resume Enhancement',
    desc: 'Rework your technical narrative into concise, impact-driven achievements built for US ATS parsers and technical reviewers.',
  },
  {
    icon: Share2,
    title: 'Consent-Driven Profile Marketing',
    desc: 'Your profile is shared with recruitment contacts strictly when you explicitly opt in—putting confidentiality in your hands.',
  },
  {
    icon: MessageSquare,
    title: 'Interview Preparation',
    desc: 'Conduct focused mock calls, review expected technical and behavioral questions, and sharpen how you present past projects.',
  },
  {
    icon: Compass,
    title: 'Honest Career Guidance',
    desc: 'Candid counsel on role positioning, skill transitions, and practical next steps aligned with the US IT market.',
  },
  {
    icon: Eye,
    title: 'Transparent Communication',
    desc: 'No false promises or guaranteed placements. Only straightforward feedback, realistic timelines, and dependable support.',
  },
];

const HOW_IT_WORKS_SUMMARY = [
  {
    step: '1',
    title: 'Submit Your Profile',
    desc: 'Share your resume, technical stack, and career goals privately.',
    tag: 'Initial Intake',
  },
  {
    step: '2',
    title: 'We Review Your Background',
    desc: 'Our team evaluates your stack depth, experience, and target direction.',
    tag: 'Skill Audit',
  },
  {
    step: '3',
    title: 'Discuss Your Requirements',
    desc: 'Connect 1-on-1 to align on goals, preferences, and support scope.',
    tag: '1-on-1 Alignment',
  },
  {
    step: '4',
    title: 'Receive Relevant Support',
    desc: 'Resume enhancement, interview prep, training, or consent-based outreach begins.',
    tag: 'Active Support',
  },
  {
    step: '5',
    title: 'Continue Career Journey',
    desc: 'Ongoing guidance and interview debriefs throughout your search.',
    tag: 'Ongoing Growth',
  },
];

export default function HomePage() {
  useDocumentMeta({
    title: 'Home',
    description:
      'Independent IT Career Support helps US IT professionals strengthen their profiles, prepare for interviews, and navigate career opportunities.',
  });

  return (
    <PublicLayout>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Animated 6-Stage Career Journey */}
      <CareerJourneySection />

      {/* 3. Eight Core Services Grid */}
      <section
        id="services"
        className="py-16 sm:py-20 bg-surface-container-low/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-12">
          <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Our Support Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-primary tracking-tight">
                Comprehensive IT Career Support Services
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant">
                Practical, hands-on assistance structured around every stage of
                your job search and technical career progression in the USA.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy-primary hover:text-brand-accent transition-colors shrink-0"
            >
              <span>Explore Detailed Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </RevealOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_SERVICES.map((service, idx) => (
              <RevealOnScroll key={service.id} delayMs={idx * 45}>
                <Link
                  to={`/services#${service.id}`}
                  className="h-full group bg-white rounded-2xl p-6 border border-surface-container-high/90 shadow-sm hover:shadow-lg hover:border-brand-accent hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-light text-navy-primary flex items-center justify-center group-hover:bg-navy-primary group-hover:text-white transition-colors">
                      <ServiceIcon name={service.iconName} className="w-6 h-6" />
                    </div>
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-semibold text-secondary uppercase tracking-wider">
                        {service.category}
                      </span>
                      <h3 className="font-bold text-lg text-navy-primary leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        {service.shortDesc}
                      </p>
                    </div>
                  </div>
                  <div className="pt-5 mt-4 border-t border-surface-container-low flex items-center justify-between text-xs">
                    <span className="font-semibold text-navy-primary group-hover:text-brand-accent transition-colors">
                      {service.outcomeTag}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 text-secondary group-hover:text-brand-accent group-hover:translate-x-1 transition-all"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Technology Showcase */}
      <TechUniverseSection />

      {/* 5. Aspirational Opportunity Positioning Band (Fortune 500 Guardrail) */}
      <section className="py-14 bg-navy-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary-fixed-dim">
              <Building2 className="w-4 h-4 text-brand-accent" aria-hidden="true" />
              <span>Aspirational Career Environments</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Prepare for Opportunities Across Leading US Enterprises
            </h2>
            <p className="text-sm sm:text-base text-primary-fixed-dim leading-relaxed max-w-3xl">
              Whether your goal is an innovative mid-market engineering team or
              an aspirational role within a Fortune 500 enterprise, we focus on
              sharpening your resume, communication, and technical readiness to
              compete effectively.
            </p>
          </div>
          <div className="lg:col-span-4 bg-white/5 border border-white/15 rounded-xl p-5 text-xs text-primary-fixed leading-relaxed space-y-2">
            <div className="flex items-center gap-2 font-semibold text-white">
              <ShieldCheck className="w-4 h-4 text-brand-accent" aria-hidden="true" />
              <span>Independence &amp; Transparency Notice</span>
            </div>
            <p>
              Fortune 500 organizations are referenced solely as an aspirational
              category of career opportunities. Independent IT Career Support
              does not imply partnerships, vendor status, or confirmed
              placements with any specific company.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="py-16 sm:py-20 bg-surface-container-low/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-12">
          <RevealOnScroll className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary">
              Our Foundation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-primary tracking-tight">
              More Than a Resume. Support for Your Career Journey.
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant">
              Why independent IT professionals work with our dedicated US career
              support team.
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <RevealOnScroll key={pillar.title} delayMs={idx * 50}>
                  <div className="h-full bg-white rounded-2xl p-6 border border-surface-container-high shadow-sm hover:shadow-md transition-all space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center text-navy-primary">
                      <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <h3 className="font-bold text-lg text-navy-primary">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. How It Works Summary */}
      <section
        id="how-it-works"
        className="py-16 sm:py-20 bg-white border-b border-surface-container-high/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-12">
          <RevealOnScroll className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary">
              The Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-primary tracking-tight">
              How It Works
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant">
              A clean five-step onboarding workflow designed to support your
              profile without unnecessary friction.
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {HOW_IT_WORKS_SUMMARY.map((item, idx) => (
              <RevealOnScroll key={item.step} delayMs={idx * 50}>
                <div className="h-full bg-white rounded-2xl p-5 border border-surface-container-high shadow-sm flex flex-col justify-between space-y-3">
                  <div className="space-y-3">
                    <div
                      className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center ${
                        idx === HOW_IT_WORKS_SUMMARY.length - 1
                          ? 'bg-brand-accent text-white'
                          : 'bg-navy-primary text-white'
                      }`}
                    >
                      {item.step}
                    </div>
                    <h3 className="font-bold text-base text-navy-primary">
                      {item.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="text-[11px] font-semibold text-secondary pt-2 border-t border-surface-container">
                    {item.tag}
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-accent hover:underline"
            >
              <span>View Full Process &amp; Milestones</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Frequently Asked Questions */}
      <FaqSection />

      {/* 9. Confidential Candidate CTA Band */}
      <section className="py-16 sm:py-20 bg-navy-deep text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-96 h-96 bg-brand-accent/20 rounded-full blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/30 rounded-full blur-3xl pointer-events-none"
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 text-center space-y-7 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold tracking-wider uppercase border border-white/15">
            <FileSearch className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
            <span>Confidential Candidate Intake</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
            Ready to Take the Next Step in Your IT Career?
          </h2>
          <p className="text-base sm:text-lg text-primary-fixed max-w-2xl mx-auto leading-relaxed">
            Share your profile privately with our US career support team and
            explore tailored support for your next career move.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button to="/submit-profile" variant="accent" className="px-8 py-4">
              <span>Submit Your Profile</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button to="/contact" variant="ghostDark" className="px-8 py-4">
              Talk to Our Team
            </Button>
          </div>
          <div className="pt-3 flex flex-wrap justify-center items-center gap-6 text-xs text-primary-fixed/80">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" /> Confidential
              Review
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Consent-First Profile Sharing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" /> No
              Public Directory
            </span>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
