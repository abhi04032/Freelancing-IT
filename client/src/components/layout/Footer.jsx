import { Link } from 'react-router-dom';
import { CORE_SERVICES, SITE_CONFIG } from '../../config/constants.js';
import { buildWhatsAppUrl } from '../../lib/whatsapp.js';
import { BrandMark } from '../ui/BrandAssets.jsx';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <footer className="w-full bg-navy-deep text-white py-14 sm:py-16 border-t border-navy-secondary/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <BrandMark className="w-8 h-8 ring-1 ring-white/15" />
            <h3 className="font-bold text-base text-white">
              {SITE_CONFIG.brandName}
            </h3>
          </div>
          <p className="text-xs text-primary-fixed-dim leading-relaxed">
            An independent freelance IT career support and recruitment assistance
            team serving IT professionals across the United States. We are not a
            software development company, IT services company, direct employer, or
            conventional staffing agency.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold text-sm text-white">Core Services</h4>
          <ul className="space-y-2 text-xs text-primary-fixed-dim">
            {CORE_SERVICES.slice(0, 4).map((service) => (
              <li key={service.id}>
                <Link
                  to={`/services#${service.id}`}
                  className="hover:text-white transition-colors"
                >
                  {service.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/services"
                className="text-brand-accent hover:text-white font-medium transition-colors"
              >
                Explore All 8 Services →
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold text-sm text-white">Direct Contact</h4>
          <ul className="space-y-2 text-xs text-primary-fixed-dim">
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">
                Contact Our Team
              </Link>
            </li>
            <li>
              <Link
                to="/submit-profile"
                className="hover:text-white transition-colors"
              >
                Submit Your Profile
              </Link>
            </li>
            <li>
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Direct WhatsApp Support</span>
                </a>
              ) : (
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>WhatsApp Channel (Configure in Contact)</span>
                </Link>
              )}
            </li>
            <li>Hours: {SITE_CONFIG.supportHours}</li>
            <li>Market Focus: United States of America</li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold text-sm text-white">
            Legal &amp; Transparency
          </h4>
          <ul className="space-y-2 text-xs text-primary-fixed-dim">
            <li>
              <Link
                to="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                to="/terms-and-conditions"
                className="hover:text-white transition-colors"
              >
                Terms &amp; Conditions
              </Link>
            </li>
            <li className="pt-1 text-[11px] leading-relaxed text-on-primary-container">
              Hiring decisions belong solely to employers and hiring managers. We
              do not guarantee interviews, job offers, or employment.
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-on-primary-container">
        <span>
          © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights
          reserved.
        </span>
        <span>Independent US IT Career Support Team</span>
      </div>
    </footer>
  );
}
