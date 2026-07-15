$ErrorActionPreference = "Stop"
$ProjectRoot = "C:\Dev\SirajOne\OUR_LEGACY_APP"
$WebDir     = "$ProjectRoot\apps\web"
$OneDrive   = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP"

Write-Host ""
Write-Host "=== STEP 1: Sync lessonEnrichmentData.ts from OneDrive ===" -ForegroundColor Cyan
Copy-Item "$OneDrive\apps\web\src\data\lessonEnrichmentData.ts" `
          "$WebDir\src\data\lessonEnrichmentData.ts" -Force
Write-Host "Synced lessonEnrichmentData.ts" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 2: Sync sw.js from OneDrive ===" -ForegroundColor Cyan
Copy-Item "$OneDrive\apps\web\public\sw.js" `
          "$WebDir\public\sw.js" -Force
Write-Host "Synced sw.js" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 3: Verify sw.js has new cache name ===" -ForegroundColor Cyan
$swContent = Get-Content "$WebDir\public\sw.js" -Raw
if ($swContent -notmatch 'our-legacy-v7-l2-companion') {
    throw "ERROR: sw.js still has old CACHE_NAME. Aborting."
}
Write-Host "CACHE_NAME = our-legacy-v7-l2-companion confirmed" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 4: Verify sirah_journey:1 key is present ===" -ForegroundColor Cyan
$content = Get-Content "$WebDir\src\data\lessonEnrichmentData.ts" -Raw
if ($content -notmatch '"sirah_journey:1"') { throw "ERROR: sirah_journey:1 key not found. Aborting." }
if ($content -notmatch 'const lesson1') { throw "ERROR: lesson1 const not found. Aborting." }
Write-Host "sirah_journey:1 key and lesson1 const confirmed" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 5: TypeScript check ===" -ForegroundColor Cyan
Set-Location $WebDir
npx tsc --noEmit
if ($LASTEXITCODE -ne 0) { throw "TypeScript errors found" }
Write-Host "TypeScript: 0 errors" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 6: Clean build ===" -ForegroundColor Cyan
if (Test-Path "$WebDir\dist") { Remove-Item "$WebDir\dist" -Recurse -Force }
npm run build
if ($LASTEXITCODE -ne 0) { throw "Build failed" }
Write-Host "Build complete" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 7: Deploy to Firebase ===" -ForegroundColor Cyan
Set-Location $ProjectRoot
firebase deploy --only hosting
if ($LASTEXITCODE -ne 0) { throw "Firebase deploy failed" }
Write-Host "Deployed to Firebase" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 8: Git commit ===" -ForegroundColor Cyan
git add apps/web/src/data/lessonEnrichmentData.ts apps/web/public/sw.js
git commit -m "fix: bump SW cache to v7 — force L2 Companion bundle refresh"
git push origin main
Write-Host "Pushed to GitHub" -ForegroundColor Green

Write-Host ""
Write-Host "=== ALL DONE ===" -ForegroundColor Green
Write-Host "The new SW cache name forces all returning users to get the fresh bundle." -ForegroundColor Yellow
Write-Host "Verify at sirajone-786.web.app:" -ForegroundColor Yellow
Write-Host "  1. Open a new private window (bypasses browser cache entirely)" -ForegroundColor Yellow
Write-Host "  2. Read The Meccan Period to the Reflection page (13/49)" -ForegroundColor Yellow
Write-Host "  3. Companion CTA appears — 'Open Lesson Companion ->'" -ForegroundColor Yellow
Write-Host "  4. Memory Gem = Quran 14:37 (valley with no cultivation)" -ForegroundColor Yellow
