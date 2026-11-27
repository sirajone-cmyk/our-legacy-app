import { test } from "node:test";
import assert from "node:assert/strict";
import { getBookProgress, getSavedLessonLabel } from "../apps/web/src/lib/readingProgress";
import { getReaderLessonById } from "../apps/web/src/data/readerContent";

const memory = new Map<string, string>();
Object.defineProperty(globalThis, "localStorage", { value: {
  getItem: (key: string) => memory.get(key) ?? null,
  setItem: (key: string, value: string) => memory.set(key, value),
} });
const lesson = getReaderLessonById("sirah_journey")!;

test("catalogue progress uses the reader's actual page count and same visible-page formula", () => {
  const key = "our_legacy_reader_page:sirah_journey";
  memory.delete(key);
  assert.equal(getBookProgress("sirah-prophet-001"), 0);
  for (const index of [0, 1, 7, lesson.pages.length - 1]) {
    memory.set(key, String(index));
    assert.equal(getBookProgress("sirah-prophet-001"), Math.round((index + 1) / lesson.pages.length * 100));
  }
  memory.set(key, String(lesson.pages.length + 20));
  assert.equal(getBookProgress("sirah-prophet-001"), 100);
  memory.set(key, "bad-value");
  assert.equal(getBookProgress("sirah-prophet-001"), 0);
});
test("saved lesson labels follow real part boundaries, including the final lesson", () => {
  lesson.pages.forEach((page, index) => {
    if (page.kind === "part-divider") assert.equal(getSavedLessonLabel(lesson.id, index), page.title);
  });
  assert.equal(getSavedLessonLabel("missing", 0), null);
  assert.equal(getSavedLessonLabel(lesson.id, NaN), null);
});
