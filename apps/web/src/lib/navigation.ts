import { useCallback, useEffect, useRef, useState } from "react";
import type { CauseId } from "../components/ContributionPage";
import { LIBRARY_BOOKS, LIBRARY_CATEGORIES, type BookEntry, type CategoryId } from "../data/libraryData";

export type AppView =
  | { screen: "splash" }
  | { screen: "welcome" }
  | { screen: "library"; category?: CategoryId | "all" }
  | { screen: "book-detail"; book: BookEntry }
  | { screen: "reader"; lessonId: string }
  | { screen: "lesson-guide"; lessonId: string; partNumber: number }
  | { screen: "family" }
  | { screen: "support" }
  | { screen: "contribution"; causeId?: CauseId; stage?: "detail" | "banking" }
  | { screen: "support-madrasa" }
  | { screen: "sources" }
  | { screen: "not-found" };

export function viewFromUrl(url: URL): AppView {
  let parts: string[];
  try { parts = url.pathname.split("/").filter(Boolean).map(decodeURIComponent); }
  catch { return { screen: "not-found" }; }
  const [screen, id, part] = parts;
  if (!screen || (screen === "welcome" && parts.length === 1)) {
    // Preserve the original root-page book-list fragment.
    return url.hash === "#library-books" ? { screen: "library" } : { screen: "welcome" };
  }
  if (screen === "library" && parts.length === 1) {
    const category = url.searchParams.get("category");
    return { screen, category: LIBRARY_CATEGORIES.some(c => c.id === category) ? category as CategoryId : "all" };
  }
  if (screen === "contribution" && parts.length === 1) {
    const causeId = url.searchParams.get("cause");
    const stage = url.searchParams.get("stage");
    if (!causeId && !stage) return { screen: "contribution" };
    const known = ["our-legacy", "sponsor-student", "build-masjid", "borehole-water", "food-poor"].includes(causeId ?? "");
    if (!known || (stage && stage !== "detail" && stage !== "banking")) return { screen: "not-found" };
    return { screen: "contribution", causeId: causeId as CauseId, stage: stage === "banking" ? "banking" : "detail" };
  }
  if (["family", "support", "sources", "support-madrasa"].includes(screen) && parts.length === 1) {
    return { screen: screen as "family" | "support" | "sources" | "contribution" | "support-madrasa" };
  }
  if (screen === "book-detail" && parts.length === 2) {
    const book = LIBRARY_BOOKS.find(b => b.id === id);
    if (book) return { screen, book };
  }
  const lessonId = id ?? LIBRARY_BOOKS.find(b => b.id === "sirah-prophet-001")?.lessonKey;
  const knownLesson = lessonId && LIBRARY_BOOKS.some(b => b.lessonKey === lessonId && b.status === "available");
  if (screen === "reader" && parts.length <= 2 && knownLesson) return { screen, lessonId };
  if (screen === "lesson-guide" && parts.length === 3 && knownLesson && /^\d+$/.test(part ?? "")) {
    return { screen, lessonId, partNumber: Number(part) };
  }
  return { screen: "not-found" };
}

export function pathForView(view: AppView): string {
  switch (view.screen) {
    case "splash": case "welcome": return "/";
    case "book-detail": return `/book-detail/${encodeURIComponent(view.book.id)}`;
    case "reader": return `/reader/${encodeURIComponent(view.lessonId)}`;
    case "lesson-guide": return `/lesson-guide/${encodeURIComponent(view.lessonId)}/${view.partNumber}`;
    case "contribution": return "/contribution";
    case "not-found": return "/not-found";
    default: return `/${view.screen}`;
  }
}

/** Screen history without a router dependency or changes to educational data. */
export function useAppNavigation() {
  const [view, updateView] = useState<AppView>(() => {
    const url = new URL(window.location.href);
    return url.pathname === "/" && !url.hash ? { screen: "splash" } : viewFromUrl(url);
  });
  const current = useRef(view);
  const depth = useRef(Number.isSafeInteger(window.history.state?.ourLegacyDepth) ? Math.max(0, window.history.state.ourLegacyDepth) : 0);

  useEffect(() => {
    const onPopState = () => {
      const next = viewFromUrl(new URL(window.location.href));
      current.current = next;
      depth.current = Number.isSafeInteger(window.history.state?.ourLegacyDepth) ? Math.max(0, window.history.state.ourLegacyDepth) : 0;
      updateView(next);
    };
    window.history.replaceState({ ...window.history.state, ourLegacyDepth: depth.current }, "");
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((next: AppView, options?: { replace?: boolean }) => {
    const url = new URL(window.location.href);
    url.pathname = pathForView(next);
    url.hash = "";
    url.searchParams.delete("category");
    url.searchParams.delete("cause");
    url.searchParams.delete("stage");
    if (next.screen === "contribution" && next.causeId) {
      url.searchParams.set("cause", next.causeId);
      url.searchParams.set("stage", next.stage ?? "detail");
    }
    if (next.screen === "library" && next.category && next.category !== "all") {
      url.searchParams.set("category", next.category);
    }
    if (current.current.screen === "splash" || options?.replace) {
      window.history.replaceState({ ...window.history.state, ourLegacyDepth: depth.current }, "", url);
    } else if (url.href !== window.location.href) {
      depth.current += 1;
      window.history.pushState({ ourLegacyDepth: depth.current }, "", url);
    }
    current.current = next;
    updateView(next);
    window.scrollTo(0, 0);
  }, []);

  const goBack = useCallback((fallback: AppView) => {
    if (depth.current > 0) window.history.back();
    else navigate(fallback, { replace: true });
  }, [navigate]);

  return [view, navigate, goBack] as const;
}
