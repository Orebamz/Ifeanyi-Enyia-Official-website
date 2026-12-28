import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { InquiryType, SITE_CONTENT } from '../data/content';

export type NavSection = 'biography' | 'books' | 'speaking';

interface NavigationBarProps {
  activeSection: NavSection;
  onNavigate: (target: NavSection) => void;
  onOpenInquiry: (type: InquiryType, context?: string) => void;
  variant?: 'embedded' | 'framed' | 'sticky';
}

function CornerFilletSVG({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-1 -1 29 29"
      fill="none"
      className={className}
    >
      <path
        d="M -1 -1 L 28 -1 L 28 0 A 28 28 0 0 0 0 28 L -1 28 Z"
        fill="#161C2B"
      />
    </svg>
  );
}

/**
 * Carved-out top-left sculptural logo notch sitting directly at the top-left
 * corner of the full-bleed #0B0E14 canvas (no outer page bezel or hero radius).
 */
export function SculptedCornerNotch({ onClick }: { onClick: () => void }) {
  return (
    <div className="pointer-events-auto absolute top-0 left-0 z-30 flex h-[72px] w-[84px] items-center justify-center rounded-br-[28px] bg-[#161C2B] sm:h-[82px] sm:w-[96px] sm:rounded-br-[30px]">
      {/* Concave fillet joining right edge of corner notch to top edge */}
      <CornerFilletSVG className="pointer-events-none absolute top-0 left-[calc(100%-1px)] h-7 w-7" />
      {/* Concave fillet joining bottom edge of corner notch to left edge */}
      <CornerFilletSVG className="pointer-events-none absolute top-[calc(100%-1px)] left-0 h-7 w-7" />

      <button
        type="button"
        onClick={onClick}
        aria-label={`${SITE_CONTENT.brandName} — Return to Biography`}
        title={SITE_CONTENT.brandName}
        className="group -mt-1 -ml-1 flex h-11 w-11 items-center justify-center rounded-full border border-[#C8A45D]/55 bg-[#0B0E14] shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-colors duration-150 hover:border-[#D4AF37] sm:h-12 sm:w-12 cursor-pointer"
      >
        <span className="font-editorial text-sm font-semibold tracking-[0.14em] text-[#C8A45D] transition-colors group-hover:text-[#D4AF37] sm:text-[15px]">
          {SITE_CONTENT.brandMonogram}
        </span>
      </button>
    </div>
  );
}

/**
 * Refined editorial staggered hamburger button that morphs cleanly into a close cross.
 */
function StylishMenuButton({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
      aria-expanded={isOpen}
      className="group relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#111622]/90 transition-colors duration-150 hover:border-[#C8A45D]/70 hover:bg-[#161C2B] lg:hidden cursor-pointer"
    >
      <span className="relative flex h-4 w-5 flex-col items-end justify-between">
        <span
          aria-hidden="true"
          className={`h-[1.5px] rounded-full bg-[#F8F9FA] transition-transform duration-200 ease-out origin-center ${
            isOpen
              ? 'w-5 translate-y-[7px] rotate-45 bg-[#C8A45D]'
              : 'w-5 group-hover:bg-[#C8A45D]'
          }`}
        />
        <span
          aria-hidden="true"
          className={`h-[1.5px] rounded-full bg-[#C8A45D] transition-all duration-150 ease-out ${
            isOpen ? 'w-0 opacity-0' : 'w-3.5 opacity-100 group-hover:w-5'
          }`}
        />
        <span
          aria-hidden="true"
          className={`h-[1.5px] rounded-full bg-[#F8F9FA] transition-transform duration-200 ease-out origin-center ${
            isOpen
              ? 'w-5 -translate-y-[7.5px] -rotate-45 bg-[#C8A45D]'
              : 'w-4 group-hover:w-5 group-hover:bg-[#C8A45D]'
          }`}
        />
      </span>
    </button>
  );
}

export function Navbar({
  activeSection,
  onNavigate,
  onOpenInquiry,
  variant = 'framed',
}: NavigationBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: NavSection) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const navLinks = (
    <nav
      aria-label="Primary Navigation"
      className="hidden lg:flex items-center justify-center gap-8"
    >
      <button
        type="button"
        onClick={() => handleNavClick('biography')}
        className={`relative py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
          activeSection === 'biography'
            ? 'text-[#F8F9FA]'
            : 'text-[#9CA3AF] hover:text-[#F8F9FA]'
        }`}
      >
        Biography
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 -bottom-[1px] h-[1.5px] bg-[#C8A45D] transition-opacity duration-150 ${
            activeSection === 'biography' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </button>

      <a
        href={SITE_CONTENT.organizationUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 py-2 text-xs font-medium tracking-[0.14em] text-[#9CA3AF] uppercase transition-colors duration-150 hover:text-[#F8F9FA] whitespace-nowrap shrink-0"
      >
        <span>Organization</span>
        <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
      </a>

      <button
        type="button"
        onClick={() => handleNavClick('books')}
        className={`relative py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
          activeSection === 'books'
            ? 'text-[#F8F9FA]'
            : 'text-[#9CA3AF] hover:text-[#F8F9FA]'
        }`}
      >
        Books
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 -bottom-[1px] h-[1.5px] bg-[#C8A45D] transition-opacity duration-150 ${
            activeSection === 'books' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </button>

      <button
        type="button"
        onClick={() => handleNavClick('speaking')}
        className={`relative py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
          activeSection === 'speaking'
            ? 'text-[#F8F9FA]'
            : 'text-[#9CA3AF] hover:text-[#F8F9FA]'
        }`}
      >
        Speaking &amp; Media
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 -bottom-[1px] h-[1.5px] bg-[#C8A45D] transition-opacity duration-150 ${
            activeSection === 'speaking' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </button>
    </nav>
  );

  const mobileDrawer = mobileOpen && (
    <div className="relative z-30 mx-4 mb-4 mt-2 rounded-xl border border-white/10 bg-[#111622]/96 px-6 py-6 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)] backdrop-blur-md lg:hidden">
      <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
        <button
          type="button"
          onClick={() => handleNavClick('biography')}
          className={`flex min-h-[46px] items-center justify-between border-b border-white/8 py-3 text-left text-sm font-medium tracking-[0.12em] uppercase transition-colors cursor-pointer ${
            activeSection === 'biography'
              ? 'text-[#C8A45D]'
              : 'text-[#F8F9FA] hover:text-[#C8A45D]'
          }`}
        >
          <span>Biography</span>
          <span className="text-[10px] tracking-widest text-[#C8A45D]/70 tabular-nums">
            01
          </span>
        </button>

        <a
          href={SITE_CONTENT.organizationUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileOpen(false)}
          className="flex min-h-[46px] items-center justify-between border-b border-white/8 py-3 text-left text-sm font-medium tracking-[0.12em] text-[#F8F9FA] uppercase transition-colors hover:text-[#C8A45D]"
        >
          <span>Organization</span>
          <ArrowUpRight className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => handleNavClick('books')}
          className={`flex min-h-[46px] items-center justify-between border-b border-white/8 py-3 text-left text-sm font-medium tracking-[0.12em] uppercase transition-colors cursor-pointer ${
            activeSection === 'books'
              ? 'text-[#C8A45D]'
              : 'text-[#F8F9FA] hover:text-[#C8A45D]'
          }`}
        >
          <span>Books</span>
          <span className="text-[10px] tracking-widest text-[#C8A45D]/70 tabular-nums">
            02
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleNavClick('speaking')}
          className={`flex min-h-[46px] items-center justify-between py-3 text-left text-sm font-medium tracking-[0.12em] uppercase transition-colors cursor-pointer ${
            activeSection === 'speaking'
              ? 'text-[#C8A45D]'
              : 'text-[#F8F9FA] hover:text-[#C8A45D]'
          }`}
        >
          <span>Speaking &amp; Media</span>
          <span className="text-[10px] tracking-widest text-[#C8A45D]/70 tabular-nums">
            03
          </span>
        </button>
      </nav>

      <div className="mt-5 border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onOpenInquiry('Book Consultation');
          }}
          className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#C8A45D] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#0B0E14] uppercase transition-colors hover:bg-[#D4AF37] cursor-pointer"
        >
          BOOK CONSULTATION
        </button>
      </div>
    </div>
  );

  // Compact sticky floating bar when scrolled down on Home — Logo medallion ONLY (no written-out name)
  if (variant === 'sticky') {
    return (
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#0B0E14]/94 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-2 items-center gap-8 px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-10">
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => handleNavClick('biography')}
              aria-label={`${SITE_CONTENT.brandName} — Return to Biography`}
              title={SITE_CONTENT.brandName}
              className="group inline-flex items-center justify-center shrink-0 cursor-pointer"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A45D]/55 bg-[#0B0E14] font-editorial text-xs font-semibold tracking-[0.14em] text-[#C8A45D] transition-colors duration-150 group-hover:border-[#D4AF37] group-hover:text-[#D4AF37]">
                {SITE_CONTENT.brandMonogram}
              </span>
            </button>
          </div>

          {navLinks}

          <div className="flex items-center justify-end gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenInquiry('Book Consultation')}
              className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#C8A45D] px-5 py-2 text-xs font-semibold tracking-[0.14em] text-[#0B0E14] uppercase transition-colors duration-150 hover:bg-[#D4AF37] whitespace-nowrap shrink-0 cursor-pointer"
            >
              BOOK CONSULTATION
            </button>

            <StylishMenuButton
              isOpen={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            />
          </div>
        </div>
        {mobileDrawer}
      </header>
    );
  }

  // Full-bleed header (embedded in Hero OR sticky top bar on Library/Book Detail) with carved-out top-left IE corner notch
  const wrapperClass =
    variant === 'framed'
      ? 'sticky top-0 z-40 bg-[#0B0E14]/94 backdrop-blur-md'
      : 'relative z-20';

  return (
    <header className={wrapperClass}>
      {variant === 'framed' && (
        <SculptedCornerNotch onClick={() => handleNavClick('biography')} />
      )}

      <div className="grid h-[76px] w-full grid-cols-2 items-center gap-6 pl-[104px] pr-6 sm:h-[84px] sm:pl-[120px] sm:pr-8 lg:grid-cols-[1fr_auto_1fr] lg:px-10">
        {/* Zone 1 (Left): Balances grid on desktop beside top-left notch */}
        <div className="flex items-center justify-start lg:pl-[92px]" />

        {/* Zone 2 (Center): Centered Navigation Links */}
        {navLinks}

        {/* Zone 3 (Right): Uppercase BOOK CONSULTATION CTA + Stylish Mobile Menu Button */}
        <div className="flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenInquiry('Book Consultation')}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#C8A45D] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#0B0E14] uppercase transition-colors duration-150 hover:bg-[#D4AF37] whitespace-nowrap shrink-0 cursor-pointer"
          >
            BOOK CONSULTATION
          </button>

          <StylishMenuButton
            isOpen={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          />
        </div>
      </div>

      {mobileDrawer}
    </header>
  );
}
