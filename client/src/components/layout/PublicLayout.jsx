import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../lib/whatsapp.js';
import { Navbar } from './Navbar.jsx';
import { Footer } from './Footer.jsx';

export function PublicLayout({ children }) {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div className="min-h-screen flex flex-col bg-brand-canvas text-on-surface">
      <Navbar />
      <main className="flex-grow pt-16 animate-page-enter">{children}</main>
      <Footer />

      {whatsappUrl ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with our team on WhatsApp"
          className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-full"
        >
          <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-xl bg-navy-primary text-white font-semibold text-xs shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/15">
            Chat on WhatsApp
          </span>
          <span className="w-12 h-12 rounded-full bg-brand-accent text-white flex items-center justify-center shadow-xl hover:scale-105 hover:bg-[#2468C5] transition-all">
            <MessageCircle className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
          </span>
        </a>
      ) : (
        <Link
          to="/contact"
          aria-label="Contact our team"
          className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-full"
        >
          <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-xl bg-navy-primary text-white font-semibold text-xs shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/15">
            Contact Our Team
          </span>
          <span className="w-12 h-12 rounded-full bg-brand-accent text-white flex items-center justify-center shadow-xl hover:scale-105 hover:bg-[#2468C5] transition-all">
            <MessageCircle className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
          </span>
        </Link>
      )}
    </div>
  );
}
