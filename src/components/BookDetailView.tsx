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
      {/* Top Breadcrumb / Back Navigation */}
      <div className="border-b border-white/10 bg-[#0B0E14]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <button
            type="button"
            onClick={onBackToLibrary}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold tracking-wider text-[#9CA3AF] transition-colors duration-150 hover:text-[#C8A45D] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Library</span>
          </button>

          <span className="hidden text-xs text-[#9CA3AF] sm:inline">
            {book.publisher} · {book.category}
          </span>
        </div>
      </div>

      {/* Main Two-Column Product Showcase */}
      <section className="border-b border-white/10 bg-[#0B0E14]">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: High-Impact Book Cover Presentation Card */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#111622] px-6 pb-12 pt-14 sm:px-10 sm:pb-14 sm:pt-16">
                {/* Architectural Release Flag */}
                <div className="absolute top-0 left-0 right-0 flex items-center justify-between border-b border-white/10 bg-[#161C2B]/80 px-6 py-3">
                  <span
                    className={`text-[11px] font-semibold tracking-[0.18em] uppercase ${
                      book.isLatest ? 'text-[#C8A45D]' : 'text-[#9CA3AF]'
                    }`}
                  >
                    {book.editionLabel}
                  </span>
                  <span className="text-[11px] text-[#9CA3AF]">
                    {book.publisher}
                  </span>
                </div>

                <div className="mt-4">
                  <BookCover book={book} size="detail" />
                </div>

                <div className="mt-8 flex items-center justify-center gap-3 text-xs text-[#9CA3AF]">
                  <span>{activeFormat.label}</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>{activeFormat.editionNote}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Editorial Metadata, Synopsis, Format Specs, and CTAs */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-semibold tracking-[0.22em] text-[#C8A45D] uppercase sm:text-[11px]">
                <span>{book.category}</span>
                <span aria-hidden="true" className="text-[#C8A45D]/50">
                  ·
                </span>
                <span>{book.releaseDate}</span>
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
              <div className="mt-9 border border-white/10 bg-[#111622] p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#9CA3AF] uppercase">
                    Select Edition Format
                  </span>

                  <div
                    role="tablist"
                    aria-label="Book formats"
                    className="inline-flex border border-white/12 bg-[#0B0E14] p-1"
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
                          className={`min-h-[36px] px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#C8A45D] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0B0E14] transition-colors duration-150 hover:bg-[#D4AF37] whitespace-nowrap shrink-0 cursor-pointer"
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
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-white/20 px-6 py-3.5 text-sm font-medium text-[#F8F9FA] transition-colors duration-150 hover:border-[#C8A45D] hover:text-[#C8A45D] whitespace-nowrap shrink-0 cursor-pointer"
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

          {/* Inside the Book — 3 Editorial Theme Cards */}
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A45D] uppercase sm:text-[11px]">
                  Key Themes
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-[#F8F9FA]">
                  Inside the Book
                </h2>
              </div>
              <p className="text-xs tracking-wide text-[#9CA3AF]">
                Three Decisive Lenses
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {book.insideTheBook.map((theme) => (
                <div
                  key={theme.number}
                  className="border border-white/10 bg-[#161C2B]/75 p-8"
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

      {/* Companion Book Navigation Strip */}
      {companionBook && (
        <section className="bg-[#0B0E14]">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-14 sm:flex-row sm:items-center lg:px-10">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#9CA3AF] uppercase sm:text-[11px]">
                Also in the Library
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-medium text-[#F8F9FA]">
                {companionBook.title}
              </h3>
              <p className="mt-1 font-editorial text-sm italic text-[#9CA3AF]">
                {companionBook.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenBook(companionBook.slug)}
              className="inline-flex min-h-[44px] items-center gap-2 border border-white/20 px-5 py-3 text-xs font-semibold tracking-wider text-[#F8F9FA] transition-colors duration-150 hover:border-[#C8A45D] hover:text-[#C8A45D] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Edition</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
