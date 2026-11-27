/**
 * OUR LEGACY — App Router
 */

import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { trackPageView } from "./lib/analytics";
import { AppShell, MoreMenu } from "./components/AppShell";


import { LibraryWelcome } from "./components/library/LibraryWelcome";
import { BrandMark } from "./components/BrandMark";
import { ScreenBoundary, ScreenLoading } from "./components/ScreenBoundary";
import { SearchModal } from "./components/search/SearchModal";

import { SourcesPage, SupportPage } from "./components/HomePage";
import type { ChapterEntry } from "./components/library/BookDetail";
import type { AppRoute } from "./components/AppShell";
import type { BookEntry, CategoryId } from "./data/libraryData";

import { LIBRARY_BOOKS } from "./data/libraryData";
import { useAppNavigation } from "./lib/navigation";

const LibraryHome = lazy(() => import("./components/library/LibraryHome").then(module => ({ default: module.LibraryHome })));
const BookDetail = lazy(() => import("./components/library/BookDetail").then(module => ({ default: module.BookDetail })));
const FamilyMode = lazy(() => import("./components/family/FamilyMode"));
const ReaderScreen = lazy(() => import("./components/ReaderScreen"));
const GuideScreen = lazy(() => import("./components/GuideScreen"));
const ContributionPage = lazy(() => import("./components/ContributionPage").then(module => ({ default: module.ContributionPage })));

function getFeaturedLessonKey() {
  return LIBRARY_BOOKS.find(book => book.id === "sirah-prophet-001" && book.status === "available")?.lessonKey;
}

/** Find the BookEntry whose lessonKey matches the reader's lessonId. */
function getBookByLessonKey(lessonKey: string): BookEntry | undefined {
  return LIBRARY_BOOKS.find((b) => b.lessonKey === lessonKey);
}

function SplashScreen({ exiting }: { exiting: boolean }) {
  return (
    <div
      className={`splash-screen${exiting ? " splash-exiting" : ""}`}
      role="status"
      aria-label="Our Legacy — Loading"
    >
      {/* Body: mark + title grouped and centred together */}
      <div className="splash-body">
        {/* Geometric mark */}
        <div className="splash-mark" aria-hidden="true">
          <BrandMark />
        </div>

        {/* Text */}
        <div className="splash-text">
          <h1 className="splash-title">OUR LEGACY</h1>
          <div className="splash-rule" aria-hidden="true" />
          <p className="splash-subtitle">The Lives That Shaped History</p>
          <p className="splash-presenter">Presented by Ustādh Hāshim · SirajOne</p>
        </div>
      </div>

      {/* Loader dots */}
      <div className="splash-loader" aria-hidden="true">
        <span /><span /><span />
      </div>
    </div>
  );
}

function AppScreens() {
  const [view, setView, goBack] = useAppNavigation();
  const [splashExiting, setSplashExiting] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchCategory = view.screen === "library" ? view.category ?? "all" : "all";
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<AppRoute>("library");

  useEffect(() => {
    if (view.screen !== "splash") return;
    // Keep branding brief; the application does not wait on decorative animation.
    const exitTimer  = window.setTimeout(() => setSplashExiting(true), 650);
    const leaveTimer = window.setTimeout(() => setView({ screen: "welcome" }), 950);
    return () => { window.clearTimeout(exitTimer); window.clearTimeout(leaveTimer); };
  }, [view.screen, setView]);

  useEffect(() => {
    setSearchOpen(false);
    setMoreOpen(false);
    setActiveNav(view.screen === "reader" || view.screen === "lesson-guide" ? "reader"
      : view.screen === "family" ? "family"
      : view.screen === "support" || view.screen === "support-madrasa" || view.screen === "contribution" || view.screen === "sources" ? "more" : "library");
  }, [view]);

  // Track a virtual page view on every screen change (SPA analytics)
  useEffect(() => {
    if (view.screen === "splash") return;
    const bookTitle = view.screen === "book-detail" && "book" in view ? view.book.title : "";
    const pageTitle =
      view.screen === "welcome"      ? "OUR LEGACY - The Lives That Shaped History" :
      view.screen === "library"      ? "OUR LEGACY - Library"          :
      view.screen === "book-detail"  ? "Book - " + bookTitle            :
      view.screen === "reader"       ? "OUR LEGACY - Reader"            :
      view.screen === "lesson-guide" ? "OUR LEGACY - Lesson Companion"  :
      view.screen === "family"       ? "OUR LEGACY - Family Mode"       :
      view.screen === "contribution" ? "OUR LEGACY - Support Our Mission" :
      view.screen === "support-madrasa" ? "OUR LEGACY - Support the Madrasa" :
      view.screen === "support"      ? "OUR LEGACY - Support the Madrasa"           :
      view.screen === "sources"      ? "OUR LEGACY - Sources"           :
      "OUR LEGACY";
    trackPageView("/" + view.screen, pageTitle);
  }, [view]);

  const openFeaturedReading = useCallback(() => {
    const lessonId = getFeaturedLessonKey();
    if (lessonId) { setView({ screen: "reader", lessonId }); setActiveNav("reader"); }
  }, [setView]);

  const handleNavSelect = useCallback((route: AppRoute) => {
    if (route === "search") { setSearchOpen(true); return; }
    if (route === "more") { setMoreOpen(true); return; }
    if (route === "family") { setView({ screen: "family" }); setActiveNav("family"); return; }
    if (route === "library") { setView({ screen: "library" }); setActiveNav("library"); return; }
    if (route === "reader") {
      openFeaturedReading();
      return;
    }
  }, []);

  const handleBookOpen = useCallback((book: BookEntry) => {
    setView({ screen: "book-detail", book });
    setActiveNav("library");
    window.scrollTo(0, 0);
  }, []);

  const handleChapterOpen = useCallback(async (chapter: ChapterEntry, book: BookEntry) => {
    // Only open the reader if this book has a specific lessonKey with actual content
    if (chapter.pageIndex !== undefined && book.lessonKey) {
      const { getReaderLessonById } = await import("./data/readerContent");
      const lesson = getReaderLessonById(book.lessonKey);
      if (lesson?.pages[chapter.pageIndex]) {
        localStorage.setItem(`our_legacy_reader_page:${book.lessonKey}`, String(chapter.pageIndex));
        setView({ screen: "reader", lessonId: book.lessonKey });
        setActiveNav("reader");
        return;
      }
    }
    // No valid reader content — stay on book detail (chapter card is disabled when pageIndex undefined)
    // This prevents accidentally showing another book's reader content
  }, []);

  const handleContinueReading = useCallback(async (book: BookEntry) => {
    // Navigate directly to reader — EbookReader reads saved page from localStorage on init
    if (book.lessonKey) {
      const { getReaderLessonById } = await import("./data/readerContent");
      const lesson = getReaderLessonById(book.lessonKey);
      if (lesson) {
        setView({ screen: "reader", lessonId: book.lessonKey });
        setActiveNav("reader");
        return;
      }
    }
    // Fallback: open book detail
    setView({ screen: "book-detail", book });
    setActiveNav("library");
    window.scrollTo(0, 0);
  }, []);

  const handleSearchBookOpen = useCallback((book: BookEntry) => {
    setSearchOpen(false);
    setView({ screen: "book-detail", book });
    setActiveNav("library");
    window.scrollTo(0, 0);
  }, []);

  const handleCategorySelect = useCallback((id: CategoryId | "all") => {
    setSearchOpen(false);
    setView({ screen: "library", category: id });
    setActiveNav("library");
  }, []);

  const handleMoreNav = useCallback((route: AppRoute) => {
    setMoreOpen(false);
    if (route === "support" || route === "contribution") setView({ screen: "contribution" });
    else if (route === "support-madrasa") setView({ screen: "support-madrasa" });
    else if (route === "sources") setView({ screen: "sources" });
    else if (route === "family") { setView({ screen: "family" }); setActiveNav("family"); }
  }, []);

  if (view.screen === "splash") return <SplashScreen exiting={splashExiting} />;

  const overlays = <>
    <SearchModal activeCategory={searchCategory} isOpen={searchOpen} onClose={() => setSearchOpen(false)} onBookOpen={handleSearchBookOpen} onCategorySelect={handleCategorySelect} />
    <MoreMenu isOpen={moreOpen} onClose={() => setMoreOpen(false)} onNavigate={handleMoreNav} />
  </>;

  if (view.screen === "not-found") return (
    <AppShell currentRoute="library" onNavigate={handleNavSelect}>
      <main className="legacy-catalogue-header"><h1>Page not found</h1><p>This link does not identify an available screen or book.</p>
        <button type="button" onClick={() => setView({ screen: "library" })}>Open the library</button>
      </main>{overlays}
    </AppShell>
  );

  if (view.screen === "reader") {
    return (
      <ReaderScreen
        lessonId={view.lessonId}
        onBack={() => {
          const book = getBookByLessonKey(view.lessonId);
          if (book) {
            setView({ screen: "book-detail", book });
            setActiveNav("library");
          } else {
            setView({ screen: "library" });
            setActiveNav("library");
          }
        }}
        onViewGuide={(partNumber) => {
          setView({ screen: "lesson-guide", lessonId: view.lessonId, partNumber });
        }}
        onComplete={() => {
          localStorage.setItem(`our_legacy_completed:${view.lessonId}`, "true");
        }}
      />
    );
  }

  if (view.screen === "lesson-guide") {
    return <GuideScreen lessonId={view.lessonId} partNumber={view.partNumber}
      onBack={() => setView({ screen: "reader", lessonId: view.lessonId })} />;
  }

  if (view.screen === "contribution") {
    return (
      <AppShell currentRoute="more" onNavigate={handleNavSelect}>
        <ContributionPage
          causeId={view.causeId} stage={view.stage}
          onViewChange={(causeId, stage) => setView({ screen: "contribution", causeId, stage })}
          onStepBack={(causeId, stage) => goBack({ screen: "contribution", causeId, stage })}
          onBack={() => goBack({ screen: "library" })}
        />
        {overlays}
      </AppShell>
    );
  }

  // Preserve existing /support URLs as Madrasa support.
  if (view.screen === "support" || view.screen === "support-madrasa") {
    return (
      <AppShell currentRoute="more" onNavigate={handleNavSelect}>
        <SupportPage
          onBeginReading={openFeaturedReading}
          onSources={() => setView({ screen: "sources" })}
        />
        {overlays}
      </AppShell>
    );
  }

  if (view.screen === "sources") {
    return (
      <AppShell currentRoute="more" onNavigate={handleNavSelect}>
        <SourcesPage
          onBeginReading={openFeaturedReading}
          onSupport={() => setView({ screen: "contribution" })}
        />
        {overlays}
      </AppShell>
    );
  }

  if (view.screen === "family") {
    return (
      <AppShell currentRoute="family" onNavigate={handleNavSelect}>
        <FamilyMode onOpenReader={(lessonId, index) => { localStorage.setItem(`our_legacy_reader_page:${lessonId}`, String(index)); setView({ screen: "reader", lessonId }); }} />
        <SearchModal activeCategory={searchCategory} isOpen={searchOpen} onClose={() => setSearchOpen(false)} onBookOpen={handleSearchBookOpen} onCategorySelect={handleCategorySelect} />
        <MoreMenu isOpen={moreOpen} onClose={() => setMoreOpen(false)} onNavigate={handleMoreNav} />
      </AppShell>

    );
  }

  if (view.screen === "book-detail") {
    const { book } = view;
    return (
      <AppShell currentRoute={activeNav} onNavigate={handleNavSelect}>
        <BookDetail
          book={book}
          onBack={() => { setView({ screen: "library" }); setActiveNav("library"); }}
          onOpenChapter={(chapter) => handleChapterOpen(chapter, book)}
          onOpenMap={(_mapId) => { /* Future: open IslamicMap panel */ }}

        />
        <SearchModal activeCategory={searchCategory} isOpen={searchOpen} onClose={() => setSearchOpen(false)} onBookOpen={handleSearchBookOpen} onCategorySelect={handleCategorySelect} />
        <MoreMenu isOpen={moreOpen} onClose={() => setMoreOpen(false)} onNavigate={handleMoreNav} />
      </AppShell>
    );
  }

  return (
    <AppShell currentRoute={activeNav} onNavigate={handleNavSelect}>
      {view.screen === "welcome" ? (
        <LibraryWelcome onBrowse={() => { setView({ screen: "library" }); window.scrollTo(0, 0); }} onSupport={() => setView({ screen: "contribution" })} />
      ) : (
        <LibraryHome activeCategory={view.screen === "library" ? view.category ?? "all" : "all"} onCategorySelect={handleCategorySelect} onWelcome={() => { setView({ screen: "welcome" }); window.scrollTo(0, 0); }} onBookOpen={handleBookOpen} onSearch={() => setSearchOpen(true)} onSupport={() => setView({ screen: "contribution" })} onContinueReading={handleContinueReading} />
      )}
      <SearchModal activeCategory={searchCategory} isOpen={searchOpen} onClose={() => setSearchOpen(false)} onBookOpen={handleSearchBookOpen} onCategorySelect={handleCategorySelect} />
      <MoreMenu isOpen={moreOpen} onClose={() => setMoreOpen(false)} onNavigate={handleMoreNav} />
    </AppShell>
  );
}

export function App() {
  return <ScreenBoundary><Suspense fallback={<ScreenLoading />}><AppScreens /></Suspense></ScreenBoundary>;
}
