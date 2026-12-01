import { useRef, useState } from 'react';
import { ChevronDown, FileText, UploadCloud, X } from 'lucide-react';
import { MAX_RESUME_BYTES } from '../../config/constants.js';

const baseInputClasses =
  'w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline text-sm sm:text-base border transition-all focus:outline-none focus:bg-white focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/15';

export function TextField({
  id,
  label,
  required = false,
  optionalHint = '',
  error = '',
  helperText = '',
  ...props
}) {
  const errorId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold text-on-surface">
        {label}{' '}
        {required && (
          <span className="text-error" aria-hidden="true">
            *
          </span>
        )}
        {optionalHint && (
          <span className="text-xs font-normal text-on-surface-variant ml-1">
            ({optionalHint})
          </span>
        )}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${baseInputClasses} ${
          error ? 'border-error bg-error-container/20' : 'border-navy-secondary/15'
        }`}
        {...props}
      />
      {helperText && !error && (
        <p className="text-xs text-on-surface-variant">{helperText}</p>
      )}
      {error && (
        <p id={errorId} className="text-xs font-medium text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function SelectField({
  id,
  label,
  required = false,
  optionalHint = '',
  options = [],
  placeholder = 'Select an option',
  error = '',
  ...props
}) {
  const errorId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold text-on-surface">
        {label}{' '}
        {required && (
          <span className="text-error" aria-hidden="true">
            *
          </span>
        )}
        {optionalHint && (
          <span className="text-xs font-normal text-on-surface-variant ml-1">
            ({optionalHint})
          </span>
        )}
      </label>
      <div className="relative">
        <select
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${baseInputClasses} appearance-none pr-10 cursor-pointer ${
            error ? 'border-error bg-error-container/20' : 'border-navy-secondary/15'
          }`}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown
          className="w-4 h-4 text-on-surface-variant absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
      </div>
      {error && (
        <p id={errorId} className="text-xs font-medium text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextAreaField({
  id,
  label,
  required = false,
  maxLength = 2000,
  value = '',
  error = '',
  ...props
}) {
  const errorId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="block text-sm font-semibold text-on-surface">
          {label}{' '}
          {required && (
            <span className="text-error" aria-hidden="true">
              *
            </span>
          )}
        </label>
        <span className="text-xs text-on-surface-variant tabular-nums">
          {value.length} / {maxLength}
        </span>
      </div>
      <textarea
        id={id}
        value={value}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${baseInputClasses} min-h-[120px] resize-y ${
          error ? 'border-error bg-error-container/20' : 'border-navy-secondary/15'
        }`}
        {...props}
      />
      {error && (
        <p id={errorId} className="text-xs font-medium text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

const formatFileSize = (bytes) => {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const ALLOWED_EXTS = ['.pdf', '.docx'];
const ALLOWED_MIMES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export function ResumeDropzone({ file, onFileSelect, error = '', onValidationError }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const validateAndAccept = (candidateFile) => {
    if (!candidateFile) return;
    const lowerName = candidateFile.name.toLowerCase();
    const extValid = ALLOWED_EXTS.some((ext) => lowerName.endsWith(ext));
    const mimeValid = !candidateFile.type || ALLOWED_MIMES.includes(candidateFile.type);

    if (!extValid || !mimeValid) {
      onValidationError?.('Only PDF (.pdf) and DOCX (.docx) files are accepted.');
      return;
    }

    if (candidateFile.size > MAX_RESUME_BYTES) {
      onValidationError?.('Resume file must not exceed 5 MB.');
      return;
    }

    onValidationError?.('');
    onFileSelect(candidateFile);
  };

  return (
    <div className="space-y-2.5">
      <label htmlFor="resume-upload" className="block text-sm font-semibold text-on-surface">
        Resume Upload <span className="text-error">*</span>{' '}
        <span className="text-xs font-normal text-on-surface-variant">
          (PDF or DOCX only, max 5 MB)
        </span>
      </label>

      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const dropped = e.dataTransfer.files?.[0];
          validateAndAccept(dropped);
        }}
        className={`rounded-xl border-2 border-dashed p-6 sm:p-8 text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
          dragging
            ? 'border-brand-accent bg-brand-light'
            : error
            ? 'border-error bg-error-container/20'
            : 'border-navy-secondary/20 bg-surface-container-low hover:bg-surface-container'
        }`}
      >
        <input
          ref={inputRef}
          id="resume-upload"
          type="file"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="sr-only"
          onChange={(e) => validateAndAccept(e.target.files?.[0])}
        />
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-accent">
            <UploadCloud className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-navy-primary">
              Click to upload or drag and drop your resume
            </p>
            <p className="text-xs text-on-surface-variant">
              Accepted formats: PDF, DOCX • Maximum recommended size: 5 MB • Private admin-only access
            </p>
          </div>
        </div>
      </div>

      {file && (
        <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-brand-light border border-brand-accent/25">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="w-5 h-5 text-brand-accent shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-navy-primary truncate">
                {file.name}
              </p>
              <p className="text-xs text-on-surface-variant tabular-nums">
                {formatFileSize(file.size)} • Ready for confidential review
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              if (inputRef.current) inputRef.current.value = '';
              onFileSelect(null);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white text-xs font-semibold text-on-surface-variant hover:text-error border border-navy-secondary/10 transition-colors shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Remove</span>
          </button>
        </div>
      )}

      {error && (
        <p className="text-xs font-medium text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
