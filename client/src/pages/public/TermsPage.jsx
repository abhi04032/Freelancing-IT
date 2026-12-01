import { FileText, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../../config/constants.js';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.js';
import { PublicLayout } from '../../components/layout/PublicLayout.jsx';

export default function TermsPage() {
  useDocumentMeta({
    title: 'Terms & Conditions',
    description:
      'Terms and Conditions governing use of Independent IT Career Support and advisory services.',
  });

  return (
    <PublicLayout>
      <section className="w-full bg-surface-container-low py-12 lg:py-16 border-b border-surface-container-high">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-xs font-semibold text-brand-accent shadow-sm">
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Terms of Service</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-navy-primary tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-on-surface-variant">
            Effective Date: [PLACEHOLDER: Effective Date] • Market Scope: United
            States of America
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="bg-white rounded-2xl shadow-sm border border-surface-container-high p-6 sm:p-10 space-y-8 text-sm sm:text-base text-on-surface-variant leading-relaxed">
            <div className="rounded-xl bg-brand-light border border-brand-accent/25 p-4 flex items-start gap-3 text-xs sm:text-sm text-navy-primary">
              <ShieldCheck className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>Notice on Legal Placeholders:</strong> Please finalize{' '}
                {SITE_CONFIG.legalEntityPlaceholder} and{' '}
                {SITE_CONFIG.governingStatePlaceholder} with legal counsel prior
                to commercial launch.
              </p>
            </div>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-navy-primary">
                1. Nature of Services &amp; Independence
              </h2>
              <p>
                {SITE_CONFIG.brandName} ({SITE_CONFIG.legalEntityPlaceholder})
                operates as an independent freelance IT career support and
                recruitment assistance team serving IT professionals in the
                United States. We are not a software development company, IT
                services company, employer of record, or conventional staffing
                agency.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-navy-primary">
                2. No Guarantee of Employment or Interviews
              </h2>
              <p>
                Our services—including resume enhancement, profile marketing,
                job search assistance, interview preparation, technical training,
                career guidance, consultant support, and recruitment process
                assistance—are advisory and supportive in nature.{' '}
                <strong>
                  We do not guarantee interviews, recruiter callbacks, visa
                  sponsorship, job offers, or employment.
                </strong>{' '}
                All hiring decisions rest solely with prospective employers and
                hiring managers. Any references to leading companies or Fortune
                500 organizations denote aspirational opportunity categories
                only and do not imply partnerships or confirmed placements.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-navy-primary">
                3. Candidate Responsibilities &amp; Accuracy
              </h2>
              <p>
                You represent that all information, resumes, skills, work
                history, and optional work authorization details you submit are
                truthful and accurate. You agree not to upload malicious files,
                automated spam, or unauthorized third-party materials.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-navy-primary">
                4. Intellectual Property &amp; Acceptable Use
              </h2>
              <p>
                Website copy, design, and proprietary preparation frameworks
                remain the intellectual property of {SITE_CONFIG.brandName}.
                Enhanced resume documents delivered to you for your career
                search may be used freely for your personal job applications.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-navy-primary">
                5. Limitation of Liability &amp; Governing Law
              </h2>
              <p>
                To the maximum extent permitted by applicable law,{' '}
                {SITE_CONFIG.brandName} shall not be liable for indirect or
                consequential damages arising from hiring decisions or use of
                this website. These Terms are governed by the laws of{' '}
                {SITE_CONFIG.governingStatePlaceholder}, United States.
              </p>
            </section>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
