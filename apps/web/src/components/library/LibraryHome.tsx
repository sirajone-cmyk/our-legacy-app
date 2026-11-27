/**
 * LibraryHome — Premium Islamic library landing page.
 *
 * Hierarchy:
 *   Bismillah
 *   OUR LEGACY
 *   The Lives That Shaped History
 *   [Featured Book Hero — The Seal of the Prophets ﷺ]
 *   [Search]
 *   [Category pills]
 *   [Book grid]
 *   [Sadaqah note]
 */

import {
  Award,
  BookMarked,
  BookOpen,
  ChevronRight,
  HeartHandshake,
  Scale,
  ScrollText,
  Search,
  Shield,
  Users,
} from "lucide-react";
import { useMemo } from "react";
import {
  LIBRARY_BOOKS,
  SECTION_CATEGORIES,
  getSavedReaderPage,
  hasBookProgress,
  type BookEntry,
  type CategoryId,
} from "../../data/libraryData";
import { filterCatalogue, matchesCategory } from '../../lib/catalogueSearch';
import { BookCard } from "./BookCard";
import { getBookProgress, getSavedLessonLabel } from "../../lib/readingProgress";
import { useSurfaceMotion } from "../../lib/useSurfaceMotion";

// ── Icon map for categories ───────────────────────────────────────────────

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  HeartHandshake,
  Award,
  BookOpen,
  ScrollText,
  Scale,
  BookMarked,
  Shield,
  Users,
};

// ── Sub-components ────────────────────────────────────────────────────────


/** ─── Featured Book Hero ─────────────────────────────────────────────────
 *  Full-width dark-green card spotlighting The Seal of the Prophets ﷺ.
 *  Feels like a museum-quality announcement panel.
 */
function FeaturedHero({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="library-featured-wrap" aria-label="Featured Book">
      <button
        className="library-featured"
        onClick={onOpen}
        type="button"
        aria-label="Open The Seal of the Prophets — The Greatest Life Ever Lived"
      >
        {/* Leather grain */}
        <div className="library-featured-grain" aria-hidden="true" />

        {/* CSS corner brackets — scale correctly at any width */}
        <span className="lfc-tl" aria-hidden="true" />
        <span className="lfc-tr" aria-hidden="true" />
        <span className="lfc-bl" aria-hidden="true" />
        <span className="lfc-br" aria-hidden="true" />

        {/* Content */}
        <div className="library-featured-content">

          {/* Series kicker */}
          <p className="library-featured-kicker">
            <span aria-hidden="true">◆</span>
            Now Available &nbsp;·&nbsp; Sīrah Series
            <span aria-hidden="true">◆</span>
          </p>

          {/* Thin gold divider */}
          <div className="library-featured-thin-rule" aria-hidden="true" />

          {/* Title */}
          <h2 className="library-featured-title">
            The Seal of the Prophets&nbsp;ﷺ
          </h2>

          {/* Subtitle */}
          <p className="library-featured-subtitle">
            The Greatest Life Ever Lived
          </p>

          {/* Gold divider */}
          <div className="library-featured-divider" aria-hidden="true" />

          {/* Author */}
          <p className="library-featured-author">By Ustādh Hāshim</p>
          <p className="library-featured-org">SirajOne · Durban, South Africa</p>

          {/* CTA */}
          <div className="library-featured-cta" aria-hidden="true">
            Begin Reading
            <ChevronRight size={14} strokeWidth={2.5} />
          </div>
        </div>
      </button>
    </section>
  );
}

function ContinueReadingCard({
  book,
  onContinue,
}: {
  book: BookEntry;
  onContinue: () => void;
}) {
  const progress = getBookProgress(book.id);
  const savedPage = book.lessonKey ? getSavedReaderPage(book.lessonKey) : null;
  const lessonLabel = savedPage !== null && book.lessonKey ? getSavedLessonLabel(book.lessonKey, savedPage) : null;

  return (
    <section className="library-continue" aria-label="Continue Reading">
      <p className="library-section-label">Continue Reading</p>
      <button className="library-continue-card" onClick={onContinue} type="button">
        <div
          className="library-continue-cover"
          style={{ background: book.coverColor }}
          aria-hidden="true"
        >
          <BookOpen size={20} color="rgba(255,255,255,0.6)" />
        </div>
        <div className="library-continue-info">
          {book.seriesName && (
            <p className="library-continue-series">{book.seriesName}</p>
          )}
          <p className="library-continue-title">{book.title}</p>
          {lessonLabel && (
            <p className="library-continue-lesson">{lessonLabel}</p>
          )}
          <div className="library-continue-progress-track" aria-hidden="true">
            <div
              className="library-continue-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="library-continue-meta">{progress}% complete</p>
        </div>
        <ChevronRight size={20} className="library-continue-arrow" aria-hidden="true" />
      </button>
    </section>
  );
}

function CategoryPills({
  active,
  onSelect,
}: {
  active: CategoryId | "all";
  onSelect: (id: CategoryId | "all") => void;
}) {
  return (
    <nav className="library-categories" aria-label="Browse by category">
      <div className="library-categories-scroll">
        <button
          className={`library-cat-pill ${active === "all" ? "active" : ""}`}
          onClick={() => onSelect("all")}
          type="button"
          aria-pressed={active === "all"}
        >
          All
        </button>
        {SECTION_CATEGORIES.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.icon] ?? BookOpen;
          return (
            <button
              key={cat.id}
              className={`library-cat-pill ${active === cat.id ? "active" : ""}`}
              onClick={() => onSelect(cat.id)}
              type="button"
              aria-pressed={active === cat.id}
              style={active === cat.id ? { borderColor: cat.color, color: cat.color } : undefined}
            >
              <Icon size={13} aria-hidden="true" />
              {cat.chipLabel ?? cat.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function BooksGrid({
  books,
  onBookOpen,
}: {
  books: BookEntry[];
  onBookOpen: (book: BookEntry) => void;
}) {
  if (books.length === 0) {
    return (
      <div className="library-empty">
        <BookOpen size={40} aria-hidden="true" />
        <p>No books in this category yet.</p>
        <p className="library-empty-sub">More are being prepared — check back soon.</p>
      </div>
    );
  }

  return (
    <div className="library-grid" role="list">
      {books.map((book) => (
        <div key={book.id} role="listitem">
          <BookCard book={book} onClick={onBookOpen} />
        </div>
      ))}
    </div>
  );
}

function SadaqahNote({ onSupport }: { onSupport: () => void }) {
  return (
    <section className="library-sadaqah" aria-label="Support this project">
      <div className="library-rule" aria-hidden="true"><span /></div>
      <p className="library-sadaqah-arabic" dir="rtl" lang="ar">
        مَن دَلَّ عَلَى خَيرٍ فَلَهُ مِثلُ أَجرِ فَاعِلِهِ
      </p>
      <p className="library-sadaqah-translation">
        "Whoever guides someone to good will have a reward equal to the doer of that good."
      </p>
      <p className="library-sadaqah-ref">Sahih Muslim, 1893</p>
      <p className="library-sadaqah-desc">
        This library is a Sadaqah Jāriyah project. Every lesson shared, every family that reads,
        every student that learns — continues as a living charity.
      </p>
      <button className="library-sadaqah-btn" onClick={onSupport} type="button">
        <HeartHandshake size={16} aria-hidden="true" />
        Support This Work
      </button>
    </section>
  );
}

// ── LibraryHome ───────────────────────────────────────────────────────────

type LibraryHomeProps = {
  activeCategory: CategoryId | "all";
  onCategorySelect: (category: CategoryId | "all") => void;
  onWelcome: () => void;
  onBookOpen: (book: BookEntry) => void;
  onSearch: () => void;
  onSupport: () => void;
  /** Jump directly to reader at saved position (Continue Reading card) */
  onContinueReading: (book: BookEntry) => void;
};

export function LibraryHome({ activeCategory, onCategorySelect, onWelcome, onBookOpen, onSearch, onSupport, onContinueReading }: LibraryHomeProps) {
  const surfaceRef = useSurfaceMotion();

  // Sirah book for featured hero
  const sirahBook = useMemo(
    () => LIBRARY_BOOKS.find((b) => b.id === "sirah-prophet-001") ?? null,
    []
  );

  // Find the most recently started book for "Continue Reading"
  const continueBook = useMemo(() => {
    return LIBRARY_BOOKS.find(
      (b) => b.status === "available" && hasBookProgress(b.id)
    ) ?? null;
  }, []);

  // Filter books by selected category.
  // Sirah prophet entry is featured in the hero above — exclude from grid.
  const filteredBooks = useMemo(() => {
    const books = filterCatalogue(activeCategory);
    return activeCategory === "all" ? books.filter((b) => b.id !== "sirah-prophet-001") : books;
  }, [activeCategory]);

  // Active category label for section heading
  const activeCategoryLabel = useMemo(() => {
    if (activeCategory === "all") return "All Books";
    return SECTION_CATEGORIES.find((c) => c.id === activeCategory)?.label ?? "Books";
  }, [activeCategory]);

  return (
    <main className="library-home" id="main-content" ref={surfaceRef}>
      {/* Skip to content */}
      <a href="#library-books" className="skip-link">Skip to book list</a>

      {/* ARIA live region */}
      <div aria-live="polite" aria-atomic="true" className="sr-only" id="library-announce" />

      <header className="legacy-catalogue-header">
        <button type="button" onClick={onWelcome}>About Our Legacy</button>
        <h1>The Library</h1>
        <p>Explore the lives that shaped history.</p>
      </header>

      {/* Featured Book Hero */}
      {sirahBook && activeCategory === "all" && (
        <FeaturedHero onOpen={() => onBookOpen(sirahBook)} />
      )}

      {/* Search shortcut */}
      <div className="library-search-shortcut">
        <button
          className="library-search-btn"
          onClick={onSearch}
          type="button"
          aria-label="Search the library"
        >
          <Search size={16} aria-hidden="true" />
          <span>Search books, topics, companions…</span>
        </button>
      </div>

      {/* Continue Reading */}
      {continueBook && matchesCategory(continueBook, activeCategory) && (
        <ContinueReadingCard
          book={continueBook}
          onContinue={() => onContinueReading(continueBook)}
        />
      )}

      {/* Category pills */}
      <CategoryPills active={activeCategory} onSelect={onCategorySelect} />

      {/* Book grid */}
      <section
        id="library-books"
        className="library-books-section"
        aria-label={activeCategoryLabel}
      >
        <div className="library-books-header">
          <h2 className="library-section-heading">{activeCategoryLabel}</h2>
          <p className="library-books-count">{filteredBooks.length} {filteredBooks.length === 1 ? "biography" : "biographies"}</p>
        </div>
        <BooksGrid books={filteredBooks} onBookOpen={onBookOpen} />
      </section>

      {/* Sadaqah note */}
      <SadaqahNote onSupport={onSupport} />

      {/* Footer */}
      <footer className="library-footer">
        <p>© 2026 OUR LEGACY · SirajOne · All rights reserved</p>
        <p>Durban, KwaZulu-Natal, South Africa</p>
      </footer>
      </main>
  );
}
