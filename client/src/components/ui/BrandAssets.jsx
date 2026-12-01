export function BrandMark({ className = 'w-9 h-9' }) {
  return (
    <div
      className={`${className} rounded-xl bg-navy-primary flex items-center justify-center text-white shadow-sm shrink-0`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-5 h-5"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="5" r="2.25" />
        <circle cx="5.5" cy="17.5" r="2.25" />
        <circle cx="18.5" cy="17.5" r="2.25" />
        <path d="M10.7 7L6.8 15.5" />
        <path d="M13.3 7L17.2 15.5" />
        <path d="M8 17.5h8" />
      </svg>
    </div>
  );
}

export function WorkspaceIllustration({ className = 'w-full h-72' }) {
  return (
    <div
      className={`${className} relative overflow-hidden bg-gradient-to-br from-navy-deep via-navy-primary to-navy-secondary p-6 flex flex-col justify-between text-white`}
      aria-hidden="true"
    >
      <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-brand-accent/25 blur-2xl" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-primary-fixed/15 blur-2xl" />

      <div className="relative flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-primary-fixed-dim">
          US IT Career Architecture
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-medium text-primary-fixed border border-white/15">
          Candidate Advisory
        </span>
      </div>

      <div className="relative my-auto bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-4 space-y-3 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-accent" />
            <span className="text-xs font-semibold text-white">
              Technical Profile Blueprint
            </span>
          </div>
          <span className="text-[11px] text-primary-fixed-dim">ATS Structured</span>
        </div>
        <div className="space-y-2">
          <div className="h-2 rounded-full bg-white/15 overflow-hidden">
            <div className="h-full w-4/5 rounded-full bg-brand-accent" />
          </div>
          <div className="h-2 rounded-full bg-white/15 overflow-hidden">
            <div className="h-full w-11/12 rounded-full bg-sky-300" />
          </div>
          <div className="h-2 rounded-full bg-white/15 overflow-hidden">
            <div className="h-full w-3/4 rounded-full bg-primary-fixed-dim" />
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {['Cloud', 'Full Stack', 'Data', 'DevOps'].map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded bg-navy-deep/70 text-[10px] font-medium text-primary-fixed border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="relative flex items-center justify-between text-[11px] text-primary-fixed-dim">
        <span>1-on-1 Advisory Focus</span>
        <span>Consent-Driven Outreach</span>
      </div>
    </div>
  );
}

export function ConsultationIllustration({ className = 'w-full h-56' }) {
  return (
    <div
      className={`${className} relative overflow-hidden rounded-xl bg-gradient-to-tr from-surface-container to-surface-container-low border border-surface-container-high p-6 flex flex-col justify-between`}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
          1-on-1 Strategy Session
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white text-[11px] font-semibold text-navy-primary shadow-sm">
          US Market Alignment
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 my-auto">
        <div className="bg-white rounded-lg p-3 shadow-sm border border-surface-container-high">
          <div className="w-7 h-7 rounded-md bg-brand-light text-brand-accent flex items-center justify-center text-xs font-bold mb-2">
            01
          </div>
          <p className="text-xs font-semibold text-navy-primary">Stack Audit</p>
          <p className="text-[11px] text-on-surface-variant mt-0.5">Core strengths</p>
        </div>
        <div className="bg-white rounded-lg p-3 shadow-sm border border-surface-container-high">
          <div className="w-7 h-7 rounded-md bg-brand-light text-brand-accent flex items-center justify-center text-xs font-bold mb-2">
            02
          </div>
          <p className="text-xs font-semibold text-navy-primary">Role Target</p>
          <p className="text-[11px] text-on-surface-variant mt-0.5">US alignment</p>
        </div>
        <div className="bg-navy-primary rounded-lg p-3 shadow-sm text-white">
          <div className="w-7 h-7 rounded-md bg-brand-accent text-white flex items-center justify-center text-xs font-bold mb-2">
            03
          </div>
          <p className="text-xs font-semibold">Action Plan</p>
          <p className="text-[11px] text-primary-fixed-dim mt-0.5">Clear milestones</p>
        </div>
      </div>

      <div className="text-[11px] font-medium text-secondary">
        Transparent guidance without automated agency noise
      </div>
    </div>
  );
}
