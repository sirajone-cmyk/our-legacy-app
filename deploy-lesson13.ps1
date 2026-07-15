# deploy-lesson13.ps1
# OUR LEGACY — Lesson 13: First Revelation — Iqraʾ
# Gate 3 APPROVED — 13 July 2026
# Reader Review PASSED WITH REQUIRED CORRECTIONS — 13 July 2026
# CR-01 RESOLVED — 13 July 2026
#
# Deploys: readerContent.ts (L13 pages, indices 86–92)
#          lessonEnrichmentData.ts (L13 Companion: sirah_journey:13)
#          BookDetail.tsx (pageIndex 86 + description)
#          libraryData.ts (denominator 92)
# SW version: our-legacy-v18-lesson13
#
# CRITICAL: CR-01 corrected wording must be present before deploy.
# AQ-2 third occurrence: «مَا أَنَا بِقَارِئٍ» must appear at all three structural
# positions in the three-fold embrace sequence of index 87.

$ErrorActionPreference = "Stop"

# ── Paths ──────────────────────────────────────────────────────────────────────
$OneDrive  = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP"
$Dev       = "C:\Dev\SirajOne\OUR_LEGACY_APP"
$WebApp    = "$Dev\apps\web"
$SwFile    = "$WebApp\public\sw.js"
$ReaderContent = "$Dev\apps\web\src\data\readerContent.ts"

Write-Host ""
Write-Host "=== OUR LEGACY — LESSON 13 DEPLOY ===" -ForegroundColor Cyan
Write-Host "First Revelation — Iqra'" -ForegroundColor Cyan
Write-Host ""

# ── Pre-flight: Verify CR-01 in OneDrive source ────────────────────────────────
Write-Host "[PRE] Verifying CR-01 in OneDrive source..." -ForegroundColor Yellow
$oneDriveReader = "$OneDrive\apps\web\src\data\readerContent.ts"
$content = Get-Content $oneDriveReader -Raw -Encoding UTF8
if ($content -match "The same response\.") {
    Write-Host "PREFLIGHT FAILED: 'The same response.' found in OneDrive readerContent.ts" -ForegroundColor Red
    Write-Host "CR-01 has not been applied. Deploy blocked." -ForegroundColor Red
    exit 1
}
# Verify the three-fold structure beats are present (ASCII-safe check; Arabic verified separately)
$beatTwo = ($content -match "A second time\. The embrace\. The pressing to the limit\. The release\. The command\.")
$beatThree = ($content -match "A third time\. The embrace\.")
if (-not $beatTwo -or -not $beatThree) {
    Write-Host "PREFLIGHT FAILED: Three-fold embrace structure beats missing. CR-01 may not be applied correctly." -ForegroundColor Red
    exit 1
}
Write-Host "      CR-01 verified: 'The same response.' absent; three-fold structure intact." -ForegroundColor Green

# ── Step 1: Sync OneDrive -> Dev ──────────────────────────────────────────────
Write-Host "[1/6] Syncing OneDrive -> Dev..." -ForegroundColor Yellow
robocopy $OneDrive $Dev /E /XO /XD ".git" "node_modules" "dist" ".firebase" /NFL /NDL /NJH /NJS | Out-Null
Write-Host "      Sync complete." -ForegroundColor Green

# ── Post-sync: Verify CR-01 in Dev ────────────────────────────────────────────
Write-Host "[1b]  Verifying CR-01 in Dev source after sync..." -ForegroundColor Yellow
$devContent = Get-Content $ReaderContent -Raw -Encoding UTF8
if ($devContent -match "The same response\.") {
    Write-Host "POST-SYNC FAILED: 'The same response.' still present in Dev readerContent.ts" -ForegroundColor Red
    Write-Host "Sync did not propagate CR-01 correctly. Deploy blocked." -ForegroundColor Red
    exit 1
}
Write-Host "      CR-01 confirmed in Dev." -ForegroundColor Green

# ── Step 2: Update SW cache version ───────────────────────────────────────────
Write-Host "[2/6] Updating service worker cache version..." -ForegroundColor Yellow
$sw = Get-Content $SwFile -Raw
if ($sw -match 'CACHE_NAME = "our-legacy-v18-lesson13"') {
    Write-Host "      SW already at our-legacy-v18-lesson13." -ForegroundColor Green
} else {
    $sw = $sw -replace 'CACHE_NAME = "our-legacy-v\d+[^"]*"', 'CACHE_NAME = "our-legacy-v18-lesson13"'
    Set-Content $SwFile $sw -Encoding UTF8
    Write-Host "      SW -> our-legacy-v18-lesson13" -ForegroundColor Green
}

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
npm run build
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
feat: Lesson 13 - First Revelation - Iqra

- Add L13 reader pages (indices 86-92): PartDivider, Segments 1-4, Reflection, Closing
- Add L13 Companion (lessonEnrichmentData.ts: sirah_journey:13)
- Update BookDetail.tsx: Chapter 13 pageIndex 86
- Update libraryData.ts progress denominator 84 to 92
- CR-01 RESOLVED: AQ-2 third occurrence displayed in full Arabic in three-fold embrace
- SW cache: our-legacy-v18-lesson13
- Sources: Sahih al-Bukhari 3 + Sahih Muslim 160a (Tier One)
- Boundary: fa-ja'ahu al-malak -> ansuruka nasran mu'azzara
- Gate 3 APPROVED: 0 TS errors | Reader Review PASSED | CR-01 RESOLVED
"@
git commit -m $commitMsg
git push origin main
Write-Host "      Committed and pushed." -ForegroundColor Green

Write-Host ""
Write-Host "=== LESSON 13 DEPLOYED ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "Verification checklist:" -ForegroundColor White
Write-Host "  [ ] sirajone-786.web.app loads" -ForegroundColor Gray
Write-Host "  [ ] Chapter 13 'First Revelation - Iqra' visible in Chapters tab" -ForegroundColor Gray
Write-Host "  [ ] Chapter 13 unlocked (no lock icon)" -ForegroundColor Gray
Write-Host "  [ ] Part Divider renders (index 86)" -ForegroundColor Gray
Write-Host "  [ ] Segment 1 hadith: fa-ja'ahu al-malak fa-qala iqra' (index 87)" -ForegroundColor Gray
Write-Host "  [ ] Three-fold embrace: AQ-2 appears in Arabic at all 3 occurrences" -ForegroundColor Gray
Write-Host "  [ ] Quran 96:1-5 Arabic block renders correctly (index 87)" -ForegroundColor Gray
Write-Host "  [ ] Segment 2 hadith: yarju fu'aduh (index 88)" -ForegroundColor Gray
Write-Host "  [ ] Segment 3 hadith: Khadijah's five qualities in Arabic (index 89)" -ForegroundColor Gray
Write-Host "  [ ] Segment 4 hadith: hatha al-Namusus (index 90)" -ForegroundColor Gray
Write-Host "  [ ] AQ-9: ansuruka nasran mu'azzara on own line (index 90)" -ForegroundColor Gray
Write-Host "  [ ] Reflection renders 5 questions (index 91)" -ForegroundColor Gray
Write-Host "  [ ] Closing ends with pledge paragraph (index 92)" -ForegroundColor Gray
Write-Host "  [ ] Companion CTA appears before Closing page" -ForegroundColor Gray
Write-Host "  [ ] Companion opens and shows all sections for L13" -ForegroundColor Gray
Write-Host "  [ ] Progress bar reflects position in 92-page range" -ForegroundColor Gray
Write-Host "  [ ] Service worker updated (force-refresh / incognito to verify)" -ForegroundColor Gray
Write-Host ""
