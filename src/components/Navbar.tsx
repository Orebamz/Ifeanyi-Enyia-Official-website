import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, X } from 'lucide-react';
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
      <CornerFilletSVG className="pointer-events-none absolute top-0 left-[calc(100%-1px)] h-7 w-7" />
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
      className="group relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#111622]/90 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#C8A45D]/70 hover:bg-[#161C2B] lg:hidden cursor-pointer"
    >
      <span className="relative flex h-4 w-5 flex-col items-end justify-between">
        <span
          aria-hidden="true"
          className={`h-[1.5px] rounded-full bg-[#F8F9FA] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center ${
            isOpen
              ? 'w-5 translate-y-[7px] rotate-45 bg-[#C8A45D]'
              : 'w-5 group-hover:bg-[#C8A45D]'
          }`}
        />
        <span
          aria-hidden="true"
          className={`h-[1.5px] rounded-full bg-[#C8A45D] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen ? 'w-0 opacity-0' : 'w-3.5 opacity-100 group-hover:w-5'
          }`}
        />
        <span
          aria-hidden="true"
          className={`h-[1.5px] rounded-full bg-[#F8F9FA] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center ${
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

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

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

  // Fixed Right-Side Slide-In Overlay Drawer (portaled to body for silky, unclipped transitions)
  const drawerItemMotion = (delayClass: string) =>
    `transition-[opacity,transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
      mobileOpen
        ? `translate-x-0 opacity-100 ${delayClass}`
        : 'translate-x-4 opacity-0 delay-0 duration-300'
    }`;

  const mobileOverlayDrawer =
    typeof document !== 'undefined'
      ? createPortal(
          <div
            aria-hidden={!mobileOpen}
            className={`fixed inset-0 z-50 lg:hidden transition-[visibility] duration-500 ${
              mobileOpen
                ? 'visible pointer-events-auto'
                : 'invisible pointer-events-none'
            }`}
          >
            {/* Soft Dimmed Backdrop */}
            <div
              onClick={() => setMobileOpen(false)}
              className={`fixed inset-0 bg-[#05070B]/72 backdrop-blur-[6px] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity] ${
                mobileOpen ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* Right Slide-In Drawer Panel */}
            <aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              className={`fixed top-0 right-0 bottom-0 z-10 flex w-[min(320px,84vw)] flex-col justify-between border-l border-white/10 bg-[#0B0E14]/98 px-6 py-6 shadow-[-24px_0_60px_rgba(0,0,0,0.75)] backdrop-blur-md transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                mobileOpen
                  ? 'translate-x-0 opacity-100'
                  : 'translate-x-full opacity-0'
              }`}
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <button
                    type="button"
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => handleNavClick('biography')}
                    aria-label={`${SITE_CONTENT.brandName} — Return to Biography`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A45D]/55 bg-[#111622] font-editorial text-xs font-semibold tracking-[0.14em] text-[#C8A45D] transition-colors duration-200 hover:border-[#D4AF37] cursor-pointer"
                  >
                    {SITE_CONTENT.brandMonogram}
                  </button>

                  <button
                    type="button"
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#9CA3AF] transition-colors duration-200 hover:border-[#C8A45D] hover:text-[#F8F9FA] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Drawer Navigation Links */}
                <nav className="mt-6 flex flex-col">
                  <button
                    type="button"
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => handleNavClick('biography')}
                    className={`flex min-h-[50px] items-center justify-between border-b border-white/8 py-3.5 text-left text-xs font-semibold tracking-[0.16em] uppercase cursor-pointer ${drawerItemMotion(
                      'delay-[75ms]'
                    )} ${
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
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[50px] items-center justify-between border-b border-white/8 py-3.5 text-left text-xs font-semibold tracking-[0.16em] text-[#F8F9FA] uppercase hover:text-[#C8A45D] ${drawerItemMotion(
                      'delay-[120ms]'
                    )}`}
                  >
                    <span>Organization</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#C8A45D]"
                      aria-hidden="true"
                    />
                  </a>

                  <button
                    type="button"
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => handleNavClick('books')}
                    className={`flex min-h-[50px] items-center justify-between border-b border-white/8 py-3.5 text-left text-xs font-semibold tracking-[0.16em] uppercase cursor-pointer ${drawerItemMotion(
                      'delay-[165ms]'
                    )} ${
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
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => handleNavClick('speaking')}
                    className={`flex min-h-[50px] items-center justify-between py-3.5 text-left text-xs font-semibold tracking-[0.16em] uppercase cursor-pointer ${drawerItemMotion(
                      'delay-[210ms]'
                    )} ${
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
              </div>

              {/* Drawer Bottom CTA */}
              <div
                className={`border-t border-white/10 pt-5 ${drawerItemMotion(
                  'delay-[250ms]'
                )}`}
              >
                <button
                  type="button"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenInquiry('Book Consultation');
                  }}
                  className="flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#C8A45D] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#0B0E14] uppercase transition-colors duration-200 hover:bg-[#D4AF37] cursor-pointer"
                >
                  BOOK CONSULTATION
                </button>
              </div>
            </aside>
          </div>,
          document.body
        )
      : null;

  // Compact sticky floating bar when scrolled down on Home — Logo medallion ONLY
  if (variant === 'sticky') {
    return (
      <>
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
        </header>
        {mobileOverlayDrawer}
      </>
    );
  }

  // Full-bleed header (embedded in Hero OR sticky top bar on Library/Book Detail) with carved-out top-left IE corner notch
  const wrapperClass =
    variant === 'framed'
      ? 'sticky top-0 z-40 bg-[#0B0E14]/94 backdrop-blur-md'
      : 'relative z-20';

  return (
    <>
      <header className={wrapperClass}>
        {variant === 'framed' && (
          <SculptedCornerNotch onClick={() => handleNavClick('biography')} />
        )}

        <div className="grid h-[76px] w-full grid-cols-2 items-center gap-6 pl-[104px] pr-6 sm:h-[84px] sm:pl-[120px] sm:pr-8 lg:grid-cols-[1fr_auto_1fr] lg:px-10">
          <div className="flex items-center justify-start lg:pl-[92px]" />

          {navLinks}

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
      </header>
      {mobileOverlayDrawer}
    </>
  );
}
