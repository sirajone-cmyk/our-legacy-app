$ErrorActionPreference = "Stop"
$DevFile = "C:\Dev\SirajOne\OUR_LEGACY_APP\apps\web\src\data\lessonEnrichmentData.ts"
$WebDir  = "C:\Dev\SirajOne\OUR_LEGACY_APP\apps\web"
$ProjDir = "C:\Dev\SirajOne\OUR_LEGACY_APP"

Write-Host ""
Write-Host "=== STEP 1: Check current Dev file ===" -ForegroundColor Cyan
$content = Get-Content $DevFile -Raw -Encoding UTF8

if ($content -match '"sirah_journey:5"') {
    Write-Host "sirah_journey:5 already present in Dev file." -ForegroundColor Green
} else {
    Write-Host "sirah_journey:5 MISSING — patching now..." -ForegroundColor Yellow

    # Insert "sirah_journey:5": lesson5, between lesson4 and lesson6 in the export map
    $patched = $content -replace `
        '("sirah_journey:4":\s*\w+,)', `
        '$1' + "`n  `"sirah_journey:5`": lesson5,"

    if ($patched -match '"sirah_journey:5"') {
        Set-Content $DevFile $patched -Encoding UTF8
        Write-Host "Patch applied successfully." -ForegroundColor Green
    } else {
        throw "Patch failed — could not find insertion point. Check the export map manually."
    }
}

Write-Host ""
Write-Host "=== STEP 2: Confirm key is present ===" -ForegroundColor Cyan
$verify = Get-Content $DevFile -Raw -Encoding UTF8
if ($verify -notmatch '"sirah_journey:5"') {
    throw "Verification failed — key still missing after patch."
}
Write-Host "Confirmed: sirah_journey:5 present in Dev file." -ForegroundColor Green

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
Set-Location $ProjDir
firebase deploy --only hosting
if ($LASTEXITCODE -ne 0) { throw "Firebase deploy failed" }
Write-Host "Deployed to Firebase" -ForegroundColor Green

Write-Host ""
Write-Host "=== STEP 6: Git commit ===" -ForegroundColor Cyan
git add apps/web/src/data/lessonEnrichmentData.ts
git commit -m "fix: register sirah_journey:5 in export map (Lesson 5 Companion)"
git push origin main
Write-Host "Pushed to GitHub" -ForegroundColor Green

Write-Host ""
Write-Host "=== ALL DONE ===" -ForegroundColor Green
Write-Host "The new bundle will have a different hash — that confirms the key is now live." -ForegroundColor Yellow
