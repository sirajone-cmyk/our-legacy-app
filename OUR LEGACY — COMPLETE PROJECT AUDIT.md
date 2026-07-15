# OUR LEGACY — COMPLETE PROJECT AUDIT
**SIRAJONE Educational Framework**
**Audit Date:** 3 July 2026
**Scope:** All 37 framework documents, all source code files, all 4 archive locations
**Status:** Audit only — no files were modified in this session

---

## SECTION 1 — CURRENT PROJECT STATUS

### Framework
- **Framework version:** v1.0 — FROZEN (29 June 2026), currently in an undeclared post-freeze patch phase
- **Total documents:** 37 (22 numbered folders, 00–21, plus Master Handbook at root)
- **Framework version tracker (VERSION HISTORY.md):** Shows v0.9 pending corrective redeploy — this needs updating to v1.0 once the live app citation is corrected

### Live Application
- **URL:** https://sirajone-786.web.app
- **Service Worker version:** `our-legacy-v12-lesson10`
- **Live bundle:** `index-Ba11uaJw.js` (777,812 bytes) — confirmed June 2026
- **Known live error:** L10 Memory Gem still attributes "She believed in me..." to Ṣaḥīḥ al-Bukhārī, Ḥadīth 3816. The correct attribution (Musnad Aḥmad, Ḥadīth 24864) has been written to OneDrive but the corrective deploy script (`fix-citation.ps1`) has not been run.

### Lessons
- **Complete and live:** L1 through L10 (10 lessons)
- **All Companions:** Live and verified, all 10 (`sirah_journey:0` through `sirah_journey:10`)
- **L11 (The First Revelation):** NOT STARTED

### Pages and Progress
- **Total pages:** 72 (indices 0–71)
- **Progress denominator:** 71 (last page index)
- **Progress formula (libraryData.ts):** `Math.min(100, Math.round((saved / 71) * 100))`
- **localStorage key:** `"sirah_progress"` — fixed permanently

### Git / Firebase
- **Last commit message:** `"feat: Lesson 10 - Khadijah: The First Believer + L10 Companion + Chapter 11 unlock + SW v12"` (note: commit title uses old lesson title — documented as ED-011, cosmetic)
- **Next SW version (planned for L11):** `our-legacy-v13-lesson11`
- **Firebase project:** sirajone-786

---

## SECTION 2 — COMPLETED MILESTONES

### Application Milestones
- L1–L10 written, built, deployed, and live-verified ✅
- All 10 Lesson Companions written and live (`sirah_journey:0` to `sirah_journey:10`) ✅
- Companion CTA placement corrected (ReflectionPage, not ClosingPage) ✅
- Discovery notes added to all Closing pages, with educational benefit framing ✅
- Continue Reading card live on LibraryHome ✅
- Back button navigation (Reader → BookDetail) correct ✅
- All 5 BookDetail tabs functional (Chapters, Timeline, Maps, Profiles, References) ✅
- Firebase Analytics installed and live ✅
- Service Worker offline caching system operational ✅
- Progress bar formula correct and consistent across libraryData.ts and APPLICATION ARCHITECTURE ✅

### Framework Milestones
- All 22 folders created and populated ✅
- All 37 documents written and reviewed ✅
- 4-location Permanent Archive Protocol completed (29 June 2026): C:\Dev ✅, OneDrive ✅, Google Drive ✅, GitHub ✅
- SIRAJONE MASTER HANDBOOK written — single entry point for all framework navigation ✅
- Official 4-tier source hierarchy documented (T1 Qur'an, T2 hadith collections, T3 classical Sīrah, T4 verification websites) ✅
- Authentication Standards updated with 8-category required content distinctions ✅
- Prohibited sources list documented ✅

### Research and Editorial Milestones
- Research Archives written for L1, L10 ✅ (L2–L9 are sparse but present ✅)
- Editorial Decisions Log: 12 decisions documented (ED-001 to ED-012) ✅
- ED-012 (Musnad Aḥmad 24864 correction) fully documented with hadith number, dual citation standard, and all corrected file list ✅
- Source Library expanded with all T2 hadith collections (Sunan Abu Dawud through Musnad Ahmad) and T3 additions (Ibn Hajar, Dhahabi) ✅
- Musnad Aḥmad Ḥadīth 24864 verified via hadithanswers.com (Mawlana Muhammad Abasoomar) ✅

---

## SECTION 3 — OUTSTANDING TASKS

### 🔴 Critical — Must happen before Lesson 11

1. **Run the corrective deploy** — Copy `fix-citation.ps1` from OneDrive to `C:\Dev\SirajOne\OUR_LEGACY_APP\` and run it. Verify that the live app L10 Memory Gem shows "Musnad Aḥmad, Hadith 24864."
   - Note: the script is currently in the wrong location (OneDrive). Per Principle 8, it must be at `C:\Dev\SirajOne\OUR_LEGACY_APP\fix-citation.ps1` before running.

2. **Correct COMPANION FRAMEWORK.md (Folder 04)** — The memoryGem example still cites Bukhārī 3816 and the critical note says "must always cite 3816, not 3" — this is now wrong advice. Update the example to Musnad Aḥmad, Ḥadīth 24864 and update the critical note accordingly.

3. **Update VERSION HISTORY.md to v1.0** — Currently marked v0.9 pending corrective deploy. Once the live app is corrected, update to v1.0.

### 🟡 Recommended — Before Lesson 11, high priority

4. **Correct WRITING STANDARDS.md (Folder 02)** — Section C1 (Tier 1 examples) uses the example `"She believed in him when no one else did." *(Bukhārī 3816)*`. This misleads future writers into thinking 3816 is the source for that quote. Replace with an accurate Tier 1 example or update the reference to reflect that this wording is actually from Musnad Aḥmad.

5. **Correct REFERENCES LIBRARY.md (Folder 08)** — The T1.2 (Ṣaḥīḥ al-Bukhārī) table entry for Ḥadīth 3816 still says it is the source for the "She believed in me..." narration. Correct to: 3816 = narration about Khadījah's continued remembrance and friends; 3818 = same event in shorter form. Add a new row for Musnad Aḥmad 24864 as the Memory Gem source.

6. **Correct PROFILES MAPS REFERENCES GUIDE.md (Folder 03)** — The Khadijah example profile (which appears to be the live data model) contains `"She believed in me when people disbelieved me." (Bukhari 3816)` in keyFacts and `"Sahih al-Bukhari (Hadith 3816)"` in sources. Both should cite Musnad Aḥmad, Ḥadīth 24864.

7. **Formally version the post-freeze changes as v1.1** — Since the v1.0 freeze (29 June 2026), five framework documents have been updated (SOURCE HIERARCHY.md, AUTHENTICATION STANDARDS.md, SOURCE LIBRARY.md, EDITORIAL DECISIONS LOG.md, COMPANION EXAMPLE L10.md) without a formal version increment. Create FRAMEWORK RELEASE v1.1.md and update CHANGELOG RULES accordingly.

8. **Re-sync all 4 archive locations** — Google Drive and GitHub reflect the pre-ED-012 state. After all framework corrections in this list are complete, run a full sync to all 4 locations.

### 🟡 Recommended — Nice to have before Lesson 11

9. Strengthen L2–L9 Research Archives — currently thin (most have minimal source documentation). Not blocking, but a documentation gap.

10. Add Ṣaḥīḥ Muslim hadith references to the Companions that use Muslim sources.

### ⚪ Not yet started — Blocked until user approves

11. **Lesson 11 — The First Revelation** — Primary source: Ṣaḥīḥ al-Bukhārī, Ḥadīth 3. Blocked pending completion of the above.
12. **Framework Folder 22 — Deployment Evidence Archive** — First v1.1 task (per FUTURE IMPROVEMENTS, item E1).

---

## SECTION 4 — PREVIOUS PLANS

### Plans that are current and correct
- **Lesson order:** L11 next = The First Revelation (Bukhari 3, ʿĀʾishah's narration). Cave Ḥirāʾ, the embrace, first five verses, Khadījah's response, Waraqah ibn Nawfal, the fatrah.
- **SW versioning:** Next deploy uses `our-legacy-v13-lesson11`.
- **Progress denominator after L11:** 78 (current 71 + 7 pages for a 4-segment lesson).
- **New chapter `pageIndex`:** The next chapter in SIRAH_CHAPTERS will receive `pageIndex: 72` (the Part 11 divider).
- **Companion key for L11:** `sirah_journey:11`.

### Plans that need revisiting
- **FRAMEWORK RELEASE v1.0 Scope section** says "Source hierarchy (3-tier)" — it is now officially 4-tier. This should be noted in v1.1.
- **MASTER HANDBOOK Part 9 Research Standards Summary** still describes Sunan Abū Dāwūd as Tier 3 — it is now Tier 2 per the official methodology. Needs update in v1.1.
- **FUTURE IMPROVEMENTS Category A3** (Lesson 11 — highest content priority) — still accurate.
- **FUTURE IMPROVEMENTS Category E1** (Folder 22 Deployment Evidence — first v1.1 task) — still accurate.

### Plans that are complete
- All companion backfill (L3→L4→L5→L2→L1→L8) — done.
- Feature discovery workstream — done (discovery notes live on all Closing pages).
- 4-location archive — done (as of 29 June 2026, pre-ED-012).

---

## SECTION 5 — INCONSISTENCIES

This section lists every factual conflict or contradiction found across framework documents and source code. Listed by severity.

### 🔴 Severity 1 — Live content error

**INC-01 — Live app shows wrong citation**
- **Where:** sirajone-786.web.app, L10 Lesson Companion, Memory Gem
- **Error:** Cites Ṣaḥīḥ al-Bukhārī, Ḥadīth 3816
- **Correct:** Musnad Aḥmad, Ḥadīth 24864
- **Root cause:** fix-citation.ps1 written but not run
- **Fix:** Run corrective deploy

### 🔴 Severity 2 — Framework gives wrong guidance to future writers

**INC-02 — COMPANION FRAMEWORK.md — memoryGem example is wrong**
- **File:** `04 Companion Framework/COMPANION FRAMEWORK.md`, Section 3 (memoryGem)
- **Error:** Example cites "Ṣaḥīḥ al-Bukhārī, Ḥadīth 3816" and critical note says "The Memory Gem for L10 must always cite 3816, not 3."
- **Correct:** Memory Gem is Musnad Aḥmad, Ḥadīth 24864. The note should explain the distinction between the event (Bukhārī 3818) and the wording (Musnad Aḥmad 24864).
- **Risk:** Any writer using this as a template will reproduce the error.
- **Fix:** Rewrite Section 3 example and critical note.

### 🟡 Severity 3 — Document gives wrong information

**INC-03 — WRITING STANDARDS.md — Section C1 cites wrong source**
- **File:** `02 Writing Standards/WRITING STANDARDS.md`, Section C1
- **Error:** Uses `"She believed in him when no one else did." *(Bukhārī 3816)*` as an example of a Tier 1 claim requiring no hedging.
- **Correct:** This wording is from Musnad Aḥmad (Tier 2), not Bukhārī (Tier 1). As a Tier 2 source, it would require soft hedging.
- **Fix:** Replace with an accurate Tier 1 example, or annotate with the ED-012 note.

**INC-04 — REFERENCES LIBRARY.md — T1.2 table entry is wrong**
- **File:** `08 References Library/REFERENCES LIBRARY.md`, T1.2 section
- **Error:** Row for Ḥadīth 3816 says "The Prophet ﷺ praising Khadījah after her death: 'She believed in me when people disbelieved…'" and note says "Bukhārī 3 ≠ Bukhārī 3816."
- **Correct:** 3816 is NOT the source for that wording. The wording is Musnad Aḥmad 24864. Bukhārī 3818 is the cross-reference for the same event in shorter form. The correct note should say "Bukhārī 3 ≠ Musnad Aḥmad 24864."
- **Fix:** Correct the 3816 row description; add row for Musnad Aḥmad 24864; update the critical note.

**INC-05 — PROFILES MAPS REFERENCES GUIDE.md — Khadijah example cites wrong source**
- **File:** `03 Lesson Architecture/PROFILES MAPS REFERENCES GUIDE.md`, Part 1 Example Entry
- **Error:** `keyFacts` includes `"The Prophet said of her: '...' (Bukhari 3816)"` and `sources` includes `"Sahih al-Bukhari (Hadith 3816)"`.
- **Correct:** Musnad Aḥmad, Ḥadīth 24864.
- **Fix:** Update the example profile to cite Musnad Aḥmad 24864.

### 🟡 Severity 4 — Outdated but non-critical

**INC-06 — FRAMEWORK RELEASE v1.0 — "3-tier" language is outdated**
- **File:** `19 Version History/FRAMEWORK RELEASE v1.0.md`, Section 3 (Scope)
- **Issue:** Says "Source hierarchy (3-tier source classification)" — the system is now officially 4-tier.
- **Note:** The RELEASE v1.0 document is marked immutable ("may not be modified"). The v1.1 release document should note the upgrade.

**INC-07 — MASTER HANDBOOK — Part 9 references old tier classification**
- **File:** `SIRAJONE MASTER HANDBOOK.md`, Part 9
- **Issue:** Lists "Sunan Abū Dāwūd" under Tier 3. Per official methodology, Sunan Abū Dāwūd is Tier 2 (authenticated hadith collection).
- **Fix:** Update Part 9 research standards summary to reflect 4-tier system in v1.1.

**INC-08 — RELEASE HISTORY.md — Historical entry cites 3816**
- **File:** `13 Release History/RELEASE HISTORY.md`
- **Issue:** The v12-lesson10 release entry notes Memory Gem as "Ṣaḥīḥ al-Bukhārī Ḥadīth 3816."
- **Note:** This is a historical record of what was deployed (the error state). The entry should be annotated with: "See ED-012 for the correction." It should not be deleted.
- **Fix:** Add a note to the v12 entry referencing ED-012.

**INC-09 — Post-freeze changes not versioned**
- **Issue:** Five documents were updated after the v1.0 freeze without a formal version increment, changelog entry, or new release document.
- **Files affected:** SOURCE HIERARCHY.md, AUTHENTICATION STANDARDS.md, SOURCE LIBRARY.md, EDITORIAL DECISIONS LOG.md, COMPANION EXAMPLE L10.md
- **Fix:** Create FRAMEWORK RELEASE v1.1.md; add changelog entry for all post-freeze changes; update VERSION HISTORY.md.

**INC-10 — Google Drive not synced since post-freeze changes**
- **Issue:** Google Drive was synced on 29 June 2026 (37/37 documents). The post-freeze updates to 5 documents are not reflected in Google Drive.
- **Risk:** If the OneDrive copy is lost, Google Drive has the pre-ED-012 versions.
- **Fix:** Run a Google Drive sync after all corrections are finalised.

---

## SECTION 6 — LESSONS LEARNED

**L1 — Citation errors compound when unchecked.** The L10 Memory Gem went through two incorrect attributions before the correct one was established. First, Ḥadīth 3 was cited (wrong ḥadīth entirely). Then, 3816 was cited (wrong collection, wrong hadith). The correct source — Musnad Aḥmad, Ḥadīth 24864 — was only confirmed by reading the actual hadith text from hadithanswers.com and matching it to the quote. The lesson: for every Memory Gem, read back the actual text from the hadith collection before publishing. Do not rely on memory or prior AI responses.

**L2 — A partial correction can be more dangerous than no correction.** When the initial error (Bukhārī 3) was caught and "corrected" to Bukhārī 3816, the new citation was also wrong — and carried more credibility because it looked right. The correction appeared authoritative. This is why ED-012 exists as a two-stage documented sequence: the original error and the correction of the correction.

**L3 — Framework documents must be updated as a group.** When ED-012 was applied, it was applied to: EDITORIAL DECISIONS LOG, AUTHENTICATION STANDARDS, SOURCE HIERARCHY, SOURCE LIBRARY, COMPANION EXAMPLE L10, and the app source code. But it was NOT applied to: COMPANION FRAMEWORK, WRITING STANDARDS, REFERENCES LIBRARY, PROFILES MAPS REFERENCES GUIDE. Any content correction must be followed by a full document scan to identify every place the wrong information appears.

**L4 — Deploy scripts belong in C:\Dev, not OneDrive.** The fix-citation.ps1 script was written to OneDrive and has not been run because it is in the wrong location. Principle 8 and MASTER HANDBOOK Part 10 both state this rule. The deploy script rule exists for a specific technical reason: OneDrive can modify PowerShell files in unexpected ways, and paths in deploy scripts are machine-specific. This rule must be respected every time.

**L5 — Version control requires both Git and the Permanent Archive Protocol.** The 4-location archive was completed on 29 June 2026, but subsequent changes were not synced. The gap between "changes made to OneDrive" and "changes propagated to all 4 locations" creates a recovery risk. Every batch of changes should trigger a 4-location sync.

**L6 — Framework versioning matters for future contributors.** The framework was frozen at v1.0, then patched without a version increment. A future contributor reading the framework would see "Version 1.0 — FROZEN" on all documents but would not know that five documents had been updated. The CHANGELOG RULES (Folder 21) document this process — it must be followed, not bypassed.

---

## SECTION 7 — RISKS

| # | Risk | Likelihood | Impact | Status |
|---|------|-----------|--------|--------|
| R1 | Live app teaches wrong hadith attribution (Bukhari 3816 instead of Musnad Ahmad 24864) | Certain (already happening) | High — families learning wrong source | Active — corrective deploy not run |
| R2 | COMPANION FRAMEWORK.md misleads future Companion writers into repeating 3816 error | Medium (if L11 Companion follows the example) | High — new error created | Not fixed |
| R3 | Google Drive has pre-ED-012 versions; if OneDrive is lost, these are the recovery copies | Low-Medium | Medium — source confusion on recovery | Not synced |
| R4 | fix-citation.ps1 is in OneDrive (wrong location); cannot be run from there | Certain | Medium — corrective deploy blocked | Active |
| R5 | L2–L9 Research Archives are thin — limited documented evidence of source decisions | Low | Medium — future audits cannot verify sources | Ongoing gap |
| R6 | Post-freeze changes undocumented in version history | Low | Low-Medium — framework integrity | Not versioned |
| R7 | WRITING STANDARDS Section C1 example uses wrong source tier for "believed in me" quote | Low (only triggered when writing new content) | Medium — wrong hedging instruction | Not fixed |

---

## SECTION 8 — RECOMMENDATIONS BEFORE LESSON 11

In order of priority:

**Step 1 — Fix the live app (CRITICAL)**
Copy fix-citation.ps1 from OneDrive to `C:\Dev\SirajOne\OUR_LEGACY_APP\`. Run the script. Verify the live app. Confirm the L10 Memory Gem shows: "Musnad Aḥmad, Hadith 24864."

**Step 2 — Fix COMPANION FRAMEWORK.md (CRITICAL)**
Update the memoryGem Section 3 example to show Musnad Aḥmad, Ḥadīth 24864. Rewrite the critical note to correctly explain the distinction (event in Bukhārī 3818; extended wording in Musnad Aḥmad 24864). This is essential before L11 Companion writing begins.

**Step 3 — Fix REFERENCES LIBRARY.md, WRITING STANDARDS.md, PROFILES MAPS REFERENCES GUIDE.md (RECOMMENDED)**
Correct the remaining three documents that still contain the 3816 error (see INC-03, INC-04, INC-05 above). These are not as urgent as Steps 1–2, but should be done before the next lesson.

**Step 4 — Create FRAMEWORK RELEASE v1.1 and update CHANGELOG (RECOMMENDED)**
Document all post-freeze changes formally. Create FRAMEWORK RELEASE v1.1.md. Update VERSION HISTORY.md to reflect v1.0 (corrected) status and upcoming v1.1. Note: wait until all corrections above are complete before creating v1.1, so it captures the final corrected state.

**Step 5 — Sync all 4 archive locations (RECOMMENDED)**
After Steps 1–4 are complete, run a full sync: OneDrive → Dev (via deploy pipeline), OneDrive → Google Drive (manual), Dev → GitHub (via git push). All 4 locations should reflect the corrected, v1.1 state.

**Step 6 — Update RELEASE HISTORY.md v12 entry (LOW PRIORITY)**
Add a note to the v12-lesson10 release entry: "Memory Gem attribution corrected by fix-citation.ps1 deploy. See ED-012." This closes the historical record on the error.

Only after all six steps are complete should Lesson 11 begin.

---

## SECTION 9 — OVERALL COMPLETION PERCENTAGES

### Framework Documentation
**95% complete.**
- 37 of 37 documents written ✅
- All 22 folders populated ✅
- Official 4-tier methodology applied ✅
- Deductions: 5 documents still have incorrect 3816 citation (−3%); post-freeze changes not versioned (−2%)

### Application Infrastructure
**99% complete.**
- React + Vite + TypeScript + Firebase stack fully operational ✅
- 10 lessons deployed and verified ✅
- All Companions functional ✅
- Service Worker caching working ✅
- Analytics installed ✅
- Deductions: 1 live content error (L10 Memory Gem wrong citation) (−1%)

### Content — Volume I, Sīrah Series
**33% complete.**
- 10 of approximately 30 lessons written ✅
- Research Archives for L1 and L10 are strong ✅
- Research Archives for L2–L9 are sparse (−3%)
- L11–L30 not started

### Source Authentication System
**95% complete.**
- 4-tier hierarchy documented ✅
- 8-category content distinctions documented ✅
- Prohibited sources list in place ✅
- Verification protocol established and used (hadithanswers.com, shamela.ws, sunnah.com) ✅
- Deductions: 4 documents still propagate old information (−5%)

### Permanent Archive Protocol
**90% complete.**
- C:\Dev: Current (pending corrective deploy)
- OneDrive: Current (corrected versions in place)
- Google Drive: Pre-ED-012 (not synced)
- GitHub: Pre-ED-012 (not pushed)

### Overall Project Health
**~92%** — A high-quality, well-documented Islamic educational project with one critical live error and a small cluster of downstream documents that need to be updated with a correction that was itself documented very well.

---

## SECTION 10 — FINAL CHECKLIST

### ✅ Fully complete — no action needed

- L1–L10 reader content written, deployed, verified
- All 10 Companions live (`sirah_journey:0` to `sirah_journey:10`)
- Framework v1.0: 22 folders, 37 documents
- SIRAJONE MASTER HANDBOOK — single entry point created and accurate
- 10 Master Principles documented
- 14 Educational Decision Register entries documented
- Writing Standards (Sections A–F) documented
- Lesson Architecture (all page types, TS types, chapter unlock, Companion lookup) documented
- Companion Framework (9-section structure, export map, quality standards) documented
- Source Hierarchy updated to official 4-tier system
- Authentication Standards updated (8 content categories, prohibited sources, 3-question test)
- Source Library updated (all T2 hadith collections through Musnad Ahmad; T3 additions)
- Editorial Decisions Log: 12 entries documented (ED-001 to ED-012)
- ED-012 fully documented (event vs. wording distinction, dual citation standard)
- Musnad Aḥmad Ḥadīth 24864 verified (hadithanswers.com, Mawlana Muhammad Abasoomar)
- COMPANION EXAMPLE L10.md corrected with Ḥadīth 24864
- lessonEnrichmentData.ts (OneDrive) corrected to Musnad Aḥmad, Ḥadīth 24864
- Deployment Workflow documented (5-file deploy pipeline, SW versioning)
- Application Architecture documented (component hierarchy, routing, data flow, localStorage)
- Verification Checklist documented (3-part: pre-deploy, post-deploy, editorial)
- Backup and Recovery documented (4 scenarios, disaster recovery register)
- Naming Conventions documented (all naming patterns)
- Changelog Rules documented
- 4-location Permanent Archive Protocol completed (29 June 2026)
- Lesson Completion Checklist updated (L1–L10 all layers ✅)
- Lesson Template documented (5-file template)
- Future Improvements logged (Categories A–E)
- Prompt Library established

### 🟡 Needs attention — fix soon

- COMPANION FRAMEWORK.md memoryGem example still says Bukhārī 3816 (INC-02)
- WRITING STANDARDS.md Section C1 example uses Bukhārī 3816 (INC-03)
- REFERENCES LIBRARY.md T1.2 table entry for 3816 is wrong (INC-04)
- PROFILES MAPS REFERENCES GUIDE.md Khadijah example cites Bukhari 3816 (INC-05)
- RELEASE HISTORY.md v12 entry should note ED-012 correction
- MASTER HANDBOOK Part 9 still lists Sunan Abū Dāwūd as Tier 3 (INC-07)
- Post-freeze changes not formally versioned (INC-09)
- Google Drive not synced since 29 June 2026 (INC-10)

### 🔴 Must be completed before Lesson 11

1. **Run `fix-citation.ps1`** — copy to C:\Dev, run, verify live app shows Musnad Aḥmad, Ḥadīth 24864
2. **Fix COMPANION FRAMEWORK.md** — update memoryGem example and critical note to remove wrong 3816 guidance
3. **Verify live app** — confirm L10 Memory Gem is correct on sirajone-786.web.app
4. **Sync all 4 archive locations** — after all corrections are in place

---

*Audit complete. No files were modified during this audit. The above findings are based on reading all 37 framework documents and the primary source code files (lessonEnrichmentData.ts, BookDetail.tsx, bookEnrichmentData.ts) in their OneDrive state as of 3 July 2026.*
