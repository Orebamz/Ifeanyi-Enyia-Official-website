import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  BookEntry,
  BookFormatOption,
  InquiryType,
  SITE_CONTENT,
} from '../data/content';
import { BookCover } from './BookCover';

interface BookDetailViewProps {
  book: BookEntry;
  onBackToLibrary: () => void;
  onOpenBook: (slug: string) => void;
  onOpenInquiry: (type: InquiryType, context?: string) => void;
}

export function BookDetailView({
  book,
  onBackToLibrary,
  onOpenBook,
  onOpenInquiry,
}: BookDetailViewProps) {
  const [selectedFormatId, setSelectedFormatId] = useState<
    BookFormatOption['id']
  >(book.formats[0]?.id ?? 'hardcover');

  useEffect(() => {
    setSelectedFormatId(book.formats[0]?.id ?? 'hardcover');
  }, [book.slug, book.formats]);

  const activeFormat =
    book.formats.find((f) => f.id === selectedFormatId) ?? book.formats[0];

  const companionBook = SITE_CONTENT.books.find((b) => b.slug !== book.slug);

  return (
    <div className="view-enter bg-[#0B0E14]">
      {/* Main Two-Column Product Showcase */}
      <section className="border-b border-white/10 bg-[#0B0E14]">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-8 lg:px-10 lg:pb-20 lg:pt-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: High-Impact Book Cover Presentation Card */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#111622] px-6 pb-10 pt-14 sm:px-10 sm:pb-12 sm:pt-16">
                {/* Clean Architectural Release Flag */}
                <div className="absolute top-0 left-0 right-0 flex items-center justify-center border-b border-white/10 bg-[#161C2B]/80 px-6 py-3">
                  <span
                    className={`text-[10px] font-semibold tracking-[0.22em] uppercase sm:text-[11px] ${
                      book.isLatest ? 'text-[#C8A45D]' : 'text-[#9CA3AF]'
                    }`}
                  >
                    {book.editionLabel}
                  </span>
                </div>

                <div className="mt-4">
                  <BookCover book={book} size="detail" />
                </div>
              </div>
            </div>

            {/* Right Column: Editorial Metadata, Synopsis, Format Specs, and CTAs */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-semibold tracking-[0.22em] text-[#C8A45D] uppercase sm:text-[11px]">
                  <span>{book.category}</span>
                  <span aria-hidden="true" className="text-[#C8A45D]/50">
                    ·
                  </span>
                  <span>{book.releaseDate}</span>
                </div>

                <button
                  type="button"
                  onClick={onBackToLibrary}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold tracking-wider text-[#9CA3AF] transition-colors duration-150 hover:text-[#C8A45D] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Library</span>
                </button>
              </div>

              <h1 className="mt-4 font-editorial text-3xl font-medium leading-[1.12] tracking-tight text-[#F8F9FA] sm:text-5xl">
                {book.title}
              </h1>

              <p className="mt-3 font-editorial text-lg italic leading-relaxed text-[#D1D5DB] sm:text-xl">
                {book.subtitle}
              </p>

              <p className="mt-4 text-sm font-medium text-[#9CA3AF]">
                By <span className="text-[#F8F9FA]">{book.author}</span>
              </p>

              {/* Editorial Synopsis */}
              <div className="mt-8 max-w-2xl space-y-4 border-t border-white/10 pt-7 text-[15px] leading-[1.8] text-[#9CA3AF]">
                {book.synopsis.map((paragraph, index) => (
                  <p
                    key={index}
                    className={index === 0 ? 'text-[#F8F9FA]/90' : undefined}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Interactive Format Selector & Specs Strip */}
              <div className="mt-9 rounded-xl border border-white/10 bg-[#111622] p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#9CA3AF] uppercase">
                    Select Edition Format
                  </span>

                  <div
                    role="tablist"
                    aria-label="Book formats"
                    className="inline-flex rounded-lg border border-white/12 bg-[#0B0E14] p-1"
                  >
                    {book.formats.map((format) => {
                      const isSelected = format.id === activeFormat.id;
                      return (
                        <button
                          key={format.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setSelectedFormatId(format.id)}
                          className={`min-h-[36px] rounded-md px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                            isSelected
                              ? 'bg-[#C8A45D] text-[#0B0E14]'
                              : 'text-[#9CA3AF] hover:text-[#F8F9FA]'
                          }`}
                        >
                          {format.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-white/10 pt-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] font-medium tracking-wider text-[#9CA3AF] uppercase">
                      Trim Size
                    </dt>
                    <dd className="mt-1 text-sm text-[#F8F9FA] tabular-nums">
                      {activeFormat.trimSize}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium tracking-wider text-[#9CA3AF] uppercase">
                      Binding &amp; Specification
                    </dt>
                    <dd className="mt-1 text-sm text-[#F8F9FA]">
                      {activeFormat.binding}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium tracking-wider text-[#9CA3AF] uppercase">
                      Publisher
                    </dt>
                    <dd className="mt-1 text-sm text-[#F8F9FA]">
                      {book.publisher}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium tracking-wider text-[#9CA3AF] uppercase">
                      Launch Date
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#C8A45D] tabular-nums">
                      {book.releaseDate}
                    </dd>
                  </div>
                  <div className="sm:col-span-2 border-t border-white/10 pt-3">
                    <dt className="text-[11px] font-medium tracking-wider text-[#9CA3AF] uppercase">
                      Edition Status
                    </dt>
                    <dd className="mt-1 text-sm text-[#F8F9FA]">
                      {activeFormat.availability}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onOpenInquiry(
                      'Book Pre-Order',
                      `${book.title} — ${activeFormat.label} Edition (${book.releaseDate})`
                    )
                  }
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#C8A45D] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0B0E14] transition-colors duration-150 hover:bg-[#D4AF37] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{book.primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenInquiry(
                      'Speaking & Media',
                      `Press / Review Copy Request — ${book.title} (${activeFormat.label})`
                    )
                  }
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/20 px-6 py-3.5 text-sm font-medium text-[#F8F9FA] transition-colors duration-150 hover:border-[#C8A45D] hover:text-[#C8A45D] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{book.secondaryCtaLabel}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Below the Fold: Editorial Pull Quote + Inside the Book */}
      <section className="border-b border-white/10 bg-[#111622]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          {/* Pull Quote */}
          <div className="mx-auto max-w-3xl border-y border-white/10 py-10 text-center">
            <p className="font-editorial text-2xl italic leading-relaxed text-[#F8F9FA] sm:text-3xl">
              &ldquo;{book.pullQuote}&rdquo;
            </p>
            <p className="mt-4 text-[10px] font-semibold tracking-[0.22em] text-[#C8A45D] uppercase sm:text-[11px]">
              {book.author} · {book.title}
            </p>
          </div>

          {/* Inside the Book — Centered Heading + 3 Editorial Theme Cards */}
          <div className="mt-16">
            <div className="flex flex-col items-center text-center">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A45D] uppercase sm:text-[11px]">
                Key Themes
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-[#F8F9FA] sm:text-4xl">
                Inside the Book
              </h2>
              <p className="mt-2 text-xs tracking-wide text-[#9CA3AF]">
                Three Decisive Lenses
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {book.insideTheBook.map((theme) => (
                <div
                  key={theme.number}
                  className="rounded-xl border border-white/10 bg-[#161C2B]/75 p-8"
                >
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#C8A45D] tabular-nums">
                    {theme.number}.
                  </span>
                  <h3 className="mt-4 font-editorial text-2xl font-medium text-[#F8F9FA]">
                    {theme.title}
                  </h3>
                  <p className="mt-4 text-sm leading-[1.8] text-[#9CA3AF]">
                    {theme.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Also in the Library — Centered Title + Companion Book Cover Card */}
      {companionBook && (
        <section className="bg-[#0B0E14]">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
            <div className="flex flex-col items-center text-center">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A45D] uppercase sm:text-[11px]">
                More Works
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-[#F8F9FA] sm:text-4xl">
                Also in the Library
              </h2>
            </div>

            <div className="mx-auto mt-10 max-w-3xl">
              <article
                onClick={() => onOpenBook(companionBook.slug)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenBook(companionBook.slug);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Explore ${companionBook.title}`}
                className="group grid grid-cols-1 items-center gap-8 rounded-xl border border-white/10 bg-[#161C2B]/70 p-6 transition-colors duration-150 hover:border-[#C8A45D]/55 hover:bg-[#161C2B] sm:grid-cols-12 sm:p-8 cursor-pointer"
              >
                <div className="sm:col-span-4">
                  <div className="flex items-center justify-center rounded-lg border border-white/8 bg-[#0B0E14]/75 p-4">
                    <BookCover book={companionBook} size="card" />
                  </div>
                </div>

                <div className="flex flex-col justify-center sm:col-span-8">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#9CA3AF]">
                    <span
                      className={
                        companionBook.isLatest
                          ? 'font-semibold text-[#C8A45D]'
                          : 'text-[#9CA3AF]'
                      }
                    >
                      {companionBook.releaseDate}
                    </span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span>{companionBook.category}</span>
                  </div>

                  <h3 className="mt-2 font-editorial text-2xl font-medium text-[#F8F9FA] transition-colors group-hover:text-[#C8A45D] sm:text-3xl">
                    {companionBook.title}
                  </h3>
                  <p className="mt-1.5 font-editorial text-base italic text-[#D1D5DB]">
                    {companionBook.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-[1.75] text-[#9CA3AF]">
                    {companionBook.shortBlurb}
                  </p>

                  <div className="mt-6">
                    <span className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-white/20 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F8F9FA] transition-colors duration-150 group-hover:border-[#C8A45D] group-hover:text-[#C8A45D]">
                      <span>Explore Edition</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
