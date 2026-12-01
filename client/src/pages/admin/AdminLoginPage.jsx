import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.js';
import { ApiError } from '../../lib/apiClient.js';

export default function AdminLoginPage() {
  useDocumentMeta({
    title: 'Admin Portal Sign In',
    description: 'Private administrator login for Independent IT Career Support.',
    noIndex: true,
  });

  const { admin, checkingAuth, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!checkingAuth && admin) {
    const target = location.state?.from?.pathname || '/admin';
    return <Navigate to={target} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMsg('Please enter both your email address and password.');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);

    try {
      await login({ email: trimmedEmail, password });
      const target = location.state?.from?.pathname || '/admin';
      navigate(target, { replace: true });
    } catch (err) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Unable to sign in right now. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-surface flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-[440px] bg-white rounded-2xl shadow-lg border border-surface-container-high overflow-hidden">
        <div className="p-6 sm:p-10 space-y-6">
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-navy-primary text-white flex items-center justify-center shadow-sm mb-1">
              <ShieldCheck className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">
              Independent IT Career Support
            </span>
            <h1 className="text-2xl font-bold text-navy-primary tracking-tight">
              Admin Portal Sign In
            </h1>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-email"
                className="block text-sm font-semibold text-on-surface"
              >
                Email Address
              </label>
              <div className="relative flex items-center">
                <Mail
                  className="w-4 h-4 text-on-surface-variant absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="admin@company.com"
                  className="w-full h-11 pl-10 pr-4 rounded-lg bg-surface-container-low text-sm text-on-surface placeholder:text-outline border border-navy-secondary/15 focus:outline-none focus:bg-white focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/15 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="admin-password"
                  className="block text-sm font-semibold text-on-surface"
                >
                  Password
                </label>
                <span className="text-[11px] text-on-surface-variant">
                  Contact Super Admin to reset
                </span>
              </div>
              <div className="relative flex items-center">
                <Lock
                  className="w-4 h-4 text-on-surface-variant absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Enter your password"
                  className="w-full h-11 pl-10 pr-11 rounded-lg bg-surface-container-low text-sm text-on-surface placeholder:text-outline border border-navy-secondary/15 focus:outline-none focus:bg-white focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/15 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 p-1 text-on-surface-variant hover:text-navy-primary transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-lg bg-error-container text-on-error-container px-4 py-3 text-xs sm:text-sm flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-11 mt-2 rounded-lg bg-brand-accent text-white font-semibold text-sm hover:bg-[#2468C5] transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        </div>

        <div className="bg-surface-container-low px-6 py-4 border-t border-surface-container-high flex items-center justify-center gap-2 text-center">
          <ShieldCheck className="w-4 h-4 text-on-surface-variant shrink-0" aria-hidden="true" />
          <p className="text-xs text-on-surface-variant">
            Authorized Independent IT Career Support team members only.
          </p>
        </div>
      </div>

      <Link
        to="/"
        className="mt-6 text-xs font-medium text-secondary hover:text-navy-primary hover:underline"
      >
        ← Return to Public Website
      </Link>
    </main>
  );
}
