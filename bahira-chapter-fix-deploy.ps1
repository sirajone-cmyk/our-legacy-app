# bahira-chapter-fix-deploy.ps1
# BAHIRA CHAPTER FIX DEPLOY
# Purpose: Remove ghost "Bahira the Monk" Chapter 9 from SIRAH_CHAPTERS
#   Chapter 9 had no pageIndex -- showed "Soon" incorrectly
#   Fix: removed ghost entry, renumbered chapters 10-30 -> 9-29
# SW version bump: our-legacy-v13-citation-fix -> our-legacy-v14-chapter-fix
# Date: 2026-07-04
#
# IMPORTANT: Copy this script to C:\Dev\SirajOne\OUR_LEGACY_APP before running.
# Do NOT run from OneDrive. Per Master Principle 8: deploy scripts run from C:\Dev only.
#
# Run from C:\Dev\SirajOne\OUR_LEGACY_APP:
#   Set-Location "C:\Dev\SirajOne\OUR_LEGACY_APP"
#   .\bahira-chapter-fix-deploy.ps1

$ErrorActionPreference = "Stop"

$DEV     = "C:\Dev\SirajOne\OUR_LEGACY_APP"
$ONDRIVE = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP"
$SW_OLD  = "our-legacy-v13-citation-fix"
$SW_NEW  = "our-legacy-v14-chapter-fix"

Write-Host "================================================"
Write-Host " BAHIRA CHAPTER FIX DEPLOY"
Write-Host " SW: $SW_OLD -> $SW_NEW"
Write-Host "================================================"
Write-Host ""

# --- SAFETY CHECK ---
$currentPath = (Get-Location).Path
if ($currentPath -notlike "*Dev*") {
    Write-Host "ERROR: Run from C:\Dev\SirajOne\OUR_LEGACY_APP"
    Write-Host "Current: $currentPath"
    exit 1
}
Write-Host "Location check: OK ($currentPath)"
Write-Host ""

# --- STEP 1: Sync src directory from OneDrive to Dev ---
Write-Host "STEP 1: Syncing apps\web\src from OneDrive to Dev..."
$SRC_FROM = "$ONDRIVE\apps\web\src"
$SRC_TO   = "$DEV\apps\web\src"
robocopy "$SRC_FROM" "$SRC_TO" /E /NFL /NDL /NJH /NJS
if ($LASTEXITCODE -gt 8) {
    Write-Host "ERROR: robocopy failed (exit $LASTEXITCODE)"
    exit 1
}
Write-Host "Sync complete."
Write-Host ""

# --- STEP 2: Verify ghost entry is gone ---
Write-Host "STEP 2: Verifying ghost Bahira entry is removed..."
$bdPath = "$DEV\apps\web\src\components\library\BookDetail.tsx"
$bdContent = Get-Content $bdPath -Raw
if ($bdContent -like "*Bahira the Monk*") {
    Write-Host "ERROR: Ghost Bahira chapter entry still present in BookDetail.tsx"
    Write-Host "Aborting."
    exit 1
}
Write-Host "Verified: no ghost Bahira entry found."
Write-Host ""

# --- STEP 3: Verify chapter 9 now has pageIndex: 57 ---
Write-Host "STEP 3: Verifying Chapter 9 has pageIndex: 57..."
if ($bdContent -notlike "*pageIndex: 57*") {
    Write-Host "ERROR: pageIndex: 57 not found in BookDetail.tsx"
    Write-Host "Aborting."
    exit 1
}
Write-Host "Verified: pageIndex: 57 present."
Write-Host ""

# --- STEP 4: Update Service Worker version ---
Write-Host "STEP 4: Updating Service Worker version..."
$swPath = "$DEV\apps\web\public\sw.js"
$swContent = Get-Content $swPath -Raw
if ($swContent -notlike "*$SW_OLD*") {
    Write-Host "ERROR: Expected SW version '$SW_OLD' not found in sw.js"
    Write-Host "Current SW content:"
    Write-Host $swContent.Substring(0, [Math]::Min(200, $swContent.Length))
    Write-Host "Aborting."
    exit 1
}
$swContent = $swContent.Replace($SW_OLD, $SW_NEW)
Set-Content $swPath $swContent -NoNewline
Write-Host "SW updated to $SW_NEW."
Write-Host ""

# --- STEP 5: TypeScript check ---
Write-Host "STEP 5: TypeScript check..."
Set-Location "$DEV\apps\web"
& npx tsc --noEmit
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: TypeScript check failed. Aborting."
    exit 1
}
Write-Host "TypeScript: 0 errors."
Write-Host ""

# --- STEP 6: Production build ---
Write-Host "STEP 6: Building production bundle..."
& npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Build failed. Aborting."
    exit 1
}
Write-Host "Build complete."
Write-Host ""

# --- STEP 7: Firebase deploy ---
Write-Host "STEP 7: Deploying to Firebase..."
Set-Location $DEV
& firebase deploy --only hosting
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Firebase deploy failed."
    exit 1
}
Write-Host "Firebase deploy complete."
Write-Host ""

# --- STEP 8: Git commit ---
Write-Host "STEP 8: Git commit..."
git add -A
git status --short
git commit -m "fix(chapters): remove ghost Bahira chapter entry -- was showing Soon with no pageIndex, renumbered chapters 10-30 to 9-29"
git push origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "WARNING: Git push failed. Deploy succeeded."
    Write-Host "Run manually: git push origin main"
} else {
    Write-Host "Git push complete."
}
Write-Host ""

# --- DONE ---
Write-Host "================================================"
Write-Host " DEPLOY COMPLETE"
Write-Host " SW version: $SW_NEW"
Write-Host " Live URL: https://sirajone-786.web.app"
Write-Host "================================================"
Write-Host ""
Write-Host "POST-DEPLOY VERIFICATION:"
Write-Host "1. Open https://sirajone-786.web.app in incognito"
Write-Host "2. Go to Seerah Journey -> Chapters tab"
Write-Host "3. Confirm Chapter 9 (Hilf al-Fudool) shows Start or Continue -- NOT Soon"
Write-Host "4. Click Chapter 9 -- confirm it opens the lesson reader"
Write-Host "5. Confirm Chapter 10 (Marriage to Khadijah) shows Continue"
Write-Host "6. Confirm no console errors"
