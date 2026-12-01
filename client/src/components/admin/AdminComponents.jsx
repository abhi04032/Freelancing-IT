import { useEffect, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MessageSquarePlus,
  Trash2,
} from 'lucide-react';

export const PIPELINE_STATUSES = [
  'New',
  'Under Review',
  'Contacted',
  'Assistance in Progress',
  'Closed',
];

const STATUS_STYLES = {
  New: 'bg-brand-light text-brand-accent border-brand-accent/25',
  'Under Review': 'bg-amber-50 text-amber-800 border-amber-200',
  Contacted: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Assistance in Progress': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Closed: 'bg-slate-100 text-slate-600 border-slate-200',
};

export function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border whitespace-nowrap ${
        STATUS_STYLES[status] || STATUS_STYLES.New
      }`}
    >
      {status}
    </span>
  );
}

export function ConsentBadge({ consentToShare }) {
  return consentToShare ? (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
      Sharing Opted In
    </span>
  ) : (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-surface-container-low text-secondary border border-surface-container-high whitespace-nowrap">
      Review Only
    </span>
  );
}

export function formatShortDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateTime(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function toDatetimeLocalValue(isoValue) {
  if (!isoValue) return '';
  const date = new Date(isoValue);
  if (Number.isNaN(date.getTime())) return '';
  const offsetMs = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
}

export function PaginationBar({ pagination, onPageChange }) {
  if (!pagination || pagination.totalPages <= 1) return null;
  const { page, totalPages, total } = pagination;

  return (
    <div className="px-4 sm:px-6 py-3.5 border-t border-surface-container-high bg-surface-container-low/40 flex items-center justify-between gap-4 text-xs">
      <span className="text-on-surface-variant tabular-nums">
        Page <strong>{page}</strong> of <strong>{totalPages}</strong> ({total}{' '}
        total)
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-surface-container-high text-navy-primary font-semibold disabled:opacity-40 hover:bg-surface-container-low transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Prev</span>
        </button>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-surface-container-high text-navy-primary font-semibold disabled:opacity-40 hover:bg-surface-container-low transition-colors"
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function PipelineDetailControls({
  record,
  entityLabel = 'record',
  onStatusChange,
  onAddNote,
  onSaveFollowUp,
  onDelete,
  busyAction = '',
}) {
  const [noteText, setNoteText] = useState('');
  const [followUpDate, setFollowUpDate] = useState(() =>
    toDatetimeLocalValue(record?.nextFollowUpAt)
  );
  const [followUpNote, setFollowUpNote] = useState(record?.followUpNote || '');
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setFollowUpDate(toDatetimeLocalValue(record?.nextFollowUpAt));
    setFollowUpNote(record?.followUpNote || '');
    setConfirmDelete(false);
    setNoteText('');
  }, [record?._id, record?.nextFollowUpAt, record?.followUpNote]);

  if (!record) return null;

  const isOverdue =
    record.nextFollowUpAt &&
    record.status !== 'Closed' &&
    new Date(record.nextFollowUpAt) < new Date();

  const handleNoteSubmit = async (e) => {
    e.preventDefault();
    const trimmed = noteText.trim();
    if (!trimmed) return;
    await onAddNote(trimmed);
    setNoteText('');
  };

  const handleFollowUpSubmit = async (e) => {
    e.preventDefault();
    const iso = followUpDate ? new Date(followUpDate).toISOString() : null;
    await onSaveFollowUp({
      nextFollowUpAt: iso,
      followUpNote: iso ? followUpNote.trim() : '',
    });
  };

  return (
    <div className="space-y-6">
      {/* Status Workflow Selector */}
      <div className="bg-surface-container-low rounded-xl p-4 space-y-2.5 border border-surface-container-high">
        <div className="flex items-center justify-between">
          <label
            htmlFor="detail-status-select"
            className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant"
          >
            Workflow Status
          </label>
          <StatusBadge status={record.status} />
        </div>
        <select
          id="detail-status-select"
          value={record.status}
          disabled={busyAction === 'status'}
          onChange={(e) => onStatusChange(e.target.value)}
          className="w-full h-10 px-3 rounded-lg bg-white border border-navy-secondary/20 text-sm font-semibold text-navy-primary focus:outline-none focus:border-brand-accent"
        >
          {PIPELINE_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Follow-Up Scheduler */}
      <form
        onSubmit={handleFollowUpSubmit}
        className="bg-surface-container-low rounded-xl p-4 space-y-3 border border-surface-container-high"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
            Follow-Up Tracking
          </span>
          {isOverdue && (
            <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container text-[11px] font-semibold">
              Overdue
            </span>
          )}
        </div>
        <div className="space-y-2">
          <input
            type="datetime-local"
            aria-label="Next follow-up date and time"
            value={followUpDate}
            onChange={(e) => setFollowUpDate(e.target.value)}
            className="w-full h-10 px-3 rounded-lg bg-white border border-navy-secondary/20 text-sm text-on-surface focus:outline-none focus:border-brand-accent"
          />
          <input
            type="text"
            maxLength={500}
            value={followUpNote}
            onChange={(e) => setFollowUpNote(e.target.value)}
            placeholder="Follow-up reminder (e.g., Call regarding interview prep)"
            className="w-full h-10 px-3 rounded-lg bg-white border border-navy-secondary/20 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-brand-accent"
          />
        </div>
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={busyAction === 'followUp' || (!record.nextFollowUpAt && !followUpDate)}
            onClick={() => {
              setFollowUpDate('');
              setFollowUpNote('');
              onSaveFollowUp({ nextFollowUpAt: null, followUpNote: '' });
            }}
            className="text-xs font-semibold text-on-surface-variant hover:text-error disabled:opacity-40"
          >
            Clear Follow-Up
          </button>
          <button
            type="submit"
            disabled={busyAction === 'followUp'}
            className="px-3.5 py-1.5 rounded-lg bg-navy-primary text-white text-xs font-semibold hover:bg-navy-secondary disabled:opacity-50 inline-flex items-center gap-1.5"
          >
            {busyAction === 'followUp' && (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            )}
            <span>Save Follow-Up</span>
          </button>
        </div>
      </form>

      {/* Internal Notes */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label
            htmlFor="internal-note-textarea"
            className="text-sm font-semibold text-navy-primary"
          >
            Internal Notes
          </label>
          <span className="text-[11px] text-on-surface-variant">
            Private • Admin Only
          </span>
        </div>

        <form onSubmit={handleNoteSubmit} className="space-y-2">
          <textarea
            id="internal-note-textarea"
            rows={3}
            maxLength={2000}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Add consultation summary, role alignment, or follow-up notes..."
            className="w-full rounded-xl bg-surface-container-low p-3 text-sm text-on-surface placeholder:text-outline border border-navy-secondary/15 focus:outline-none focus:bg-white focus:border-brand-accent resize-y"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={busyAction === 'note' || !noteText.trim()}
              className="px-3.5 py-2 rounded-lg bg-secondary text-white hover:bg-navy-primary text-xs font-semibold transition-colors disabled:opacity-50 inline-flex items-center gap-1.5"
            >
              {busyAction === 'note' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>Save Note</span>
            </button>
          </div>
        </form>

        <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
          {!record.internalNotes || record.internalNotes.length === 0 ? (
            <p className="text-xs text-on-surface-variant italic">
              No internal notes recorded yet.
            </p>
          ) : (
            [...record.internalNotes].reverse().map((entry, idx) => (
              <div
                key={entry._id || idx}
                className="rounded-lg bg-surface-container-low p-3 border border-surface-container-high space-y-1"
              >
                <div className="flex items-center justify-between text-[11px] text-secondary font-semibold">
                  <span>{entry.createdByName || 'Admin'}</span>
                  <span className="tabular-nums">
                    {formatDateTime(entry.createdAt)}
                  </span>
                </div>
                <p className="text-xs text-on-surface leading-relaxed whitespace-pre-wrap">
                  {entry.note}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Permanent Deletion (Privacy Request) */}
      <div className="pt-4 border-t border-surface-container-high">
        {!confirmDelete ? (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-error hover:underline"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Permanently Delete {entityLabel}</span>
          </button>
        ) : (
          <div className="rounded-xl bg-error-container/60 border border-error/30 p-3.5 space-y-2.5">
            <p className="text-xs font-medium text-on-error-container">
              Confirm permanent deletion? This removes the {entityLabel}{' '}
              {entityLabel === 'candidate' ? 'and private resume file ' : ''}
              irreversibly.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={busyAction === 'delete'}
                onClick={onDelete}
                className="px-3 py-1.5 rounded-lg bg-error text-white text-xs font-semibold hover:opacity-90 disabled:opacity-50 inline-flex items-center gap-1"
              >
                {busyAction === 'delete' && (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                )}
                <span>Confirm Delete</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="px-3 py-1.5 rounded-lg bg-white text-xs font-semibold text-on-surface border border-surface-container-high"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
