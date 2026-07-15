$ErrorActionPreference = "Stop"
$ProjectRoot = "C:\Dev\SirajOne\OUR_LEGACY_APP"
$WebDir = "$ProjectRoot\apps\web"
$OneDriveDir = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP"

Write-Host ""
Write-Host "=== STEP 1: Sync from OneDrive to Dev ===" -ForegroundColor Cyan
Copy-Item "$OneDriveDir\apps\web\src\data\readerContent.ts" `
          "$WebDir\src\data\readerContent.ts" -Force
Copy-Item "$OneDriveDir\apps\web\src\components\EbookReader.tsx" `
          "$WebDir\src\components\EbookReader.tsx" -Force
Copy-Item "$OneDriveDir\apps\web\src\styles\global.css" `
          "$WebDir\src\styles\global.css" -Force
Copy-Item "$OneDriveDir\apps\web\src\App.tsx" `
          "$WebDir\src\App.tsx" -Force
Write-Host "Synced readerContent.ts, EbookReader.tsx, global.css, App.tsx" -ForegroundColor Green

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
git add apps/web/src/data/readerContent.ts
git add apps/web/src/components/EbookReader.tsx
git add apps/web/src/styles/global.css
git add apps/web/src/App.tsx
git commit -m "feature: add lesson discovery notes and reader return to book detail"
git push origin main
Write-Host "Pushed to GitHub" -ForegroundColor Green

Write-Host ""
Write-Host "=== ALL DONE ===" -ForegroundColor Green
Write-Host "Both feature-discovery changes are live at sirajone-786.web.app" -ForegroundColor Green
Write-Host "Test 1: Read to any closing page. Gold discovery note should appear below the Coming Next preview." -ForegroundColor Yellow
Write-Host "Test 2: Tap the back arrow from the reader. You should land on the Book Detail page (5 tabs), not the Library." -ForegroundColor Yellow
