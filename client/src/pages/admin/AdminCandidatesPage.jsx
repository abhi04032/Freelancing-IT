import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  ExternalLink,
  FileText,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { EMPLOYMENT_STATUS_OPTIONS } from '../../config/constants.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.js';
import { AdminLayout } from '../../components/layout/AdminLayout.jsx';
import {
  ConsentBadge,
  formatShortDate,
  PaginationBar,
  PIPELINE_STATUSES,
  PipelineDetailControls,
  StatusBadge,
} from '../../components/admin/AdminComponents.jsx';
import {
  addCandidateNote,
  deleteCandidateRecord,
  downloadCandidateResumeFile,
  fetchAdminStats,
  fetchCandidateDetail,
  fetchCandidateResumeAccess,
  fetchCandidates,
  updateCandidateFollowUp,
  updateCandidateStatus,
} from '../../lib/adminService.js';
import { ApiError } from '../../lib/apiClient.js';

function formatBytes(bytes) {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function AdminCandidatesPage() {
  useDocumentMeta({
    title: 'Candidate Management',
    description: 'Manage candidate submissions, resumes, statuses, and notes.',
    noIndex: true,
  });

  const { handleAuthError } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchInput, setSearchInput] = useState(
    () => searchParams.get('search') || ''
  );
  const [debouncedSearch, setDebouncedSearch] = useState(searchInput);
  const [statusFilter, setStatusFilter] = useState('');
  const [consentFilter, setConsentFilter] = useState('');
  const [employmentFilter, setEmploymentFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');
  const [page, setPage] = useState(1);

  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [stats, setStats] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const [loadingList, setLoadingList] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [busyAction, setBusyAction] = useState('');
  const [feedback, setFeedback] = useState({ type: '', text: '' });
  const initialIdLoadedRef = useRef(false);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Sync quick-search param if navigated from top bar
  useEffect(() => {
    const paramSearch = searchParams.get('search');
    if (paramSearch !== null && paramSearch !== searchInput) {
      setSearchInput(paramSearch);
    }
  }, [searchParams]); // eslint-disable-line react-hooks/exhaustive-deps

  const loadCandidates = useCallback(async () => {
    setLoadingList(true);
    try {
      const [listRes, statsRes] = await Promise.all([
        fetchCandidates({
          page,
          limit: 15,
          search: debouncedSearch,
          status: statusFilter,
          consentToShare: consentFilter,
          employmentStatus: employmentFilter,
          sort: sortOrder,
        }),
        fetchAdminStats(),
      ]);

      const fetchedItems = listRes?.data?.items || [];
      setItems(fetchedItems);
      setPagination(listRes?.data?.pagination || null);
      setStats(statsRes?.data || null);
    } catch (err) {
      if (!handleAuthError(err)) {
        setFeedback({
          type: 'error',
          text:
            err instanceof ApiError
              ? err.message
              : 'Unable to load candidate list.',
        });
      }
    } finally {
      setLoadingList(false);
    }
  }, [
    page,
    debouncedSearch,
    statusFilter,
    consentFilter,
    employmentFilter,
    sortOrder,
    handleAuthError,
  ]);

  useEffect(() => {
    loadCandidates();
  }, [loadCandidates]);

  useEffect(() => {
    const requestedId = searchParams.get('id');
    if (!requestedId || initialIdLoadedRef.current) return;
    initialIdLoadedRef.current = true;

    let active = true;
    setLoadingDetail(true);
    fetchCandidateDetail(requestedId)
      .then((res) => {
        if (active) setSelectedCandidate(res?.data?.candidate || null);
      })
      .catch((err) => {
        if (active && !handleAuthError(err)) {
          setFeedback({
            type: 'error',
            text:
              err instanceof ApiError
                ? err.message
                : 'Unable to load candidate profile.',
          });
        }
      })
      .finally(() => {
        if (active) setLoadingDetail(false);
      });

    return () => {
      active = false;
    };
  }, [searchParams, handleAuthError]);

  const handleSelectCandidate = async (candidateId) => {
    setLoadingDetail(true);
    setFeedback({ type: '', text: '' });
    try {
      const res = await fetchCandidateDetail(candidateId);
      setSelectedCandidate(res?.data?.candidate || null);
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set('id', candidateId);
        return next;
      });
    } catch (err) {
      if (!handleAuthError(err)) {
        setFeedback({
          type: 'error',
          text:
            err instanceof ApiError
              ? err.message
              : 'Unable to load candidate profile.',
        });
      }
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleCloseDetail = () => {
    setSelectedCandidate(null);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete('id');
      return next;
    });
  };

  const handleStatusChange = async (newStatus) => {
    if (!selectedCandidate) return;
    setBusyAction('status');
    setFeedback({ type: '', text: '' });
    try {
      const res = await updateCandidateStatus(selectedCandidate._id, newStatus);
      const updated = res?.data?.candidate;
      if (updated) {
        setSelectedCandidate(updated);
        setItems((prev) =>
          prev.map((c) => (c._id === updated._id ? updated : c))
        );
      }
      const statsRes = await fetchAdminStats();
      setStats(statsRes?.data || null);
      setFeedback({ type: 'success', text: `Status updated to "${newStatus}".` });
    } catch (err) {
      if (!handleAuthError(err)) {
        setFeedback({
          type: 'error',
          text:
            err instanceof ApiError ? err.message : 'Status update failed.',
        });
      }
    } finally {
      setBusyAction('');
    }
  };

  const handleAddNote = async (note) => {
    if (!selectedCandidate) return;
    setBusyAction('note');
    setFeedback({ type: '', text: '' });
    try {
      const res = await addCandidateNote(selectedCandidate._id, note);
      const updatedNotes = res?.data?.internalNotes || [];
      setSelectedCandidate((prev) =>
        prev ? { ...prev, internalNotes: updatedNotes } : prev
      );
      setFeedback({ type: 'success', text: 'Internal note added.' });
    } catch (err) {
      if (!handleAuthError(err)) {
        setFeedback({
          type: 'error',
          text: err instanceof ApiError ? err.message : 'Failed to save note.',
        });
      }
    } finally {
      setBusyAction('');
    }
  };

  const handleSaveFollowUp = async (payload) => {
    if (!selectedCandidate) return;
    setBusyAction('followUp');
    setFeedback({ type: '', text: '' });
    try {
      const res = await updateCandidateFollowUp(selectedCandidate._id, payload);
      const updated = res?.data?.candidate;
      if (updated) {
        setSelectedCandidate(updated);
        setItems((prev) =>
          prev.map((c) => (c._id === updated._id ? updated : c))
        );
      }
      setFeedback({ type: 'success', text: 'Follow-up schedule updated.' });
    } catch (err) {
      if (!handleAuthError(err)) {
        setFeedback({
          type: 'error',
          text:
            err instanceof ApiError ? err.message : 'Failed to update follow-up.',
        });
      }
    } finally {
      setBusyAction('');
    }
  };

  const handleResumeAccess = async (candidateId, fallbackName) => {
    setBusyAction('resume');
    setFeedback({ type: '', text: '' });
    try {
      const res = await fetchCandidateResumeAccess(candidateId);
      const access = res?.data;
      if (access?.signedUrl) {
        window.open(access.signedUrl, '_blank', 'noopener,noreferrer');
      } else if (access?.streamPath) {
        await downloadCandidateResumeFile(
          access.streamPath,
          access.filename || fallbackName || 'resume'
        );
      }
    } catch (err) {
      if (!handleAuthError(err)) {
        setFeedback({
          type: 'error',
          text:
            err instanceof ApiError
              ? err.message
              : 'Unable to access private resume.',
        });
      }
    } finally {
      setBusyAction('');
    }
  };

  const handleDeleteCandidate = async () => {
    if (!selectedCandidate) return;
    setBusyAction('delete');
    setFeedback({ type: '', text: '' });
    try {
      await deleteCandidateRecord(selectedCandidate._id);
      setItems((prev) => prev.filter((c) => c._id !== selectedCandidate._id));
      handleCloseDetail();
      const statsRes = await fetchAdminStats();
      setStats(statsRes?.data || null);
      setFeedback({
        type: 'success',
        text: 'Candidate record and private resume permanently deleted.',
      });
    } catch (err) {
      if (!handleAuthError(err)) {
        setFeedback({
          type: 'error',
          text:
            err instanceof ApiError
              ? err.message
              : 'Failed to delete candidate.',
        });
      }
    } finally {
      setBusyAction('');
    }
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setStatusFilter('');
    setConsentFilter('');
    setEmploymentFilter('');
    setSortOrder('newest');
    setPage(1);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete('search');
      return next;
    });
  };

  const detailContent = selectedCandidate && (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl font-bold text-navy-primary truncate">
              {selectedCandidate.fullName}
            </h2>
            <StatusBadge status={selectedCandidate.status} />
          </div>
          <p className="text-sm text-on-surface-variant mt-0.5">
            {selectedCandidate.primaryTechnology} •{' '}
            {selectedCandidate.totalExperience}
          </p>
        </div>
        <button
          type="button"
          onClick={handleCloseDetail}
          aria-label="Close candidate details"
          className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Contact Metadata */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-surface-container-low rounded-xl p-4 text-xs">
        <a
          href={`mailto:${selectedCandidate.email}`}
          className="flex items-center gap-2 text-navy-primary hover:underline truncate"
        >
          <Mail className="w-4 h-4 text-brand-accent shrink-0" aria-hidden="true" />
          <span className="truncate">{selectedCandidate.email}</span>
        </a>
        <a
          href={`tel:${selectedCandidate.phone}`}
          className="flex items-center gap-2 text-navy-primary hover:underline truncate"
        >
          <Phone className="w-4 h-4 text-brand-accent shrink-0" aria-hidden="true" />
          <span>{selectedCandidate.phone}</span>
        </a>
        <div className="flex items-center gap-2 text-on-surface-variant truncate">
          <MapPin className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
          <span className="truncate">{selectedCandidate.currentLocation}</span>
        </div>
        <div className="flex items-center gap-2 text-on-surface-variant truncate">
          <Calendar className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
          <span>Submitted {formatShortDate(selectedCandidate.createdAt)}</span>
        </div>
      </div>

      {/* Employment, Work Auth & LinkedIn */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="rounded-lg bg-surface-container-low p-3">
          <span className="text-on-surface-variant block">Employment Status</span>
          <span className="font-semibold text-navy-primary">
            {selectedCandidate.employmentStatus}
          </span>
        </div>
        <div className="rounded-lg bg-surface-container-low p-3">
          <span className="text-on-surface-variant block">Work Authorization</span>
          <span className="font-semibold text-navy-primary">
            {selectedCandidate.workAuthorization || 'Not specified'}
          </span>
        </div>
      </div>

      {selectedCandidate.linkedinUrl &&
        selectedCandidate.linkedinUrl.startsWith('https://') && (
          <a
            href={selectedCandidate.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent hover:underline"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span>View LinkedIn Profile</span>
          </a>
        )}

      {/* Skills */}
      <div className="space-y-1.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
          Secondary Skills
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(selectedCandidate.secondarySkills || []).map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 rounded-md bg-brand-light text-navy-primary text-xs font-semibold"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {selectedCandidate.message && (
        <div className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
            Candidate Message
          </span>
          <p className="text-xs sm:text-sm text-on-surface bg-surface-container-low rounded-xl p-3.5 leading-relaxed whitespace-pre-wrap">
            {selectedCandidate.message}
          </p>
        </div>
      )}

      {/* Consent Banner */}
      <div className="rounded-xl bg-surface-container-low p-4 border border-surface-container-high flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-brand-accent shrink-0" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold text-navy-primary">
              Candidate Consent Record
            </p>
            <p className="text-[11px] text-on-surface-variant">
              Recorded {formatShortDate(selectedCandidate.consentRecordedAt)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-light text-brand-accent">
            Review: {selectedCandidate.consentToReview ? 'Granted' : 'No'}
          </span>
          <ConsentBadge consentToShare={selectedCandidate.consentToShare} />
        </div>
      </div>

      {/* Private Resume Access */}
      <div className="rounded-xl bg-navy-primary text-white p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-navy-deep flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-primary-fixed" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-semibold truncate">
              {selectedCandidate.resume?.originalFilename || 'Resume File'}
            </p>
            <p className="text-[11px] text-primary-fixed-dim tabular-nums">
              {formatBytes(selectedCandidate.resume?.fileSizeBytes)} •{' '}
              {selectedCandidate.resume?.storageProvider === 'local'
                ? 'Private Local Storage (Dev/Temp)'
                : 'Private Authenticated Storage'}
            </p>
          </div>
        </div>
        <button
          type="button"
          disabled={busyAction === 'resume'}
          onClick={() =>
            handleResumeAccess(
              selectedCandidate._id,
              selectedCandidate.resume?.originalFilename
            )
          }
          className="px-3.5 py-2 rounded-lg bg-brand-accent hover:bg-[#2468C5] text-white text-xs font-semibold shrink-0 inline-flex items-center gap-1.5 disabled:opacity-50"
        >
          {busyAction === 'resume' ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>View / Download</span>
        </button>
      </div>

      <PipelineDetailControls
        record={selectedCandidate}
        entityLabel="candidate"
        onStatusChange={handleStatusChange}
        onAddNote={handleAddNote}
        onSaveFollowUp={handleSaveFollowUp}
        onDelete={handleDeleteCandidate}
        busyAction={busyAction}
      />
    </div>
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Top Header & Summary Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-secondary">
              02 / Talent Pipeline
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-navy-primary tracking-tight mt-1">
              Candidate Management
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-white rounded-xl px-4 py-3 shadow-sm border border-surface-container-high flex items-center gap-3">
              <Users className="w-5 h-5 text-navy-primary" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-semibold uppercase text-on-surface-variant">
                  Total
                </p>
                <p className="text-lg font-bold text-navy-primary tabular-nums">
                  {stats?.totalCandidates ?? 0}
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl px-4 py-3 shadow-sm border border-surface-container-high">
              <p className="text-[11px] font-semibold uppercase text-on-surface-variant">
                Under Review
              </p>
              <p className="text-lg font-bold text-navy-primary tabular-nums">
                {stats?.profilesUnderReview ?? 0}
              </p>
            </div>
            <div className="bg-white rounded-xl px-4 py-3 shadow-sm border border-surface-container-high">
              <p className="text-[11px] font-semibold uppercase text-on-surface-variant">
                In Progress
              </p>
              <p className="text-lg font-bold text-navy-primary tabular-nums">
                {stats?.assistanceInProgress ?? 0}
              </p>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-surface-container-high grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
          <div className="lg:col-span-4 flex items-center gap-2 bg-surface-container-low rounded-lg px-3.5 h-10 border border-surface-container-high">
            <Search className="w-4 h-4 text-on-surface-variant shrink-0" aria-hidden="true" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search name, email, tech, location..."
              className="bg-transparent w-full text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="lg:col-span-2 h-10 px-3 rounded-lg bg-surface-container-low text-sm font-medium text-navy-primary border border-surface-container-high focus:outline-none"
          >
            <option value="">All Statuses</option>
            {PIPELINE_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by sharing consent"
            value={consentFilter}
            onChange={(e) => {
              setConsentFilter(e.target.value);
              setPage(1);
            }}
            className="lg:col-span-2 h-10 px-3 rounded-lg bg-surface-container-low text-sm font-medium text-navy-primary border border-surface-container-high focus:outline-none"
          >
            <option value="">All Consent</option>
            <option value="true">Sharing Opted In</option>
            <option value="false">Review Only</option>
          </select>

          <select
            aria-label="Filter by employment status"
            value={employmentFilter}
            onChange={(e) => {
              setEmploymentFilter(e.target.value);
              setPage(1);
            }}
            className="lg:col-span-2 h-10 px-3 rounded-lg bg-surface-container-low text-sm font-medium text-navy-primary border border-surface-container-high focus:outline-none"
          >
            <option value="">All Employment</option>
            {EMPLOYMENT_STATUS_OPTIONS.map((emp) => (
              <option key={emp} value={emp}>
                {emp}
              </option>
            ))}
          </select>

          <div className="lg:col-span-2 flex items-center gap-2">
            <select
              aria-label="Sort candidates"
              value={sortOrder}
              onChange={(e) => {
                setSortOrder(e.target.value);
                setPage(1);
              }}
              className="flex-1 h-10 px-2.5 rounded-lg bg-surface-container-low text-xs font-medium text-navy-primary border border-surface-container-high focus:outline-none"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="followUp">Follow-Up</option>
            </select>
            <button
              type="button"
              onClick={handleResetFilters}
              title="Reset filters"
              className="h-10 px-3 rounded-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-navy-primary inline-flex items-center justify-center"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {feedback.text && (
          <div
            role={feedback.type === 'error' ? 'alert' : 'status'}
            className={`rounded-xl p-3.5 text-sm flex items-center justify-between gap-3 ${
              feedback.type === 'error'
                ? 'bg-error-container text-on-error-container'
                : 'bg-brand-light text-navy-primary border border-brand-accent/30'
            }`}
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{feedback.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback({ type: '', text: '' })}
              className="text-xs font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Split Table + Detail Panel */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div
            className={`${
              selectedCandidate ? 'xl:col-span-7' : 'xl:col-span-12'
            } bg-white rounded-xl shadow-sm border border-surface-container-high overflow-hidden`}
          >
            <div className="px-5 py-4 bg-surface-container-low/60 border-b border-surface-container-high flex items-center justify-between">
              <span className="text-sm font-semibold text-navy-primary">
                Candidate Roster
              </span>
              <span className="text-xs font-semibold text-on-surface-variant tabular-nums">
                {pagination?.total ?? items.length} candidate(s)
              </span>
            </div>

            {loadingList ? (
              <div className="p-12 flex items-center justify-center gap-2 text-sm text-on-surface-variant">
                <Loader2 className="w-5 h-5 animate-spin text-brand-accent" aria-hidden="true" />
                <span>Loading candidates...</span>
              </div>
            ) : items.length === 0 ? (
              <div className="p-12 text-center space-y-2">
                <p className="text-base font-semibold text-navy-primary">
                  No matching candidates found
                </p>
                <p className="text-xs text-on-surface-variant">
                  Adjust your search query or filters, or wait for new
                  submissions.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low/40 text-on-surface-variant text-xs font-semibold uppercase tracking-wider">
                      <th className="py-3 px-4">Candidate</th>
                      <th className="py-3 px-4">Technology</th>
                      <th className="py-3 px-4">Consent</th>
                      <th className="py-3 px-4">Follow-Up</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container-high text-sm">
                    {items.map((cand) => {
                      const isSelected = selectedCandidate?._id === cand._id;
                      return (
                        <tr
                          key={cand._id}
                          onClick={() => handleSelectCandidate(cand._id)}
                          className={`cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-brand-light/70'
                              : 'hover:bg-surface-container-low/60'
                          }`}
                        >
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-navy-primary">
                              {cand.fullName}
                            </div>
                            <div className="text-xs text-on-surface-variant">
                              {cand.email} • {cand.currentLocation}
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="inline-block px-2.5 py-0.5 rounded bg-surface-container text-navy-primary text-xs font-semibold">
                              {cand.primaryTechnology}
                            </span>
                            <div className="text-[11px] text-on-surface-variant mt-0.5">
                              {cand.totalExperience}
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <ConsentBadge consentToShare={cand.consentToShare} />
                          </td>
                          <td className="py-3.5 px-4 text-xs text-on-surface-variant tabular-nums">
                            {formatShortDate(cand.nextFollowUpAt)}
                          </td>
                          <td className="py-3.5 px-4">
                            <StatusBadge status={cand.status} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <PaginationBar pagination={pagination} onPageChange={setPage} />
          </div>

          {/* Desktop Right Sticky Detail Panel */}
          {(selectedCandidate || loadingDetail) && (
            <aside className="hidden xl:block xl:col-span-5 bg-white rounded-xl shadow-md border border-surface-container-high p-6 sticky top-20">
              {loadingDetail ? (
                <div className="py-12 flex items-center justify-center gap-2 text-sm text-on-surface-variant">
                  <Loader2 className="w-5 h-5 animate-spin text-brand-accent" aria-hidden="true" />
                  <span>Loading candidate details...</span>
                </div>
              ) : (
                detailContent
              )}
            </aside>
          )}
        </div>
      </div>

      {/* Mobile / Tablet / LG Slide-Over Drawer */}
      {selectedCandidate && (
        <div className="xl:hidden fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-navy-deep/40 backdrop-blur-xs"
            onClick={handleCloseDetail}
          />
          <aside className="relative w-full max-w-lg bg-white h-full overflow-y-auto p-6 shadow-2xl z-10">
            {detailContent}
          </aside>
        </div>
      )}
    </AdminLayout>
  );
}
