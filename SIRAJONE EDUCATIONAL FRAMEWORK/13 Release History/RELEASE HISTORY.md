# SIRAJONE EDUCATIONAL FRAMEWORK
## 13 Release History

**Status:** Living Document — Update with each deploy  
**Version:** 1.0  
**Date Established:** June 2026

---

## FORMAT

Each release entry records:
- Release date
- SW version
- Bundle hash
- What was added
- Lessons now live
- Total pages after release
- Any notable issues or fixes

---

## RELEASE LOG

---

### Release v1 through v10 — Early Lessons
**Status:** Historical — detailed records not fully preserved  
**Lessons added:** L1 through L8  
**Notes:** These releases established the core app architecture. Detailed deploy records for these releases were not formally logged. The codebase at C:\Dev\SirajOne\OUR_LEGACY_APP contains the git history.

---

### Release v11-lesson9 — Lesson 9 (Ḥilf al-Fuḍūl)
**SW Cache Name:** `our-legacy-v11-lesson9`  
**Lesson Added:** Lesson 9 — Ḥilf al-Fuḍūl: The Pact of the Virtuous  
**Companion Added:** `sirah_journey:8` — L9 Companion  
**Chapter Unlocked:** Chapter 10 (Ḥilf al-Fuḍūl)  
**Pages After Release:** 65 (indices 0–64, including CompletionPage at index 64)  
**Progress Denominator:** 63 (last page before CompletionPage)  
**Bundle (superseded):** `index-BjO4qZjI.js` (737KB)  
**Notes:** Lesson 9 was the last lesson before the Volume I CompletionPage and Lesson 10.

---

### Release v12-lesson10 — Lesson 10 (Khadījah)
**Date:** June 2026  
**SW Cache Name:** `our-legacy-v12-lesson10`  
**Bundle:** `index-Ba11uaJw.js` (777,812 bytes)  
**Lesson Added:** Lesson 10 — Khadījah: A Home Prepared by Allah  
**Companion Added:** `sirah_journey:10` — L10 Companion  
**Chapter Unlocked:** Chapter 11 (Marriage to Khadījah ؓ) — `pageIndex: 65`  
**Pages After Release:** 72 (indices 0–71)  
**Progress Denominator:** 71  
**Deploy Script:** `deploy-lesson10.ps1` at C:\Dev\SirajOne\OUR_LEGACY_APP  
**Git Commit:** `feat: Lesson 10 - Khadijah: The First Believer + L10 Companion + Chapter 11 unlock + SW v12`  
*(Note: commit message uses old working title "The First Believer" — cosmetic only)*

**Issues Encountered:**
1. First deploy attempt produced stale bundle (index-BjO4qZjI.js, old L9 content). Root cause: OneDrive sync timing or cached build. Fixed by running deploy script a second time.
2. SW cache split: browser tab active during deploy resulted in stale `/` entry in v12 SW cache. Fixed via manual JS cache correction (not a code change).

**Verification Result:** All 12 live verification items PASSED. L10 declared editorially complete.

**Content Summary:**
- Segment 1: The Trade Journey — Virtue: Ṣidq (Truthfulness) — Surah al-Tawbah 9:119
- Segment 2: She Chose Him — Virtue: Ḥikmah (Wisdom) — Surah al-Rūm 30:21
- Segment 3: The Marriage — Virtue: Wafāʾ (Faithfulness) — Surah al-Baqarah 2:187
- Segment 4: The Years Before the Dawn — Virtue: Thabāt (Steadfastness) — Surah al-Ḍuḥā 93:6–8
- Memory Gem: ~~Ṣaḥīḥ al-Bukhārī Ḥadīth 3816~~ → **Musnad Aḥmad, Ḥadīth 24864** (corrected per ED-012, 29 June 2026 — original deploy shipped with the wrong citation; corrected in the ED-012 corrective deploy)
- nextLessonPreview: "One night in the year 610 CE, in that same cave, he found out..."

---

### Framework Release v1.0 — Official Freeze (Non-App Release)
**Date:** 29 June 2026
**Type:** Framework documentation freeze — no app deploy required
**Framework Version:** v1.0 FROZEN
**Git Commit:** `docs: freeze SirajOne Educational Framework v1.0`

**What was completed to reach v1.0:**
- All 22 folders created (00–21)
- 37 documents written (including Master Handbook, FRAMEWORK RELEASE v1.0, NAMING CONVENTIONS, CHANGELOG RULES)
- SOURCE LIBRARY expanded with full bibliographic catalogue fields for all sources
- MASTER HANDBOOK updated to reference all 22 folders and v1.0 freeze status
- VERSION HISTORY updated with complete phase record
- ZIP snapshot created: `SirajOne_Educational_Framework_v1.0_2026-06-29.zip`
- All 4 archive locations verified: C:\Dev, OneDrive, Google Drive, GitHub

**App state:** Unchanged from v12-lesson10. No new lesson content. No app deploy required.
**Framework completeness:** 100% for Version 1.0 scope

**Official Release Document:** See 19 — FRAMEWORK RELEASE v1.0.md

---

### Release v13-citation-fix — ED-012 Corrective Deploy
**Date:** 4 July 2026  
**SW Cache Name:** `our-legacy-v13-citation-fix`  
**Bundle:** `index-ZYobQEZ4.js` (778,279 bytes approx.)  
**Git Commit:** `191b7f8` — `fix(citation): ED-012 corrective deploy -- L10 Memory Gem corrected to Musnad Ahmad 24864`  
**Full commit range:** `5cc1661..191b7f8 main -> main`  
**Deploy Script:** `ed012-citation-fix-deploy.ps1` at C:\Dev\SirajOne\OUR_LEGACY_APP  

**Type:** Corrective deploy — no new content  
**Trigger:** Critical citation error (ED-012) — L10 Memory Gem incorrectly attributed to Ṣaḥīḥ al-Bukhārī, Ḥadīth 3816

**What was changed:**
- `lessonEnrichmentData.ts`: L10 Memory Gem source corrected from "Ṣaḥīḥ al-Bukhārī, Ḥadīth 3816" to "Musnad Aḥmad, Ḥadīth 24864"
- `lessonEnrichmentData.ts`: quickReview answer updated with Bukhārī 3818 as cross-reference
- `sw.js`: bumped from `our-legacy-v12-lesson10` to `our-legacy-v13-citation-fix`

**No content added.** No page count change. Progress denominator unchanged (71).

**Verification Result:** PASSED
- Live Memory Gem confirmed showing "Musnad Aḥmad, Ḥadīth 24864"
- "Bukhārī 3816" attribution confirmed absent from live Memory Gem
- New bundle hash `ZYobQEZ4` confirmed serving

**Framework documents corrected alongside this deploy:**
1. 02 Writing Standards / WRITING STANDARDS.md
2. 03 Lesson Architecture / PROFILES MAPS REFERENCES GUIDE.md
3. 04 Companion Framework / COMPANION FRAMEWORK.md
4. 08 References Library / REFERENCES LIBRARY.md
5. 10 Prompt Library / PROMPT LIBRARY.md
6. 12 Verification and QA / VERIFICATION CHECKLIST.md
7. 13 Release History / RELEASE HISTORY.md (this file)

See **09 — EDITORIAL DECISIONS LOG, ED-012** for full record.

---

### Release v14-chapter-fix — Ghost Chapter Removal (ED-013)
**Date:** 4 July 2026  
**SW Cache Name:** `our-legacy-v14-chapter-fix`  
**Bundle:** `index-Df5LRBgD.js` (778,095 bytes)  
**Git Commit:** `9d02143` — `fix(chapters): remove ghost Bahira chapter entry -- was showing Soon with no pageIndex, renumbered chapters 10-30 to 9-29`  
**Full commit range:** `191b7f8..9d02143 main -> main`  
**Deploy Script:** `bahira-chapter-fix-deploy.ps1` at C:\Dev\SirajOne\OUR_LEGACY_APP  

**Type:** Bug fix deploy — no new content  
**Trigger:** Chapter 9 "Baḥīrā the Monk" showing "Soon" badge permanently (ED-013)

**Root Cause:** Ghost `ChapterEntry` in `SIRAH_CHAPTERS` array had no `pageIndex` property. Unlock logic `const isLocked = chapter.pageIndex === undefined` evaluated true permanently. No standalone Baḥīrā lesson exists — Baḥīrā content is embedded in Lesson 8 pages 50–56.

**What was changed:**
- `BookDetail.tsx`: Removed ghost entry `{ number: 9, title: "Baḥīrā the Monk", ... }` (6 lines)
- `BookDetail.tsx`: Renumbered chapters 10→9 through 30→29 (21 display number changes)
- `sw.js`: bumped from `our-legacy-v13-citation-fix` to `our-legacy-v14-chapter-fix`

**No content added.** Reader content unchanged. Companions unchanged. All `pageIndex` values unchanged. Progress denominator unchanged (71).

**Chapter state after fix:**
- Ch 9: Ḥilf al-Fuḍūl — pageIndex: 57 (previously Ch 10)
- Ch 10: Marriage to Khadījah ؓ — pageIndex: 65 (previously Ch 11)
- Ch 11: Rebuilding of the Kaʿbah — (no pageIndex, not yet written)

**Verification Result:** PASSED
- `number:9` confirmed = "Ḥilf al-Fuḍūl" with `pageIndex:57` in live bundle
- Ghost "Baḥīrā the Monk" confirmed absent from bundle
- "the Monk" phrase in bundle = Timeline milestone only (expected content)
- SW cache `our-legacy-v14-chapter-fix` confirmed active

See **09 — EDITORIAL DECISIONS LOG, ED-013** for full record.

---

### Framework Release v1.1 — v1.1 Freeze (Non-App Release)
**Date:** 4 July 2026  
**Type:** Framework documentation update — no app deploy required  
**Framework Version:** v1.1  

**What was added:**
- New folder 22: REFERENCE VAULT (master source catalogue)
- New document: 11 — DEPLOYMENT EVIDENCE REGISTER (tamper-proof deploy log v1–v14)
- New document: 08 — SOURCE VERIFICATION REGISTER (per-citation verification status)
- New document: 16 — LESSON MILESTONE TRACKER (6-layer completion tracker L1–L10)
- ED-013 added to 09 — EDITORIAL DECISIONS LOG (ghost chapter removal)
- VERSION HISTORY updated: Phase 7 added
- MASTER HANDBOOK updated: version v1.1, folder 22 added, SW version corrected
- SOURCE LIBRARY: verified current (no new entries needed for v1.1 scope)
- ZIP snapshot: `SirajOne_Educational_Framework_v1.1_2026-07-04.zip`

**App state:** Unchanged from v14-chapter-fix.
**Framework completeness:** 100% for v1.1 scope.
**Official release document:** See **19 — FRAMEWORK RELEASE v1.0.md** (v1.1 appended below).

---

## UPCOMING RELEASES (PLANNED)

### Release v15-lesson11 — Lesson 11 (First Revelation)
**Status:** Not yet written  
**SW Cache Name (planned):** `our-legacy-v15-lesson11`  
**Planned Content:**
- The First Revelation in Cave Ḥirāʾ
- Bukhārī 3 (ʿĀʾishah's narration) as the primary source
- Jibrīl's embrace and the five verses of Surah al-ʿAlaq
- Khadījah's response: "Wallāhi, lā yukhzīka Allāhu abadan"
- Waraqah ibn Nawfal's recognition
- The fatrah (gap before the second Revelation)
**Pages After Release (estimated):** 79 (indices 0–78, if 4-segment lesson)
**Progress Denominator (estimated):** 78
**Chapter to Unlock:** Chapter 12 (pageIndex: 72)
**Companion Key:** `sirah_journey:11`
