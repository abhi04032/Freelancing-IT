import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { PUBLIC_NAV_LINKS, SITE_CONFIG } from '../../config/constants.js';
import { BrandMark } from '../ui/BrandAssets.jsx';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-surface-container-highest/80 shadow-sm'
          : 'bg-white/88 backdrop-blur-md border-b border-surface-container-high/70'
      }`}
    >
      <div className="h-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-lg"
        >
          <BrandMark className="w-9 h-9 group-hover:bg-brand-accent transition-colors" />
          <div className="flex flex-col">
            <span className="font-bold text-sm sm:text-base text-navy-primary tracking-tight leading-tight">
              {SITE_CONFIG.brandName}
            </span>
            <span className="text-[10px] tracking-widest uppercase font-semibold text-secondary">
              {SITE_CONFIG.tagline}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {PUBLIC_NAV_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `text-sm py-1 border-b-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm ${
                  isActive
                    ? 'font-semibold text-navy-primary border-brand-accent'
                    : 'font-medium text-on-surface-variant border-transparent hover:text-navy-primary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            to="/submit-profile"
            className="hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-navy-primary text-white font-semibold text-xs sm:text-sm shadow-sm hover:bg-navy-secondary hover:shadow-md transition-all group whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
          >
            <span>Submit Your Profile</span>
            <ArrowRight
              className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
              strokeWidth={2}
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-navy-primary transition-colors min-h-[44px] min-w-[44px] inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-surface-container-highest shadow-xl px-4 sm:px-6 py-4 space-y-2">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {PUBLIC_NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-brand-light text-navy-primary font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-navy-primary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="pt-2 border-t border-surface-container-high">
            <Link
              to="/submit-profile"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-accent text-white font-semibold text-sm shadow-sm hover:bg-[#2468C5] transition-colors"
            >
              <span>Submit Your Profile</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
