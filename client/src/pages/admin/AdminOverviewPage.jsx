import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Clock,
  Handshake,
  Loader2,
  Lock,
  Mail,
  MailWarning,
  RefreshCw,
  SearchCheck,
  Users,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.js';
import { AdminLayout } from '../../components/layout/AdminLayout.jsx';
import {
  ConsentBadge,
  formatShortDate,
  StatusBadge,
} from '../../components/admin/AdminComponents.jsx';
import {
  fetchAdminStats,
  fetchCandidateResumeAccess,
} from '../../lib/adminService.js';
import { ApiError } from '../../lib/apiClient.js';

export default function AdminOverviewPage() {
  useDocumentMeta({
    title: 'Admin Dashboard Overview',
    description: 'Private operations dashboard overview.',
    noIndex: true,
  });

  const { handleAuthError } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [resumeMsg, setResumeMsg] = useState('');

  const loadStats = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const response = await fetchAdminStats();
      setStats(response?.data || null);
    } catch (err) {
      if (!handleAuthError(err)) {
        setErrorMsg(
          err instanceof ApiError
            ? err.message
            : 'Unable to load dashboard metrics.'
        );
      }
    } finally {
      setLoading(false);
    }
  }, [handleAuthError]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const handleOpenResume = async (candidateId) => {
    setResumeMsg('');
    try {
      const res = await fetchCandidateResumeAccess(candidateId);
      const signedUrl = res?.data?.signedUrl;
      if (signedUrl) {
        window.open(signedUrl, '_blank', 'noopener,noreferrer');
      }
    } catch (err) {
      if (!handleAuthError(err)) {
        setResumeMsg(
          err instanceof ApiError
            ? err.message
            : 'Unable to access private resume.'
        );
      }
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary mb-1">
              <span>01 / Executive Briefing</span>
              <span>•</span>
              <span className="text-on-surface-variant">
                US IT Career Support Operations
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-navy-primary tracking-tight">
              Operations &amp; Pipeline Overview
            </h1>
          </div>

          <button
            type="button"
            onClick={loadStats}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-surface-container-high text-sm font-semibold text-navy-primary hover:bg-surface-container-low shadow-sm disabled:opacity-50 self-start sm:self-auto"
          >
            <RefreshCw
              className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>Refresh Data</span>
          </button>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="rounded-xl bg-error-container text-on-error-container p-4 flex items-center justify-between gap-4 text-sm"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
            <button
              type="button"
              onClick={loadStats}
              className="px-3 py-1.5 rounded-lg bg-white text-xs font-semibold text-navy-primary"
            >
              Retry
            </button>
          </div>
        )}

        {resumeMsg && (
          <div
            role="alert"
            className="rounded-xl bg-amber-50 border border-amber-200 text-amber-900 p-4 text-sm flex items-center justify-between gap-4"
          >
            <span>{resumeMsg}</span>
            <button
              type="button"
              onClick={() => setResumeMsg('')}
              className="text-xs font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {loading && !stats ? (
          <div className="py-16 flex flex-col items-center justify-center gap-3 text-on-surface-variant">
            <Loader2 className="w-8 h-8 animate-spin text-brand-accent" aria-hidden="true" />
            <span className="text-sm font-medium">
              Loading live pipeline metrics...
            </span>
          </div>
        ) : (
          <>
            {/* 5 Real KPI Cards */}
            <section
              aria-label="Overview Metrics"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
            >
              <div className="bg-white rounded-xl p-5 shadow-sm border border-surface-container-high flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-primary-fixed text-navy-primary flex items-center justify-center">
                    <Users className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-surface-container-low text-secondary tabular-nums">
                    {stats?.newCandidates ?? 0} New
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-on-surface-variant">
                    Total Candidates
                  </p>
                  <p className="text-3xl font-bold text-navy-primary tabular-nums mt-1">
                    {stats?.totalCandidates ?? 0}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm border border-surface-container-high flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-secondary-container text-navy-primary flex items-center justify-center">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-surface-container-low text-secondary">
                    All Time
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-on-surface-variant">
                    Total Inquiries
                  </p>
                  <p className="text-3xl font-bold text-navy-primary tabular-nums mt-1">
                    {stats?.totalInquiries ?? 0}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm border border-surface-container-high flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-brand-light text-brand-accent flex items-center justify-center">
                    <MailWarning className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-brand-light text-brand-accent">
                    Needs Triage
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-on-surface-variant">
                    New Inquiries
                  </p>
                  <p className="text-3xl font-bold text-navy-primary tabular-nums mt-1">
                    {stats?.newInquiries ?? 0}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm border border-surface-container-high flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-800 flex items-center justify-center">
                    <SearchCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant">
                    Reviewing
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-on-surface-variant">
                    Profiles Under Review
                  </p>
                  <p className="text-3xl font-bold text-navy-primary tabular-nums mt-1">
                    {stats?.profilesUnderReview ?? 0}
                  </p>
                </div>
              </div>

              <div className="bg-navy-primary text-white rounded-xl p-5 shadow-md flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-navy-deep text-primary-fixed flex items-center justify-center">
                    <Handshake className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-primary-fixed">
                    Active
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-primary-fixed">
                    Assistance in Progress
                  </p>
                  <div className="flex items-end justify-between gap-2 mt-1">
                    <p className="text-3xl font-bold text-white tabular-nums">
                      {stats?.assistanceInProgress ?? 0}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[11px] text-primary-fixed-dim tabular-nums">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {stats?.overdueFollowUps ?? 0} overdue
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Recent Candidate Submissions */}
            <section className="bg-white rounded-xl shadow-sm border border-surface-container-high overflow-hidden">
              <div className="p-5 sm:p-6 border-b border-surface-container-high flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-secondary">
                    02 / Talent Pipeline
                  </span>
                  <h2 className="text-lg font-bold text-navy-primary mt-0.5">
                    Recent Candidate Submissions
                  </h2>
                </div>
                <Link
                  to="/admin/candidates"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent hover:underline"
                >
                  <span>Manage All Candidates</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              {!stats?.recentCandidates || stats.recentCandidates.length === 0 ? (
                <div className="p-8 text-center text-sm text-on-surface-variant">
                  No candidate profiles have been submitted yet.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-container-low text-on-surface-variant text-xs font-semibold uppercase tracking-wider">
                        <th className="py-3 px-4">Candidate</th>
                        <th className="py-3 px-4">Technology</th>
                        <th className="py-3 px-4">Consent</th>
                        <th className="py-3 px-4">Resume</th>
                        <th className="py-3 px-4">Submitted</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container-high text-sm">
                      {stats.recentCandidates.map((cand) => (
                        <tr
                          key={cand._id}
                          className="hover:bg-surface-container-low/50 transition-colors"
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
                            <span className="inline-block px-2.5 py-0.5 rounded bg-brand-light text-navy-primary text-xs font-semibold">
                              {cand.primaryTechnology}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <ConsentBadge consentToShare={cand.consentToShare} />
                          </td>
                          <td className="py-3.5 px-4">
                            <button
                              type="button"
                              onClick={() => handleOpenResume(cand._id)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container text-navy-primary hover:bg-navy-primary hover:text-white text-xs font-semibold transition-colors"
                            >
                              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Access Resume</span>
                            </button>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-on-surface-variant tabular-nums">
                            {formatShortDate(cand.createdAt)}
                          </td>
                          <td className="py-3.5 px-4">
                            <StatusBadge status={cand.status} />
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <Link
                              to={`/admin/candidates?id=${cand._id}`}
                              className="text-xs font-semibold text-brand-accent hover:underline"
                            >
                              Inspect
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {/* Recent Inquiries */}
            <section className="bg-white rounded-xl shadow-sm border border-surface-container-high overflow-hidden">
              <div className="p-5 sm:p-6 border-b border-surface-container-high flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-secondary">
                    03 / General Intake
                  </span>
                  <h2 className="text-lg font-bold text-navy-primary mt-0.5">
                    Recent Inquiries
                  </h2>
                </div>
                <Link
                  to="/admin/inquiries"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent hover:underline"
                >
                  <span>Manage All Inquiries</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              {!stats?.recentInquiries || stats.recentInquiries.length === 0 ? (
                <div className="p-8 text-center text-sm text-on-surface-variant">
                  No general inquiries have been submitted yet.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-container-low text-on-surface-variant text-xs font-semibold uppercase tracking-wider">
                        <th className="py-3 px-4">Contact</th>
                        <th className="py-3 px-4">Requested Service</th>
                        <th className="py-3 px-4">Experience</th>
                        <th className="py-3 px-4">Submitted</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container-high text-sm">
                      {stats.recentInquiries.map((inq) => (
                        <tr
                          key={inq._id}
                          className="hover:bg-surface-container-low/50 transition-colors"
                        >
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-navy-primary">
                              {inq.fullName}
                            </div>
                            <div className="text-xs text-on-surface-variant">
                              {inq.email} • {inq.phone}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-xs font-medium text-navy-primary">
                            {inq.serviceRequired}
                          </td>
                          <td className="py-3.5 px-4 text-xs text-on-surface-variant">
                            {inq.experience}
                          </td>
                          <td className="py-3.5 px-4 text-xs text-on-surface-variant tabular-nums">
                            {formatShortDate(inq.createdAt)}
                          </td>
                          <td className="py-3.5 px-4">
                            <StatusBadge status={inq.status} />
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <Link
                              to={`/admin/inquiries?id=${inq._id}`}
                              className="text-xs font-semibold text-brand-accent hover:underline"
                            >
                              Inspect
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
