import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROPERTY_INFO } from '../data/guestHouseData';

interface HeaderProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: 'Rooms', href: '#rooms' },
  { label: 'Dining', href: '#dining' },
  { label: 'Pool & Grounds', href: '#grounds' },
  { label: 'Events', href: '#events' },
  { label: 'Location', href: '#location' },
];

export function Header({ onOpenBooking }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#f8f9f7]/95 backdrop-blur-md border-b border-[#dfe3dc] text-[#161e19]'
          : 'bg-gradient-to-b from-black/55 to-transparent text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-serif text-xl md:text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0"
        >
          {PROPERTY_INFO.name}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-75 underline-offset-4 hover:underline ${
                scrolled ? 'text-[#2e3932]' : 'text-white/95'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 ${
              scrolled
                ? 'bg-[#1d4432] text-white hover:bg-[#143224]'
                : 'bg-white text-[#161e19] hover:bg-[#f0f2ee]'
            }`}
          >
            Book a Stay
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md transition-colors hover:bg-black/10"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#f8f9f7] border-t border-[#dfe3dc] px-6 py-5 text-[#161e19]">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#2e3932] border-b border-[#e8ebe6] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="mt-4 w-full py-3 px-5 rounded-md bg-[#1d4432] text-white text-sm font-medium hover:bg-[#143224] transition-colors"
          >
            Book a Stay
          </button>
        </div>
      )}
    </header>
  );
}
