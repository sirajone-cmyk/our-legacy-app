# SIRAJONE EDUCATIONAL FRAMEWORK
## 16 Checklists — Lesson Milestone Tracker

**Status:** Living Document — Update after each deploy  
**Version:** 1.1  
**Date Established:** 4 July 2026  
**See also:** 12 — VERIFICATION CHECKLIST for per-lesson QA protocol  
**See also:** 13 — RELEASE HISTORY for deploy records  

---

## PURPOSE

This tracker records the completion status of every lesson across all six required layers. A lesson is only fully sealed when all six layers are complete. Until then, it remains open — even if content is live.

**The Six Layers (required for full seal):**

| Layer | What It Means |
|-------|---------------|
| 1. Reader Pages | PartDividerPage + Segments + ReflectionPage + ClosingPage present in readerContent.ts |
| 2. Companion | lessonEnrichmentData.ts entry complete; export map includes sirah_journey:N key |
| 3. Chapter Unlock | BookDetail.tsx chapter entry has correct pageIndex; no "Soon" badge shown |
| 4. Discovery Note | ClosingPage has discoveryNote pointing to real in-app content |
| 5. Research Archive | Lesson N Research Archive exists in 07 folder |
| 6. Framework Docs | REFERENCES LIBRARY and RELEASE HISTORY updated to reflect lesson |

**Seal status key:**
- ✅ = Complete
- ⚠️ = Partial or needs review
- ❌ = Missing
- N/A = Not applicable for this lesson tier

---

## VOLUME I — SĪRAH OF THE PROPHET ﷺ

### Lesson Summary Table

---

## PHASE MILESTONES

| Phase | Lessons | Theme | Status |
|-------|---------|-------|--------|
| **Phase One — Before Prophethood** | L1–L11 | Birth, childhood, character formation, and the pre-prophetic public life of the Prophet ﷺ | ✅ **COMPLETE — 6 July 2026** |
| **Phase Two — Beginning of Revelation** | L12 onward | The spiritual search, the First Revelation, and the early years of prophethood | ▶ **IN PROGRESS — begins with L12** |

**Phase One seal date:** 6 July 2026, with the deployment and sealing of L11 (The Rebuilding of the Kaʿbah).  
**Phase Two begins:** L12 — Retreats to Cave Ḥirāʾ (planned).

---

| # | Title | PartDivider | Ch # | pageIndex | SW Deploy | All 6 Layers |
|---|-------|-------------|------|-----------|-----------|--------------|
| L1 | Introduction to Sīrah | Part 0 | Ch 1 | 0 | v8+ | ✅ SEALED |
| L2 | The Meccan Period | Part 1 | Ch 2 | 7 | v8+ | ✅ SEALED |
| L3 | The Year of the Elephant | Part 3 | Ch 3 | 14 | v3+ | ✅ SEALED |
| L4 | Ḥalīmah al-Saʿdiyyah | Part 4 | Ch 4 | 21 | v4+ | ✅ SEALED |
| L5 | The Opening of the Chest | Part 5 | Ch 5 | 28 | v5+ | ✅ SEALED |
| L6 | The Death of Āminah | Part 6 | Ch 6 | 35 | v6+ | ✅ SEALED |
| L7 | The Death of ʿAbd al-Muṭṭalib | Part 7 | Ch 7 | 42 | v9+ | ✅ SEALED |
| L8 | The Journey to Shām | Part 8 | Ch 8 | 50 | v10+ | ✅ SEALED |
| L9 | Al-Amīn — The Trustworthy | Part 9 | Ch 9 | 57 | v11+ | ✅ SEALED |
| L10 | Khadījah — A Home Prepared by Allāh | Part 10 | Ch 10 | 65 | v12+ | ✅ SEALED |
| L11 | The Wisdom of Al-Amīn — The Rebuilding of the Kaʿbah | Part 11 | Ch 12 | 72 | v15 | ✅ SEALED |
| L12 | Retreats to Cave Ḥirāʾ | Part 12 | Ch 13 | — | — | ❌ NOT STARTED |
| L13 | The First Revelation | Part 13 | Ch 14 | — | — | ❌ NOT STARTED |

**Note on chapter numbering:** A ghost Chapter 9 entry ("Baḥīrā the Monk") was removed in v14-chapter-fix deploy (4 July 2026 — ED-013). All chapter numbers from Ch 9 onward shifted down by 1. The current numbering above reflects the post-fix state. L11 is Ch 12 in BookDetail.tsx (Ch 11 was the pre-content stub that had no pageIndex before v15 deployment). See ED-013 in the Editorial Decisions Log.

**Note on Part numbering:** The PartDivider subtitle sequence skips "Part 2" — the reader content jumps from Part 1 (L2) directly to Part 3 (L3). This is correct and documented. sirah_journey:2 is not used in the export map.

---

## DETAILED LESSON STATUS

---

### Lesson 1 — Introduction to Sīrah

**Title:** Introduction to Sīrah  
**PartDivider Subtitle:** Part 0  
**Chapter:** Ch 1 | **pageIndex:** 0  
**Companion Key:** sirah_journey:0  
**Memory Gem:** Qurʾān 3:31

| Layer | Status | Notes |
|-------|--------|-------|
| 1. Reader Pages | ✅ | PartDivider (Part 0) + 4 segments + Reflection + Closing |
| 2. Companion | ✅ | lesson0 at sirah_journey:0 — all 9 sections complete |
| 3. Chapter Unlock | ✅ | Ch 1, pageIndex: 0 |
| 4. Discovery Note | ✅ | ClosingPage has discoveryNote |
| 5. Research Archive | ✅ | LESSON 1 RESEARCH ARCHIVE.md |
| 6. Framework Docs | ✅ | REFERENCES LIBRARY updated |

**SEAL STATUS: ✅ FULLY SEALED**

---

### Lesson 2 — The Meccan Period

**Title:** The Meccan Period  
**PartDivider Subtitle:** Part 1  
**Chapter:** Ch 2 | **pageIndex:** 7  
**Companion Key:** sirah_journey:1  
**Memory Gem:** Qurʾān 14:37

| Layer | Status | Notes |
|-------|--------|-------|
| 1. Reader Pages | ✅ | PartDivider (Part 1) + segments + Reflection + Closing |
| 2. Companion | ✅ | lesson1 at sirah_journey:1 — all 9 sections complete |
| 3. Chapter Unlock | ✅ | Ch 2, pageIndex: 7 |
| 4. Discovery Note | ✅ | ClosingPage has discoveryNote |
| 5. Research Archive | ✅ | LESSON 2 RESEARCH ARCHIVE.md |
| 6. Framework Docs | ✅ | REFERENCES LIBRARY updated |

**SEAL STATUS: ✅ FULLY SEALED**

---

### Lesson 3 — The Year of the Elephant and the Birth of Rasūlullāh ﷺ

**Title:** The Year of the Elephant and the Birth of Rasūlullāh ﷺ  
**PartDivider Subtitle:** Part 3 (Part 2 is intentionally skipped — see note)  
**Chapter:** Ch 3 | **pageIndex:** 14  
**Companion Key:** sirah_journey:3  
**Memory Gem:** ʿAbd al-Muṭṭalib to Abraha (Sīrat Ibn Hishām)

| Layer | Status | Notes |
|-------|--------|-------|
| 1. Reader Pages | ✅ | PartDivider (Part 3) + segments + Reflection + Closing |
| 2. Companion | ✅ | lesson3 at sirah_journey:3 — all 9 sections complete |
| 3. Chapter Unlock | ✅ | Ch 3, pageIndex: 14 |
| 4. Discovery Note | ✅ | ClosingPage has discoveryNote |
| 5. Research Archive | ✅ | LESSON 3 RESEARCH ARCHIVE.md |
| 6. Framework Docs | ✅ | REFERENCES LIBRARY updated |

**SEAL STATUS: ✅ FULLY SEALED**

---

### Lesson 4 — Ḥalīmah al-Saʿdiyyah and the Desert Years

**Title:** Ḥalīmah al-Saʿdiyyah and the Desert Years  
**PartDivider Subtitle:** Part 4  
**Chapter:** Ch 4 | **pageIndex:** 21  
**Companion Key:** sirah_journey:4  
**Memory Gem:** al-Ḥārith ibn ʿAbd al-ʿUzzā (historical, Sīrat Ibn Hishām)

| Layer | Status | Notes |
|-------|--------|-------|
| 1. Reader Pages | ✅ | PartDivider (Part 4) + segments + Reflection + Closing |
| 2. Companion | ✅ | lesson4 at sirah_journey:4 — all 9 sections complete |
| 3. Chapter Unlock | ✅ | Ch 4, pageIndex: 21 |
| 4. Discovery Note | ✅ | ClosingPage has discoveryNote |
| 5. Research Archive | ✅ | LESSON 4 RESEARCH ARCHIVE.md |
| 6. Framework Docs | ✅ | REFERENCES LIBRARY updated |

**SEAL STATUS: ✅ FULLY SEALED**

---

### Lesson 5 — The Opening of the Chest

**Title:** The Opening of the Chest  
**PartDivider Subtitle:** Part 5  
**Chapter:** Ch 5 | **pageIndex:** 28  
**Companion Key:** sirah_journey:5  
**Memory Gem:** Ṣaḥīḥ al-Bukhārī 52; Ṣaḥīḥ Muslim 1599

| Layer | Status | Notes |
|-------|--------|-------|
| 1. Reader Pages | ✅ | PartDivider (Part 5) + segments + Reflection + Closing |
| 2. Companion | ✅ | lesson5 at sirah_journey:5 — all 9 sections complete |
| 3. Chapter Unlock | ✅ | Ch 5, pageIndex: 28 |
| 4. Discovery Note | ✅ | ClosingPage has discoveryNote |
| 5. Research Archive | ✅ | LESSON 5 RESEARCH ARCHIVE.md |
| 6. Framework Docs | ✅ | REFERENCES LIBRARY updated |

**SEAL STATUS: ✅ FULLY SEALED**

---

### Lesson 6 — The Death of Āminah

**Title:** The Death of Āminah  
**PartDivider Subtitle:** Part 6  
**Chapter:** Ch 6 | **pageIndex:** 35  
**Companion Key:** sirah_journey:6  
**Memory Gem:** Authorial reflection (non-hadith gem — noted in L6 Research Archive)

| Layer | Status | Notes |
|-------|--------|-------|
| 1. Reader Pages | ✅ | PartDivider (Part 6) + segments + Reflection + Closing |
| 2. Companion | ✅ | lesson6 at sirah_journey:6 — all 9 sections complete; this was the template lesson |
| 3. Chapter Unlock | ✅ | Ch 6, pageIndex: 35 |
| 4. Discovery Note | ✅ | ClosingPage has discoveryNote |
| 5. Research Archive | ✅ | LESSON 6 RESEARCH ARCHIVE.md |
| 6. Framework Docs | ✅ | REFERENCES LIBRARY updated |

**SEAL STATUS: ✅ FULLY SEALED**

---

### Lesson 7 — The Death of ʿAbd al-Muṭṭalib

**Title:** Under the Wing of ʿAbd al-Muṭṭalib — and His Death  
**PartDivider Subtitle:** Part 7  
**Chapter:** Ch 7 | **pageIndex:** 42  
**Companion Key:** sirah_journey:7  
**Memory Gem:** Authorial reflection (non-hadith gem — noted in L7 Research Archive)

| Layer | Status | Notes |
|-------|--------|-------|
| 1. Reader Pages | ✅ | PartDivider (Part 7) + segments + Reflection + Closing |
| 2. Companion | ✅ | lesson7 at sirah_journey:7 — all 9 sections complete |
| 3. Chapter Unlock | ✅ | Ch 7, pageIndex: 42 (added in SW v9) |
| 4. Discovery Note | ✅ | ClosingPage has discoveryNote |
| 5. Research Archive | ✅ | LESSON 7 RESEARCH ARCHIVE.md |
| 6. Framework Docs | ✅ | REFERENCES LIBRARY updated |

**SEAL STATUS: ✅ FULLY SEALED**

---

### Lesson 8 — The Journey to Shām with Abū Ṭālib

**Title:** The Journey to Shām with Abū Ṭālib  
**PartDivider Subtitle:** Part 8  
**Chapter:** Ch 8 | **pageIndex:** 50  
**Companion Key:** sirah_journey:8  
**Memory Gem:** Baḥīrā to Abū Ṭālib — Jāmiʿ al-Tirmidhī 3620 (ḥasan ṣaḥīḥ); Sīrat Ibn Hishām

**Note:** The Baḥīrā encounter (meeting the monk at Buṣrā) is narrated WITHIN this lesson (pages 50–56). It is not a separate lesson. The ghost Chapter 9 "Baḥīrā the Monk" was removed in v14 (ED-013).

| Layer | Status | Notes |
|-------|--------|-------|
| 1. Reader Pages | ✅ | PartDivider (Part 8) + segments + Reflection + Closing (includes Baḥīrā content) |
| 2. Companion | ✅ | lesson8 at sirah_journey:8 — all 9 sections complete |
| 3. Chapter Unlock | ✅ | Ch 8, pageIndex: 50 |
| 4. Discovery Note | ✅ | ClosingPage has discoveryNote |
| 5. Research Archive | ✅ | LESSON 8 RESEARCH ARCHIVE.md |
| 6. Framework Docs | ✅ | REFERENCES LIBRARY updated |

**SEAL STATUS: ✅ FULLY SEALED**

---

### Lesson 9 — Al-Amīn: The Trustworthy (Ḥilf al-Fuḍūl)

**Title:** Al-Amīn — The Trustworthy  
**PartDivider Subtitle:** Part 9  
**Chapter:** Ch 9 (was Ch 10 before v14 fix) | **pageIndex:** 57  
**Companion Key:** sirah_journey:9  
**Memory Gem:** The Prophet on Ḥilf al-Fuḍūl — Sīrat Ibn Hishām; substance in Bayhaqī, Dalāʾil al-Nubuwwah

| Layer | Status | Notes |
|-------|--------|-------|
| 1. Reader Pages | ✅ | PartDivider (Part 9) + segments + Reflection + Closing |
| 2. Companion | ✅ | lesson9 at sirah_journey:9 — all 9 sections complete |
| 3. Chapter Unlock | ✅ | Ch 9, pageIndex: 57 (was Ch 10 before ED-013 fix) |
| 4. Discovery Note | ✅ | ClosingPage has discoveryNote |
| 5. Research Archive | ✅ | LESSON 9 RESEARCH ARCHIVE.md |
| 6. Framework Docs | ✅ | REFERENCES LIBRARY updated |

**SEAL STATUS: ✅ FULLY SEALED**

---

### Lesson 10 — Khadījah: A Home Prepared by Allāh

**Title:** Khadījah — A Home Prepared by Allāh  
**PartDivider Subtitle:** Part 10  
**Chapter:** Ch 10 (was Ch 11 before v14 fix) | **pageIndex:** 65  
**Companion Key:** sirah_journey:10  
**Memory Gem:** Musnad Aḥmad, Ḥadīth 24864 ✅ VERIFIED (see ED-012)

| Layer | Status | Notes |
|-------|--------|-------|
| 1. Reader Pages | ✅ | PartDivider (Part 10) + 4 segments + Reflection + Closing |
| 2. Companion | ✅ | lesson10 at sirah_journey:10 — all 9 sections complete; Memory Gem corrected per ED-012 |
| 3. Chapter Unlock | ✅ | Ch 10, pageIndex: 65 (was Ch 11 before ED-013 fix) |
| 4. Discovery Note | ✅ | ClosingPage has discoveryNote |
| 5. Research Archive | ✅ | LESSON 10 RESEARCH ARCHIVE.md |
| 6. Framework Docs | ✅ | REFERENCES LIBRARY updated; ED-012 issued |

**SEAL STATUS: ✅ FULLY SEALED**

---

### Lesson 11 — The Wisdom of Al-Amīn: The Rebuilding of the Kaʿbah

**Title:** The Wisdom of Al-Amīn — The Rebuilding of the Kaʿbah  
**PartDivider Subtitle:** Part 11  
**Chapter:** Ch 12 (in BookDetail.tsx) | **pageIndex:** 72  
**Companion Key:** sirah_journey:11  
**Memory Gem:** Ṣaḥīḥ al-Bukhārī 1583 + Ṣaḥīḥ Muslim 1333a (ʿĀʾishah's narration about the Ḥijr)  
**SW Version:** `our-legacy-v15-lesson11`  
**Bundle:** `index-CHwaZm3u.js` (824,227 bytes)  
**Deploy Date:** 5–6 July 2026  
**Reader Review:** ✅ PASSED — 6 July 2026 (Section 17, L11 Research Archive)

| Layer | Status | Notes |
|-------|--------|-------|
| 1. Reader Pages | ✅ | PartDivider (Part 11) + 4 segments + ReflectionPage + ClosingPage — pages 72–78 |
| 2. Companion | ✅ | lesson11 at sirah_journey:11 — all 9 sections complete; Memory Gem Bukhārī 1583 + Muslim 1333a |
| 3. Chapter Unlock | ✅ | Ch 12, pageIndex: 72 — confirmed live, no "Soon" badge |
| 4. Discovery Note | ✅ | ClosingPage discoveryNote: Ḥijr → Maps (Makkah card), Abū Umayyah + ʿĀʾishah → Profiles |
| 5. Research Archive | ✅ | LESSON 11 RESEARCH ARCHIVE.md — 17 sections including post-deploy reader review |
| 6. Framework Docs | ✅ | RELEASE HISTORY updated (v15-lesson11); this Tracker updated; ED-014 issued |

**SEAL STATUS: ✅ FULLY SEALED — 6 July 2026**

**Reader Review Finding (ED-014):** Three minor wording observations noted (not errors). Decision: seal without correction — none affect comprehension or flow. Candidates for future multi-lesson prose polish pass.

**Phase One seal:** L11 is the final lesson of Phase One — Before Prophethood (L1–L11). The sealing of L11 on 6 July 2026 marks the completion of Phase One.

---

### ✅ PLATFORM MILESTONE — Reader Experience v1.0

**Type:** Platform milestone (not a lesson — no content layers)  
**Date:** 7 July 2026  
**SW Version:** `our-legacy-v16-reader-experience`  
**JS Bundle:** `index-DhbwAEPe.js` | **CSS Bundle:** `index-BgKcku5-.css`  
**Git Commit:** `ab8666a` — `feat(reader): Phase System + Milestone Card System v1.0`  
**Verification:** 12/12 live QA checks PASSED — 7 July 2026

| System | Status | Notes |
|--------|--------|-------|
| Phase System | ✅ FROZEN (6 July 2026) | 9-phase structure; `PHASE_JOURNEY` data; `getPhaseState()` logic in BookDetail.tsx |
| Milestone Card System v1.0 | ✅ FROZEN (7 July 2026) | MC-01 (amber, Phase I complete) + MC-02 (indigo, Phase II opening) |
| Reader Experience v1.0 | ✅ FROZEN (7 July 2026) | MilestoneCardView, session-split logic, handleMilestoneContinue |
| Journey Tab | ✅ LIVE | BookDetail Journey tab — 9 phases, correct phase states, expandable entries |

**Freeze declaration:** No structural reader changes (milestone cards, phase logic, Journey tab structure) are permitted without an Editorial Decision. See READER EXPERIENCE STANDARD.md (folder 23).

---

### Lesson 12 — Retreats to Cave Ḥirāʾ (PLANNED)

**Title (working):** Retreats to Cave Ḥirāʾ — The Spiritual Search Before Revelation  
**PartDivider Subtitle:** Part 12 (planned)  
**Chapter:** Ch 13 (planned) | **pageIndex:** 79 (estimated — if 7-page lesson)  
**Companion Key:** sirah_journey:12 (planned)  
**Phase:** Phase Two — Beginning of Revelation  
**Primary Source (anticipated):** Sīrat Ibn Hishām (Tier 2) + Ṣaḥīḥ al-Bukhārī 3 for transition context

| Layer | Status | Notes |
|-------|--------|-------|
| 1. Reader Pages | ❌ | Not yet written |
| 2. Companion | ❌ | Not yet written |
| 3. Chapter Unlock | ❌ | Ch 13 stub exists in SIRAH_CHAPTERS with no pageIndex — shows "Soon" (correct) |
| 4. Discovery Note | ❌ | Not yet written |
| 5. Research Archive | ❌ | Not yet written |
| 6. Framework Docs | ❌ | Planned |

**SEAL STATUS: ❌ NOT STARTED**

**Editorial boundary note:** L12 covers the years of spiritual retreat (ḥanīfiyyah, withdrawal from Makkah's idol culture, retreats to Ḥirāʾ) up to but NOT including the First Revelation. The First Revelation (Jibrīl's descent, the embrace, the five verses of Sūrat al-ʿAlaq) belongs exclusively to L13.

---

### Lesson 13 — The First Revelation (PLANNED)

**Title (working):** The First Revelation — Iqraʾ  
**Phase:** Phase Two — Beginning of Revelation  
**Primary Source:** Ṣaḥīḥ al-Bukhārī, Ḥadīth 3 (ʿĀʾishah's narration) — Tier One

| Layer | Status | Notes |
|-------|--------|-------|
| All layers | ❌ | Not yet started |

**SEAL STATUS: ❌ NOT STARTED**

**First Revelation Rule (ED-002):** The scene inside Cave Ḥirāʾ — Jibrīl's descent, the embrace, the first five verses of Sūrat al-ʿAlaq — must NOT be narrated in any lesson prior to L13. The ClosingPage of L11 anticipates the retreats to Ḥirāʾ without narrating any revelation. L12 will cover the retreats up to the moment of revelation. L13 narrates the revelation itself.

---

## PAGE INDEX REFERENCE TABLE

| Lesson | Pages (indices) | Count | PartDivider Index |
|--------|----------------|-------|-------------------|
| L1 | 0–6 | 7 | 0 |
| L2 | 7–13 | 7 | 7 |
| L3 | 14–20 | 7 | 14 |
| L4 | 21–27 | 7 | 21 |
| L5 | 28–34 | 7 | 28 |
| L6 | 35–41 | 7 | 35 |
| L7 | 42–49 | 8 | 42 |
| L8 | 50–56 | 7 | 50 |
| L9 | 57–64 | 8 | 57 |
| L10 | 65–71 | 7 | 65 |
| L11 | 72–78 | 7 | 72 |
| **Total** | **0–78** | **79** | — |

**Progress denominator:** `saved / 78` (last page index = 78)  
**libraryData.ts formula:** `Math.min(100, Math.round((saved / 78) * 100))`  
**Updated:** 6 July 2026 — L11 added (pages 72–78, denominator 71 → 78)

---

## COMPANION EXPORT MAP (CURRENT STATE)

```typescript
export const lessonEnrichmentMap: Record<string, LessonEnrichment> = {
  "sirah_journey:0":  lesson0,   // L1 — Introduction to Sīrah
  "sirah_journey:1":  lesson1,   // L2 — The Meccan Period
  // sirah_journey:2 — intentionally skipped (Part 2 subtitle absent in readerContent.ts)
  "sirah_journey:3":  lesson3,   // L3 — Year of the Elephant
  "sirah_journey:4":  lesson4,   // L4 — Ḥalīmah al-Saʿdiyyah
  "sirah_journey:5":  lesson5,   // L5 — Opening of the Chest
  "sirah_journey:6":  lesson6,   // L6 — Death of Āminah
  "sirah_journey:7":  lesson7,   // L7 — Death of ʿAbd al-Muṭṭalib
  "sirah_journey:8":  lesson8,   // L8 — Journey to Shām
  "sirah_journey:9":  lesson9,   // L9 — Al-Amīn / Ḥilf al-Fuḍūl
  "sirah_journey:10": lesson10,  // L10 — Khadījah
  "sirah_journey:11": lesson11,  // L11 — The Rebuilding of the Kaʿbah ✅ SEALED 6 July 2026
  // sirah_journey:12 — reserved for L12 (Retreats to Cave Ḥirāʾ)
  // sirah_journey:13 — reserved for L13 (First Revelation)
};
```

---

## HOW TO UPDATE THIS TRACKER

When a new lesson is sealed:
1. Add a row to the Summary Table
2. Add a full Detailed Status section below
3. Update the Page Index Reference Table (new rows + total)
4. Update the Companion Export Map
5. Update progress denominator reference
6. Mark SEAL STATUS as ✅ FULLY SEALED
7. Commit this file with the lesson deploy commit
