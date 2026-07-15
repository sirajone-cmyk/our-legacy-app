# SIRAJONE EDUCATIONAL FRAMEWORK
## 09 Editorial Decisions Log

**Status:** Living Document — Update with each major decision  
**Version:** 1.0  
**Date Established:** June 2026

---

## PURPOSE

This log records every significant editorial decision made during the development of OUR LEGACY. It documents what was decided, why it was decided, what alternatives were considered, and what the consequences of the decision are.

This log exists because editorial decisions often do not appear in the code or the content — they are the "why behind the what." Without this log, a new contributor (or future version of this project) might reverse a carefully considered decision without knowing why it was made.

---

## FORMAT

Each entry follows this structure:
- **Decision ID** — sequential reference number
- **Date** — when the decision was made
- **Lesson(s) Affected** — which lesson(s) does this apply to
- **The Decision** — what was decided
- **Alternatives Considered** — what was rejected and why
- **Authority** — who made the decision
- **Consequences** — what this decision means for future work

---

## DECISIONS LOG

---

### ED-001 — The Series Begins with the Sīrah
**Date:** Project inception  
**Lesson(s) Affected:** All  
**The Decision:** OUR LEGACY begins with the Sīrah of the Prophet ﷺ (Volume I) and not with the Companions, Mothers of the Believers, or any other topic.  
**Alternatives Considered:** Begin with the Mothers of the Believers (Ummahāt al-Muʾminīn). Begin with a specific Companion (e.g., Abū Bakr). Begin with general Islamic history.  
**Authority:** Project founder  
**Consequences:** All systems — Companion framework, source hierarchy, writing standards — are calibrated for Sīrah content first. Future volumes will adapt these systems for other content types.

---

### ED-002 — The First Revelation Rule
**Date:** Early project development  
**Lesson(s) Affected:** All lessons preceding the First Revelation lesson (L1–L12)  
**Updated:** 7 July 2026 — lesson scope extended from L1–L10 to L1–L12 following architecture decision to dedicate L12 to the retreats to Cave Ḥirāʾ (taḥannuth) and reserve the First Revelation exclusively for L13.  
**The Decision:** The First Revelation (the encounter in Cave Ḥirāʾ, the descent of Jibrīl, the first five verses of Sūrat al-ʿAlaq) is never narrated in any lesson prior to L13 — the lesson specifically dedicated to that event.  
**What this means for L12:** Lesson 12 covers the years of taḥannuth, the true dreams (ruʾyā ṣāliḥah), and the Prophet's ﷺ love of seclusion. L12 must end before Jibrīl appears. The embrace, the command "Iqraʾ," and the first five verses belong to L13 only.  
**Alternatives Considered:** Reference the First Revelation as a "flash-forward" to create context in earlier lessons. Include the revelation scene as the climax of the Khadījah lesson (L10). Combine taḥannuth and the First Revelation into one lesson (Option B, rejected 7 July 2026).  
**Why Option B Was Rejected:** Combining the retreats and the revelation into one lesson compresses two distinct spiritual experiences — the seeker and the receiving — into a single lesson. The search itself is a lesson. The revelation itself is a lesson. Both deserve their own space.  
**Authority:** Project founder  
**Consequences:** Every lesson that approaches this event must end with anticipation. L12 closes on the threshold — the Prophet ﷺ in the cave, in Ramaḍān, alone. L13 opens with the moment of contact. The nextLessonPreview of L12 points toward the revelation without narrating it.

---

### ED-003 — Khadījah's Age: 40 Is the Primary Position
**Date:** L10 writing phase  
**Lesson(s) Affected:** L10  
**The Decision:** The lesson follows the dominant classical position that Khadījah was forty years old at the time of her marriage to the Prophet ﷺ. Alternative traditions (28, 25) are acknowledged but not adopted as the primary position.  
**Alternatives Considered:**
1. Present both positions equally (without preference).
2. Follow the alternative tradition of 25 or 28.
3. Avoid stating any age at all.  
**Why Rejected:** Option 1 creates false equivalence when one position is clearly dominant in classical scholarship. Option 2 contradicts the majority of scholars without a compelling reason. Option 3 is evasive and unsatisfying.  
**Why 40 was chosen:** Ibn Hishām's Sīrah — the earliest and most authoritative biographical source — gives the age as forty. The majority of classical scholars follow this. The alternative traditions are minority opinions without stronger evidence.  
**Authority:** Project founder, following classical scholarly consensus  
**Consequences:** Future updates to L10 must preserve this decision. If a new compelling scholarly case for a different age emerges, the decision log must be updated with that evidence.

---

### ED-004 — Companion CTA Placed on Reflection Page, Not Closing Page
**Date:** Phase 4 Companion fixes (estimated Task #146)  
**Lesson(s) Affected:** All lessons  
**The Decision:** The Lesson Companion CTA appears on the ReflectionPage — the penultimate page of each lesson — rather than on the ClosingPage.  
**Alternatives Considered:** Place the CTA on the ClosingPage (after the narrative conclusion and Duʿāʾ).  
**Why Rejected:** Testing revealed that placing the CTA at the Closing disrupted the emotional flow. The Closing page is meant to bring the lesson to a quiet, reflective end. Introducing an interactive CTA after the Duʿāʾ felt abrupt. The Reflection page is the natural moment to deepen engagement — it is where the discussion questions are, and the Companion extends that discussion.  
**Authority:** Project founder  
**Consequences:** EbookReader renders the Companion CTA on every ReflectionPage. The ClosingPage renders the Duʿāʾ and nextLessonPreview without any CTA. This must be preserved in future EbookReader updates.

---

### ED-005 — Progress Denominator Tracks Index of Last Page (Not Total Pages)
**Date:** L10 integration  
**Lesson(s) Affected:** All  
**The Decision:** The progress bar denominator is the index of the last page, not the total number of pages.  
**Current value:** `saved / 71` (not `saved / 72`) — because the last page is index 71.  
**Alternatives Considered:** Use total page count (72).  
**Why Rejected:** Using total count (72) would make 100% progress require reading a page with index 72 — which does not exist. Using the last index (71) makes 100% reachable at the last real page.  
**Authority:** Technical decision — project founder  
**Consequences:** Every time a new lesson is added, the denominator must be updated to match the new last page index (old denominator + 7 for a 4-segment lesson, + 6 for a 3-segment lesson).

---

### ED-006 — SW Cache Version Naming Convention
**Date:** Early deployment phase  
**Lesson(s) Affected:** All  
**The Decision:** The Service Worker CACHE_NAME follows the pattern `our-legacy-v{N}-lesson{M}` where N is the sequential version number and M is the lesson number.  
**Current:** `our-legacy-v12-lesson10`  
**History:**
- v1 through v11: Earlier versions through Lesson 9
- v12: Lesson 10  
**Alternatives Considered:** Date-based naming (e.g., `our-legacy-2026-06`). Content-hash-based naming.  
**Why Rejected:** Date-based naming is not meaningful after the fact. Content-hash naming would require computing the hash programmatically. Sequential + lesson naming makes it immediately clear what version is live without reading the content.  
**Authority:** Technical decision — project founder  
**Consequences:** Every deploy must increment N by 1. The deploy script automates this with a find-replace on the SW file before build.

---

### ED-007 — The Virtue Framework Is Non-Negotiable
**Date:** Project inception  
**Lesson(s) Affected:** All  
**The Decision:** Every segment of every lesson must be anchored to a specific, named Islamic virtue illustrated by the events of that segment. A segment without a clear virtue connection is not complete.  
**Alternatives Considered:** Virtue framework is recommended but optional (writers can omit it for segments where a virtue is hard to find).  
**Why Rejected:** The virtue framework is what makes OUR LEGACY educational rather than merely biographical. Without it, the series becomes a more elaborate way to learn the same facts already available in any Sīrah book. The virtue is what creates the bridge between history and the reader's life.  
**Authority:** Project founder  
**Consequences:** Every segment heading must include "Virtue: [Arabic name] — [English description]." The virtue selection is a deliberate editorial choice, not an afterthought. If a writer cannot identify a genuine virtue for a segment, the segment's scope and content must be revisited.

---

### ED-008 — Ḥadīth Number Verification Protocol (Bukhārī 3 vs. 3816 Error)
**Date:** L10 Companion drafting
**Lesson(s) Affected:** All
**The Decision:** After an error in which Bukhārī 3816 was initially cited as Bukhārī 3 in the L10 Memory Gem, a new verification protocol was established: every ḥadīth citation must be verified by reading back the full ḥadīth text and confirming it matches the cited number.
**The Error:** In an early draft, the L10 Memory Gem was cited as Bukhārī 3 (the First Revelation narration by ʿĀʾishah). This was corrected to Bukhārī 3816 at the time.
**Subsequent Correction (see ED-012):** The attribution to Bukhārī 3816 was itself later found to be incorrect. The wording "She believed in me when people disbelieved me..." is from Musnad Aḥmad, Ḥadīth 24864 — not from Ṣaḥīḥ al-Bukhārī at any number. This was discovered during the v0.9 source audit (29 June 2026). See ED-012 for full details. Bukhārī 3816 is a different narration entirely (ʿĀʾishah's account of the Prophet's continued remembrance of Khadījah, his sending portions to her friends, and her palace of Qaṣab).
**Consequences:** All future Companion drafts require explicit ḥadīth verification before finalisation — including verification of the actual text, not just the number. See Authentication Standards for the full protocol. The ED-008 → ED-012 sequence is a case study in layered errors: the first correction (3 → 3816) was incomplete because 3816 was itself wrong.

---

### ED-009 — Part 0 Divider Added Retroactively for L1 Companion Compatibility
**Date:** Companion backfill phase  
**Lesson(s) Affected:** L1  
**The Decision:** When the L1 Companion was created (the last of the backfill Companions), it required a PartDividerPage at the beginning of the lesson with `subtitle: "Part 0"` to allow the Companion lookup system to identify the lesson. This page was added retroactively.  
**Why Needed:** The Companion lookup system derives the lesson key from the subtitle of the most recently seen PartDividerPage. Without a PartDividerPage for L1, the system had no way to identify which Companion to display.  
**Impact:** Adding the Part 0 divider shifted all subsequent page indices by 1. The progress denominator was updated accordingly.  
**Consequences:** Every lesson must begin with a PartDividerPage with the correct subtitle. This is now structural — not optional.

---

### ED-010 — No Dialogue Fabrication Policy
**Date:** Writing Standards established  
**Lesson(s) Affected:** All  
**The Decision:** No lesson fabricates dialogue for any historical figure. Words attributed to any person must come from an authenticated source. Events can be narrated; conversations cannot be invented.  
**Alternatives Considered:** Allow "illustrative dialogue" in clearly fictional contexts (e.g., "he might have said..." or "imagine him saying...").  
**Why Rejected:** The series positions itself as grounded in authentic sources. Introducing invented dialogue — even flagged as illustrative — blurs the line between history and fiction. Families teaching children cannot easily distinguish "what he said" from "what he might have said." The risk of the invented dialogue being passed on as historical fact is too high.  
**Authority:** Project founder  
**Consequences:** Writers who are tempted to add dialogue to make a scene more vivid must instead find narration-based ways to convey the same information.

---

### ED-012 — Bukhārī 3816 Attribution Corrected to Musnad Aḥmad, Ḥadīth 24864 (Critical)
**Date:** 29 June 2026 (initial correction); refined with hadith number same session
**Lesson(s) Affected:** L10 (Memory Gem); SOURCE LIBRARY; COMPANION EXAMPLE; REFERENCES LIBRARY

**The Error:** The wording "She believed in me when people disbelieved me. She assisted me with her wealth when people deprived me. And Allah blessed me with children through her" was attributed to Ṣaḥīḥ al-Bukhārī, Ḥadīth 3816 across all framework documents and the live app Companion. This attribution is incorrect.

**The Correct Citation:**
- **Primary source (exact wording):** Musnad Aḥmad, Ḥadīth 24864 (vol. 6, pg. 118). Confirmed via hadithanswers.com, approved by Mawlana Muhammad Abasoomar and Mawlana Haroon Abasoomar.
- **Parallel source (same event, shorter wording):** Ṣaḥīḥ al-Bukhārī, Ḥadīth 3818 — ʿĀʾishah's remark and the Prophet's praise of Khadījah in a shorter form: "Indeed she was, indeed she was. I had my children with her." The extended tribute wording is NOT in any Bukhārī narration.
- **Additional parallel:** Al-Muʿjam al-Kabīr (al-Ṭabarānī), Ḥadīth 22, vol. 23.

**What Bukhārī 3816 actually contains:** A narration by ʿĀʾishah about the Prophet's frequent mention of Khadījah, sending portions of slaughtered sheep to her friends, and Allah commanding him to give her glad tidings of a palace of Qaṣab in Paradise. This is a separate narration about the Prophet's continued reverence for Khadījah — not a statement of the Prophet's tribute.

**The distinction (event vs. wording):**
The EVENT (ʿĀʾishah's jealousy; the Prophet defending and praising Khadījah) is authenticated in Ṣaḥīḥ al-Bukhārī.
The EXTENDED WORDING used as the Memory Gem is from Musnad Aḥmad, Ḥadīth 24864.
This distinction must be preserved in all citations.

**Recommended citation format for all OUR LEGACY documents:**
"Musnad Aḥmad, Ḥadīth 24864. See also: Ṣaḥīḥ al-Bukhārī, Ḥadīth 3818 (same event, shorter wording)."

**Alternatives Considered:** Retain the Bukhārī citation and argue it is "close enough." Rejected — the meaning being true does not make the source citation correct. A wrong attribution to the most trusted ḥadīth collection is more harmful than no citation.

**Authority:** Project founder, following source audit verified by hadithanswers.com.

**Files Corrected:**
- apps/web/src/data/lessonEnrichmentData.ts — memoryGem (added Hadith 24864), quickReview answer (added Bukhari 3818 cross-ref), references list (added Hadith 24864 and Bukhari 3818)
- 07 Research Archive/LESSON 10 RESEARCH ARCHIVE.md — Q7 section
- 08 References Library/SOURCE LIBRARY.md — T1-002 key passages section; T1-009 Musnad Ahmad entry (Hadith 24864 added)
- 09 Editorial Decisions/EDITORIAL DECISIONS LOG.md — ED-008 updated to cross-reference ED-012
- 17 Examples/COMPANION EXAMPLE L10.md — memoryGem example (Hadith 24864 added; Bukhari 3818 cross-reference added)
- 19 Version History/VERSION HISTORY.md — v0.9 status noted
- 05 Source Hierarchy/SOURCE HIERARCHY.md — Musnad Ahmad note updated
- 06 Authentication Standards/AUTHENTICATION STANDARDS.md — Bukhari 3 / 3816 section updated

**Consequences:** All future uses of this narration must cite Musnad Aḥmad, Ḥadīth 24864, with Bukhārī 3818 as the parallel cross-reference for the same event. Bukhārī 3816–3820 may be cited separately for the narrations about Khadījah's virtues they do contain. The framework status remains v0.9 pending corrective redeployment of the live app. The live app must be redeployed before the framework is frozen as v1.0.

**Principle stated:** "The meaning being true does not make the source correct." Source accuracy is non-negotiable even for the most beloved narrations. The ED-008 → ED-012 layered correction sequence also demonstrates: a partial correction can itself be wrong. The hadith number must be verified against the actual text, not just changed from one number to another.

---

### ED-011 — Lesson 10 Title Changed (Cosmetic — Commit Message vs. App)
**Date:** L10 deployment  
**The Decision:** The deploy script commit message used an earlier working title: "Khadijah: The First Believer." The actual lesson title deployed and live on the app is "Khadijah — A Home Prepared by Allah."  
**Status:** Cosmetic only. The commit message is a git artifact and does not affect any code, content, or live experience.  
**Consequences:** When reading the git log for L10, the commit message title will not match the live title. This is known and documented here. No correction needed.

---

### ED-013 — Ghost Chapter Removal: "Baḥīrā the Monk" (Critical)
**Date:** 4 July 2026  
**Lesson(s) Affected:** BookDetail.tsx — SIRAH_CHAPTERS array  
**SW Version:** v14-chapter-fix | **Git Commit:** 9d02143 | **Bundle:** index-Df5LRBgD.js

**The Problem:** A `ChapterEntry` for "Baḥīrā the Monk" existed in the `SIRAH_CHAPTERS` array in `BookDetail.tsx` as Chapter 9. This entry had no `pageIndex` property. The unlock logic `const isLocked = chapter.pageIndex === undefined` therefore evaluated `true` permanently — causing the "Soon" badge to appear on Chapter 9 on the Chapters page, even though no new lesson content was needed. The chapter was a premature stub added before any standalone Baḥīrā lesson was written.

**Root Cause Analysis:**
- Baḥīrā content is embedded within Lesson 8 (Journey to Shām), pages 50–56. Lesson 8's Memory Gem (Tirmidhī 3620) is the Baḥīrā narration itself.
- No standalone Baḥīrā lesson exists or is planned. The encounter is part of the Shām journey — not a separate chapter.
- "Part 9" in `readerContent.ts` = "Al-Amīn — The Trustworthy" (Ḥilf al-Fuḍūl) at `pageIndex: 57`. It is NOT Baḥīrā.
- The ghost entry was a stub added speculatively. It was never backed by content.

**The Decision:** Remove the ghost `ChapterEntry` entirely. Do not create new lesson content to "fill" it. Renumber the subsequent chapters to preserve sequential display.

**Alternatives Considered:**
1. Write a standalone Baḥīrā lesson to give the chapter a `pageIndex`. **Rejected** — the encounter is fully covered in L8. A separate lesson would duplicate content without educational gain.
2. Give the ghost entry the `pageIndex` of L8 (50) to make it point to the Shām lesson. **Rejected** — this would show two chapters pointing to the same page and confuse the chapter unlock system.
3. Add a `locked: true` flag to hide it differently. **Rejected** — no such flag exists in the type system; solving the symptom without fixing the root cause.

**What was changed:**
- `BookDetail.tsx`: Removed the 6-line ghost entry `{ number: 9, title: "Baḥīrā the Monk", description: "...", minutes: 8 }`
- `BookDetail.tsx`: Renumbered chapters 10→9, 11→10, 12→11, ..., 30→29 (21 display number changes total)
- `apps/web/public/sw.js`: Bumped from `our-legacy-v13-citation-fix` to `our-legacy-v14-chapter-fix`

**What was NOT changed:**
- `readerContent.ts` — no lesson content added or removed
- `lessonEnrichmentData.ts` — no Companion data changed
- All `pageIndex` values — unchanged (only display `number` field changed in BookDetail)
- Progress denominator — unchanged at 71

**Chapter renumbering impact (after fix):**
| New # | Title | pageIndex |
|-------|-------|-----------|
| 8 | The Journey to Shām | 50 |
| 9 | Ḥilf al-Fuḍūl — The Pact of the Virtuous | 57 |
| 10 | Marriage to Khadījah ؓ | 65 |
| 11 | Rebuilding of the Kaʿbah | (no pageIndex — not yet written) |

**Authority:** Project founder  
**Consequences:** The SIRAH_CHAPTERS array must never have a stub entry without a corresponding lesson in `readerContent.ts`. Before adding a new chapter entry, confirm the lesson content exists first. The Lesson Milestone Tracker (16 Checklists) reflects the correct chapter numbering post-ED-013.

---

### ED-014 — Lesson 11 Reader Review: Three Minor Wording Observations, Decision to Seal Without Correction
**Date:** 6 July 2026  
**Lesson(s) Affected:** L11 — The Rebuilding of the Kaʿbah  
**Type:** Reader experience review — post-deploy  
**SW Version at review:** `our-legacy-v15-lesson11` | Bundle `index-CHwaZm3u.js`

**Context:** After successful deployment and 25/25 live verification, a full reader experience review was conducted — reading all 7 pages (72–78) and the Companion as a first-time reader, not as a developer. The review found no flow problems, no repeated ideas, no abrupt transitions, and no comprehension gaps. Three minor wording observations were noted.

**Observation 1:** Segment 1, "The Craftsman From the Sea" — the word "craftsman" appears in two adjacent sentences: "A skilled craftsman from outside Arabia named Bāqūm... became the craftsman." Minor redundancy.

**Observation 2:** Segment 3, "The Cloth" — "to take hold of one of the corners or edges of the cloth" — "or edges" is imprecise; the cloth has four corners, one per tribal representative. The Companion's own quickReview correctly says "hold a corner."

**Observation 3:** Closing page, paragraph 2 — "carrying a knowledge that no one else knew he was carrying" — the word "carrying" appears twice within the same clause, audible on re-reading.

**Alternatives Considered:**
1. Correct all three observations before sealing (minor edits, no re-deploy required — the corrected source files would be in OneDrive only until the next full lesson deploy).
2. Seal without correction and record observations here for future maintenance pass.
3. Correct only Observation 3 (the most audible) and seal.

**Decision: Seal without correction (Option 2).**

**Why:** All three observations are below the threshold for a corrective deploy. None produce confusion, misattribution, or factual inaccuracy. None affect the reader's comprehension or emotional experience of the lesson — the post-deploy review independently confirmed that the lesson reads as a complete, publishable work. The corrections would be cosmetic prose polish, and the appropriate moment for cosmetic polish is a future maintenance pass covering multiple lessons simultaneously, not a single-lesson correction deploy.

**Authority:** Project founder  
**Consequences:** The three observations are logged here and in Section 17 of the L11 Research Archive. They are candidates for a future multi-lesson polish pass (not a dedicated deploy). No code change required before beginning L12.
