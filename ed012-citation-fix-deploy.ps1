# ed012-citation-fix-deploy.ps1
# ED-012 CORRECTIVE DEPLOY
# Purpose: Deploy corrected L10 Memory Gem citation
#   WRONG (live): Sahih al-Bukhari, Hadith 3816
#   CORRECT:      Musnad Ahmad, Hadith 24864
# SW version bump: our-legacy-v12-lesson10 -> our-legacy-v13-citation-fix
# Date: 2026-07-04
#
# IMPORTANT: Copy this script to C:\Dev\SirajOne\OUR_LEGACY_APP before running.
# Do NOT run from OneDrive. Per Master Principle 8: deploy scripts run from C:\Dev only.
#
# Run from C:\Dev\SirajOne\OUR_LEGACY_APP:
#   Set-Location "C:\Dev\SirajOne\OUR_LEGACY_APP"
#   .\ed012-citation-fix-deploy.ps1

$ErrorActionPreference = "Stop"

$DEV      = "C:\Dev\SirajOne\OUR_LEGACY_APP"
$ONDRIVE  = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP"
$SW_OLD   = "our-legacy-v12-lesson10"
$SW_NEW   = "our-legacy-v13-citation-fix"

Write-Host "================================================"
Write-Host " ED-012 CORRECTIVE DEPLOY"
Write-Host " SW: $SW_OLD -> $SW_NEW"
Write-Host "================================================"
Write-Host ""

# --- SAFETY CHECK: confirm running from C:\Dev ---
$currentPath = (Get-Location).Path
if ($currentPath -notlike "*Dev*") {
    Write-Host "ERROR: This script must run from C:\Dev\SirajOne\OUR_LEGACY_APP"
    Write-Host "Current location: $currentPath"
    Write-Host "Aborting."
    exit 1
}
Write-Host "Location check: OK ($currentPath)"
Write-Host ""

# --- STEP 1: Sync only src directory (avoids overwriting live sw.js in C:\Dev) ---
Write-Host "STEP 1: Syncing src directory from OneDrive to Dev..."
Write-Host "(Scoped to apps\web\src only - sw.js is NOT touched)"
$SRC_FROM = "$ONDRIVE\apps\web\src"
$SRC_TO   = "$DEV\apps\web\src"
robocopy "$SRC_FROM" "$SRC_TO" /E /NFL /NDL /NJH /NJS
if ($LASTEXITCODE -gt 8) {
    Write-Host "ERROR: robocopy failed with exit code $LASTEXITCODE"
    exit 1
}
Write-Host "Sync complete."
Write-Host ""

# --- STEP 2: Verify the corrected citation is in Dev ---
Write-Host "STEP 2: Verifying corrected citation in lessonEnrichmentData.ts..."
$enrichPath = "$DEV\apps\web\src\data\lessonEnrichmentData.ts"
$enrichContent = Get-Content $enrichPath -Raw
if ($enrichContent -notlike "*Musnad Ahmad, Hadith 24864*") {
    Write-Host "ERROR: Corrected citation NOT found in lessonEnrichmentData.ts"
    Write-Host "Expected: Musnad Ahmad, Hadith 24864"
    Write-Host "Aborting deploy."
    exit 1
}
Write-Host "Citation verified: Musnad Ahmad, Hadith 24864 found."
Write-Host ""

# --- STEP 3: Verify sw.js is at v12 before patching ---
Write-Host "STEP 3: Updating Service Worker version in C:\Dev..."
$swPath = "$DEV\apps\web\public\sw.js"
$swContent = Get-Content $swPath -Raw
if ($swContent -notlike "*$SW_OLD*") {
    Write-Host "ERROR: Expected SW version '$SW_OLD' not found in sw.js"
    Write-Host "Current sw.js content (first 200 chars):"
    Write-Host $swContent.Substring(0, [Math]::Min(200, $swContent.Length))
    Write-Host "Aborting - do not deploy with wrong SW version."
    exit 1
}
$swContent = $swContent.Replace($SW_OLD, $SW_NEW)
Set-Content $swPath $swContent -NoNewline
Write-Host "SW updated: $SW_NEW"
Write-Host ""

# --- STEP 4: TypeScript check ---
Write-Host "STEP 4: TypeScript check..."
Set-Location "$DEV\apps\web"
& npx tsc --noEmit
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: TypeScript check failed. Aborting deploy."
    exit 1
}
Write-Host "TypeScript: 0 errors."
Write-Host ""

# --- STEP 5: Production build ---
Write-Host "STEP 5: Building production bundle..."
& npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Build failed. Aborting deploy."
    exit 1
}
Write-Host "Build complete."
Write-Host ""

# --- STEP 6: Firebase deploy ---
Write-Host "STEP 6: Deploying to Firebase..."
Set-Location $DEV
& firebase deploy --only hosting
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Firebase deploy failed."
    exit 1
}
Write-Host "Firebase deploy complete."
Write-Host ""

# --- STEP 7: Git commit ---
Write-Host "STEP 7: Git commit..."
Set-Location $DEV
git add -A
git commit -m "fix(citation): ED-012 corrective deploy -- L10 Memory Gem corrected to Musnad Ahmad 24864"
git push origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "WARNING: Git push failed. Deploy succeeded but commit not pushed."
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
Write-Host "POST-DEPLOY VERIFICATION STEPS:"
Write-Host "1. Open https://sirajone-786.web.app in an incognito window"
Write-Host "2. Hard refresh: Ctrl+Shift+R (or clear cache)"
Write-Host "3. Navigate to Lesson 10 - Khadijah"
Write-Host "4. Open the Lesson Companion"
Write-Host "5. Find the Memory Gem section"
Write-Host "6. Confirm it shows: Musnad Ahmad, Hadith 24864"
Write-Host "7. Confirm it does NOT show: Sahih al-Bukhari or 3816"
Write-Host ""
Write-Host "Record the new bundle hash from the dist/ folder for the Framework v1.1 log."
