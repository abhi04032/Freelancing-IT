import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.js';
import { PublicLayout } from '../../components/layout/PublicLayout.jsx';
import { Button } from '../../components/ui/Button.jsx';

export default function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found.',
    noIndex: true,
  });

  return (
    <PublicLayout>
      <section className="py-24 px-4 sm:px-6 lg:px-12 flex items-center justify-center">
        <div className="max-w-lg w-full bg-white rounded-2xl border border-surface-container-high shadow-sm p-8 sm:p-10 text-center space-y-5">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-light text-brand-accent text-xs font-bold uppercase tracking-wider">
            404 • Page Not Found
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-primary">
            We couldn&apos;t find that page
          </h1>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            The link may have moved or is unavailable. Return to the homepage or
            submit your profile directly.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button to="/" variant="primary">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Button>
            <Button to="/submit-profile" variant="secondary">
              Submit Your Profile
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
