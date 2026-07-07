# deploy-reader-experience-v1.ps1
# READER EXPERIENCE v1.0 DEPLOY
# Phase A — Complete Reader Experience (Phase System + Milestone Cards)
#
# Changes deployed:
#   - readerContent.ts: MilestoneCardPage type, MC-01 (completion), MILESTONE_OPENING_CARDS (MC-02)
#   - EbookReader.tsx:  MilestoneCardView component, session-split logic, handleMilestoneContinue
#   - BookDetail.tsx:   Journey tab (9-phase map, getPhaseState, PHASE_JOURNEY data)
#   - milestone-cards.css: new file — phase accent vars, mc-card layout, night mode
#   - book-detail.css:  bd-journey-* CSS for Journey tab
#   - main.tsx:         import milestone-cards.css
#
# SW version bump: our-legacy-v15-lesson11 -> our-legacy-v16-reader-experience
# Milestone Card System v1.0 FROZEN 7 July 2026
# Phase System FROZEN 6 July 2026
#
# IMPORTANT: Copy this script to C:\Dev\SirajOne\OUR_LEGACY_APP before running.
# Do NOT run from OneDrive. Per Master Principle 8: deploy scripts run from C:\Dev only.
#
# Run from C:\Dev\SirajOne\OUR_LEGACY_APP:
#   Set-Location "C:\Dev\SirajOne\OUR_LEGACY_APP"
#   .\deploy-reader-experience-v1.ps1

$ErrorActionPreference = "Stop"

$DEV     = "C:\Dev\SirajOne\OUR_LEGACY_APP"
$ONDRIVE = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP"
$SW_OLD  = "our-legacy-v15-lesson11"
$SW_NEW  = "our-legacy-v16-reader-experience"

Write-Host "================================================"
Write-Host " READER EXPERIENCE v1.0 DEPLOY"
Write-Host " Phase System + Milestone Cards"
Write-Host " SW: v15-lesson11 -> v16-reader-experience"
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

# --- STEP 1: Sync src and public directories from OneDrive to Dev ---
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

# --- STEP 2: Verify MC-01 milestone card is in readerContent.ts ---
Write-Host "STEP 2: Verifying MC-01 in readerContent.ts..."
$rcPath = "$DEV\apps\web\src\data\readerContent.ts"
$rcContent = Get-Content $rcPath -Raw
if ($rcContent -notlike "*cardId: `"MC-01`"*") {
    Write-Host "ERROR: MC-01 not found in readerContent.ts"
    exit 1
}
if ($rcContent -notlike "*MILESTONE_OPENING_CARDS*") {
    Write-Host "ERROR: MILESTONE_OPENING_CARDS export not found in readerContent.ts"
    exit 1
}
Write-Host "Verified: MC-01 and MILESTONE_OPENING_CARDS present."
Write-Host ""

# --- STEP 3: Verify Journey tab in BookDetail.tsx ---
Write-Host "STEP 3: Verifying Journey tab in BookDetail.tsx..."
$bdPath = "$DEV\apps\web\src\components\library\BookDetail.tsx"
$bdContent = Get-Content $bdPath -Raw
if ($bdContent -notlike "*JourneyTab*") {
    Write-Host "ERROR: JourneyTab not found in BookDetail.tsx"
    exit 1
}
if ($bdContent -notlike "*PHASE_JOURNEY*") {
    Write-Host "ERROR: PHASE_JOURNEY not found in BookDetail.tsx"
    exit 1
}
Write-Host "Verified: JourneyTab and PHASE_JOURNEY present."
Write-Host ""

# --- STEP 4: Verify milestone-cards.css is imported in main.tsx ---
Write-Host "STEP 4: Verifying milestone-cards.css import in main.tsx..."
$mainPath = "$DEV\apps\web\src\main.tsx"
$mainContent = Get-Content $mainPath -Raw
if ($mainContent -notlike "*milestone-cards.css*") {
    Write-Host "ERROR: milestone-cards.css not imported in main.tsx"
    exit 1
}
Write-Host "Verified: milestone-cards.css imported."
Write-Host ""

# --- STEP 5: Update Service Worker version ---
Write-Host "STEP 5: Updating Service Worker version..."
$swPath = "$DEV\apps\web\public\sw.js"
$swContent = Get-Content $swPath -Raw
if ($swContent -notlike "*$SW_OLD*") {
    Write-Host "ERROR: Expected SW version '$SW_OLD' not found in sw.js"
    Write-Host "Aborting."
    exit 1
}
$swContent = $swContent.Replace($SW_OLD, $SW_NEW)
Set-Content $swPath $swContent -NoNewline
Write-Host "SW updated to $SW_NEW."
Write-Host ""

# --- STEP 6: TypeScript check ---
Write-Host "STEP 6: TypeScript check..."
Set-Location "$DEV\apps\web"
& npx tsc --noEmit
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: TypeScript check failed. Aborting."
    exit 1
}
Write-Host "TypeScript: 0 errors."
Write-Host ""

# --- STEP 7: Production build ---
Write-Host "STEP 7: Building production bundle..."
& npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Build failed. Aborting."
    exit 1
}
Write-Host "Build complete."
Write-Host ""

# --- STEP 8: Firebase deploy ---
Write-Host "STEP 8: Deploying to Firebase..."
Set-Location $DEV
& firebase deploy --only hosting
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Firebase deploy failed."
    exit 1
}
Write-Host "Firebase deploy complete."
Write-Host ""

# --- STEP 9: Git commit ---
Write-Host "STEP 9: Git commit..."
git add -A
git status --short
git commit -m "feat(reader): Phase System + Milestone Card System v1.0

- MC-01 completion card at end of Lesson 11 (Phase I complete)
- MC-02 opening card shown on next session via session-split logic
- MilestoneCardView: full-screen, phase accent tint, no nav chrome
- EbookReader: handleMilestoneContinue, touch/keyboard suppression on mc
- BookDetail: Journey tab with 9-phase map and getPhaseState logic
- milestone-cards.css: phase accent vars, mc-card layout, night mode
- book-detail.css: bd-journey-* CSS for Journey tab

Phase System FROZEN 6 July 2026
Milestone Card System v1.0 FROZEN 7 July 2026
SW: $SW_NEW"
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
Write-Host "POST-DEPLOY QA CHECKLIST:"
Write-Host "1. Open https://sirajone-786.web.app in incognito (fresh session)"
Write-Host "2. Read through Lesson 11 to the final page"
Write-Host "3. Confirm MC-01 (PHASE ONE COMPLETE) appears — full-screen, amber tint"
Write-Host "4. Confirm nav chrome is hidden (no back button, no footer, no progress bar)"
Write-Host "5. Click 'Continue >' — confirm it exits to the library"
Write-Host "6. Return to Lesson 11, navigate to the MC-01 page"
Write-Host "7. Confirm MC-02 now shows (PHASE TWO / 'Coming Soon' since L12 not written)"
Write-Host "8. Open Seerah Journey -> Journey tab"
Write-Host "9. Confirm Phase 1 shows correct state (current or complete)"
Write-Host "10. If Phase 1 complete: tap it, confirm card expands with Phase I body text"
Write-Host "11. Confirm Phases 2-9 show as future (muted)"
Write-Host "12. Test night mode on MC-01 — confirm phase tint adjusts"
Write-Host "13. Check browser console — 0 errors"
