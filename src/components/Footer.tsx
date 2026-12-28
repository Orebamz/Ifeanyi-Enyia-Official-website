import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { InquiryType, SITE_CONTENT } from '../data/content';
import { NavSection } from './Navbar';

interface FooterProps {
  onNavigate: (target: NavSection) => void;
  onOpenInquiry: (type: InquiryType, context?: string) => void;
}

export function Footer({ onNavigate, onOpenInquiry }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#0B0E14]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          {/* Brand Lockup */}
          <div className="flex items-start gap-4">
            <button
              type="button"
              onClick={() => onNavigate('biography')}
              aria-label={`${SITE_CONTENT.brandName} — Return to Biography`}
              className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C8A45D]/55 bg-[#111622] font-editorial text-xs font-semibold tracking-[0.14em] text-[#C8A45D] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
            >
              {SITE_CONTENT.brandMonogram}
            </button>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('biography')}
                className="font-editorial text-base font-medium tracking-[0.18em] text-[#F8F9FA] transition-colors hover:text-[#C8A45D] cursor-pointer"
              >
                {SITE_CONTENT.brandName}
              </button>
              <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">
                {SITE_CONTENT.tagline}
              </p>
            </div>
          </div>

          {/* Single-Row Clean Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            <button
              type="button"
              onClick={() => onNavigate('biography')}
              className="text-xs font-medium tracking-[0.14em] text-[#9CA3AF] uppercase transition-colors hover:text-[#F8F9FA] whitespace-nowrap cursor-pointer"
            >
              Biography
            </button>

            <a
              href={SITE_CONTENT.organizationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium tracking-[0.14em] text-[#9CA3AF] uppercase transition-colors hover:text-[#F8F9FA] whitespace-nowrap"
            >
              <span>Organization</span>
              <ArrowUpRight className="h-3 w-3 text-[#C8A45D]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onNavigate('books')}
              className="text-xs font-medium tracking-[0.14em] text-[#9CA3AF] uppercase transition-colors hover:text-[#F8F9FA] whitespace-nowrap cursor-pointer"
            >
              Books
            </button>

            <button
              type="button"
              onClick={() => onNavigate('speaking')}
              className="text-xs font-medium tracking-[0.14em] text-[#9CA3AF] uppercase transition-colors hover:text-[#F8F9FA] whitespace-nowrap cursor-pointer"
            >
              Speaking &amp; Media
            </button>
          </nav>

          {/* Right CTA Button */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onOpenInquiry('Book Consultation')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#C8A45D]/60 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#C8A45D] uppercase transition-colors duration-150 hover:bg-[#C8A45D] hover:text-[#0B0E14] whitespace-nowrap cursor-pointer"
            >
              <span>Book Consultation</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Quiet Bottom Copyright Row */}
        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#9CA3AF]/75 sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_CONTENT.copyright}</p>
          <p>Bluetide Group · Publishing &amp; Executive Office</p>
        </div>
      </div>
    </footer>
  );
}
