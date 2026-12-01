import { uploadMultipartWithProgress } from './apiClient.js';

/**
 * Prepared frontend service for POST /api/candidates.
 * Live submission will be connected in integration once backend endpoints and env are active.
 */
export async function submitCandidateProfile(formValues, resumeFile, onProgress) {
  const formData = new FormData();
  formData.append('fullName', formValues.fullName.trim());
  formData.append('email', formValues.email.trim());
  formData.append('phone', formValues.phone.trim());
  formData.append('currentLocation', formValues.currentLocation.trim());
  formData.append('primaryTechnology', formValues.primaryTechnology.trim());
  formData.append('secondarySkills', formValues.secondarySkills.trim());
  formData.append('totalExperience', formValues.totalExperience.trim());
  formData.append('employmentStatus', formValues.employmentStatus);
  if (formValues.workAuthorization) {
    formData.append('workAuthorization', formValues.workAuthorization);
  }
  if (formValues.linkedinUrl) {
    formData.append('linkedinUrl', formValues.linkedinUrl.trim());
  }
  if (formValues.message) {
    formData.append('message', formValues.message.trim());
  }
  formData.append('consentToReview', String(Boolean(formValues.consentToReview)));
  formData.append('consentToShare', String(Boolean(formValues.consentToShare)));
  formData.append('resume', resumeFile);

  return uploadMultipartWithProgress('/api/candidates', formData, onProgress);
}
