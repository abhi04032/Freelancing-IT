import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  Loader2,
  Mail,
  Phone,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { INQUIRY_SERVICE_OPTIONS } from '../../config/constants.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.js';
import { AdminLayout } from '../../components/layout/AdminLayout.jsx';
import {
  formatShortDate,
  PaginationBar,
  PIPELINE_STATUSES,
  PipelineDetailControls,
  StatusBadge,
} from '../../components/admin/AdminComponents.jsx';
import {
  addInquiryNote,
  deleteInquiryRecord,
  fetchAdminStats,
  fetchInquiries,
  fetchInquiryDetail,
  updateInquiryFollowUp,
  updateInquiryStatus,
} from '../../lib/adminService.js';
import { ApiError } from '../../lib/apiClient.js';

export default function AdminInquiriesPage() {
  useDocumentMeta({
    title: 'Inquiry Management',
    description: 'Triage and manage general IT career support inquiries.',
    noIndex: true,
  });

  const { handleAuthError } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [serviceFilter, setServiceFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');
  const [page, setPage] = useState(1);

  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [stats, setStats] = useState(null);
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  const [loadingList, setLoadingList] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [busyAction, setBusyAction] = useState('');
  const [feedback, setFeedback] = useState({ type: '', text: '' });
  const initialIdLoadedRef = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const loadInquiries = useCallback(async () => {
    setLoadingList(true);
    try {
      const [listRes, statsRes] = await Promise.all([
        fetchInquiries({
          page,
          limit: 15,
          search: debouncedSearch,
          serviceRequired: serviceFilter,
          status: statusFilter,
          sort: sortOrder,
        }),
        fetchAdminStats(),
      ]);

      setItems(listRes?.data?.items || []);
      setPagination(listRes?.data?.pagination || null);
      setStats(statsRes?.data || null);
    } catch (err) {
      if (!handleAuthError(err)) {
        setFeedback({
          type: 'error',
          text:
            err instanceof ApiError
              ? err.message
              : 'Unable to load inquiries.',
        });
      }
    } finally {
      setLoadingList(false);
    }
  }, [
    page,
    debouncedSearch,
    serviceFilter,
    statusFilter,
    sortOrder,
    handleAuthError,
  ]);

  useEffect(() => {
    loadInquiries();
  }, [loadInquiries]);

  useEffect(() => {
    const requestedId = searchParams.get('id');
    if (!requestedId || initialIdLoadedRef.current) return;
    initialIdLoadedRef.current = true;

    let active = true;
    setLoadingDetail(true);
    fetchInquiryDetail(requestedId)
      .then((res) => {
        if (active) setSelectedInquiry(res?.data?.inquiry || null);
      })
      .catch((err) => {
        if (active && !handleAuthError(err)) {
          setFeedback({
            type: 'error',
            text:
              err instanceof ApiError ? err.message : 'Unable to load inquiry.',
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

  const handleSelectInquiry = async (inquiryId) => {
    setLoadingDetail(true);
    setFeedback({ type: '', text: '' });
    try {
      const res = await fetchInquiryDetail(inquiryId);
      setSelectedInquiry(res?.data?.inquiry || null);
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set('id', inquiryId);
        return next;
      });
    } catch (err) {
      if (!handleAuthError(err)) {
        setFeedback({
          type: 'error',
          text:
            err instanceof ApiError ? err.message : 'Unable to load inquiry.',
        });
      }
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleCloseDetail = () => {
    setSelectedInquiry(null);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete('id');
      return next;
    });
  };

  const handleStatusChange = async (newStatus) => {
    if (!selectedInquiry) return;
    setBusyAction('status');
    setFeedback({ type: '', text: '' });
    try {
      const res = await updateInquiryStatus(selectedInquiry._id, newStatus);
      const updated = res?.data?.inquiry;
      if (updated) {
        setSelectedInquiry(updated);
        setItems((prev) =>
          prev.map((i) => (i._id === updated._id ? updated : i))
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
    if (!selectedInquiry) return;
    setBusyAction('note');
    setFeedback({ type: '', text: '' });
    try {
      const res = await addInquiryNote(selectedInquiry._id, note);
      const updatedNotes = res?.data?.internalNotes || [];
      setSelectedInquiry((prev) =>
        prev ? { ...prev, internalNotes: updatedNotes } : prev
      );
      setItems((prev) =>
        prev.map((i) =>
          i._id === selectedInquiry._id
            ? { ...i, internalNotes: updatedNotes }
            : i
        )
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
    if (!selectedInquiry) return;
    setBusyAction('followUp');
    setFeedback({ type: '', text: '' });
    try {
      const res = await updateInquiryFollowUp(selectedInquiry._id, payload);
      const updated = res?.data?.inquiry;
      if (updated) {
        setSelectedInquiry(updated);
        setItems((prev) =>
          prev.map((i) => (i._id === updated._id ? updated : i))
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

  const handleDeleteInquiry = async () => {
    if (!selectedInquiry) return;
    setBusyAction('delete');
    setFeedback({ type: '', text: '' });
    try {
      await deleteInquiryRecord(selectedInquiry._id);
      setItems((prev) => prev.filter((i) => i._id !== selectedInquiry._id));
      handleCloseDetail();
      const statsRes = await fetchAdminStats();
      setStats(statsRes?.data || null);
      setFeedback({ type: 'success', text: 'Inquiry permanently deleted.' });
    } catch (err) {
      if (!handleAuthError(err)) {
        setFeedback({
          type: 'error',
          text:
            err instanceof ApiError ? err.message : 'Failed to delete inquiry.',
        });
      }
    } finally {
      setBusyAction('');
    }
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setServiceFilter('');
    setStatusFilter('');
    setSortOrder('newest');
    setPage(1);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header & Real KPI Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-secondary">
              Private Admin Portal / Intake
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-navy-primary tracking-tight mt-1">
              Inquiry Management
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Triage incoming US IT career support inquiries, update statuses,
              and log internal notes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-white rounded-xl px-4 py-3 shadow-sm border border-surface-container-high">
              <p className="text-[11px] font-semibold uppercase text-on-surface-variant">
                Total Inquiries
              </p>
              <p className="text-lg font-bold text-navy-primary tabular-nums">
                {stats?.totalInquiries ?? 0}
              </p>
            </div>
            <div className="bg-white rounded-xl px-4 py-3 shadow-sm border border-surface-container-high">
              <p className="text-[11px] font-semibold uppercase text-on-surface-variant">
                New
              </p>
              <p className="text-lg font-bold text-brand-accent tabular-nums">
                {stats?.newInquiries ?? 0}
              </p>
            </div>
            <div className="bg-white rounded-xl px-4 py-3 shadow-sm border border-surface-container-high">
              <p className="text-[11px] font-semibold uppercase text-on-surface-variant">
                Under Review
              </p>
              <p className="text-lg font-bold text-navy-primary tabular-nums">
                {stats?.inquiryStatusCounts?.['Under Review'] ?? 0}
              </p>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-surface-container-high grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-5 flex items-center gap-2 bg-surface-container-low rounded-lg px-3.5 h-10 border border-surface-container-high">
            <Search className="w-4 h-4 text-on-surface-variant shrink-0" aria-hidden="true" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search name, email, phone, or message..."
              className="bg-transparent w-full text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter by requested service"
            value={serviceFilter}
            onChange={(e) => {
              setServiceFilter(e.target.value);
              setPage(1);
            }}
            className="md:col-span-3 h-10 px-3 rounded-lg bg-surface-container-low text-sm font-medium text-navy-primary border border-surface-container-high focus:outline-none"
          >
            <option value="">All Services Required</option>
            {INQUIRY_SERVICE_OPTIONS.map((svc) => (
              <option key={svc} value={svc}>
                {svc}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="md:col-span-2 h-10 px-3 rounded-lg bg-surface-container-low text-sm font-medium text-navy-primary border border-surface-container-high focus:outline-none"
          >
            <option value="">All Statuses</option>
            {PIPELINE_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <div className="md:col-span-2 flex items-center gap-2">
            <select
              aria-label="Sort inquiries"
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

        {/* Inquiries Table */}
        <section className="bg-white rounded-xl shadow-sm border border-surface-container-high overflow-hidden">
          {loadingList ? (
            <div className="p-12 flex items-center justify-center gap-2 text-sm text-on-surface-variant">
              <Loader2 className="w-5 h-5 animate-spin text-brand-accent" aria-hidden="true" />
              <span>Loading inquiries...</span>
            </div>
          ) : items.length === 0 ? (
            <div className="p-12 text-center space-y-2">
              <p className="text-base font-semibold text-navy-primary">
                No matching inquiries found
              </p>
              <p className="text-xs text-on-surface-variant">
                Adjust your search query or filters, or wait for new contact
                submissions.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low text-on-surface-variant text-xs font-semibold uppercase tracking-wider">
                    <th className="py-3.5 px-4">Contact Name &amp; Info</th>
                    <th className="py-3.5 px-4">Requested Service</th>
                    <th className="py-3.5 px-4">Experience</th>
                    <th className="py-3.5 px-4">Message Preview</th>
                    <th className="py-3.5 px-4">Submitted</th>
                    <th className="py-3.5 px-4">Follow-Up</th>
                    <th className="py-3.5 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-high text-sm">
                  {items.map((inq) => {
                    const isSelected = selectedInquiry?._id === inq._id;
                    return (
                      <tr
                        key={inq._id}
                        onClick={() => handleSelectInquiry(inq._id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-brand-light/70'
                            : 'hover:bg-surface-container-low/60'
                        }`}
                      >
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-navy-primary">
                            {inq.fullName}
                          </div>
                          <div className="text-xs text-on-surface-variant">
                            {inq.email} • {inq.phone}
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-block px-2.5 py-0.5 rounded bg-surface-container text-navy-primary text-xs font-semibold">
                            {inq.serviceRequired}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-on-surface-variant">
                          {inq.experience}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-on-surface-variant max-w-xs truncate">
                          {inq.message}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-on-surface-variant tabular-nums">
                          {formatShortDate(inq.createdAt)}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-on-surface-variant tabular-nums">
                          {formatShortDate(inq.nextFollowUpAt)}
                        </td>
                        <td className="py-3.5 px-4">
                          <StatusBadge status={inq.status} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <PaginationBar pagination={pagination} onPageChange={setPage} />
        </section>
      </div>

      {/* Slide-Over Detail Panel */}
      {(selectedInquiry || loadingDetail) && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-navy-deep/40 backdrop-blur-xs"
            onClick={handleCloseDetail}
          />
          <aside className="relative w-full max-w-xl bg-white h-full flex flex-col justify-between shadow-2xl z-10 overflow-hidden">
            {loadingDetail ? (
              <div className="flex-1 flex items-center justify-center gap-2 text-sm text-on-surface-variant">
                <Loader2 className="w-5 h-5 animate-spin text-brand-accent" aria-hidden="true" />
                <span>Loading inquiry details...</span>
              </div>
            ) : (
              <>
                <div className="bg-navy-primary text-white px-6 py-5 flex items-start justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-primary-fixed">
                      <span>Submitted {formatShortDate(selectedInquiry.createdAt)}</span>
                      <span>•</span>
                      <span>{selectedInquiry.experience}</span>
                    </div>
                    <h2 className="text-xl font-bold truncate">
                      {selectedInquiry.fullName}
                    </h2>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-primary-fixed-dim">
                      <a
                        href={`mailto:${selectedInquiry.email}`}
                        className="inline-flex items-center gap-1 hover:text-white"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{selectedInquiry.email}</span>
                      </a>
                      <a
                        href={`tel:${selectedInquiry.phone}`}
                        className="inline-flex items-center gap-1 hover:text-white"
                      >
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{selectedInquiry.phone}</span>
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCloseDetail}
                    aria-label="Close inquiry panel"
                    className="p-1.5 rounded-lg text-primary-fixed hover:bg-navy-deep"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  <div className="space-y-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                      Requested Service
                    </span>
                    <div className="rounded-lg bg-surface-container-low px-4 py-2.5 text-sm font-semibold text-navy-primary">
                      {selectedInquiry.serviceRequired}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                      Inquiry Message
                    </span>
                    <div className="rounded-xl bg-surface-container-low p-4 text-sm text-on-surface leading-relaxed whitespace-pre-wrap">
                      {selectedInquiry.message}
                    </div>
                  </div>

                  {selectedInquiry.nextFollowUpAt && (
                    <div className="flex items-center gap-2 text-xs text-secondary font-medium">
                      <Calendar className="w-4 h-4 text-brand-accent" aria-hidden="true" />
                      <span>
                        Next Follow-Up: {formatShortDate(selectedInquiry.nextFollowUpAt)}
                      </span>
                    </div>
                  )}

                  <PipelineDetailControls
                    record={selectedInquiry}
                    entityLabel="inquiry"
                    onStatusChange={handleStatusChange}
                    onAddNote={handleAddNote}
                    onSaveFollowUp={handleSaveFollowUp}
                    onDelete={handleDeleteInquiry}
                    busyAction={busyAction}
                  />
                </div>

                <div className="bg-surface-container-low px-6 py-4 border-t border-surface-container-high flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleCloseDetail}
                    className="px-4 py-2 rounded-lg bg-white border border-surface-container-high text-xs font-semibold text-navy-primary"
                  >
                    Close
                  </button>
                  <a
                    href={`mailto:${selectedInquiry.email}?subject=${encodeURIComponent(
                      `Re: ${selectedInquiry.serviceRequired} — Independent IT Career Support`
                    )}`}
                    className="px-4 py-2 rounded-lg bg-navy-primary text-white text-xs font-semibold hover:bg-navy-secondary inline-flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reply via Email</span>
                  </a>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </AdminLayout>
  );
}
