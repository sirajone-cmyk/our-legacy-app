import { test } from "node:test";
import assert from "node:assert/strict";
import { viewFromUrl, pathForView } from "../apps/web/src/lib/navigation";
import { LIBRARY_BOOKS } from "../apps/web/src/data/libraryData";

const read = (path: string) => viewFromUrl(new URL(path, "https://example.test"));

test("root and existing book-list fragment remain usable", () => {
  assert.equal(read("/?utm_source=review").screen, "welcome");
  assert.equal(read("/#main-content").screen, "welcome");
  assert.equal(read("/#library-books").screen, "library");
});
test("catalogue query restores a valid category and rejects unknown filters", () => {
  assert.deepEqual(read("/library?category=great_women"), { screen: "library", category: "great_women" });
  assert.deepEqual(read("/library?category=unknown"), { screen: "library", category: "all" });
});
test("book routes identify the requested catalogue entry", () => {
  const book = LIBRARY_BOOKS.find(b => b.id === "sirah-prophet-001")!;
  assert.equal(pathForView({ screen: "book-detail", book }), "/book-detail/sirah-prophet-001");
  assert.deepEqual(read("/book-detail/sirah-prophet-001"), { screen: "book-detail", book });
});
test("reader and companion links validate lesson identifiers", () => {
  assert.deepEqual(read("/reader"), { screen: "reader", lessonId: "sirah_journey" });
  assert.deepEqual(read("/reader/sirah_journey"), { screen: "reader", lessonId: "sirah_journey" });
  assert.deepEqual(read("/lesson-guide/sirah_journey/0"), { screen: "lesson-guide", lessonId: "sirah_journey", partNumber: 0 });
  assert.equal(read("/reader/unknown").screen, "not-found");
  assert.equal(read("/lesson-guide/sirah_journey/-1").screen, "not-found");
  assert.equal(read("/lesson-guide/sirah_journey/NaN").screen, "not-found");
});
test("family, support, and sources links round-trip", () => {
  for (const screen of ["family", "support", "sources"] as const) {
    assert.deepEqual(read(pathForView({ screen })), { screen });
  }
});
test("unknown paths and malformed encodings provide a recovery screen", () => {
  for (const path of ["/unknown", "/book-detail/missing", "/family/extra", "/welcome/extra", "/%E0%A4%A"]) {
    assert.equal(read(path).screen, "not-found", path);
  }
});


test("mission and Madrasa routes stay separate and legacy support remains Madrasa", () => {
 for (const screen of ["contribution", "support-madrasa", "support"] as const) {
  assert.deepEqual(read(`/${screen}`), { screen });
  assert.equal(pathForView({ screen }), `/${screen}`);
 }
 assert.equal(read("/contribution/invalid").screen, "not-found");
 assert.equal(read("/support-madrasa/invalid").screen, "not-found");
});


test("contribution cause and banking direct links preserve their view", () => {
 for(const causeId of ["our-legacy", "sponsor-student", "build-masjid", "borehole-water", "food-poor"]){
  for(const stage of ["detail", "banking"]){assert.deepEqual(read(`/contribution?cause=${causeId}&stage=${stage}`),{screen:"contribution",causeId,stage});}
 }
 assert.deepEqual(read("/contribution?cause=our-legacy"),{screen:"contribution",causeId:"our-legacy",stage:"detail"});
 for(const url of ["/contribution?cause=unknown", "/contribution?stage=banking", "/contribution?cause=our-legacy&stage=unknown"]){assert.equal(read(url).screen,"not-found");}
});
