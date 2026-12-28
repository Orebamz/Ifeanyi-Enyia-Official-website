import { ArrowRight } from 'lucide-react';
import { InquiryType, SITE_CONTENT } from '../data/content';
import { BookCover } from './BookCover';

interface LibraryViewProps {
  onOpenBook: (slug: string) => void;
  onOpenInquiry: (type: InquiryType, context?: string) => void;
}

export function LibraryView({ onOpenBook, onOpenInquiry }: LibraryViewProps) {
  return (
    <div className="view-enter bg-[#0B0E14]">
      {/* Editorial Header */}
      <section className="border-b border-white/10 bg-[#0B0E14]">
        <div className="mx-auto max-w-7xl px-6 pb-14 pt-16 lg:px-10 lg:pb-16 lg:pt-20">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A45D] uppercase sm:text-[11px]">
            {SITE_CONTENT.library.kicker}
          </p>
          <div className="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h1 className="font-editorial text-4xl font-medium tracking-tight text-[#F8F9FA] sm:text-5xl">
              {SITE_CONTENT.library.heading}
            </h1>
            <p className="max-w-xl text-base leading-[1.75] text-[#9CA3AF]">
              {SITE_CONTENT.library.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Compact 3-Column Book Grid */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SITE_CONTENT.books.map((book) => (
            <article
              key={book.slug}
              onClick={() => onOpenBook(book.slug)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenBook(book.slug);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${book.title}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#161C2B]/70 p-5 transition-colors duration-150 hover:border-[#C8A45D]/55 hover:bg-[#161C2B] sm:p-6 cursor-pointer"
            >
              {/* Prominent Warm Gold LATEST Corner Flag for Latest Release */}
              {book.isLatest && (
                <div className="absolute top-0 right-0 z-10 rounded-bl-lg bg-[#C8A45D] px-3.5 py-1 text-[10px] font-bold tracking-[0.2em] text-[#0B0E14] uppercase">
                  LATEST
                </div>
              )}

              <div>
                {/* Compact Rounded Cover Frame Container */}
                <div className="mb-6 flex items-center justify-center rounded-lg border border-white/8 bg-[#0B0E14]/75 px-5 py-7">
                  <BookCover book={book} size="card" />
                </div>

                {/* Unboxed Metadata Row */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#9CA3AF]">
                  <span
                    className={
                      book.isLatest
                        ? 'font-semibold text-[#C8A45D]'
                        : 'text-[#9CA3AF]'
                    }
                  >
                    {book.releaseDate}
                  </span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>{book.publisher}</span>
                </div>

                {/* Book Title & Subtitle */}
                <h2 className="mt-2.5 font-editorial text-xl font-medium leading-snug text-[#F8F9FA] transition-colors group-hover:text-[#C8A45D] sm:text-[22px]">
                  {book.title}
                </h2>
                <p className="mt-1.5 font-editorial text-sm italic leading-snug text-[#D1D5DB]">
                  {book.subtitle}
                </p>

                <p className="mt-3 text-xs leading-[1.75] text-[#9CA3AF] sm:text-[13px]">
                  {book.shortBlurb}
                </p>
              </div>

              {/* Action Bar */}
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-[11px] tracking-wide text-[#9CA3AF]">
                  By {book.author}
                </span>

                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#C8A45D] transition-colors group-hover:text-[#D4AF37]">
                  <span>View Details</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Institutional / Bulk Editions Note */}
        <div className="mt-16 flex flex-col justify-between gap-6 rounded-xl border border-white/10 bg-[#111622] p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A45D] uppercase sm:text-[11px]">
              Bulk Orders &amp; Press Editions
            </p>
            <h3 className="mt-2 font-editorial text-2xl font-medium text-[#F8F9FA]">
              Churches, Fellowships, Book Clubs &amp; Media Review Copies
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
              For pre-marital ministries, organizational bulk reservations, or
              advance press review copies ahead of the January 7, 2027 launch,
              connect directly with Bluetide Publishing.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenInquiry(
                'Book Pre-Order',
                'Bulk Order / Press Review Copy Inquiry'
              )
            }
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#C8A45D]/70 px-6 py-3 text-xs font-semibold tracking-wider text-[#F8F9FA] transition-colors duration-150 hover:bg-[#C8A45D] hover:text-[#0B0E14] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Request Copies</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
