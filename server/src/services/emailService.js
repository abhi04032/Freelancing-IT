import nodemailer from 'nodemailer';
import { getEnv, isSmtpConfigured } from '../config/env.js';

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const createTransporter = () => {
  if (!isSmtpConfigured()) return null;
  const { smtp } = getEnv();

  return nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: {
      user: smtp.user,
      pass: smtp.pass,
    },
  });
};

const safeSendMail = async (mailOptions, { transporter = createTransporter() } = {}) => {
  if (!transporter) {
    return { sent: false, skipped: true };
  }
  try {
    await transporter.sendMail(mailOptions);
    return { sent: true };
  } catch (error) {
    console.error('[email] Failed to send email:', error.message);
    return { sent: false, error: error.message };
  }
};

export const sendInquiryNotifications = async (inquiry, deps = {}) => {
  const { smtp } = getEnv();
  const transporter = deps.transporter ?? createTransporter();
  if (!transporter) {
    console.info(
      `[dev-notify] Inquiry notification logged (SMTP disabled) id=${inquiry?._id || 'new'} service="${inquiry?.serviceRequired || 'unknown'}" status="${inquiry?.status || 'New'}"`
    );
    return {
      mode: 'console',
      admin: { sent: false, skipped: true, logged: true },
      user: { sent: false, skipped: true, logged: true },
    };
  }

  const results = {};

  if (smtp.adminNotificationEmail) {
    results.admin = await safeSendMail(
      {
        from: smtp.from,
        to: smtp.adminNotificationEmail,
        subject: `New Inquiry: ${inquiry.serviceRequired} — ${inquiry.fullName}`,
        text: [
          'New General Inquiry Received',
          `Name: ${inquiry.fullName}`,
          `Email: ${inquiry.email}`,
          `Phone: ${inquiry.phone}`,
          `Experience: ${inquiry.experience}`,
          `Service Required: ${inquiry.serviceRequired}`,
          `Message: ${inquiry.message}`,
          `Status: ${inquiry.status}`,
        ].join('\n'),
        html: `
          <h2>New General Inquiry Received</h2>
          <p><strong>Name:</strong> ${escapeHtml(inquiry.fullName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(inquiry.email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(inquiry.phone)}</p>
          <p><strong>Experience:</strong> ${escapeHtml(inquiry.experience)}</p>
          <p><strong>Service Required:</strong> ${escapeHtml(inquiry.serviceRequired)}</p>
          <p><strong>Message:</strong><br/>${escapeHtml(inquiry.message)}</p>
        `,
      },
      { transporter }
    );
  }

  results.user = await safeSendMail(
    {
      from: smtp.from,
      to: inquiry.email,
      subject: 'We Received Your Inquiry — Independent IT Career Support',
      text: [
        `Hello ${inquiry.fullName},`,
        '',
        `Thank you for contacting Independent IT Career Support regarding "${inquiry.serviceRequired}".`,
        'Our independent career support team will review your message and respond within 1 business day (Mon–Fri, US business hours).',
        '',
        'Best regards,',
        'Independent IT Career Support',
      ].join('\n'),
      html: `
        <p>Hello ${escapeHtml(inquiry.fullName)},</p>
        <p>Thank you for contacting <strong>Independent IT Career Support</strong> regarding <strong>${escapeHtml(inquiry.serviceRequired)}</strong>.</p>
        <p>Our independent career support team will review your message and respond within 1 business day (Mon–Fri, US business hours).</p>
        <p>Best regards,<br/>Independent IT Career Support</p>
      `,
    },
    { transporter }
  );

  return results;
};

export const sendCandidateNotifications = async (candidate, deps = {}) => {
  const { smtp } = getEnv();
  const transporter = deps.transporter ?? createTransporter();
  if (!transporter) {
    console.info(
      `[dev-notify] Candidate notification logged (SMTP disabled) id=${candidate?._id || 'new'} status="${candidate?.status || 'New'}" shareConsent=${Boolean(candidate?.consentToShare)} storage="${candidate?.resume?.storageProvider || 'unknown'}"`
    );
    return {
      mode: 'console',
      admin: { sent: false, skipped: true, logged: true },
      user: { sent: false, skipped: true, logged: true },
    };
  }

  const shareConsentLabel = candidate.consentToShare ? 'YES' : 'NO (Review Only)';
  const results = {};

  if (smtp.adminNotificationEmail) {
    results.admin = await safeSendMail(
      {
        from: smtp.from,
        to: smtp.adminNotificationEmail,
        subject: `New Candidate Profile: ${candidate.fullName} (${candidate.primaryTechnology})`,
        text: [
          'New Candidate Profile Submitted',
          `Name: ${candidate.fullName}`,
          `Email: ${candidate.email}`,
          `Phone: ${candidate.phone}`,
          `Location: ${candidate.currentLocation}`,
          `Primary Technology: ${candidate.primaryTechnology}`,
          `Total Experience: ${candidate.totalExperience}`,
          `Employment Status: ${candidate.employmentStatus}`,
          `Consent to Share with Recruitment Contacts: ${shareConsentLabel}`,
          'Please log in to the Private Admin Dashboard to securely review the resume.',
        ].join('\n'),
        html: `
          <h2>New Candidate Profile Submitted</h2>
          <p><strong>Name:</strong> ${escapeHtml(candidate.fullName)}</p>
          <p><strong>Location:</strong> ${escapeHtml(candidate.currentLocation)}</p>
          <p><strong>Primary Technology:</strong> ${escapeHtml(candidate.primaryTechnology)}</p>
          <p><strong>Experience:</strong> ${escapeHtml(candidate.totalExperience)}</p>
          <p><strong>Employment Status:</strong> ${escapeHtml(candidate.employmentStatus)}</p>
          <p><strong>Consent to Share:</strong> ${escapeHtml(shareConsentLabel)}</p>
          <p>Log in to the Private Admin Dashboard to review the profile and download the resume securely.</p>
        `,
      },
      { transporter }
    );
  }

  results.user = await safeSendMail(
    {
      from: smtp.from,
      to: candidate.email,
      subject: 'Profile Received — Independent IT Career Support',
      text: [
        `Hello ${candidate.fullName},`,
        '',
        'Thank you for submitting your profile to Independent IT Career Support.',
        `Profile Review Consent: Granted`,
        `Recruitment Contact Sharing Consent: ${candidate.consentToShare ? 'Opted In' : 'Review Only (Not Shared Externally)'}`,
        '',
        'Your resume is stored privately and accessible only to authorized administrators. Our team will review your background and reach out.',
        '',
        'Best regards,',
        'Independent IT Career Support',
      ].join('\n'),
      html: `
        <p>Hello ${escapeHtml(candidate.fullName)},</p>
        <p>Thank you for submitting your profile to <strong>Independent IT Career Support</strong>.</p>
        <ul>
          <li><strong>Profile Review Consent:</strong> Granted</li>
          <li><strong>Recruitment Contact Sharing Consent:</strong> ${escapeHtml(candidate.consentToShare ? 'Opted In' : 'Review Only (Not Shared Externally)')}</li>
        </ul>
        <p>Your resume is stored privately and accessible only to authorized administrators. Our team will review your background and reach out.</p>
        <p>Best regards,<br/>Independent IT Career Support</p>
      `,
    },
    { transporter }
  );

  return results;
};
