import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  InquiryType,
  SITE_CONTENT,
} from '../data/content';
import { Navbar, NavSection, SculptedCornerNotch } from './Navbar';
import { BookCover } from './BookCover';

interface HomeViewProps {
  activeSection: NavSection;
  onNavigate: (target: NavSection) => void;
  onOpenBook: (slug: string) => void;
  onOpenLibrary: () => void;
  onScrollToSection: (sectionId: 'bluetide' | 'speaking') => void;
  onOpenInquiry: (type: InquiryType, context?: string) => void;
}

export function HomeView({
  activeSection,
  onNavigate,
  onOpenBook,
  onOpenLibrary,
  onScrollToSection,
  onOpenInquiry,
}: HomeViewProps) {
  const [portraitError, setPortraitError] = useState(false);
  const [archImageError, setArchImageError] = useState(false);
  const featuredBook = SITE_CONTENT.books[0];

  const handleHighlightAction = (target: 'bluetide' | 'books' | 'speaking') => {
    if (target === 'books') {
      onOpenLibrary();
      return;
    }
    onScrollToSection(target);
  };

  return (
    <div className="view-enter">
      {/* A. FULL-BLEED OBSIDIAN HERO SECTION — Full screen height on desktop & tablet landscape */}
      <section
        id="biography"
        className="relative overflow-hidden border-b border-white/10 bg-[#0B0E14] lg:flex lg:min-h-[100svh] lg:flex-col [@media(min-width:768px)_and_(orientation:landscape)]:flex [@media(min-width:768px)_and_(orientation:landscape)]:min-h-[100svh] [@media(min-width:768px)_and_(orientation:landscape)]:flex-col"
      >
        {/* Carved-Out Top-Left Corner Logo Notch */}
        <SculptedCornerNotch onClick={() => onNavigate('biography')} />
        {/* Right-Side Executive Portrait — Seamlessly Blending Into #0B0E14 From the Left Side (Desktop) */}
        <div className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[54%] overflow-hidden">
          {!portraitError ? (
            <img
              src={SITE_CONTENT.hero.portraitImage}
              alt={SITE_CONTENT.hero.portraitAlt}
              referrerPolicy="no-referrer"
              onError={() => setPortraitError(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-end bg-gradient-to-br from-[#161C2B] via-[#111622] to-[#0B0E14] pb-20 text-center">
              <span className="font-editorial text-5xl tracking-[0.2em] text-[#C8A45D]/40">
                {SITE_CONTENT.brandMonogram}
              </span>
            </div>
          )}

          {/* Primary Left-Side Seamless Blend Into Obsidian #0B0E14 Background */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,#0B0E14_0%,#0B0E14_14%,rgba(11,14,20,0.88)_30%,rgba(11,14,20,0.46)_52%,rgba(11,14,20,0.12)_76%,rgba(11,14,20,0.18)_100%)]"
          />
          {/* Top & Bottom Edge Integration Into Obsidian #0B0E14 */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,14,20,0.82)_0%,rgba(11,14,20,0.22)_15%,transparent_34%,transparent_68%,rgba(11,14,20,0.82)_90%,#0B0E14_100%)]"
          />
          {/* Subtle Right Edge Vignette */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(270deg,rgba(11,14,20,0.5)_0%,transparent_16%)]"
          />

          {/* Quiet Editorial Portrait Credit at Lower Right */}
          <div className="absolute right-10 bottom-9 z-10 text-right">
            <p className="font-editorial text-base font-medium text-[#F8F9FA]">
              {SITE_CONTENT.hero.portraitCaption}
            </p>
          </div>
        </div>

        {/* Top Navigation Bar */}
        <Navbar
          variant="embedded"
          activeSection={activeSection}
          onNavigate={onNavigate}
          onOpenInquiry={onOpenInquiry}
        />

        {/* Mobile / Tablet Blended Portrait Container — First on Top in Responsive Mode */}
        <div className="relative h-[340px] w-full overflow-hidden sm:h-[420px] lg:hidden">
          {!portraitError ? (
            <img
              src={SITE_CONTENT.hero.portraitImage}
              alt={SITE_CONTENT.hero.portraitAlt}
              referrerPolicy="no-referrer"
              onError={() => setPortraitError(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#111622]">
              <span className="font-editorial text-4xl tracking-[0.2em] text-[#C8A45D]/50">
                {SITE_CONTENT.brandMonogram}
              </span>
            </div>
          )}

          {/* Seamless Top, Left, and Bottom Blend Into #0B0E14 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,14,20,0.65)_0%,transparent_22%,transparent_58%,rgba(11,14,20,0.85)_86%,#0B0E14_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#0B0E14_0%,rgba(11,14,20,0.45)_18%,transparent_42%)]"
          />
        </div>

        {/* Hero Foreground Copy Column */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:flex lg:flex-1 lg:items-center lg:px-10 [@media(min-width:768px)_and_(orientation:landscape)]:flex [@media(min-width:768px)_and_(orientation:landscape)]:flex-1 [@media(min-width:768px)_and_(orientation:landscape)]:items-center">
          <div className="grid w-full grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-center pb-12 pt-4 lg:col-span-7 lg:py-12 lg:pr-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-semibold tracking-[0.22em] text-[#C8A45D] uppercase sm:text-[11px]">
                {SITE_CONTENT.hero.eyebrowSegments.map((segment, index) => (
                  <span
                    key={segment}
                    className="inline-flex items-center gap-2.5"
                  >
                    {index > 0 && (
                      <span aria-hidden="true" className="text-[#C8A45D]/55">
                        •
                      </span>
                    )}
                    <span>{segment}</span>
                  </span>
                ))}
              </div>

              <h1 className="mt-6 font-editorial text-[clamp(2.2rem,3.9vw,3.55rem)] font-medium leading-[1.13] tracking-tight text-[#F8F9FA]">
                {SITE_CONTENT.hero.headline}
              </h1>

              <p className="mt-7 max-w-xl text-[15px] leading-[1.82] text-[#9CA3AF] sm:text-base">
                Ifeanyi Enyia is an offshore operations leader with over 20
                years across{' '}
                <span className="text-[#F8F9FA]">
                  Shell, Chevron, and Blue-Tide Integrated Services
                </span>
                , Founder of{' '}
                <span className="text-[#F8F9FA]">Bluetide Group</span>, and
                author of the forthcoming book{' '}
                <em className="font-editorial font-medium not-italic text-[#F8F9FA]">
                  &ldquo;Can You Live With Their Normal?&rdquo;
                </em>
                .
              </p>

              {/* Hero CTAs */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Book Consultation')}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-md bg-[#C8A45D] px-6 py-3 text-sm font-semibold tracking-wide text-[#0B0E14] transition-colors duration-150 hover:bg-[#D4AF37] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{SITE_CONTENT.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenLibrary}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/20 bg-transparent px-6 py-3 text-sm font-medium tracking-wide text-[#F8F9FA] transition-colors duration-150 hover:border-[#C8A45D] hover:text-[#C8A45D] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{SITE_CONTENT.hero.secondaryCta}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. SELECTED HIGHLIGHTS / EXECUTIVE BIOGRAPHY STRIP */}
      <section className="border-b border-white/10 bg-[#0B0E14]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A45D] uppercase sm:text-[11px]">
                Executive Biography
              </p>
              <h2 className="mt-2 font-editorial text-2xl font-medium text-[#F8F9FA] sm:text-3xl">
                Selected Leadership &amp; Authorship
              </h2>
            </div>
            <p className="text-xs tracking-wide text-[#9CA3AF]">
              Enterprise · Publishing · Advisory
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SITE_CONTENT.highlights.map((item) => (
              <button
                key={item.number}
                type="button"
                onClick={() => handleHighlightAction(item.actionTarget)}
                className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#161C2B]/70 p-7 text-left transition-colors duration-150 hover:border-[#C8A45D]/50 hover:bg-[#161C2B] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
                    <span className="font-medium tracking-wider text-[#C8A45D] tabular-nums">
                      {item.number}
                    </span>
                    <span>{item.eyebrow}</span>
                  </div>
                  <h3 className="mt-4 font-editorial text-xl font-medium text-[#F8F9FA] transition-colors group-hover:text-[#C8A45D]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-xs font-semibold tracking-wider text-[#F8F9FA] transition-colors group-hover:text-[#C8A45D]">
                  <span>{item.actionLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* C. BLUETIDE GROUP / ORGANIZATION SECTION */}
      <section
        id="bluetide"
        className="scroll-mt-20 border-b border-white/10 bg-[#111622]"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A45D] uppercase sm:text-[11px]">
                  {SITE_CONTENT.bluetide.kicker}
                </p>
                <h2 className="mt-3 font-editorial text-3xl font-medium text-[#F8F9FA] sm:text-4xl">
                  {SITE_CONTENT.bluetide.heading}
                </h2>
                <p className="mt-6 text-base leading-[1.75] text-[#F8F9FA]/90">
                  {SITE_CONTENT.bluetide.lead}
                </p>
                <p className="mt-4 text-sm leading-[1.8] text-[#9CA3AF] sm:text-[15px]">
                  {SITE_CONTENT.bluetide.body}
                </p>
              </div>

              <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
                {SITE_CONTENT.bluetide.pillars.map((pillar) => (
                  <div key={pillar.title} className="py-5">
                    <h3 className="font-editorial text-lg font-medium text-[#F8F9FA]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9CA3AF]">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={SITE_CONTENT.organizationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C8A45D] px-5 py-3 text-xs font-semibold tracking-wider text-[#0B0E14] transition-colors duration-150 hover:bg-[#D4AF37] whitespace-nowrap"
                >
                  <span>Visit Bluetide Group</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenInquiry('Corporate / Bluetide Inquiry')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-xs font-semibold tracking-wider text-[#F8F9FA] transition-colors duration-150 hover:border-[#C8A45D] hover:text-[#C8A45D] whitespace-nowrap cursor-pointer"
                >
                  <span>{SITE_CONTENT.bluetide.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0B0E14]">
                <div className="relative min-h-[340px] flex-1 overflow-hidden">
                  {!archImageError ? (
                    <img
                      src={SITE_CONTENT.bluetide.image}
                      alt={SITE_CONTENT.bluetide.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setArchImageError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full min-h-[340px] items-center justify-center bg-gradient-to-br from-[#161C2B] to-[#0B0E14] p-10 text-center">
                      <div>
                        <p className="font-editorial text-2xl text-[#F8F9FA]">
                          Bluetide Group
                        </p>
                        <p className="mt-2 text-xs tracking-widest text-[#C8A45D] uppercase">
                          Enterprise · Advisory · Publishing
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                <figcaption className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-4 text-xs text-[#9CA3AF]">
                  <span>{SITE_CONTENT.bluetide.imageCaption}</span>
                  <a
                    href={SITE_CONTENT.organizationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#C8A45D] hover:text-[#D4AF37]"
                  >
                    <span>bluetidegroup.com</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* D. FORTHCOMING RELEASE EDITORIAL SPOTLIGHT */}
      <section className="border-b border-white/10 bg-[#0B0E14]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="flex items-center justify-center rounded-xl border border-white/10 bg-[#111622] px-8 py-12">
                <BookCover book={featuredBook} size="detail" />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A45D] uppercase sm:text-[11px]">
                {SITE_CONTENT.literarySpotlight.kicker}
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-[#F8F9FA] sm:text-4xl">
                {featuredBook.title}
              </h2>
              <p className="mt-2 font-editorial text-lg italic text-[#D1D5DB]">
                {featuredBook.subtitle}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-[1.8] text-[#9CA3AF]">
                {SITE_CONTENT.literarySpotlight.body}
              </p>

              <blockquote className="mt-8 border-y border-white/10 py-6 font-editorial text-xl italic leading-relaxed text-[#F8F9FA]">
                &ldquo;{featuredBook.pullQuote}&rdquo;
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBook(featuredBook.slug)}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-md bg-[#C8A45D] px-6 py-3 text-sm font-semibold tracking-wide text-[#0B0E14] transition-colors duration-150 hover:bg-[#D4AF37] whitespace-nowrap cursor-pointer"
                >
                  <span>View Book Details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenInquiry(
                      'Book Pre-Order',
                      `${featuredBook.title} (Launching ${featuredBook.releaseDate})`
                    )
                  }
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/20 px-6 py-3 text-sm font-medium text-[#F8F9FA] transition-colors duration-150 hover:border-[#C8A45D] hover:text-[#C8A45D] whitespace-nowrap cursor-pointer"
                >
                  <span>Pre-Order / Notify Me</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. SPEAKING & MEDIA SECTION */}
      <section id="speaking" className="scroll-mt-20 bg-[#111622]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A45D] uppercase sm:text-[11px]">
                {SITE_CONTENT.speaking.kicker}
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-[#F8F9FA] sm:text-4xl">
                {SITE_CONTENT.speaking.heading}
              </h2>
              <p className="mt-4 text-base leading-[1.75] text-[#9CA3AF]">
                {SITE_CONTENT.speaking.intro}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenInquiry('Book Consultation')}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#C8A45D] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#0B0E14] uppercase transition-colors duration-150 hover:bg-[#D4AF37] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>BOOK CONSULTATION</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
            {SITE_CONTENT.speaking.topics.map((topic) => (
              <div
                key={topic.number}
                className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:items-baseline lg:gap-8"
              >
                <div className="lg:col-span-1">
                  <span className="text-xs font-semibold tracking-widest text-[#C8A45D] tabular-nums">
                    {topic.number}
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h3 className="font-editorial text-xl font-medium text-[#F8F9FA]">
                    {topic.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#9CA3AF]">
                    {topic.audience}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-sm leading-[1.8] text-[#9CA3AF] sm:text-[15px]">
                    {topic.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
