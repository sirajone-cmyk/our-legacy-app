import { getBookById, getBookProgress as getLegacyBookProgress, getSavedReaderPage } from "../data/libraryData";
import { getReaderLessonById } from "../data/readerContent";

/** Match the reader's visible page-based percentage without hard-coded lesson lengths. */
export function getBookProgress(bookId: string): number {
  const book = getBookById(bookId);
  const lesson = book?.lessonKey ? getReaderLessonById(book.lessonKey) : undefined;
  if (!book?.lessonKey || !lesson?.pages.length) return getLegacyBookProgress(bookId);
  const saved = getSavedReaderPage(book.lessonKey);
  if (saved === null || !Number.isFinite(saved)) return 0;
  const index = Math.max(0, Math.min(saved, lesson.pages.length - 1));
  return Math.round(((index + 1) / lesson.pages.length) * 100);
}

export function getSavedLessonLabel(lessonKey: string, pageIndex: number): string | null {
  const pages = getReaderLessonById(lessonKey)?.pages;
  if (!pages || !Number.isFinite(pageIndex)) return null;
  for (let index = Math.min(Math.max(0, Math.floor(pageIndex)), pages.length - 1); index >= 0; index--) {
    const page = pages[index];
    if (page?.kind === "part-divider") return page.title;
    if (page?.kind === "cover") return page.lessonTitle;
  }
  return null;
}
