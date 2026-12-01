import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  EXPERIENCE_BRACKETS,
  INQUIRY_SERVICE_OPTIONS,
  SITE_CONFIG,
} from '../../config/constants.js';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.js';
import { PublicLayout } from '../../components/layout/PublicLayout.jsx';
import {
  SelectField,
  TextAreaField,
  TextField,
} from '../../components/forms/FormFields.jsx';
import { WorkspaceIllustration } from '../../components/ui/BrandAssets.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { ApiError } from '../../lib/apiClient.js';
import { submitGeneralInquiry } from '../../lib/inquiryService.js';
import { inquiryFormSchema } from '../../lib/validationSchemas.js';
import { buildWhatsAppUrl } from '../../lib/whatsapp.js';

export default function ContactPage() {
  useDocumentMeta({
    title: 'Contact Us',
    description:
      'Connect with the Independent IT Career Support team in the USA via inquiry form, email, or WhatsApp.',
  });

  const [searchParams] = useSearchParams();
  const requestedServiceParam = searchParams.get('service') || '';

  const [values, setValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    serviceRequired: INQUIRY_SERVICE_OPTIONS.includes(requestedServiceParam)
      ? requestedServiceParam
      : '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(null);

  useEffect(() => {
    if (
      requestedServiceParam &&
      INQUIRY_SERVICE_OPTIONS.includes(requestedServiceParam)
    ) {
      setValues((prev) => ({
        ...prev,
        serviceRequired: requestedServiceParam,
      }));
    }
  }, [requestedServiceParam]);

  const whatsappUrl = buildWhatsAppUrl(values.serviceRequired);

  const updateField = (name, val) => {
    setValues((prev) => ({ ...prev, [name]: val }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverError) setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const parsed = inquiryFormSchema.safeParse(values);

    if (!parsed.success) {
      const nextErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      setServerError('');
      setSubmittedNotice(null);
      return;
    }

    setErrors({});
    setServerError('');
    setIsSubmitting(true);

    try {
      const response = await submitGeneralInquiry(parsed.data);
      setSubmittedNotice({
        id: response?.data?.id || '',
        status: response?.data?.status || 'New',
        fullName: parsed.data.fullName,
        serviceRequired: parsed.data.serviceRequired,
      });
      setValues({
        fullName: '',
        email: '',
        phone: '',
        experience: '',
        serviceRequired: '',
        message: '',
      });
    } catch (err) {
      if (err instanceof ApiError) {
        if (Array.isArray(err.details) && err.details.length > 0) {
          const fieldErrs = {};
          for (const item of err.details) {
            if (item.field && !fieldErrs[item.field]) {
              fieldErrs[item.field] = item.message;
            }
          }
          setErrors(fieldErrs);
        }
        setServerError(err.message);
      } else {
        setServerError('Unable to submit your inquiry right now. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PublicLayout>
      {/* Editorial Hero */}
      <section className="relative w-full overflow-hidden bg-surface-container-low py-12 lg:py-16 border-b border-surface-container-high">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white shadow-sm">
              <span className="w-2 h-2 rounded-full bg-brand-accent" />
              <span className="text-xs font-semibold uppercase tracking-wider text-navy-primary">
                01 / Direct Candidate Support
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-navy-primary tracking-tight">
              Connect With Our Independent Career Support Team
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Have questions about resume enhancement, interview preparation,
              profile marketing, or technical guidance in the US market? Reach
              out directly below.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="w-full max-w-xs rounded-2xl bg-white p-5 shadow-md border border-surface-container-high space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Support Hours
                </span>
                <Clock className="w-4 h-4 text-brand-accent" aria-hidden="true" />
              </div>
              <p className="text-base font-semibold text-navy-primary">
                {SITE_CONFIG.supportHours}
              </p>
              <p className="text-xs text-on-surface-variant">
                {SITE_CONFIG.responseSla}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Inquiry & Direct Contact Grid */}
      <section className="w-full py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: General Inquiry Form */}
          <div className="lg:col-span-7 rounded-2xl bg-white p-6 sm:p-10 shadow-md border border-surface-container-high">
            <div className="space-y-2 mb-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                Inquiry Form
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy-primary">
                Send Us a Message
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant">
                Share your experience level, requested service, and goals. Our
                team reviews every message personally.
              </p>
            </div>

            {submittedNotice && (
              <div
                role="status"
                className="mb-6 rounded-xl bg-brand-light border border-brand-accent/30 p-5 space-y-2"
              >
                <div className="flex items-center gap-2 font-semibold text-navy-primary text-sm">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent" aria-hidden="true" />
                  <span>Inquiry Submitted Successfully</span>
                </div>
                <p className="text-xs sm:text-sm text-on-surface-variant">
                  Thank you, <strong>{submittedNotice.fullName}</strong>. Your
                  inquiry regarding{' '}
                  <strong>{submittedNotice.serviceRequired}</strong> has been
                  received and logged with status{' '}
                  <strong>{submittedNotice.status}</strong>. Our team will
                  respond within 1–2 business days.
                </p>
                {submittedNotice.id && (
                  <p className="text-xs text-secondary tabular-nums">
                    Reference ID: {submittedNotice.id}
                  </p>
                )}
              </div>
            )}

            {(serverError || Object.keys(errors).length > 0) && (
              <div
                role="alert"
                className="mb-6 rounded-xl bg-error-container text-on-error-container p-4 flex items-start gap-2.5 text-sm"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {serverError || 'Please correct the highlighted fields below.'}
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <TextField
                  id="contact-fullName"
                  name="fullName"
                  label="Full Name"
                  required
                  placeholder="Enter your full name"
                  value={values.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  error={errors.fullName}
                />
                <TextField
                  id="contact-email"
                  name="email"
                  type="email"
                  label="Email Address"
                  required
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  error={errors.email}
                />
                <TextField
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  label="Phone Number"
                  required
                  placeholder="(555) 000-0000"
                  value={values.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  error={errors.phone}
                />
                <SelectField
                  id="contact-experience"
                  name="experience"
                  label="Experience"
                  required
                  placeholder="Select experience bracket"
                  options={EXPERIENCE_BRACKETS}
                  value={values.experience}
                  onChange={(e) => updateField('experience', e.target.value)}
                  error={errors.experience}
                />
              </div>

              <SelectField
                id="contact-serviceRequired"
                name="serviceRequired"
                label="Service Required"
                required
                placeholder="Select a service..."
                options={INQUIRY_SERVICE_OPTIONS}
                value={values.serviceRequired}
                onChange={(e) => updateField('serviceRequired', e.target.value)}
                error={errors.serviceRequired}
              />

              <TextAreaField
                id="contact-message"
                name="message"
                label="Message"
                required
                maxLength={2000}
                placeholder="Tell us about your technical background, target roles, or how our team can support you..."
                value={values.message}
                onChange={(e) => updateField('message', e.target.value)}
                error={errors.message}
              />

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-on-surface-variant">
                  We respect your privacy. Your details are never sold or shared
                  with third-party marketers.
                </p>
                <Button
                  type="submit"
                  variant="accent"
                  disabled={isSubmitting}
                  className="whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Inquiry</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>

          {/* Right: Direct Contact Options */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-navy-primary text-white p-6 sm:p-8 shadow-xl space-y-6 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-brand-accent/25 blur-2xl"
              />
              <div className="relative space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary-fixed-dim">
                  02 / Direct Contact Options
                </span>
                <h2 className="text-2xl font-bold">Reach Our Team Directly</h2>
                <p className="text-sm text-primary-fixed-dim leading-relaxed">
                  Prefer direct outreach? Connect with our independent career
                  support team through the channels below.
                </p>
              </div>

              <div className="relative space-y-4">
                <div className="rounded-xl bg-navy-deep/70 p-5 space-y-3 border border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-accent/20 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-primary-fixed" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-white">
                        Email Support
                      </h3>
                      <p className="text-xs text-primary-fixed-dim truncate">
                        {SITE_CONFIG.contactEmail}
                      </p>
                    </div>
                  </div>
                  {SITE_CONFIG.isContactEmailPlaceholder && (
                    <p className="text-[11px] text-amber-200/90">
                      Placeholder email shown — configure{' '}
                      <code>VITE_CONTACT_EMAIL</code> with your official team
                      address.
                    </p>
                  )}
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-white text-navy-primary text-sm font-semibold hover:bg-primary-fixed transition-colors"
                  >
                    <span>Email Our Team</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="rounded-xl bg-navy-deep/70 p-5 space-y-3 border border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-accent/20 flex items-center justify-center shrink-0">
                      <MessageCircle
                        className="w-5 h-5 text-primary-fixed"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        WhatsApp Support
                      </h3>
                      <p className="text-xs text-primary-fixed-dim">
                        Quick questions &amp; follow-up coordination
                      </p>
                    </div>
                  </div>

                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-brand-accent text-white text-sm font-semibold hover:bg-[#2468C5] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  ) : (
                    <p className="text-[11px] text-amber-200/90 bg-white/5 rounded-lg p-3">
                      WhatsApp click-to-chat placeholder: set{' '}
                      <code>VITE_WHATSAPP_NUMBER</code> (E.164 digits, e.g.{' '}
                      <code>15551234567</code>) to activate the direct WhatsApp
                      button.
                    </p>
                  )}
                </div>
              </div>

              <div className="relative rounded-xl bg-tertiary-container/80 p-4 space-y-1.5 border border-white/10">
                <div className="flex items-center gap-2 text-primary-fixed text-xs font-semibold">
                  <Info className="w-4 h-4" aria-hidden="true" />
                  <span>Response Expectations &amp; Boundaries</span>
                </div>
                <p className="text-xs text-primary-fixed-dim leading-relaxed">
                  Operating hours:{' '}
                  <strong className="text-white">
                    {SITE_CONFIG.supportHours}
                  </strong>
                  . We provide personalized IT career support and recruitment
                  assistance—we are not an employer or software services company.
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-md bg-white border border-surface-container-high">
              <WorkspaceIllustration className="w-full h-44" />
              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-navy-primary">
                    Dedicated US IT Candidate Support
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Personalized, one-on-one career guidance
                  </p>
                </div>
                <ShieldCheck
                  className="w-6 h-6 text-brand-accent shrink-0"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
