import { Link } from 'react-router-dom';
import { Lock, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../../config/constants.js';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.js';
import { PublicLayout } from '../../components/layout/PublicLayout.jsx';

export default function PrivacyPolicyPage() {
  useDocumentMeta({
    title: 'Privacy Policy',
    description:
      'Privacy Policy for Independent IT Career Support covering private resume storage, consent-based profile sharing, and deletion requests.',
  });

  return (
    <PublicLayout>
      <section className="w-full bg-surface-container-low py-12 lg:py-16 border-b border-surface-container-high">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-xs font-semibold text-brand-accent shadow-sm">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Legal &amp; Candidate Privacy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-navy-primary tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm text-on-surface-variant">
            Effective Date: [PLACEHOLDER: Effective Date] • Target Jurisdiction:
            United States of America
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="bg-white rounded-2xl shadow-sm border border-surface-container-high p-6 sm:p-10 space-y-8 text-sm sm:text-base text-on-surface-variant leading-relaxed">
            <div className="rounded-xl bg-brand-light border border-brand-accent/25 p-4 flex items-start gap-3 text-xs sm:text-sm text-navy-primary">
              <ShieldCheck className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>Notice on Legal Placeholders:</strong> Before
                production launch, please review this policy with legal counsel
                and replace bracketed placeholders ({SITE_CONFIG.legalEntityPlaceholder},
                official privacy email) with your finalized business details.
              </p>
            </div>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-navy-primary">
                1. Who We Are
              </h2>
              <p>
                {SITE_CONFIG.brandName} ({SITE_CONFIG.legalEntityPlaceholder}) is
                an independent freelance IT career support and recruitment
                assistance team serving IT professionals in the United States.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-navy-primary">
                2. Information We Collect
              </h2>
              <p>
                When you submit a Candidate Profile or General Inquiry, we
                collect only the information you voluntarily provide:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>
                  Contact details (Full Name, Email Address, Phone Number, US
                  City/State Location).
                </li>
                <li>
                  Professional background (Primary Technology, Secondary Skills,
                  Experience, Employment Status, optional Work Authorization,
                  optional LinkedIn URL, and additional notes).
                </li>
                <li>
                  Uploaded resume document (PDF or DOCX, maximum 5 MB) and your
                  explicit consent selections.
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-navy-primary">
                3. How We Use Your Information &amp; Consent-First Sharing
              </h2>
              <p>
                We use your information strictly to review your profile, respond
                to your inquiries, and deliver requested career support services.
              </p>
              <p>
                <strong>Strict Consent-Based Sharing Rule:</strong> Your resume
                and personal profile are <strong>never</strong> published to any
                public directory and are <strong>never</strong> shared with
                external recruitment contacts unless you explicitly opt in using
                the separate sharing consent option (or provide subsequent
                written authorization).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-navy-primary">
                4. Private Resume Storage &amp; Access Security
              </h2>
              <p>
                Uploaded resumes are stored in private, authenticated cloud
                storage—never via public URLs—and are accessible solely to
                authorized administrators through time-limited, authenticated
                access controls.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-navy-primary">
                5. Data Retention &amp; Deletion Requests
              </h2>
              <p>
                We retain candidate profiles and inquiry records only as long as
                needed to provide career support or maintain reasonable service
                records. You may request access to, correction of, or permanent
                deletion of your profile and stored resume at any time by
                emailing{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="text-brand-accent font-semibold hover:underline"
                >
                  {SITE_CONFIG.contactEmail}
                </a>{' '}
                or reaching us via{' '}
                <Link
                  to="/contact"
                  className="text-brand-accent font-semibold hover:underline"
                >
                  Contact Us
                </Link>
                . Verified deletion requests remove both your database record
                and private resume file.
              </p>
            </section>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
