import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Search,
  User,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { BrandMark } from '../ui/BrandAssets.jsx';

const ADMIN_NAV = [
  { label: 'Dashboard Overview', path: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Candidate Management', path: '/admin/candidates', icon: Users, end: false },
  { label: 'Inquiry Management', path: '/admin/inquiries', icon: Mail, end: false },
];

export function AdminLayout({ children }) {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');

  const handleSignOut = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const trimmed = quickSearch.trim();
    if (!trimmed) return;
    navigate(`/admin/candidates?search=${encodeURIComponent(trimmed)}`);
    setQuickSearch('');
    setDrawerOpen(false);
  };

  const sidebarContent = (
    <div className="h-full bg-navy-primary text-white flex flex-col justify-between py-6 px-5">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <BrandMark className="w-8 h-8 ring-1 ring-white/15" />
            <span className="font-semibold text-base tracking-tight text-white">
              IT Career Support
            </span>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden p-1.5 rounded-lg text-primary-fixed hover:bg-navy-deep"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-8">
          <span className="inline-block px-2.5 py-1 rounded bg-navy-deep text-primary-fixed text-[11px] font-semibold uppercase tracking-wider">
            Admin Portal
          </span>
        </div>

        <nav aria-label="Admin navigation" className="flex flex-col gap-1.5">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={() => setDrawerOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-navy-deep text-white font-semibold shadow-sm'
                      : 'text-primary-fixed font-medium hover:bg-navy-deep/70 hover:text-white'
                  }`
                }
              >
                <Icon className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 pt-6 border-t border-white/10">
        <Link
          to="/"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium text-primary-fixed-dim hover:bg-navy-deep/70 hover:text-white transition-colors"
        >
          <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>View Public Website</span>
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-primary-fixed hover:bg-navy-deep hover:text-white transition-colors"
        >
          <LogOut className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block fixed left-0 top-0 bottom-0 w-64 z-40">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-navy-deep/50 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10 shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Wrapper */}
      <div className="lg:pl-64 flex flex-col min-h-screen">
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-surface-container-high px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low min-h-[44px] min-w-[44px] inline-flex items-center justify-center"
            >
              <Menu className="w-5 h-5" />
            </button>

            <form
              onSubmit={handleQuickSearch}
              className="flex items-center gap-2 bg-surface-container-low rounded-lg px-3.5 py-2 w-full max-w-md border border-surface-container-high focus-within:border-brand-accent focus-within:bg-white transition-colors"
            >
              <Search className="w-4 h-4 text-on-surface-variant shrink-0" aria-hidden="true" />
              <input
                type="search"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="Quick search candidates (press Enter)..."
                className="bg-transparent w-full text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none"
              />
            </form>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-semibold text-navy-primary leading-tight">
                {admin?.name || 'Admin'}
              </span>
              <span className="text-[11px] text-on-surface-variant capitalize">
                {admin?.role?.replace('_', ' ') || 'Administrator'}
              </span>
            </div>
            <div className="w-9 h-9 rounded-full bg-navy-primary text-white flex items-center justify-center">
              <User className="w-4 h-4" aria-hidden="true" />
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-8 py-6 sm:py-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
