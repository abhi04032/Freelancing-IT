import { apiRequest, downloadProtectedFile } from './apiClient.js';

const toQueryString = (params = {}) => {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      searchParams.set(key, String(value).trim());
    }
  }
  const qs = searchParams.toString();
  return qs ? `?${qs}` : '';
};

export const loginAdmin = ({ email, password }) =>
  apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

export const logoutAdmin = () =>
  apiRequest('/api/auth/logout', {
    method: 'POST',
  });

export const fetchCurrentAdmin = () => apiRequest('/api/auth/me');

export const fetchAdminStats = () => apiRequest('/api/admin/stats');

// Candidates
export const fetchCandidates = (params) =>
  apiRequest(`/api/admin/candidates${toQueryString(params)}`);

export const fetchCandidateDetail = (id) =>
  apiRequest(`/api/admin/candidates/${id}`);

export const updateCandidateStatus = (id, status) =>
  apiRequest(`/api/admin/candidates/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });

export const addCandidateNote = (id, note) =>
  apiRequest(`/api/admin/candidates/${id}/notes`, {
    method: 'POST',
    body: JSON.stringify({ note }),
  });

export const updateCandidateFollowUp = (id, { nextFollowUpAt, followUpNote }) =>
  apiRequest(`/api/admin/candidates/${id}/follow-up`, {
    method: 'PATCH',
    body: JSON.stringify({ nextFollowUpAt, followUpNote }),
  });

export const fetchCandidateResumeAccess = (id) =>
  apiRequest(`/api/admin/candidates/${id}/resume`);

export const downloadCandidateResumeFile = (streamPath, fallbackFilename) =>
  downloadProtectedFile(streamPath, fallbackFilename);

export const deleteCandidateRecord = (id) =>
  apiRequest(`/api/admin/candidates/${id}`, {
    method: 'DELETE',
  });

// Inquiries
export const fetchInquiries = (params) =>
  apiRequest(`/api/admin/inquiries${toQueryString(params)}`);

export const fetchInquiryDetail = (id) =>
  apiRequest(`/api/admin/inquiries/${id}`);

export const updateInquiryStatus = (id, status) =>
  apiRequest(`/api/admin/inquiries/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });

export const addInquiryNote = (id, note) =>
  apiRequest(`/api/admin/inquiries/${id}/notes`, {
    method: 'POST',
    body: JSON.stringify({ note }),
  });

export const updateInquiryFollowUp = (id, { nextFollowUpAt, followUpNote }) =>
  apiRequest(`/api/admin/inquiries/${id}/follow-up`, {
    method: 'PATCH',
    body: JSON.stringify({ nextFollowUpAt, followUpNote }),
  });

export const deleteInquiryRecord = (id) =>
  apiRequest(`/api/admin/inquiries/${id}`, {
    method: 'DELETE',
  });
