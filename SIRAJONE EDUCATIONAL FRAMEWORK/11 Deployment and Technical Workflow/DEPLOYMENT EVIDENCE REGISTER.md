# SIRAJONE EDUCATIONAL FRAMEWORK
## 11 Deployment and Technical Workflow — Deployment Evidence Register

**Status:** Living Document — Update after every deploy  
**Version:** 1.1  
**Date Established:** 4 July 2026  
**See also:** DEPLOYMENT WORKFLOW.md (same folder) for the deploy procedure  
**See also:** 13 — RELEASE HISTORY for content-focused release notes  

---

## PURPOSE

This register is the permanent, tamper-proof record of every production deploy to sirajone-786.web.app. It records technical facts only — not content decisions (see RELEASE HISTORY) or editorial decisions (see EDITORIAL DECISIONS LOG).

Each entry contains:
- SW cache name (the primary version identifier)
- Git commit hash and message
- Bundle hash (from Vite build output)
- Bundle size
- What triggered the deploy
- Verification result (pass/fail)
- Date

---

## DEPLOY LOG

---

### v1 through v10 — Historical (Early Development)

**Status:** Historical — detailed technical records not preserved  
**Period:** Project inception through mid-2026  
**Lessons deployed:** L1 through L7 (incrementally)  
**Notes:** These deploys established the core app architecture. Detailed git commits exist in the git history at `https://github.com/sirajone-cmyk/our-legacy-app`. Bundle hashes and exact SW versions for these deploys were not formally logged; refer to git history for reconstruction.

---

### v11-lesson9 — Lesson 9 (Ḥilf al-Fuḍūl)

**SW Cache Name:** `our-legacy-v11-lesson9`  
**Bundle Hash:** `index-BjO4qZjI.js`  
**Bundle Size:** 737 KB (approximate)  
**Git Commit:** Not recorded (see git log)  
**Date:** June 2026  
**Trigger:** New lesson — Lesson 9 (Ḥilf al-Fuḍūl / Al-Amīn)  
**What was deployed:**
- New PartDividerPage (Part 9, pageIndex 57) + lesson pages in readerContent.ts
- BookDetail.tsx: Chapter 10 (Ḥilf al-Fuḍūl) unlocked with pageIndex: 57
- lessonEnrichmentData.ts: sirah_journey:9 Companion added
- libraryData.ts: progress denominator updated to 63 (was later corrected to 64 — see L10 deploy)
- sw.js: bumped to v11  

**Verification Result:** PASSED — Live verified on sirajone-786.web.app  
**Notes:** This was the last lesson before the CompletionPage (then at index 64).

---

### v12-lesson10 — Lesson 10 (Khadījah)

**SW Cache Name:** `our-legacy-v12-lesson10`  
**Bundle Hash:** `index-Ba11uaJw.js`  
**Bundle Size:** 777,812 bytes  
**Git Commit:** `feat: Lesson 10 - Khadijah: The First Believer + L10 Companion + Chapter 11 unlock + SW v12`  
*(Note: commit title used old working title "The First Believer" — cosmetic only, see ED-011)*  
**Date:** June 2026  
**Trigger:** New lesson — Lesson 10 (Khadījah — A Home Prepared by Allāh)  
**What was deployed:**
- New PartDividerPage (Part 10, pageIndex 65) + 4 segments + Reflection + Closing in readerContent.ts
- BookDetail.tsx: Chapter 11 (Marriage to Khadījah) unlocked with pageIndex: 65
- lessonEnrichmentData.ts: sirah_journey:10 Companion added
- libraryData.ts: progress denominator updated to 71
- sw.js: bumped from v11 to v12  

**Verification Result:** PASSED (12 items verified) — L10 declared editorially complete  
**Issues Encountered:**
1. First deploy produced stale bundle (old L9 bundle served). Root cause: OneDrive sync timing. Fixed by running script a second time.
2. SW cache split: one browser tab retained stale `/` entry in v12 cache. Fixed via manual JS cache correction (not a code change).

---

### v13-citation-fix — ED-012 Corrective Deploy

**SW Cache Name:** `our-legacy-v13-citation-fix`  
**Bundle Hash:** `index-ZYobQEZ4.js`  
**Bundle Size:** 778,279 bytes (approx.)  
**Git Commit:** `191b7f8` — `fix(citation): ED-012 corrective deploy -- L10 Memory Gem corrected to Musnad Ahmad 24864`  
**Full commit range:** `5cc1661..191b7f8 main -> main`  
**Deploy Script:** `ed012-citation-fix-deploy.ps1` (at C:\Dev\SirajOne\OUR_LEGACY_APP)  
**Date:** 4 July 2026  
**Trigger:** Critical citation error — ED-012  

**What was deployed:**
- lessonEnrichmentData.ts: L10 Memory Gem source corrected from "Ṣaḥīḥ al-Bukhārī, Ḥadīth 3816" to "Musnad Aḥmad, Ḥadīth 24864"
- lessonEnrichmentData.ts: quickReview answer updated with Bukhārī 3818 cross-reference
- sw.js: bumped from v12-lesson10 to v13-citation-fix  

**No content added:** This was a correction-only deploy. No new lesson content. No page count change. Progress denominator unchanged (71).

**Verification Result:** PASSED  
- Memory Gem confirmed showing "Musnad Ahmad, Hadith 24864" on live site  
- "Bukhari 3816" attribution confirmed absent from live Memory Gem  
- New bundle hash confirmed (`ZYobQEZ4` replacing `Ba11uaJw`)  
- SW cache `our-legacy-v13-citation-fix` confirmed active  

**Framework documents corrected before this deploy (Phase 2 — 7 documents):**
1. 02 Writing Standards / WRITING STANDARDS.md
2. 03 Lesson Architecture / PROFILES MAPS REFERENCES GUIDE.md
3. 04 Companion Framework / COMPANION FRAMEWORK.md
4. 08 References Library / REFERENCES LIBRARY.md
5. 10 Prompt Library / PROMPT LIBRARY.md
6. 12 Verification and QA / VERIFICATION CHECKLIST.md
7. 13 Release History / RELEASE HISTORY.md

---

### v14-chapter-fix — Ghost Chapter Removal (ED-013)

**SW Cache Name:** `our-legacy-v14-chapter-fix`  
**Bundle Hash:** `index-Df5LRBgD.js`  
**Bundle Size:** 778,095 bytes  
**Git Commit:** `9d02143` — `fix(chapters): remove ghost Bahira chapter entry -- was showing Soon with no pageIndex, renumbered chapters 10-30 to 9-29`  
**Full commit range:** `191b7f8..9d02143 main -> main`  
**Deploy Script:** `bahira-chapter-fix-deploy.ps1` (at C:\Dev\SirajOne\OUR_LEGACY_APP)  
**Date:** 4 July 2026  
**Trigger:** Bug — Chapter 9 "Baḥīrā the Monk" showing "Soon" badge incorrectly  

**Root Cause:** A ghost `ChapterEntry` for "Baḥīrā the Monk" existed in the `SIRAH_CHAPTERS` array in `BookDetail.tsx` without a `pageIndex` property. The unlock logic `const isLocked = chapter.pageIndex === undefined` made it always show "Soon." No standalone Baḥīrā lesson exists — Baḥīrā content is embedded within Lesson 8 pages (50–56). The chapter was a premature stub added before the content was written.

**What was deployed:**
- BookDetail.tsx: Removed ghost `{ number: 9, title: "Baḥīrā the Monk", description: "...", minutes: 8 }` entry
- BookDetail.tsx: Renumbered chapters 10→9 through 30→29 (21 number changes total)
- sw.js: bumped from v13-citation-fix to v14-chapter-fix  

**No content added or changed:** Reader content (readerContent.ts) unchanged. lessonEnrichmentData.ts unchanged. All lesson content and Companions unchanged.

**Chapter renumbering impact:**
- Old Ch 10 (Ḥilf al-Fuḍūl, pageIndex 57) → New Ch 9
- Old Ch 11 (Marriage to Khadījah, pageIndex 65) → New Ch 10
- Old Ch 12 through Ch 30 → New Ch 11 through Ch 29
- All `pageIndex` values: unchanged (only display `number` field changed)

**Verification Result:** PASSED  
- New bundle `index-Df5LRBgD.js` confirmed: `number:9` → "Ḥilf al-Fuḍūl" with `pageIndex:57`
- Ghost "Baḥīrā the Monk" chapter entry absent from bundle (confirmed via bundle text search)
- "the Monk" phrase in new bundle = Timeline milestone entry only (expected content, not chapter entry)
- SW cache `our-legacy-v14-chapter-fix` confirmed active
- No console errors  

---

### v15-lesson11 — Lesson 11: The Wisdom of Al-Amīn

**SW Cache Name:** `our-legacy-v15-lesson11`  
**Bundle:** `index-CHwaZm3u.js` (824,227 bytes)  
**Git Commit:** see git log (lesson11 corrective deploy)  
**Date:** 5–6 July 2026  
**Trigger:** New lesson — Lesson 11: The Wisdom of Al-Amīn: The Rebuilding of the Kaʿbah

**What was deployed:**
- New PartDividerPage (Part 11, pageIndex 72) + 4 segments + Reflection + Closing in readerContent.ts
- BookDetail.tsx: Chapter 12 unlocked with pageIndex: 72
- lessonEnrichmentData.ts: sirah_journey:11 Companion added (all 9 sections)
- libraryData.ts: progress denominator updated (71 → 78)
- sw.js: bumped from v14-chapter-fix to v15-lesson11

**Verification:** 25/25 live checks PASSED  
**Reader Review (ED-014):** ✅ PASSED — sealed without correction, 6 July 2026

**Deploy complications resolved:**
1. Script inaccessibility (sandbox path vs. Windows path) — resolved
2. PowerShell 5.1 encoding failure (em dash → parse error) — resolved with UTF-8 BOM + ASCII-only content
3. TypeScript TS2345 in EbookReader.tsx — resolved with `as string` type assertion

---

### v16-reader-experience — Reader Experience v1.0

**SW Cache Name:** `our-legacy-v16-reader-experience`  
**JS Bundle:** `index-DhbwAEPe.js`  
**CSS Bundle:** `index-BgKcku5-.css`  
**Git Commit:** `ab8666a`  
**Commit Range:** `da6fce8..ab8666a main -> main`  
**Date:** 7 July 2026  
**Trigger:** Platform milestone — Phase System + Milestone Card System v1.0  
**Deploy Script:** `deploy-reader-experience-v1.ps1`

**What was deployed:**
- `readerContent.ts`: `MilestoneCardPage` type, MC-01 (Phase I completion card), `MILESTONE_OPENING_CARDS` (MC-02)
- `EbookReader.tsx`: `MilestoneCardView`, session-split logic (`mc01Read`/`mc01Session`), `handleMilestoneContinue`
- `BookDetail.tsx`: Journey tab — 9-phase map, `getPhaseState()`, `PHASE_JOURNEY` data
- `milestone-cards.css`: Phase accent CSS vars, mc-card full-screen layout, night mode
- `book-detail.css`: `bd-journey-*` CSS for Journey tab
- `main.tsx`: `milestone-cards.css` import

**Verification:** 12/12 live QA checks PASSED — 7 July 2026

**Frozen systems (this deploy):**
- Phase System: FROZEN 6 July 2026
- Milestone Card System v1.0: FROZEN 7 July 2026
- Reader Experience v1.0: FROZEN 7 July 2026

---

### v17-lesson12 — VOID (Stale Build — Do Not Reference)

**SW Cache Name:** `our-legacy-v17-lesson12`  
**Bundle:** `index-DhbwAEPe.js` (855.27 kB — identical to v16 bundle)  
**Git Commit:** `b180dd7`  
**Date:** 9 July 2026  
**Status:** ❌ VOID — this deploy uploaded the v16 bundle. Root cause: robocopy /XO skipped OneDrive source files because Dev timestamps were newer. The build compiled the v16 state of readerContent.ts. L12 content was NOT live after this deploy. Corrected by v17b-lesson12 (same date).

---

### v17b-lesson12 — Lesson 12: Retreats to Cave Ḥirāʾ (Corrective — Authoritative)

**SW Cache Name:** `our-legacy-v17b-lesson12`  
**Bundle:** `index-x7bITHoE.js` (894.95 kB — 1601 modules, built in 4.06s)  
**Git Commit:** `28f63c2` — `fix: L12 corrective redeploy -- add L12 source files, SW v17b-lesson12 (v17 built against stale v16 source)`  
**Full commit range:** `b180dd7..28f63c2 main -> main`  
**Date:** 9 July 2026  
**Trigger:** Corrective redeploy — v17 uploaded stale v16 bundle; L12 source files force-copied with robocopy /IS, rebuilt, redeployed

**What was deployed:**
- New PartDividerPage (Part 12, pageIndex 80) + 3 segments + Reflection + Closing in readerContent.ts (pages 80–84)
- BookDetail.tsx: Chapter 12 unlocked with pageIndex: 80
- lessonEnrichmentData.ts: sirah_journey:12 Companion added (all 9 sections, three anchor quotations)
- libraryData.ts: progress denominator updated 78 → 84
- readerContent.ts: MILESTONE_OPENING_CARDS with MC-02 (Phase Two opening card)
- readerContent.ts: helper exports added (getFeaturedReaderLesson, getReaderLessonById, getLessonCover)
- BookDetail.tsx: Chapter 12 description corrected
- sw.js: bumped from v16-reader-experience to v17-lesson12

**Note on b180dd7 diff:** Git commit shows 3 files changed (deploy-lesson12.ps1 new, sw.js modified, .firebase cache). L12 source files (readerContent.ts, lessonEnrichmentData.ts, BookDetail.tsx, libraryData.ts) not in this diff — they were committed in a prior commit (ed97179 or earlier) in the C:\Dev git repo. Firebase deployed from the built dist/ folder, which contains all L12 content. Git verification of ed97179 pending.

**Reader Review (8 July 2026):** ✅ PASSED — one factual correction applied before deploy: "twenty-five years" → "fifteen years" (Khadijah's years alongside the Prophet ﷺ at time of cave retreats).

**Deploy complications resolved:**
1. PowerShell here-string syntax needed for commit message with dash lines (fixed with `@"..."@`)
2. `| Out-Null` on build step masked build errors — removed
3. SW version initially set to v15, corrected to v17 (must be > live v16)

**Verification Result:** ✅ PASSED (9 July 2026) — 16 checks confirmed:
- SW `our-legacy-v17b-lesson12` activated; v16 cache deleted
- Bundle `index-x7bITHoE.js` confirmed served (894.95 kB)
- Chapter 12 "Retreats to Cave Ḥirāʾ" visible and unlocked
- Chapter 13 "First Revelation — Iqraʾ" in separate section (ED-002 intact)
- Segment 1: «مِثْلَ فَلَقِ الصُّبْحِ» present (Ṣaḥīḥ al-Bukhārī 3) ✅
- Segment 2: «يَتَحَنَّثُ فِيهِ» present ✅
- Segment 3: «ثُمَّ يَرْجِعُ إِلَى خَدِيجَةَ فَيَتَزَوَّدُ لِمِثْلِهَا» present ✅
- "fifteen years" live on Segment 3 ✅ — "twenty-five years" absent ✅
- Closing: «حَتَّى جَاءَهُ الْحَقُّ وَهُوَ فِي غَارِ حِرَاءٍ» present ✅
- No Jibrīl, Iqraʾ, or embrace anywhere in L12 ✅
- Progress denominator 84 confirmed ✅

---

## QUICK REFERENCE: VERSION REGISTRY

| SW Version | Bundle Hash | Git Commit | Date | Purpose |
|------------|-------------|------------|------|---------|
| v1–v10 | (historical) | (see git log) | 2026 | Early development |
| v11-lesson9 | index-BjO4qZjI | (see git log) | June 2026 | L9 deploy |
| v12-lesson10 | index-Ba11uaJw | (see git log) | June 2026 | L10 deploy |
| v13-citation-fix | index-ZYobQEZ4 | 191b7f8 | 4 July 2026 | ED-012 correction |
| v14-chapter-fix | index-Df5LRBgD | 9d02143 | 4 July 2026 | Ghost chapter fix |
| v15-lesson11 | index-CHwaZm3u | (see git log) | 5–6 July 2026 | L11 deploy |
| v16-reader-experience | index-DhbwAEPe | ab8666a | 7 July 2026 | Reader Experience v1.0 |
| v17-lesson12 | index-DhbwAEPe | b180dd7 | 9 July 2026 | ❌ VOID — stale v16 bundle |
| v17b-lesson12 | index-x7bITHoE | 28f63c2 | 9 July 2026 | L12 corrective redeploy ✅ |

**Current live version:** `our-legacy-v17b-lesson12`  
**Current live bundle:** `index-x7bITHoE.js` (894.95 kB)  
**Current git HEAD:** `28f63c2`  
**Live site:** https://sirajone-786.web.app
