import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loginSchema } from '../src/validators/authValidator.js';
import { createInquirySchema } from '../src/validators/inquiryValidator.js';
import { createCandidateSchema } from '../src/validators/candidateValidator.js';

describe('Zod request validators', () => {
  it('validates login payloads strictly', () => {
    const valid = loginSchema.safeParse({
      email: 'Admin@Example.com ',
      password: 'StrongPassword123!',
    });
    assert.equal(valid.success, true);
    assert.equal(valid.data.email, 'admin@example.com');

    const extraField = loginSchema.safeParse({
      email: 'admin@example.com',
      password: 'secret',
      role: 'super_admin',
    });
    assert.equal(extraField.success, false);
  });

  it('validates General Inquiry payloads and rejects honeypot/invalid fields', () => {
    const ok = createInquirySchema.safeParse({
      fullName: 'Jordan Taylor',
      email: 'jordan@example.com',
      phone: '(512) 555-0199',
      experience: '5-8 Years',
      serviceRequired: 'Resume Enhancement & Optimization',
      message: 'Looking for help optimizing my cloud engineering resume for US roles.',
    });
    assert.equal(ok.success, true);

    const badService = createInquirySchema.safeParse({
      fullName: 'Jordan Taylor',
      email: 'jordan@example.com',
      phone: '5125550199',
      experience: '5 Years',
      serviceRequired: 'Guaranteed Job Package',
      message: 'Please get me a guaranteed job.',
    });
    assert.equal(badService.success, false);

    const botHoneypot = createInquirySchema.safeParse({
      fullName: 'Bot User',
      email: 'bot@example.com',
      phone: '5125550199',
      experience: '5 Years',
      serviceRequired: 'Career Guidance & Consultation',
      message: 'Automated spam message content here.',
      website: 'https://spam.example.com',
    });
    assert.equal(botHoneypot.success, false);
  });

  it('enforces required Candidate fields, LinkedIn HTTPS, and review consent', () => {
    const valid = createCandidateSchema.safeParse({
      fullName: 'Alex Morgan',
      email: 'alex.morgan@example.com',
      phone: '+1 (415) 555-0123',
      currentLocation: 'Austin, TX',
      primaryTechnology: 'AWS / DevOps',
      secondarySkills: 'Terraform, Kubernetes, Python, AWS',
      totalExperience: '6 years',
      employmentStatus: 'Actively Looking',
      workAuthorization: 'US Citizen',
      linkedinUrl: 'https://www.linkedin.com/in/alex-morgan',
      message: 'Targeting senior platform roles.',
      consentToReview: 'true',
    });
    assert.equal(valid.success, true);
    assert.deepEqual(valid.data.secondarySkills, [
      'Terraform',
      'Kubernetes',
      'Python',
      'AWS',
    ]);
    assert.equal(valid.data.consentToShare, false);

    const missingConsent = createCandidateSchema.safeParse({
      fullName: 'Alex Morgan',
      email: 'alex.morgan@example.com',
      phone: '4155550123',
      currentLocation: 'Austin, TX',
      primaryTechnology: 'AWS',
      secondarySkills: 'Docker',
      totalExperience: '6',
      employmentStatus: 'Actively Looking',
      consentToReview: 'false',
    });
    assert.equal(missingConsent.success, false);

    const badLinkedin = createCandidateSchema.safeParse({
      fullName: 'Alex Morgan',
      email: 'alex.morgan@example.com',
      phone: '4155550123',
      currentLocation: 'Austin, TX',
      primaryTechnology: 'AWS',
      secondarySkills: 'Docker',
      totalExperience: '6',
      employmentStatus: 'Actively Looking',
      linkedinUrl: 'http://evil.example.com/in/alex',
      consentToReview: true,
    });
    assert.equal(badLinkedin.success, false);
  });
});
