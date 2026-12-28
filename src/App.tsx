import { useCallback, useEffect, useState } from 'react';
import {
  FEATURED_BOOK_SLUG,
  getBookBySlug,
  InquiryType,
  SITE_CONTENT,
} from './data/content';
import { Navbar, NavSection } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { LibraryView } from './components/LibraryView';
import { BookDetailView } from './components/BookDetailView';
import { InquiryModal } from './components/InquiryModal';
import { Footer } from './components/Footer';

type AppRoute =
  | { view: 'home' }
  | { view: 'library' }
  | { view: 'book'; slug: string };

function parseRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/books' || cleaned === '/library') {
    return { view: 'library' };
  }
  if (cleaned.startsWith('/books/')) {
    const slug = cleaned.slice('/books/'.length);
    if (getBookBySlug(slug)) {
      return { view: 'book', slug };
    }
    return { view: 'library' };
  }
  return { view: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRoute(window.location.pathname)
  );
  const [homeActiveSection, setHomeActiveSection] = useState<
    'biography' | 'speaking'
  >('biography');
  const [showStickyBar, setShowStickyBar] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<InquiryType>('Book Consultation');
  const [modalContext, setModalContext] = useState<string | undefined>(
    undefined
  );

  // Sync with browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Keep page <title> aligned with active view
  useEffect(() => {
    if (route.view === 'library') {
      document.title = 'The Library — Ifeanyi Enyia';
      return;
    }
    if (route.view === 'book') {
      const activeBook = getBookBySlug(route.slug);
      document.title = activeBook
        ? `${activeBook.title} — Ifeanyi Enyia`
        : 'The Library — Ifeanyi Enyia';
      return;
    }
    document.title = 'Ifeanyi Enyia — Official Website';
  }, [route]);

  // Track scroll position on Home view for active nav state & floating sticky bar
  useEffect(() => {
    if (route.view !== 'home') {
      setShowStickyBar(false);
      return;
    }

    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 520);

      const speakingEl = document.getElementById('speaking');
      if (speakingEl && window.scrollY + 220 >= speakingEl.offsetTop) {
        setHomeActiveSection('speaking');
      } else {
        setHomeActiveSection('biography');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [route.view]);

  const navigatePath = useCallback((path: string, nextRoute: AppRoute) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToHomeAnchor = useCallback(
    (anchorId: 'biography' | 'bluetide' | 'speaking') => {
      if (anchorId === 'speaking') {
        setHomeActiveSection('speaking');
      } else {
        setHomeActiveSection('biography');
      }

      const scrollNow = () => {
        if (anchorId === 'biography') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const element = document.getElementById(anchorId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (route.view !== 'home') {
        if (window.location.pathname !== '/') {
          window.history.pushState({}, '', '/');
        }
        setRoute({ view: 'home' });
        window.requestAnimationFrame(() => {
          window.setTimeout(scrollNow, 40);
        });
      } else {
        scrollNow();
      }
    },
    [route.view]
  );

  const handleNavNavigate = useCallback(
    (target: NavSection) => {
      if (target === 'books') {
        navigatePath('/books', { view: 'library' });
        return;
      }
      scrollToHomeAnchor(target);
    },
    [navigatePath, scrollToHomeAnchor]
  );

  const handleOpenBook = useCallback(
    (slug: string) => {
      const validBook = getBookBySlug(slug) ?? getBookBySlug(FEATURED_BOOK_SLUG);
      if (!validBook) return;
      navigatePath(`/books/${validBook.slug}`, {
        view: 'book',
        slug: validBook.slug,
      });
    },
    [navigatePath]
  );

  const handleOpenLibrary = useCallback(() => {
    navigatePath('/books', { view: 'library' });
  }, [navigatePath]);

  const handleOpenInquiry = useCallback(
    (type: InquiryType, context?: string) => {
      setModalType(type);
      setModalContext(context);
      setModalOpen(true);
    },
    []
  );

  const activeNavSection: NavSection =
    route.view === 'library' || route.view === 'book'
      ? 'books'
      : homeActiveSection;

  const activeBook =
    route.view === 'book'
      ? getBookBySlug(route.slug) ?? SITE_CONTENT.books[0]
      : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0E14] text-[#F8F9FA]">
      {/* Framed Header for Library & Book Detail Views */}
      {route.view !== 'home' && (
        <Navbar
          variant="framed"
          activeSection={activeNavSection}
          onNavigate={handleNavNavigate}
          onOpenInquiry={handleOpenInquiry}
        />
      )}

      {/* Compact Sticky Header appearing after scrolling past the sculpted Hero on Home */}
      {route.view === 'home' && showStickyBar && (
        <Navbar
          variant="sticky"
          activeSection={activeNavSection}
          onNavigate={handleNavNavigate}
          onOpenInquiry={handleOpenInquiry}
        />
      )}

      <main className="flex-1">
        {route.view === 'home' && (
          <HomeView
            activeSection={activeNavSection}
            onNavigate={handleNavNavigate}
            onOpenBook={handleOpenBook}
            onOpenLibrary={handleOpenLibrary}
            onScrollToSection={scrollToHomeAnchor}
            onOpenInquiry={handleOpenInquiry}
          />
        )}

        {route.view === 'library' && (
          <LibraryView
            onOpenBook={handleOpenBook}
            onOpenInquiry={handleOpenInquiry}
          />
        )}

        {route.view === 'book' && activeBook && (
          <BookDetailView
            book={activeBook}
            onBackToLibrary={handleOpenLibrary}
            onOpenBook={handleOpenBook}
            onOpenInquiry={handleOpenInquiry}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavNavigate}
        onOpenInquiry={handleOpenInquiry}
      />

      <InquiryModal
        isOpen={modalOpen}
        initialType={modalType}
        initialContext={modalContext}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
