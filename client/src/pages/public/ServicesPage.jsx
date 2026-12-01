import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Globe,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { CORE_SERVICES } from '../../config/constants.js';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.js';
import { PublicLayout } from '../../components/layout/PublicLayout.jsx';
import { RevealOnScroll } from '../../components/motion/RevealOnScroll.jsx';
import { WorkspaceIllustration } from '../../components/ui/BrandAssets.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { ServiceIcon } from '../../components/ui/IconMap.jsx';

export default function ServicesPage() {
  useDocumentMeta({
    title: 'Our Services',
    description:
      'Explore all 8 personalized IT career support services offered across the United States.',
  });

  return (
    <PublicLayout>
      {/* Editorial Hero */}
      <section className="w-full bg-surface-container-low py-14 lg:py-20 border-b border-surface-container-high">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container text-on-secondary-container text-xs font-semibold tracking-wider uppercase">
              <ShieldCheck className="w-4 h-4 text-brand-accent" aria-hidden="true" />
              <span>US IT Candidate Support • Service Catalog</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-navy-primary leading-tight tracking-tight">
              Personalized IT Career Support Services
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Tailored career guidance, profile optimization, interview
              coaching, and recruitment assistance built exclusively for US-based
              IT professionals and consultants.
            </p>
            <div className="pt-1 flex flex-wrap gap-2">
              {CORE_SERVICES.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="px-3 py-1.5 rounded-lg bg-white text-on-surface text-xs font-semibold shadow-sm border border-surface-container-high hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-colors"
                >
                  {s.number}. {s.category}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-lg bg-white border border-surface-container-high">
              <WorkspaceIllustration className="w-full h-64" />
              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-brand-accent uppercase tracking-wider">
                    Independent Advisory
                  </span>
                  <p className="font-semibold text-navy-primary text-base">
                    8 Specialized Support Tracks
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-brand-light text-navy-primary text-xs font-semibold">
                  USA Focused
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Detailed Service Cards */}
      <section className="w-full py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-brand-accent uppercase tracking-wider">
                Comprehensive Scope
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy-primary tracking-tight">
                End-to-End Career &amp; Recruitment Assistance
              </h2>
            </div>
            <p className="text-sm sm:text-base text-on-surface-variant max-w-md">
              Select a single focused service or combine multiple tracks into a
              cohesive plan aligned with your technical background.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {CORE_SERVICES.map((service, idx) => (
              <RevealOnScroll key={service.id} delayMs={idx * 40}>
                <article
                  id={service.id}
                  className="h-full scroll-mt-24 bg-white rounded-2xl p-6 sm:p-8 border border-surface-container-high shadow-sm hover:shadow-md hover:border-brand-accent/60 transition-all flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-surface-container text-brand-accent flex items-center justify-center">
                        <ServiceIcon name={service.iconName} className="w-6 h-6" />
                      </div>
                      <span className="text-sm font-bold text-on-primary-container tabular-nums">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-navy-primary">
                      {service.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      <strong className="text-navy-primary font-semibold">
                        Purpose:{' '}
                      </strong>
                      {service.purpose}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 bg-surface-container-low rounded-xl p-5">
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-navy-primary">
                        Key Benefits
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-on-surface-variant">
                        {service.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-4 h-4 text-brand-accent shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-navy-primary">
                        Features &amp; Deliverables
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-on-surface-variant">
                        {service.included.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <ChevronRight
                              className="w-4 h-4 text-secondary shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-4 pt-2 border-t border-surface-container-low">
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      <strong className="text-navy-primary font-semibold">
                        Expected Experience:{' '}
                      </strong>
                      {service.experience}
                    </p>
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent hover:underline"
                    >
                      <span>Inquire About This Service</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Partnership */}
      <section className="w-full bg-surface-container-low py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <WorkspaceIllustration className="w-full h-72 rounded-2xl shadow-md" />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-semibold text-brand-accent uppercase tracking-wider">
              Transparent Partnership
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-primary">
              Built Around Your Goals, Not Generic Templates
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              As an independent freelance IT career support and recruitment
              assistance team, we work directly with you—never as an automated
              mass agency. Whether you need targeted resume enhancement or
              structured interview preparation, we align support around your
              stack and timeline.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm border border-surface-container-high space-y-1.5">
                <UserCheck className="w-5 h-5 text-brand-accent" aria-hidden="true" />
                <p className="text-sm font-semibold text-navy-primary">
                  1-on-1 Advisory
                </p>
                <p className="text-xs text-on-surface-variant">
                  Direct communication with your support specialist
                </p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm border border-surface-container-high space-y-1.5">
                <Clock className="w-5 h-5 text-brand-accent" aria-hidden="true" />
                <p className="text-sm font-semibold text-navy-primary">
                  Flexible Scope
                </p>
                <p className="text-xs text-on-surface-variant">
                  Choose focused tracks or multi-stage support
                </p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm border border-surface-container-high space-y-1.5">
                <Globe className="w-5 h-5 text-brand-accent" aria-hidden="true" />
                <p className="text-sm font-semibold text-navy-primary">
                  US Market Focus
                </p>
                <p className="text-xs text-on-surface-variant">
                  Tailored exclusively for US IT roles &amp; standards
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Tailored Support Scope CTA Banner */}
      <section className="w-full py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="relative overflow-hidden rounded-2xl bg-navy-deep text-white p-8 md:p-12 lg:p-14 shadow-xl">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-navy-primary text-primary-fixed text-xs font-semibold uppercase tracking-wider border border-white/10">
                  Tailored Support Scope
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Aligned to Your Goals and Service Needs
                </h2>
                <p className="text-sm sm:text-base text-primary-fixed-dim max-w-2xl leading-relaxed">
                  Every IT professional&apos;s background, target role, and
                  support timeline is unique. Share your profile or send an
                  inquiry so we can recommend the right support scope privately
                  during consultation.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center gap-3">
                <Button to="/contact" variant="accent">
                  <span>Request a Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <span className="text-xs text-primary-fixed-dim">
                  No obligation • Direct team response
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
