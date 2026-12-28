import { useState } from 'react';
import { BookEntry } from '../data/content';

interface BookCoverProps {
  book: BookEntry;
  size?: 'card' | 'detail';
}

/**
 * Renders the book's real cover image from `book.coverImage` in `src/data/content.ts`,
 * with a subtle hardcover spine sheen and an architectural CSS/SVG fallback jacket.
 */
export function BookCover({ book, size = 'card' }: BookCoverProps) {
  const [imageError, setImageError] = useState(false);
  const showImage = Boolean(book.coverImage) && !imageError;

  const isDetail = size === 'detail';
  const isObsidian = book.coverTone === 'obsidian';

  return (
    <div
      className={`relative mx-auto w-full aspect-[2/3] select-none overflow-hidden rounded-md border border-white/15 bg-[#0D121D] transition-transform duration-200 ${
        isDetail
          ? 'max-w-[310px] shadow-[0_32px_70px_-15px_rgba(0,0,0,0.85),0_0_0_1px_rgba(200,164,93,0.18)]'
          : 'max-w-[185px] shadow-[0_20px_42px_-12px_rgba(0,0,0,0.78)] group-hover:-translate-y-1'
      }`}
    >
      {showImage ? (
        <>
          <img
            src={book.coverImage ?? undefined}
            alt={`${book.title} — ${book.subtitle} by ${book.author}`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover"
          />
          {/* Subtle physical book spine highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 via-white/[0.12] to-transparent"
          />
        </>
      ) : (
        <div
          className={`relative flex h-full w-full flex-col justify-between p-5 sm:p-6 ${
            isObsidian
              ? 'bg-gradient-to-br from-[#141A29] via-[#0D121D] to-[#080B11]'
              : 'bg-gradient-to-br from-[#1A2132] via-[#121724] to-[#0B0E14]'
          }`}
        >
          {/* Hardcover spine crease & directional paper sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-3.5 bg-gradient-to-r from-black/55 via-white/[0.08] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3.5 w-px bg-white/10"
          />

          {/* Subtle architectural inner hairline frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 border border-[#C8A45D]/25"
          />

          {/* Subtle background geometric SVG motif */}
          <svg
            aria-hidden="true"
            viewBox="0 0 240 360"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          >
            {book.coverMotif === 'arcs' ? (
              <>
                <path
                  d="M 28 242 Q 120 148 212 242"
                  stroke="#C8A45D"
                  strokeWidth="0.9"
                  strokeOpacity="0.65"
                />
                <path
                  d="M 48 310 Q 120 156 192 310"
                  stroke="#D4AF37"
                  strokeWidth="0.9"
                  strokeOpacity="0.45"
                />
                <circle
                  cx="120"
                  cy="205"
                  r="2.5"
                  fill="#D4AF37"
                  fillOpacity="0.85"
                />
              </>
            ) : (
              <>
                <rect
                  x="68"
                  y="188"
                  width="104"
                  height="118"
                  stroke="#C8A45D"
                  strokeWidth="0.8"
                  strokeOpacity="0.42"
                />
                <rect
                  x="86"
                  y="206"
                  width="68"
                  height="100"
                  stroke="#D4AF37"
                  strokeWidth="0.6"
                  strokeOpacity="0.3"
                />
              </>
            )}
          </svg>

          <div className="relative z-10 flex items-center justify-between pl-1.5 pt-0.5">
            <span className="text-[9px] font-semibold tracking-[0.2em] text-[#C8A45D] uppercase">
              {book.author}
            </span>
            <span className="text-[9px] tracking-[0.16em] text-[#9CA3AF]">
              {book.isLatest ? '2027' : 'Edition'}
            </span>
          </div>

          <div className="relative z-10 my-auto pl-1.5 pr-1">
            <h3
              className={`font-editorial font-medium leading-[1.12] tracking-tight text-[#F8F9FA] ${
                isDetail ? 'text-[1.8rem] sm:text-[2rem]' : 'text-[1.15rem]'
              }`}
            >
              {book.title}
            </h3>
            <div className="my-3 h-px w-8 bg-[#C8A45D]/70" />
            <p
              className={`font-editorial italic leading-snug text-[#D1D5DB] ${
                isDetail ? 'text-sm' : 'text-[11px]'
              }`}
            >
              {book.subtitle}
            </p>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2.5 pl-1.5">
            <span className="text-[9px] font-medium tracking-[0.2em] text-[#9CA3AF] uppercase">
              {book.publisher}
            </span>
            <span className="text-[9px] tracking-wider text-[#C8A45D]">
              {book.shortReleaseDate}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
