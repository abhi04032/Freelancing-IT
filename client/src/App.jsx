import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { AuthProvider } from './context/AuthContext.jsx';
import { ProtectedRoute } from './components/layout/ProtectedRoute.jsx';

import HomePage from './pages/public/HomePage.jsx';
import ServicesPage from './pages/public/ServicesPage.jsx';
import AboutPage from './pages/public/AboutPage.jsx';
import HowItWorksPage from './pages/public/HowItWorksPage.jsx';
import SubmitProfilePage from './pages/public/SubmitProfilePage.jsx';
import ContactPage from './pages/public/ContactPage.jsx';
import PrivacyPolicyPage from './pages/public/PrivacyPolicyPage.jsx';
import TermsPage from './pages/public/TermsPage.jsx';
import NotFoundPage from './pages/public/NotFoundPage.jsx';

// Lazy-load private Admin Portal so public visitors never download dashboard code
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage.jsx'));
const AdminOverviewPage = lazy(() => import('./pages/admin/AdminOverviewPage.jsx'));
const AdminCandidatesPage = lazy(() => import('./pages/admin/AdminCandidatesPage.jsx'));
const AdminInquiriesPage = lazy(() => import('./pages/admin/AdminInquiriesPage.jsx'));

function AdminLoaderFallback() {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-brand-accent" aria-hidden="true" />
    </div>
  );
}

function AdminRoutesGroup() {
  return (
    <AuthProvider>
      <Suspense fallback={<AdminLoaderFallback />}>
        <Routes>
          <Route path="login" element={<AdminLoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route index element={<AdminOverviewPage />} />
            <Route path="candidates" element={<AdminCandidatesPage />} />
            <Route path="inquiries" element={<AdminInquiriesPage />} />
          </Route>
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/submit-profile" element={<SubmitProfilePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsPage />} />
        <Route path="/admin/*" element={<AdminRoutesGroup />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
