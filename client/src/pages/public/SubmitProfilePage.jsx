import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Lock,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  EMPLOYMENT_STATUS_OPTIONS,
  EXPERIENCE_BRACKETS,
  MAX_RESUME_BYTES,
  PRIMARY_TECH_OPTIONS,
  WORK_AUTHORIZATION_OPTIONS,
} from '../../config/constants.js';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.js';
import { PublicLayout } from '../../components/layout/PublicLayout.jsx';
import {
  ResumeDropzone,
  SelectField,
  TextAreaField,
  TextField,
} from '../../components/forms/FormFields.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { ApiError } from '../../lib/apiClient.js';
import { submitCandidateProfile } from '../../lib/candidateService.js';
import { candidateFormSchema } from '../../lib/validationSchemas.js';
import { buildWhatsAppUrl } from '../../lib/whatsapp.js';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  currentLocation: '',
  primaryTechnology: '',
  secondarySkills: '',
  totalExperience: '',
  employmentStatus: '',
  workAuthorization: '',
  linkedinUrl: '',
  message: '',
  consentToReview: false,
  consentToShare: false,
};

export default function SubmitProfilePage() {
  useDocumentMeta({
    title: 'Submit Your Profile',
    description:
      'Confidentially submit your IT resume and technical profile to Independent IT Career Support.',
  });

  const [values, setValues] = useState(INITIAL_VALUES);
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const whatsappUrl = buildWhatsAppUrl();

  const updateField = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverError) setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const parsed = candidateFormSchema.safeParse(values);
    const nextErrors = {};

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
    }

    if (!resumeFile) {
      nextErrors.resume = 'Please upload your resume (PDF or DOCX, max 5 MB).';
    } else if (resumeFile.size > MAX_RESUME_BYTES) {
      nextErrors.resume = 'Resume file must not exceed 5 MB.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setServerError('');
      return;
    }

    setErrors({});
    setServerError('');
    setIsSubmitting(true);
    setUploadProgress(0);

    try {
      const response = await submitCandidateProfile(
        parsed.data,
        resumeFile,
        (pct) => setUploadProgress(pct)
      );

      setSubmittedRecord({
        id: response?.data?.id || '',
        status: response?.data?.status || 'New',
        fullName: parsed.data.fullName,
        primaryTechnology: parsed.data.primaryTechnology,
        filename: resumeFile.name,
        consentToShare: Boolean(response?.data?.consentToShare ?? parsed.data.consentToShare),
      });
      setValues(INITIAL_VALUES);
      setResumeFile(null);
      setUploadProgress(0);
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
        if (err.code === 'FILE_TOO_LARGE' || err.code === 'UNSUPPORTED_MEDIA_TYPE' || err.code === 'RESUME_REQUIRED') {
          setErrors((prev) => ({ ...prev, resume: err.message }));
        }
        setServerError(err.message);
      } else {
        setServerError('Unable to submit your profile right now. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PublicLayout>
      {/* Top Intake Banner */}
      <section className="relative w-full bg-surface-container-low overflow-hidden py-12 lg:py-16 border-b border-surface-container-high">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-navy-primary/5 blur-3xl pointer-events-none"
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest">
              <span className="text-brand-accent">01 / Candidate Intake</span>
              <span className="h-1 w-1 rounded-full bg-outline" />
              <span className="text-on-surface-variant">
                Private &amp; Confidential
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-navy-primary tracking-tight">
              Submit Your Profile
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
              Share your technical background and career goals directly with our
              independent US IT career support team. We never maintain a public
              candidate directory.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl p-6 shadow-md border border-surface-container-high space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-navy-primary">
                What Happens Next
              </span>
              <ShieldCheck className="w-5 h-5 text-brand-accent" aria-hidden="true" />
            </div>
            <div className="space-y-3">
              {[
                'Private review of your resume and target roles by our support team.',
                'Personalized outreach via email or phone within 1–2 business days.',
                'Tailored support across resume optimization, interview prep, or consent-based profile sharing.',
              ].map((stepText, idx) => (
                <div key={stepText} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-surface-container text-navy-primary text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-on-surface-variant">
                    {stepText}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Candidate Profile Form */}
      <section className="w-full py-10 lg:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="bg-white rounded-2xl shadow-xl border border-surface-container-high p-6 sm:p-10 lg:p-12">
            {submittedRecord ? (
              <div
                role="status"
                className="rounded-xl bg-brand-light border border-brand-accent/30 p-6 sm:p-8 space-y-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-brand-accent shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-navy-primary">
                      Profile Submitted Successfully
                    </h2>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Thank you, <strong>{submittedRecord.fullName}</strong>.
                      Your profile ({submittedRecord.primaryTechnology}) and
                      resume (<strong>{submittedRecord.filename}</strong>) have
                      been securely received.
                    </p>
                    <div className="flex flex-wrap gap-2 text-xs text-navy-primary pt-1">
                      {submittedRecord.id && (
                        <span className="px-2.5 py-1 rounded-md bg-white border border-surface-container-high font-medium tabular-nums">
                          Reference ID: {submittedRecord.id}
                        </span>
                      )}
                      <span className="px-2.5 py-1 rounded-md bg-white border border-surface-container-high font-medium">
                        Status: {submittedRecord.status}
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-white border border-surface-container-high font-medium">
                        Sharing Consent:{' '}
                        {submittedRecord.consentToShare
                          ? 'Opted In'
                          : 'Review Only (Private)'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Button
                    variant="primary"
                    onClick={() => setSubmittedRecord(null)}
                  >
                    Submit Another Profile
                  </Button>
                  {whatsappUrl && (
                    <Button
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="accent"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Chat on WhatsApp</span>
                    </Button>
                  )}
                  <Button to="/" variant="secondary">
                    Return to Home
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-10"
              >
                {(serverError || Object.keys(errors).length > 0) && (
                  <div
                    role="alert"
                    className="rounded-xl bg-error-container text-on-error-container p-4 flex items-start gap-3 text-sm"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      {serverError ||
                        'Please review and correct the highlighted fields below before submitting.'}
                    </span>
                  </div>
                )}

                {/* Section 01: Contact & Location */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                        Section 01
                      </span>
                      <h2 className="text-xl font-semibold text-navy-primary">
                        Contact &amp; Location
                      </h2>
                    </div>
                    <span className="text-xs text-on-surface-variant bg-surface-container-low px-3 py-1 rounded-full">
                      * Required fields
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TextField
                      id="fullName"
                      name="fullName"
                      label="Full Name"
                      required
                      placeholder="e.g., Alex Morgan"
                      value={values.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      error={errors.fullName}
                    />
                    <TextField
                      id="email"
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
                      id="phone"
                      name="phone"
                      type="tel"
                      label="Phone Number"
                      required
                      placeholder="(555) 234-5678"
                      value={values.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      error={errors.phone}
                    />
                    <TextField
                      id="currentLocation"
                      name="currentLocation"
                      label="Current Location (City, State)"
                      required
                      placeholder="e.g., Austin, TX"
                      value={values.currentLocation}
                      onChange={(e) =>
                        updateField('currentLocation', e.target.value)
                      }
                      error={errors.currentLocation}
                    />
                  </div>
                </div>

                <div className="h-px bg-surface-container" />

                {/* Section 02: Technical Profile & Experience */}
                <div className="space-y-6">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                      Section 02
                    </span>
                    <h2 className="text-xl font-semibold text-navy-primary">
                      Technical Profile &amp; Experience
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SelectField
                      id="primaryTechnology"
                      name="primaryTechnology"
                      label="Primary Technology"
                      required
                      placeholder="Select primary technology"
                      options={PRIMARY_TECH_OPTIONS}
                      value={values.primaryTechnology}
                      onChange={(e) =>
                        updateField('primaryTechnology', e.target.value)
                      }
                      error={errors.primaryTechnology}
                    />
                    <TextField
                      id="secondarySkills"
                      name="secondarySkills"
                      label="Secondary Skills"
                      required
                      placeholder="e.g., Spring Boot, AWS, Docker, SQL"
                      helperText="Comma-separated technical skills"
                      value={values.secondarySkills}
                      onChange={(e) =>
                        updateField('secondarySkills', e.target.value)
                      }
                      error={errors.secondarySkills}
                    />
                    <SelectField
                      id="totalExperience"
                      name="totalExperience"
                      label="Total Experience"
                      required
                      placeholder="Select years of experience"
                      options={EXPERIENCE_BRACKETS}
                      value={values.totalExperience}
                      onChange={(e) =>
                        updateField('totalExperience', e.target.value)
                      }
                      error={errors.totalExperience}
                    />
                    <SelectField
                      id="employmentStatus"
                      name="employmentStatus"
                      label="Employment Status"
                      required
                      placeholder="Select current status"
                      options={EMPLOYMENT_STATUS_OPTIONS}
                      value={values.employmentStatus}
                      onChange={(e) =>
                        updateField('employmentStatus', e.target.value)
                      }
                      error={errors.employmentStatus}
                    />
                    <SelectField
                      id="workAuthorization"
                      name="workAuthorization"
                      label="Work Authorization"
                      optionalHint="Optional"
                      placeholder="Select if you wish to share"
                      options={WORK_AUTHORIZATION_OPTIONS}
                      value={values.workAuthorization}
                      onChange={(e) =>
                        updateField('workAuthorization', e.target.value)
                      }
                      error={errors.workAuthorization}
                    />
                    <TextField
                      id="linkedinUrl"
                      name="linkedinUrl"
                      type="url"
                      label="LinkedIn Profile"
                      optionalHint="Optional"
                      placeholder="https://www.linkedin.com/in/your-profile"
                      value={values.linkedinUrl}
                      onChange={(e) =>
                        updateField('linkedinUrl', e.target.value)
                      }
                      error={errors.linkedinUrl}
                    />
                  </div>
                </div>

                <div className="h-px bg-surface-container" />

                {/* Section 03: Resume & Additional Message */}
                <div className="space-y-6">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                      Section 03
                    </span>
                    <h2 className="text-xl font-semibold text-navy-primary">
                      Resume &amp; Career Goals
                    </h2>
                  </div>

                  <ResumeDropzone
                    file={resumeFile}
                    onFileSelect={(file) => {
                      setResumeFile(file);
                      if (errors.resume) {
                        setErrors((prev) => ({ ...prev, resume: '' }));
                      }
                      if (serverError) setServerError('');
                    }}
                    error={errors.resume}
                    onValidationError={(msg) =>
                      setErrors((prev) => ({ ...prev, resume: msg }))
                    }
                  />

                  {isSubmitting && (
                    <div className="space-y-1.5" aria-live="polite">
                      <div className="flex justify-between text-xs font-medium text-navy-primary">
                        <span>Uploading securely...</span>
                        <span className="tabular-nums">{uploadProgress}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                        <div
                          className="h-full bg-brand-accent transition-all duration-200"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <TextAreaField
                    id="message"
                    name="message"
                    label="Additional Message"
                    maxLength={2000}
                    placeholder="Share your target roles, preferred work arrangement (remote/hybrid/onsite), or specific support goals..."
                    value={values.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    error={errors.message}
                  />
                </div>

                <div className="h-px bg-surface-container" />

                {/* Consent & Privacy */}
                <div className="space-y-5">
                  <div className="space-y-4">
                    <div>
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={values.consentToReview}
                          onChange={(e) =>
                            updateField('consentToReview', e.target.checked)
                          }
                          className="mt-1 w-[18px] h-[18px] rounded accent-brand-accent cursor-pointer shrink-0"
                        />
                        <span className="text-sm sm:text-base text-on-surface group-hover:text-navy-primary transition-colors">
                          I consent to Independent IT Career Support reviewing
                          my profile and resume and contacting me regarding
                          career support services.{' '}
                          <span className="text-error">*</span>
                        </span>
                      </label>
                      {errors.consentToReview && (
                        <p className="text-xs font-medium text-error mt-1.5 ml-7" role="alert">
                          {errors.consentToReview}
                        </p>
                      )}
                    </div>

                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={values.consentToShare}
                        onChange={(e) =>
                          updateField('consentToShare', e.target.checked)
                        }
                        className="mt-1 w-[18px] h-[18px] rounded accent-brand-accent cursor-pointer shrink-0"
                      />
                      <span className="text-sm sm:text-base text-on-surface group-hover:text-navy-primary transition-colors">
                        Optional: I consent to Independent IT Career Support
                        sharing my profile with relevant recruitment contacts
                        for potential opportunities.
                      </span>
                    </label>
                  </div>

                  <div className="rounded-xl bg-surface-container-low p-4 flex items-start gap-3 border border-surface-container-high">
                    <Lock className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      <strong>Privacy &amp; Confidentiality:</strong> Resumes are
                      stored privately and accessible only to authorized
                      administrators. We never publish candidate profiles in any
                      public directory. View our{' '}
                      <Link
                        to="/privacy-policy"
                        className="text-brand-accent font-semibold hover:underline"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs sm:text-sm text-on-surface-variant">
                      Questions before submitting?{' '}
                      <Link
                        to="/contact"
                        className="text-brand-accent font-semibold hover:underline"
                      >
                        Contact our team
                      </Link>
                      .
                    </p>
                    <Button
                      type="submit"
                      variant="accent"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-8 py-3.5"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Submitting Profile...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit My Profile</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
