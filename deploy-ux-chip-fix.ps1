$ErrorActionPreference = "Stop"
$ProjectRoot = "C:\Dev\SirajOne\OUR_LEGACY_APP"
$WebDir = "$ProjectRoot\apps\web"
$OneDriveDir = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP"

Write-Host ""
Write-Host "=== STEP 1: Sync from OneDrive to Dev ===" -ForegroundColor Cyan
Copy-Item "$OneDriveDir\apps\web\src\components\library\BookDetail.tsx" `
          "$WebDir\src\components\library\BookDetail.tsx" -Force
Copy-Item "$OneDriveDir\apps\web\src\data\bookEnrichmentData.ts" `
          "$WebDir\src\data\bookEnrichmentData.ts" -Force
Write-Host "Synced BookDetail.tsx, bookEnrichmentData.ts" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 2: TypeScript check ===" -ForegroundColor Cyan
Set-Location $WebDir
npx tsc --noEmit
if ($LASTEXITCODE -ne 0) { throw "TypeScript errors found" }
Write-Host "TypeScript: 0 errors" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 3: Production build ===" -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) { throw "Build failed" }
Write-Host "Build complete" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 4: Deploy to Firebase ===" -ForegroundColor Cyan
Set-Location $ProjectRoot
firebase deploy --only hosting
if ($LASTEXITCODE -ne 0) { throw "Firebase deploy failed" }
Write-Host "Deployed to Firebase" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 5: Git commit and push ===" -ForegroundColor Cyan
git add apps/web/src/components/library/BookDetail.tsx
git add apps/web/src/data/bookEnrichmentData.ts
git commit -m "ux: replace developer-facing chip labels with reader-friendly educational text"
git push origin main
Write-Host "Pushed to GitHub" -ForegroundColor Green

Write-Host ""
Write-Host "=== ALL DONE ===" -ForegroundColor Green
Write-Host "UX chip-label fixes are live at sirajone-786.web.app" -ForegroundColor Green
Write-Host "Verify 1: Profiles tab - each card shows lesson titles only, no Lesson N prefix." -ForegroundColor Yellow
Write-Host "Verify 2: Maps tab - Makkah chip and Al-Abwaa chip show reader-friendly labels." -ForegroundColor Yellow
