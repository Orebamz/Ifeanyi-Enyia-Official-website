import { useState } from 'react';

interface PortraitFrameProps {
  src: string;
  alt: string;
  caption: string;
  role: string;
}

export function PortraitFrame({ src, alt, caption, role }: PortraitFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="relative h-full w-full">
      {/* Architectural gold corner hairlines */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 -left-2.5 h-7 w-7 border-t border-l border-[#C8A45D]/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-7 w-7 border-r border-b border-[#C8A45D]/80"
      />

      <div className="relative h-full min-h-[420px] w-full overflow-hidden border border-white/12 bg-[#111622] lg:min-h-[540px]">
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          /* Graceful Executive Editorial Fallback Placeholder */
          <div className="flex h-full min-h-[460px] w-full flex-col items-center justify-center bg-gradient-to-b from-[#161C2B] via-[#111622] to-[#0B0E14] p-10 text-center">
            <div className="mb-6 flex h-24 w-24 items-center justify-center border border-[#C8A45D]/50 bg-[#0B0E14]/60">
              <span className="font-editorial text-3xl tracking-widest text-[#C8A45D]">
                IE
              </span>
            </div>
            <p className="font-editorial text-xl text-[#F8F9FA]">{caption}</p>
            <p className="mt-2 text-xs tracking-widest text-[#9CA3AF] uppercase">
              {role}
            </p>
            <p className="mt-6 max-w-xs text-xs leading-relaxed text-[#9CA3AF]/75">
              Executive portrait slot ready — update{' '}
              <span className="text-[#C8A45D]">hero.portraitImage</span> in{' '}
              <span className="text-[#F8F9FA]/80">src/data/content.ts</span>.
            </p>
          </div>
        )}

        {/* Measured bottom scrim for crisp caption legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0E14]/90 via-[#0B0E14]/45 to-transparent"
        />

        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-6 pb-5 pt-10">
          <div>
            <p className="font-editorial text-base font-medium text-[#F8F9FA]">
              {caption}
            </p>
            <p className="mt-0.5 text-xs tracking-wide text-[#9CA3AF]">
              {role}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="h-px w-10 bg-[#C8A45D]/70 mb-2 shrink-0"
          />
        </figcaption>
      </div>
    </figure>
  );
}
