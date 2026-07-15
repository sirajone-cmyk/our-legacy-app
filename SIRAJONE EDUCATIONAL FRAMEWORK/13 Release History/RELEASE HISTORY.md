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
**Git Commit:** `f9ba094` — `docs: freeze SirajOne Educational Framework v1.1 -- add Reference Vault, Deployment Evidence Register, Source Verification Register, Lesson Milestone Tracker, ED-013`  
**Commit range:** `9d02143..f9ba094 main -> main` (41 objects pushed)  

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

### Release v15-lesson11 — Lesson 11 (The Rebuilding of the Kaʿbah)
**Date:** 5–6 July 2026  
**SW Cache Name:** `our-legacy-v15-lesson11`  
**Bundle:** `index-CHwaZm3u.js` (824,227 bytes)  
**Git Commit:** `feat: Lesson 11 - The Rebuilding of the Kabah + L11 Companion + Chapter 12 unlock + SW v15`  
**Deploy Script:** `lesson11-corrective-deploy.ps1` at C:\Dev\SirajOne\OUR_LEGACY_APP

**Lesson Added:** Lesson 11 — The Wisdom of Al-Amīn: The Rebuilding of the Kaʿbah  
**Companion Added:** `sirah_journey:11` — L11 Companion  
**Chapter Unlocked:** Chapter 12 (pageIndex: 72)  
**Pages After Release:** 79 (indices 0–78)  
**Progress Denominator:** 78  

**Phase Milestone: ✅ Phase One Complete — Before Prophethood (L1–L11)**  
L11 is the final lesson of Phase One. The sealing of L11 on 6 July 2026 marks the completion of the entire pre-prophetic period of the Sīrah series.

**Content Summary:**
- Part Divider (Part 11): "He was thirty-five years old. The most respected man in Makkah..."
- Segment 1: The House That Needed Rebuilding — Virtue: Tawqīr (Reverence) — Sūrah Āl ʿImrān 3:96
- Segment 2: The Rules Before the Stones — Virtue: Waraʿ (Scrupulousness) — Sūrah al-Baqarah 2:267
- Segment 3: Blood Pact and a Cloth — Virtue: Amānah (Trustworthiness) — Sūrah al-Nisāʾ 4:58
- Segment 4: The Wisdom That Lasted — Virtue: Ḥikmah (Wisdom) — Memory Gem: Bukhārī 1583 + Muslim 1333a
- Memory Gem: "Were your people not so recently returned from kufr, I would have demolished the Ka'bah and rebuilt it on the foundations of Ibrahim." — Ṣaḥīḥ al-Bukhārī 1583 / Ṣaḥīḥ Muslim 1333a
- Discovery Note: Ḥijr → Maps (Makkah card); Abū Umayyah + ʿĀʾishah → Profiles
- Next Lesson Preview: "The cave of Hira was calling him more insistently..."

**Issues Encountered:**
1. Original `lesson11-deploy.ps1` had three independent failures: (a) script written to inaccessible sandbox folder; (b) PowerShell 5.1 encoding failure (em dash U+2014 → byte 0x94 in Windows-1252, causing cascade parse errors); (c) SW regex mismatch (double-quote delimiter vs single-quote pattern). See corrective deploy writeup in DEPLOYMENT WORKFLOW.
2. TypeScript TS2345 error in EbookReader.tsx (introduced by first failed deploy syncing a stale OneDrive version). Fixed with `as string` type assertion before corrective deploy.
3. Browser SW cache serving stale v14 bundle after deploy. Resolved by forced page reload.

**Verification Result:** 25/25 live checks PASSED  
**Reader Review (6 July 2026):** PASSED — lesson sealed. Three minor prose observations noted (ED-014); decision to seal without correction.

---

## PHASE MILESTONES

| Phase | Lessons | Sealed Date |
|-------|---------|-------------|
| Phase One — Before Prophethood | L1–L11 | 6 July 2026 |
| Phase Two — Beginning of Revelation | L12 onward | In progress |

---

### Release v16-reader-experience — Reader Experience v1.0 (Phase System + Milestone Cards)
**Date:** 7 July 2026  
**SW Cache Name:** `our-legacy-v16-reader-experience`  
**Bundle:** `index-DhbwAEPe.js` / `index-BgKcku5-.css`  
**Git Commit:** `ab8666a` — `feat(reader): Phase System + Milestone Card System v1.0`  
**Full commit range:** `da6fce8..ab8666a main -> main`  
**Deploy Script:** `deploy-reader-experience-v1.ps1` at C:\Dev\SirajOne\OUR_LEGACY_APP

**Type:** Feature deploy — Reader Experience v1.0  
**Trigger:** Phase A — Complete Reader Experience (Phase System + Milestone Cards)

**What was added:**
- `readerContent.ts`: `MilestoneCardPage` type; MC-01 completion card as final page of sirah_journey lesson; `MILESTONE_OPENING_CARDS` export with MC-02 opening card
- `EbookReader.tsx`: `MilestoneCardView` component; session-split logic (`effectivePage` useMemo using dual localStorage/sessionStorage); `handleMilestoneContinue`; touch/keyboard suppression on milestone cards; full nav chrome hidden when `isMilestoneCard`
- `BookDetail.tsx`: Journey tab with `PHASE_JOURNEY` data (9 phases), `getPhaseState()` function (reads `our_legacy_mc_read:*` from localStorage), `JourneyTab` component with expand/collapse per phase
- `milestone-cards.css` (new file): Phase accent variables `--mc-phase-1` through `--mc-phase-9`; `.mc-card` layout; `.mc-rule`; `.mc-card__coming-soon`; night mode variants; `.book-reader-app.mc-active` suppressions
- `book-detail.css`: `bd-journey-*` CSS for all 3 phase states (complete/current/future), expanded card, night mode
- `main.tsx`: `import "./styles/milestone-cards.css"` added

**Milestone Cards Deployed:**
- MC-01 (completion): PHASE ONE COMPLETE · Before Prophethood · Lessons 1–11 · Phase 1 amber accent (`#b8740a`)
- MC-02 (opening): PHASE TWO · The Descent of Light · Coming Soon (L12 not yet written) · Phase 2 indigo accent (`#2c3875`)

**Pages After Release:** 80 (indices 0–79, MC-01 is index 79 — virtual; not in numbered page count)  
**No lesson content added.** No Companion changes. Phase I content sealed.

**Verification Result:** 12/12 PASS — 7 July 2026  
See QA checklist: MC-01 ✅, Continue exit ✅, MC-02 session-split ✅, Journey tab ✅, Progress ✅, Continue Reading ✅, Bookmarks ✅, Mobile ✅, Desktop ✅, Offline ✅, Console errors ✅, TypeScript ✅

**Frozen systems:**
- Phase System: FROZEN (6 July 2026)
- Milestone Card System v1.0: FROZEN (7 July 2026)
- Reader Experience v1.0: FROZEN (7 July 2026)

---

### Release v17-lesson12 — Lesson 12 (Retreats to Cave Ḥirāʾ)
**Date:** 9 July 2026  
**SW Cache Name:** `our-legacy-v17b-lesson12` *(see note below)*  
**Bundle:** `index-x7bITHoE.js` (894.95 kB — built in 4.06s, 1601 modules)  
**Git Commits:** `b180dd7` (initial, VOID) → `28f63c2` (corrective, authoritative)  
**Full commit range:** `ed97179..28f63c2 main -> main`  
**Phase:** Phase Two — Beginning of Revelation

**Note on v17 / v17b:** The initial deploy (b180dd7, SW v17-lesson12) uploaded the v16 bundle because robocopy /XO skipped source files (Dev timestamps were newer than OneDrive). A corrective redeploy the same day (28f63c2, SW v17b-lesson12) force-copied source files with /IS, rebuilt (new hash confirmed), and redeployed. v17b is the authoritative L12 release.

**Lesson Added:** Lesson 12 — Retreats to Cave Ḥirāʾ  
**Companion Added:** `sirah_journey:12` — L12 Companion  
**Chapter Unlocked:** Chapter 12 (pageIndex: 80)  
**Pages After Release:** 85 (indices 0–84: L1–L11 = 0–78, MC-01 = 79 virtual, L12 = 80–84)  
**Progress Denominator:** 84

**ED-002 Boundary (enforced):** Lesson ends at «حَتَّى جَاءَهُ الْحَقُّ وَهُوَ فِي غَارِ حِرَاءٍ». Jibrīl, the embrace, Iqraʾ, and Waraqah are all excluded — reserved for L13.

**Content Summary:**
- PartDivider (Part 12): "He was forty years old. The most respected man in Makkah had been making this climb for years..."
- Segment 1: The True Dreams — Virtue: Yaqīn (Certainty) — «أَوَّلُ مَا بُدِئَ بِهِ رَسُولُ اللَّهِ ﷺ مِنَ الْوَحْيِ الرُّؤْيَا الصَّالِحَةُ» — «مِثْلَ فَلَقِ الصُّبْحِ» — Ṣaḥīḥ al-Bukhārī 3
- Segment 2: The Love of Seclusion — Virtue: Zuhd (Detachment) — «ثُمَّ حُبِّبَ إِلَيْهِ الْخَلَاءُ فَكَانَ يَخْلُو بِغَارِ حِرَاءٍ فَيَتَحَنَّثُ فِيهِ» — Ṣaḥīḥ al-Bukhārī 3
- Segment 3: Murābaṭah — Constancy — «ثُمَّ يَرْجِعُ إِلَى خَدِيجَةَ» — Ṣaḥīḥ al-Bukhārī 3 (with Khadījah bint Khuwaylid named, fifteen-year marriage referenced)
- Reflection page (index 83): 3 questions + Action Point
- Closing page (index 84): Ends at ED-002 boundary; nextLessonPreview points to L13 (Jibrīl, embrace, five verses)
- Discovery Note: Cave Ḥirāʾ → Maps; Khadījah → Profiles

**Also deployed:**
- `MILESTONE_OPENING_CARDS` with MC-02 (Phase Two opening card, indigo accent)
- Helper exports: `getFeaturedReaderLesson`, `getReaderLessonById`, `getLessonCover`
- BookDetail.tsx: Chapter 12 pageIndex 80 + corrected description
- libraryData.ts: progress denominator updated 78 → 84

**Reader Review (8 July 2026):** ✅ PASSED — one factual correction applied before deploy: "twenty-five years" → "fifteen years" in Segment 3 (Khadījah section). Khadijah was married to the Prophet ﷺ for approximately fifteen years at the time of the cave retreats (married when he was approximately 25, retreats began around age 40).

**Deploy complications:**
1. Deploy script had PowerShell syntax error: multi-line commit message with `-` bullet lines parsed as commands. Fixed with here-string `@"..."@` syntax.
2. Build step `| Out-Null` masked exit code, causing NativeCommandError. Fixed by removing `| Out-Null`.
3. SW version must be monotonically increasing: script initially set v15, corrected to v17 (live was v16).

**Verification Result:** ✅ PASSED (9 July 2026) — 16 checks confirmed. SW v17b active, correct bundle served, all three Arabic anchors present, "fifteen years" fix live, ED-002 boundary intact, no First Revelation content. L12 SEALED.

---

## UPCOMING RELEASES (PLANNED)

### Release v18-lesson13 — Lesson 13 (The First Revelation)
**Status:** Not yet written  
**Primary Source:** Ṣaḥīḥ al-Bukhārī, Ḥadīth 3 (ʿĀʾishah's narration) — Tier One  
**Content:** Jibrīl's descent, the embrace, Iqraʾ, return to Khadījah, Waraqah ibn Nawfal  
**Companion Key:** `sirah_journey:13`
