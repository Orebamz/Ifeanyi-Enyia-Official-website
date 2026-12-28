export type InquiryType =
  | 'Book Consultation'
  | 'Book Pre-Order'
  | 'Speaking & Media'
  | 'Corporate / Bluetide Inquiry';

export interface BookFormatOption {
  id: 'hardcover' | 'paperback' | 'ebook';
  label: string;
  trimSize: string;
  binding: string;
  availability: string;
  editionNote: string;
}

export interface BookTheme {
  number: string;
  title: string;
  description: string;
}

export interface BookEntry {
  slug: string;
  isLatest: boolean;
  editionLabel: string;
  title: string;
  subtitle: string;
  author: string;
  releaseDate: string;
  shortReleaseDate: string;
  publisher: string;
  category: string;
  shortBlurb: string;
  synopsis: string[];
  pullQuote: string;
  /**
   * SWAP COVER IMAGE HERE:
   * Set `coverImage` to a root-relative path (e.g. '/images/can-you-live-with-their-normal.png')
   * to replace the built-in CSS/SVG architectural book jacket without changing aspect ratio.
   */
  coverImage: string | null;
  coverMotif: 'arcs' | 'threshold';
  coverTone: 'obsidian' | 'slate';
  formats: BookFormatOption[];
  insideTheBook: BookTheme[];
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
}

export interface HighlightItem {
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  actionLabel: string;
  actionTarget: 'bluetide' | 'books' | 'speaking';
}

export interface SpeakingTopic {
  number: string;
  title: string;
  audience: string;
  summary: string;
}

export const SITE_CONTENT = {
  brandName: 'IFEANYI ENYIA',
  brandMonogram: 'IE',
  organizationName: 'Organization',
  /**
   * External URL for the Organization navigation link (Bluetide Group official site).
   */
  organizationUrl: 'https://www.bluetidegroup.com',
  tagline: 'Founder, Bluetide Group · IROV Supervisor · Author',
  copyright: '© 2026–2027 Ifeanyi Enyia. All rights reserved.',

  hero: {
    eyebrowSegments: [
      'Founder, Bluetide Group',
      'IROV Supervisor',
      'Author',
    ],
    headline: 'Engineering What Endures. Asking the Questions That Last.',
    subheadline:
      'Ifeanyi Enyia is an offshore operations leader with over 20 years across Shell, Chevron, and Blue-Tide Integrated Services, Founder of Bluetide Group, and author of the forthcoming book “Can You Live With Their Normal?”.',
    primaryCta: 'Book Consultation',
    secondaryCta: 'View Library',
    /**
     * SWAP EXECUTIVE PORTRAIT HERE:
     * Replace with '/src/assets/images/ifeanyi_hero_portrait.jpg' or any hosted asset in public/.
     * If removed or unavailable, the PortraitFrame renders a refined editorial fallback.
     */
    portraitImage:
      'https://res.cloudinary.com/driutxwdh/image/upload/v1798295034/7591dbec-382f-4fd4-b003-13331f49e5cf.png',
    portraitAlt: 'Editorial executive portrait of Ifeanyi Enyia, Founder of Bluetide Group',
    portraitCaption: 'Ifeanyi Enyia',
    portraitRole: 'Founder, Bluetide Group · IROV Supervisor · Author',
  },

  highlights: [
    {
      number: '01',
      eyebrow: 'Enterprise Leadership',
      title: 'Bluetide Group Leadership',
      description:
        'Founding and scaling disciplined operating ventures grounded in governance, execution clarity, and multi-decade stewardship.',
      actionLabel: 'Explore Bluetide Group',
      actionTarget: 'bluetide',
    },
    {
      number: '02',
      eyebrow: 'Authorship & Ideas',
      title: 'Published Authorship',
      description:
        'Writing incisive, candid works on relationships, discernment, and personal architecture—led by his upcoming January 7, 2027 release.',
      actionLabel: 'Enter the Library',
      actionTarget: 'books',
    },
    {
      number: '03',
      eyebrow: 'Keynotes & Counsel',
      title: 'Advisory & Speaking',
      description:
        'Addressing executive boards, leadership summits, and relationship forums on intentional decision-making and building what endures.',
      actionLabel: 'Speaking & Media',
      actionTarget: 'speaking',
    },
  ] as HighlightItem[],

  bluetide: {
    kicker: 'Institutional Leadership',
    heading: 'Bluetide Group',
    lead:
      'Founded by Ifeanyi Enyia, Bluetide Group operates on a straightforward premise: enduring enterprises are not built on spectacle, but on disciplined architecture, trustworthy leadership, and operational calm.',
    body:
      'Across its operating interests, advisory mandates, and publishing imprint, Bluetide Group pairs strategic rigor with human judgment—helping organizations design structures that hold steady under pressure and compound value across seasons.',
    /**
     * SWAP ARCHITECTURAL PHOTO HERE if desired.
     */
    image: '/src/assets/images/bluetide_architecture_1798290351519.jpg',
    imageAlt: 'Bluetide Group minimalist executive boardroom and private library at twilight',
    imageCaption: 'Institutional Clarity · Long-Horizon Enterprise Stewardship',
    pillars: [
      {
        title: 'Strategic Operating Discipline',
        detail:
          'Translating founder vision into repeatable governance, capital allocation frameworks, and accountable leadership teams.',
      },
      {
        title: 'Executive Advisory',
        detail:
          'Confidential board-level counsel for founders and principals navigating scale, inflection points, and organizational transitions.',
      },
      {
        title: 'Bluetide Publishing',
        detail:
          'An independent publishing house championing timeless nonfiction on leadership, discernment, and covenantal relationships.',
      },
    ],
    ctaLabel: 'Corporate / Bluetide Inquiry',
  },

  literarySpotlight: {
    kicker: 'Forthcoming Release · January 7, 2027',
    heading: 'Beyond the Ceremony. Into Everyday Life.',
    body:
      'Most people prepare meticulously for a wedding day and scarcely examine the quiet habits, unstated expectations, and daily defaults that define a thirty-year marriage. "Can You Live With Their Normal?" gives readers a clear-eyed framework for seeing clearly before they commit.',
    stillLifeImage: '/src/assets/images/book_normal_artwork_1798290352154.jpg',
    stillLifeAlt: 'Minimalist dark linen hardcover edition resting on slate stone with fine gold lines',
  },

  speaking: {
    kicker: 'Speaking & Media',
    heading: 'Keynotes, Forums & Editorial Conversations',
    intro:
      'Ifeanyi Enyia speaks to executive audiences, faith and community forums, university fellowships, and media platforms on enterprise stewardship, relational discernment, and intentional living.',
    topics: [
      {
        number: '01',
        title: 'Can You Live With Their Normal?',
        audience: 'Pre-Marital Forums · Conferences · Broadcast Media',
        summary:
          'A candid, practical conversation on looking past courtship performance to evaluate character patterns, conflict habits, and daily rhythms before saying "I do."',
      },
      {
        number: '02',
        title: 'The Architecture of Enduring Enterprises',
        audience: 'Executive Summits · Founders · Board Retreats',
        summary:
          'How founders move from personality-driven momentum to institutional systems, disciplined capital judgment, and cultures built to outlast cycles.',
      },
      {
        number: '03',
        title: 'Decision Clarity Under High Stakes',
        audience: 'Leadership Roundtables · Podcasts · Corporate Briefings',
        summary:
          'Frameworks for asking sharper questions in business and life—distinguishing temporary enthusiasm from structural alignment.',
      },
    ] as SpeakingTopic[],
    ctaLabel: 'Request Speaking or Press Appearance',
  },

  contact: {
    kicker: 'Executive Desk',
    heading: 'Direct Inquiries',
    intro:
      'For book pre-orders, press and review copies, keynote invitations, or Bluetide Group corporate correspondence, reach the executive office directly.',
    channels: [
      {
        label: 'Book Pre-Orders & Bulk Editions',
        description:
          'Reserve individual copies, reading-group editions, or institutional orders ahead of January 7, 2027.',
        inquiryType: 'Book Pre-Order' as InquiryType,
        buttonLabel: 'Reserve / Pre-Order',
      },
      {
        label: 'Speaking, Press & Media',
        description:
          'Keynote bookings, podcast interviews, media appearances, and advance press review requests.',
        inquiryType: 'Speaking & Media' as InquiryType,
        buttonLabel: 'Media / Speaking Inquiry',
      },
      {
        label: 'Bluetide Group & Advisory',
        description:
          'Corporate partnerships, board advisory mandates, and executive engagements.',
        inquiryType: 'Corporate / Bluetide Inquiry' as InquiryType,
        buttonLabel: 'Corporate Inquiry',
      },
    ],
  },

  library: {
    kicker: 'Published Works',
    heading: 'The Library',
    intro:
      'Clear-eyed writing on discernment, covenantal relationships, and the quiet everyday disciplines required to build lives and institutions that endure.',
  },

  /**
   * BOOKS CATALOG
   * -----------------------------------------------------------------------
   * Edit titles, subtitles, synopses, or drop real PNG paths into `coverImage`
   * right here. Book 2 is structured as an easily swappable entry so you can
   * update its title, release date, and cover PNG in minutes.
   */
  books: [
    {
      slug: 'can-you-live-with-their-normal',
      isLatest: true,
      editionLabel: 'Latest Release · Jan 7, 2027',
      title: 'Can You Live With Their Normal?',
      subtitle: 'What to Ask, Watch, and Understand Before You Say "I DO"',
      author: 'Ifeanyi Enyia',
      releaseDate: 'January 7, 2027',
      shortReleaseDate: 'Jan 7, 2027',
      publisher: 'Bluetide',
      category: 'Relationships & Discernment',
      shortBlurb:
        'A sharp, unflinching guide to looking beyond wedding-day excitement and evaluating the real habits, values, and everyday rhythms you will share for life.',
      synopsis: [
        'Courtship rewards highlights; marriage lives on defaults. Too many couples spend months curating a single ceremony while leaving the most consequential questions about daily temperament, money, boundaries, conflict, and character unexamined.',
        'In "Can You Live With Their Normal?", Ifeanyi Enyia shifts the conversation from idealized chemistry to observable reality. With executive precision and deep pastoral honesty, he shows readers how to look past best-behavior seasons and discern the patterns a person naturally returns to when life grows ordinary or demanding.',
        'Structured around three decisive lenses—what to ask, what to watch, and what to understand—this book equips singles, seriously dating couples, mentors, and advisors with the clarity needed to build a covenant that lasts long after the applause fades.',
      ],
      pullQuote:
        'You do not marry someone’s highlight reel or their potential on a good weekend—you build a home inside their everyday normal.',
      coverImage:
        'https://res.cloudinary.com/driutxwdh/image/upload/v1798433627/2_1_haam8w.png',
      coverMotif: 'arcs',
      coverTone: 'obsidian',
      formats: [
        {
          id: 'hardcover',
          label: 'Hardcover',
          trimSize: '6 × 9 in (152 × 229 mm)',
          binding: 'Casebound Linen · Gold Foil Stamp',
          availability: 'Pre-Order Open · Ships Jan 7, 2027',
          editionNote: 'First Collector Edition · Bluetide Press',
        },
        {
          id: 'paperback',
          label: 'Paperback',
          trimSize: '5.5 × 8.5 in (140 × 216 mm)',
          binding: 'Trade Softcover · Matte Archival Stock',
          availability: 'Pre-Order Open · Releases Jan 7, 2027',
          editionNote: 'Standard Trade Edition · Bluetide Press',
        },
        {
          id: 'ebook',
          label: 'eBook',
          trimSize: 'Reflowable Digital Edition',
          binding: 'EPUB / Kindle Compatible',
          availability: 'Instant Release · January 7, 2027',
          editionNote: 'Global Digital Distribution · Bluetide Press',
        },
      ],
      insideTheBook: [
        {
          number: '01',
          title: 'What to Ask',
          description:
            'The unhurried, high-signal questions on money, family loyalties, faith, ambition, and emotional accountability that surface real alignment before vows are exchanged.',
        },
        {
          number: '02',
          title: 'What to Watch',
          description:
            'How to read consistent behavior over persuasive promises—observing how a partner handles inconvenience, disagreement, authority, and unglamorous Tuesdays.',
        },
        {
          number: '03',
          title: 'What to Understand',
          description:
            'Distinguishing healthy growth from wishful renovation: recognizing which habits are negotiable preferences and which form the structural bedrock of a peaceful home.',
        },
      ],
      primaryCtaLabel: 'Pre-Order / Notify Me',
      secondaryCtaLabel: 'Request Press / Review Copy',
    },
    {
      slug: 'the-band',
      isLatest: false,
      editionLabel: 'Earlier Work · Bluetide Library',
      title: 'The Band',
      subtitle: 'Reflections on Covenant, Character, and the Ties That Hold',
      author: 'Ifeanyi Enyia',
      releaseDate: 'Published Edition',
      shortReleaseDate: 'Published',
      publisher: 'Bluetide',
      category: 'Covenant & Commitment',
      shortBlurb:
        'An earlier work examining the quiet strength of character, unity, and intentional commitment that holds lasting bonds together through every season.',
      synopsis: [
        'Every enduring union, fellowship, or enterprise is held together by more than sentiment—it rests on the unseen band of character, loyalty, and shared conviction forged long before adversity arrives.',
        'In "The Band", Ifeanyi Enyia reflects with clarity and candor on the principles that anchor lasting relationships and personal steadiness, laying the foundation for the deeper relational frameworks explored in his forthcoming release, "Can You Live With Their Normal?".',
      ],
      pullQuote:
        'What holds two lives together under pressure is rarely spectacle—it is the quiet strength of the band forged in everyday faithfulness.',
      coverImage:
        'https://res.cloudinary.com/driutxwdh/image/upload/v1798433630/2171133f-6756-463b-9663-9ea165ca30bd.png',
      coverMotif: 'threshold',
      coverTone: 'slate',
      formats: [
        {
          id: 'hardcover',
          label: 'Hardcover',
          trimSize: '6 × 9 in (152 × 229 mm)',
          binding: 'Archival Hardcover Edition',
          availability: 'Available via Inquiry & Select Retailers',
          editionNote: 'Library Edition · Bluetide Press',
        },
        {
          id: 'paperback',
          label: 'Paperback',
          trimSize: '5.5 × 8.5 in (140 × 216 mm)',
          binding: 'Trade Softcover Edition',
          availability: 'Available via Inquiry & Select Retailers',
          editionNote: 'Standard Trade Edition · Bluetide Press',
        },
        {
          id: 'ebook',
          label: 'eBook',
          trimSize: 'Reflowable Digital Edition',
          binding: 'EPUB / Digital Reader Compatible',
          availability: 'Digital Edition Available',
          editionNote: 'Digital Release · Bluetide Press',
        },
      ],
      insideTheBook: [
        {
          number: '01',
          title: 'Foundational Character',
          description:
            'Cultivating emotional maturity, integrity, and personal discipline as the prerequisite for any enduring bond.',
        },
        {
          number: '02',
          title: 'Resilience Under Pressure',
          description:
            'Understanding how trust, honest communication, and steadiness preserve unity when seasons turn demanding.',
        },
        {
          number: '03',
          title: 'The Ties That Endure',
          description:
            'Moving beyond fleeting emotion toward deliberate stewardship, loyalty, and shared long-horizon purpose.',
        },
      ],
      primaryCtaLabel: 'Inquire About This Edition',
      secondaryCtaLabel: 'Request Press / Review Copy',
    },
  ] as BookEntry[],
};

export const FEATURED_BOOK_SLUG = SITE_CONTENT.books[0].slug;

export function getBookBySlug(slug: string): BookEntry | undefined {
  return SITE_CONTENT.books.find((book) => book.slug === slug);
}
