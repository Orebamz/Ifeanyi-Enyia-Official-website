import { ArrowUpRight } from 'lucide-react';
import { InquiryType, SITE_CONTENT } from '../data/content';
import { NavSection } from './Navbar';

interface FooterProps {
  onNavigate: (target: NavSection) => void;
  onOpenInquiry: (type: InquiryType, context?: string) => void;
}

export function Footer({ onNavigate, onOpenInquiry }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#0B0E14]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('biography')}
              className="font-editorial text-lg font-medium tracking-[0.18em] text-[#F8F9FA] transition-colors hover:text-[#C8A45D] cursor-pointer"
            >
              {SITE_CONTENT.brandName}
            </button>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
              {SITE_CONTENT.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 md:col-span-4 md:justify-center">
            <button
              type="button"
              onClick={() => onNavigate('biography')}
              className="text-xs font-medium tracking-wider text-[#9CA3AF] transition-colors hover:text-[#F8F9FA] whitespace-nowrap cursor-pointer"
            >
              Biography
            </button>

            <a
              href={SITE_CONTENT.organizationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium tracking-wider text-[#9CA3AF] transition-colors hover:text-[#F8F9FA] whitespace-nowrap"
            >
              <span>Organization</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onNavigate('books')}
              className="text-xs font-medium tracking-wider text-[#9CA3AF] transition-colors hover:text-[#F8F9FA] whitespace-nowrap cursor-pointer"
            >
              Books
            </button>

            <button
              type="button"
              onClick={() => onNavigate('speaking')}
              className="text-xs font-medium tracking-wider text-[#9CA3AF] transition-colors hover:text-[#F8F9FA] whitespace-nowrap cursor-pointer"
            >
              Speaking &amp; Media
            </button>
          </div>

          <div className="md:col-span-3 md:text-right">
            <button
              type="button"
              onClick={() => onOpenInquiry('Book Consultation')}
              className="text-xs font-semibold tracking-wider text-[#C8A45D] transition-colors hover:text-[#D4AF37] cursor-pointer"
            >
              Book Consultation &rarr;
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-[#9CA3AF]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_CONTENT.copyright}</p>
          <p>Bluetide Group · Publishing &amp; Executive Office</p>
        </div>
      </div>
    </footer>
  );
}
