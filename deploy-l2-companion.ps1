$ErrorActionPreference = "Stop"
$ProjectRoot = "C:\Dev\SirajOne\OUR_LEGACY_APP"
$WebDir     = "$ProjectRoot\apps\web"
$OneDrive   = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP"

Write-Host ""
Write-Host "=== STEP 1: Sync lessonEnrichmentData.ts from OneDrive to Dev ===" -ForegroundColor Cyan
Copy-Item "$OneDrive\apps\web\src\data\lessonEnrichmentData.ts" `
          "$WebDir\src\data\lessonEnrichmentData.ts" -Force
Write-Host "Synced" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 2: Verify sirah_journey:1 key is present ===" -ForegroundColor Cyan
$content = Get-Content "$WebDir\src\data\lessonEnrichmentData.ts" -Raw
if ($content -notmatch '"sirah_journey:1"') { throw "ERROR: sirah_journey:1 key not found. Aborting." }
if ($content -notmatch 'const lesson1') { throw "ERROR: lesson1 const not found. Aborting." }
Write-Host "sirah_journey:1 key and lesson1 const confirmed" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 3: TypeScript check ===" -ForegroundColor Cyan
Set-Location $WebDir
npx tsc --noEmit
if ($LASTEXITCODE -ne 0) { throw "TypeScript errors found" }
Write-Host "TypeScript: 0 errors" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 4: Clean build ===" -ForegroundColor Cyan
if (Test-Path "$WebDir\dist") { Remove-Item "$WebDir\dist" -Recurse -Force }
npm run build
if ($LASTEXITCODE -ne 0) { throw "Build failed" }
Write-Host "Build complete" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 5: Deploy to Firebase ===" -ForegroundColor Cyan
Set-Location $ProjectRoot
firebase deploy --only hosting
if ($LASTEXITCODE -ne 0) { throw "Firebase deploy failed" }
Write-Host "Deployed to Firebase" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 6: Git commit and push ===" -ForegroundColor Cyan
git add apps/web/src/data/lessonEnrichmentData.ts
git commit -m "content: add Lesson 2 Companion - The Meccan Period (sirah_journey:1)"
git push origin main
Write-Host "Pushed to GitHub" -ForegroundColor Green

Write-Host ""
Write-Host "=== ALL DONE ===" -ForegroundColor Green
Write-Host "Verify at sirajone-786.web.app:" -ForegroundColor Yellow
Write-Host "  1. Read The Meccan Period to the Reflection page -> Companion CTA appears" -ForegroundColor Yellow
Write-Host "  2. Open Companion -> Memory Gem = Quran 14:37 (valley with no cultivation)" -ForegroundColor Yellow
Write-Host "  3. Authentication Notes -> 5 entries including Scholarly Discussion on 'two sacrificed ones'" -ForegroundColor Yellow
