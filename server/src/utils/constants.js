export const PIPELINE_STATUSES = [
  'New',
  'Under Review',
  'Contacted',
  'Assistance in Progress',
  'Closed',
];

export const CORE_SERVICES = [
  'Resume Enhancement & Optimization',
  'IT Candidate Profile Marketing',
  'Job Search & Opportunity Assistance',
  'Interview Preparation & Support',
  'Technical Training & Skill Development',
  'Career Guidance & Consultation',
  'IT Consultant & Bench Marketing Support',
  'Recruitment Process Assistance',
  'General Consultation / Not Sure Yet',
];

export const EMPLOYMENT_STATUSES = [
  'Currently Employed',
  'Actively Looking',
  'IT Consultant / On Bench',
  'Freelancer / Contractor',
  'Career Transition',
];

export const WORK_AUTHORIZATIONS = [
  'Prefer not to say',
  'US Citizen',
  'Permanent Resident (Green Card)',
  'H-1B',
  'OPT / CPT',
  'TN / EAD / Other',
];

export const ADMIN_ROLES = ['admin', 'super_admin'];

export const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_RESUME_EXTENSIONS = ['.pdf', '.docx'];

export const ALLOWED_RESUME_MIMES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export const AUTH_COOKIE_NAME = 'itcs_admin_token';
