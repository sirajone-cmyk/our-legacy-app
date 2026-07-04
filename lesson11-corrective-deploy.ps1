# ==============================================================================
# OUR LEGACY - Lesson 11 CORRECTIVE Deploy Script
# Lesson: The Rebuilding of the Ka'bah
# SW Version: our-legacy-v14-chapter-fix  -->  our-legacy-v15-lesson11
#
# Save to:  C:\Dev\SirajOne\OUR_LEGACY_APP\lesson11-corrective-deploy.ps1
# Run from: C:\Dev\SirajOne\OUR_LEGACY_APP
#
# Fixes vs original lesson11-deploy.ps1:
#   FIX 1 - Hydrate OneDrive files before copying (prevents stale-stub reads)
#   FIX 2 - Verify each file after Copy-Item (abort if key string missing)
#   FIX 3 - SW regex now uses double-quote pattern to match sw.js correctly
#   FIX 4 - Verify build output (bundle + sw.js) before Firebase deploy
# ==============================================================================

$ErrorActionPreference = "Stop"

$OneDrivePath = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP"
$DevPath      = "C:\Dev\SirajOne\OUR_LEGACY_APP"
$WebDir       = "$DevPath\apps\web"
$SwFile       = "$WebDir\public\sw.js"

Write-Host "=== OUR LEGACY Lesson 11 CORRECTIVE Deploy ===" -ForegroundColor Cyan
Write-Host ""

# ------------------------------------------------------------------------------
# STEP 1 - Hydrate OneDrive files (force download from cloud before copying)
# ------------------------------------------------------------------------------

Write-Host "Step 1 - Hydrating OneDrive files (forcing local download)..." -ForegroundColor Yellow

$HydrationFiles = @(
    "$OneDrivePath\apps\web\src\data\readerContent.ts",
    "$OneDrivePath\apps\web\src\components\library\BookDetail.tsx",
    "$OneDrivePath\apps\web\src\data\lessonEnrichmentData.ts",
    "$OneDrivePath\apps\web\src\data\bookEnrichmentData.ts",
    "$OneDrivePath\apps\web\src\data\libraryData.ts"
)

foreach ($f in $HydrationFiles) {
    $null = Get-Content $f -Raw -Encoding UTF8
    $size = (Get-Item $f).Length
    $name = Split-Path $f -Leaf
    if ($size -lt 2048) {
        Write-Host "  ABORT: $name is only $size bytes after hydration - still a stub?" -ForegroundColor Red
        Write-Host "  Wait for OneDrive to finish syncing, then re-run." -ForegroundColor Yellow
        exit 1
    }
    Write-Host "  Hydrated: $name ($size bytes)"
}

Write-Host "Hydration complete." -ForegroundColor Green
Write-Host ""

# ------------------------------------------------------------------------------
# STEP 2 - Sync source files from OneDrive to Dev, verify each copy
# ------------------------------------------------------------------------------

Write-Host "Step 2 - Syncing source files (with post-copy verification)..." -ForegroundColor Yellow

function Sync-AndVerify {
    param(
        [string]$RelPath,
        [string]$VerifyString,
        [string]$Label
    )
    $Src = "$OneDrivePath\$RelPath"
    $Dst = "$DevPath\$RelPath"

    Copy-Item -Path $Src -Destination $Dst -Force

    $content = Get-Content $Dst -Raw -Encoding UTF8
    if (-not $content.Contains($VerifyString)) {
        Write-Host ""
        Write-Host "  ABORT: Verification FAILED for $Label" -ForegroundColor Red
        Write-Host "  Expected string not found in destination file:" -ForegroundColor Red
        Write-Host "    $VerifyString" -ForegroundColor Yellow
        Write-Host "  OneDrive may not have finished syncing." -ForegroundColor Yellow
        Write-Host "  Wait for OneDrive sync, then re-run this script." -ForegroundColor Yellow
        exit 1
    }
    $size = (Get-Item $Dst).Length
    Write-Host "  PASS: $Label ($size bytes)" -ForegroundColor Green
}

Sync-AndVerify `
    -RelPath "apps\web\src\data\readerContent.ts" `
    -VerifyString "LESSON 11: The Rebuilding" `
    -Label "readerContent.ts"

Sync-AndVerify `
    -RelPath "apps\web\src\components\library\BookDetail.tsx" `
    -VerifyString "pageIndex: 72," `
    -Label "BookDetail.tsx"

Sync-AndVerify `
    -RelPath "apps\web\src\data\lessonEnrichmentData.ts" `
    -VerifyString "sirah_journey:11" `
    -Label "lessonEnrichmentData.ts"

Sync-AndVerify `
    -RelPath "apps\web\src\data\bookEnrichmentData.ts" `
    -VerifyString "proposer of the cloth solution" `
    -Label "bookEnrichmentData.ts"

Sync-AndVerify `
    -RelPath "apps\web\src\data\libraryData.ts" `
    -VerifyString "saved / 78" `
    -Label "libraryData.ts"

Write-Host "All 5 files synced and verified." -ForegroundColor Green
Write-Host ""

# ------------------------------------------------------------------------------
# STEP 3 - TypeScript check
# ------------------------------------------------------------------------------

Write-Host "Step 3 - TypeScript check..." -ForegroundColor Yellow
Set-Location $WebDir
& npx tsc --noEmit
if ($LASTEXITCODE -ne 0) {
    Write-Host "ABORT - TypeScript errors found. Fix before deploying." -ForegroundColor Red
    exit 1
}
Write-Host "TypeScript passed - 0 errors" -ForegroundColor Green
Write-Host ""

# ------------------------------------------------------------------------------
# STEP 4 - Update service worker cache version
# FIX: outer PS single-quote delimiter; inner pattern matches double-quote content
# The original script used a single-quote regex pattern but sw.js uses double quotes
# ------------------------------------------------------------------------------

Write-Host "Step 4 - Updating service worker to our-legacy-v15-lesson11..." -ForegroundColor Yellow
$SwContent = Get-Content -Path $SwFile -Raw

$SwUpdated = $SwContent -replace 'const CACHE_NAME = "[^"]*"', 'const CACHE_NAME = "our-legacy-v15-lesson11"'

if (-not $SwUpdated.Contains('our-legacy-v15-lesson11')) {
    Write-Host "ABORT: SW regex replacement failed - pattern did not match." -ForegroundColor Red
    Write-Host "Current CACHE_NAME line in sw.js:" -ForegroundColor Yellow
    ($SwContent -split "`n") | Where-Object { $_ -match "CACHE_NAME" } | Select-Object -First 5 | ForEach-Object {
        Write-Host "  $_"
    }
    exit 1
}

[System.IO.File]::WriteAllText($SwFile, $SwUpdated, [System.Text.Encoding]::UTF8)
Write-Host "SW updated to our-legacy-v15-lesson11" -ForegroundColor Green
Write-Host ""

# ------------------------------------------------------------------------------
# STEP 5 - Production build
# ------------------------------------------------------------------------------

Write-Host "Step 5 - Building production bundle..." -ForegroundColor Yellow
Set-Location $WebDir
& npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "ABORT - Build failed." -ForegroundColor Red
    exit 1
}
Write-Host "Build complete" -ForegroundColor Green
Write-Host ""

# ------------------------------------------------------------------------------
# STEP 6 - Verify build output before deploying
# ------------------------------------------------------------------------------

Write-Host "Step 6 - Verifying build output..." -ForegroundColor Yellow

$DistPath   = "$WebDir\dist"
$DistSwPath = "$DistPath\sw.js"

$DistSwContent = Get-Content $DistSwPath -Raw
if (-not $DistSwContent.Contains('our-legacy-v15-lesson11')) {
    Write-Host "  ABORT: dist/sw.js missing v15 cache name." -ForegroundColor Red
    exit 1
}
Write-Host "  PASS: dist/sw.js has our-legacy-v15-lesson11" -ForegroundColor Green

$BundleFile = Get-ChildItem "$DistPath\assets" -Filter "index-*.js" |
              Sort-Object LastWriteTime -Descending |
              Select-Object -First 1
$Bundle = Get-Content $BundleFile.FullName -Raw

if (-not $Bundle.Contains("Rebuilding of the Ka")) {
    Write-Host "  ABORT: Bundle missing Lesson 11 reader content." -ForegroundColor Red
    exit 1
}
Write-Host "  PASS: Bundle contains Lesson 11 reader content" -ForegroundColor Green

if (-not $Bundle.Contains("pageIndex:72")) {
    Write-Host "  ABORT: Bundle missing pageIndex:72." -ForegroundColor Red
    exit 1
}
Write-Host "  PASS: Bundle contains pageIndex:72 (chapter 11 unlock)" -ForegroundColor Green

if (-not $Bundle.Contains("proposer of the cloth solution")) {
    Write-Host "  ABORT: Bundle missing Abu Umayyah profile." -ForegroundColor Red
    exit 1
}
Write-Host "  PASS: Bundle contains Abu Umayyah profile" -ForegroundColor Green

Write-Host "  Bundle file: $($BundleFile.Name)" -ForegroundColor Gray
Write-Host "All build output checks passed." -ForegroundColor Green
Write-Host ""

# ------------------------------------------------------------------------------
# STEP 7 - Firebase deploy
# ------------------------------------------------------------------------------

Write-Host "Step 7 - Deploying to Firebase Hosting..." -ForegroundColor Yellow
Set-Location $DevPath
& firebase deploy --only hosting
if ($LASTEXITCODE -ne 0) {
    Write-Host "ABORT - Firebase deploy failed." -ForegroundColor Red
    exit 1
}
Write-Host "Firebase deploy complete" -ForegroundColor Green
Write-Host ""

# ------------------------------------------------------------------------------
# STEP 8 - Git commit and push
# ------------------------------------------------------------------------------

Write-Host "Step 8 - Committing to Git..." -ForegroundColor Yellow
Set-Location $DevPath
& git add -A
& git commit -m "feat: Lesson 11 - Rebuilding of the Kabah (corrective deploy)

Files synced from OneDrive (all verified before build):
- readerContent.ts: 7 reader pages added (indices 72-78)
- BookDetail.tsx: pageIndex:72 + Hijr map bullet
- lessonEnrichmentData.ts: lesson11 companion (Bukhari 1583 / Muslim 1333a)
- bookEnrichmentData.ts: Abu Umayyah ibn al-Mughirah profile
- libraryData.ts: progress denominator updated 71 -> 78

SW bumped: our-legacy-v14-chapter-fix -> our-legacy-v15-lesson11

Original deploy failure root causes:
1. SW regex used single-quote pattern; sw.js uses double quotes (0 replacements)
2. OneDrive stubs: Copy-Item read cached versions; no post-copy verification
3. Corrective script was never executed as a complete script"
& git push origin main
Write-Host "Git commit and push complete" -ForegroundColor Green
Write-Host ""

# ------------------------------------------------------------------------------
# Done
# ------------------------------------------------------------------------------

Write-Host "=========================================" -ForegroundColor Green
Write-Host "  LESSON 11 CORRECTIVE DEPLOY COMPLETE  " -ForegroundColor Green
Write-Host "  SW: our-legacy-v15-lesson11            " -ForegroundColor Green
Write-Host "  Pages: 79 total (indices 0-78)         " -ForegroundColor Green
Write-Host "  Progress denominator: 78               " -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next step: Run the full live verification on sirajone-786.web.app"
Write-Host ""
