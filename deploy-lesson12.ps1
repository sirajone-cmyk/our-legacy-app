# deploy-lesson12.ps1
# OUR LEGACY — Lesson 12: Retreats to Cave Hira
# Gate 3 APPROVED — 8 July 2026
# Deploys: readerContent.ts (L12 pages), lessonEnrichmentData.ts (L12 Companion),
#          BookDetail.tsx (pageIndex 80 + description), libraryData.ts (denominator 84)
#          MILESTONE_OPENING_CARDS + helper exports in readerContent.ts
#          BookDetail.tsx end restored (ProfilesTab, ReferencesTab, export)

$ErrorActionPreference = "Stop"

# ── Paths ──────────────────────────────────────────────────────────────────────
$OneDrive  = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP"
$Dev       = "C:\Dev\SirajOne\OUR_LEGACY_APP"
$WebApp    = "$Dev\apps\web"
$SwFile    = "$WebApp\public\sw.js"

Write-Host ""
Write-Host "=== OUR LEGACY — LESSON 12 DEPLOY ===" -ForegroundColor Cyan
Write-Host "Cave Hira - Before the Word, the Silence" -ForegroundColor Cyan
Write-Host ""

# ── Step 1: Sync OneDrive -> Dev ──────────────────────────────────────────────
Write-Host "[1/6] Syncing OneDrive -> Dev..." -ForegroundColor Yellow
robocopy $OneDrive $Dev /E /XO /XD ".git" "node_modules" "dist" ".firebase" /NFL /NDL /NJH /NJS | Out-Null
Write-Host "      Sync complete." -ForegroundColor Green

# ── Step 2: Update SW cache version ───────────────────────────────────────────
Write-Host "[2/6] Updating service worker cache version..." -ForegroundColor Yellow
$sw = Get-Content $SwFile -Raw
$sw = $sw -replace 'CACHE_NAME = "our-legacy-v\d+[^"]*"', 'CACHE_NAME = "our-legacy-v17-lesson12"'
Set-Content $SwFile $sw -Encoding UTF8
Write-Host "      SW -> our-legacy-v17-lesson12" -ForegroundColor Green

# ── Step 3: TypeScript check ───────────────────────────────────────────────────
Write-Host "[3/6] TypeScript check..." -ForegroundColor Yellow
Set-Location $WebApp
$tsc = npx tsc --noEmit 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "TYPESCRIPT ERRORS:" -ForegroundColor Red
    Write-Host $tsc
    exit 1
}
Write-Host "      0 errors." -ForegroundColor Green

# ── Step 4: Build ─────────────────────────────────────────────────────────────
Write-Host "[4/6] Building..." -ForegroundColor Yellow
npm run build 2>&1 | Out-Null
if ($LASTEXITCODE -ne 0) { Write-Host "BUILD FAILED" -ForegroundColor Red; exit 1 }
Write-Host "      Build complete." -ForegroundColor Green

# ── Step 5: Deploy to Firebase ────────────────────────────────────────────────
Write-Host "[5/6] Deploying to Firebase..." -ForegroundColor Yellow
firebase deploy --only hosting 2>&1 | Out-Null
if ($LASTEXITCODE -ne 0) { Write-Host "DEPLOY FAILED" -ForegroundColor Red; exit 1 }
Write-Host "      Live: https://sirajone-786.web.app" -ForegroundColor Green

# ── Step 6: Git commit ────────────────────────────────────────────────────────
Write-Host "[6/6] Committing to Git..." -ForegroundColor Yellow
Set-Location $Dev
git add -A
$commitMsg = @"
feat: Lesson 12 - Retreats to Cave Hira

- Add L12 reader pages (indices 80-85): PartDivider, Segments 1-3, Reflection, Closing
- Add L12 Companion (lessonEnrichmentData.ts: sirah_journey:12)
- Add MILESTONE_OPENING_CARDS with MC-02 (Phase II opening card)
- Add helper exports: getFeaturedReaderLesson, getReaderLessonById, getLessonCover
- Restore BookDetail.tsx end (ProfilesTab, ReferencesTab conditionals + export)
- Update BookDetail.tsx: Chapter 12 pageIndex 80 + corrected description
- Update libraryData.ts progress denominator 78 to 84
- SW cache: our-legacy-v17-lesson12
- ED-002 BOUNDARY: lesson ends at boundary phrase, L13 content excluded
- Gate 3 APPROVED: 0 TS errors, all 5 anchor quotations, Blueprint followed
"@
git commit -m $commitMsg
git push origin main
Write-Host "      Committed and pushed." -ForegroundColor Green

Write-Host ""
Write-Host "=== LESSON 12 DEPLOYED ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "Verification checklist:" -ForegroundColor White
Write-Host "  [ ] sirajone-786.web.app loads" -ForegroundColor Gray
Write-Host "  [ ] Chapter 12 'Retreats to Cave Hira' visible in Chapters tab" -ForegroundColor Gray
Write-Host "  [ ] Chapter 12 unlocked (no lock icon)" -ForegroundColor Gray
Write-Host "  [ ] Part Divider renders (index 80)" -ForegroundColor Gray
Write-Host "  [ ] Segment 1 hadith: falaq al-subh dawn simile" -ForegroundColor Gray
Write-Host "  [ ] Segment 2 hadith: hubbiba ilayhi al-khala" -ForegroundColor Gray
Write-Host "  [ ] Segment 3 hadith: raja'a ila Khadijah" -ForegroundColor Gray
Write-Host "  [ ] Reflection page renders (3 questions)" -ForegroundColor Gray
Write-Host "  [ ] Closing ends with: hatta ja'ahu al-haqq" -ForegroundColor Gray
Write-Host "  [ ] Companion CTA appears before Closing page" -ForegroundColor Gray
Write-Host "  [ ] Companion opens and shows all sections" -ForegroundColor Gray
Write-Host "  [ ] Progress bar reflects position in 85-page range" -ForegroundColor Gray
Write-Host ""
