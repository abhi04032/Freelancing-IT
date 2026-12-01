import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { RevealOnScroll } from '../motion/RevealOnScroll.jsx';

const FAQ_ITEMS = [
  {
    q: 'Are you an employer, software company, or traditional staffing agency?',
    a: 'No. We are an independent freelance IT career support and recruitment assistance team serving IT professionals in the United States. We are not a software development company, IT services firm, employer, or large staffing corporation.',
  },
  {
    q: 'How do your career support engagements work?',
    a: 'Every professional has different goals—from a focused resume upgrade or mock technical interview to ongoing job search or consultant support. After you submit your profile or inquiry, our team reviews your background and discusses a tailored support scope with you before any work begins.',
  },
  {
    q: 'How is my resume and personal data handled?',
    a: 'Your resume and personal details are kept strictly confidential and stored privately for authorized administrator review only. We never publish candidate profiles in a public directory and never share your profile with recruitment contacts unless you explicitly opt in.',
  },
  {
    q: 'Do you guarantee interviews or job placement?',
    a: 'No. Final hiring and interview decisions belong solely to employers and hiring teams. What we provide is dedicated, honest preparation, profile enhancement, interview coaching, and recruitment process assistance.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-16 sm:py-20 bg-surface-container-low/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
        <RevealOnScroll className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-secondary">
            Candidate Transparency
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-primary tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant">
            Clear, honest answers about our independent career support model,
            privacy practices, and working relationship.
          </p>
        </RevealOnScroll>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-2xl border border-surface-container-high overflow-hidden shadow-sm transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-navy-primary text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-secondary shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-on-surface-variant leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
