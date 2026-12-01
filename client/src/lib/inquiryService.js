import { apiRequest } from './apiClient.js';

/**
 * Prepared frontend service for POST /api/inquiries.
 * Live submission will be connected in integration once backend endpoints and env are active.
 */
export async function submitGeneralInquiry(formValues) {
  return apiRequest('/api/inquiries', {
    method: 'POST',
    body: JSON.stringify({
      fullName: formValues.fullName.trim(),
      email: formValues.email.trim(),
      phone: formValues.phone.trim(),
      experience: formValues.experience.trim(),
      serviceRequired: formValues.serviceRequired,
      message: formValues.message.trim(),
    }),
  });
}
