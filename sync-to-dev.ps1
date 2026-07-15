# OUR LEGACY - Sync Phase 4 changes to Dev and commit
# Run: .\sync-to-dev.ps1

$src = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP"
$dev = "C:\Dev\SirajOne\OUR_LEGACY_APP"

$files = @(
    "apps\web\src\components\EbookReader.tsx",
    "apps\web\src\components\library\BookDetail.tsx",
    "apps\web\src\styles\book-detail.css"
)

Write-Host ""
Write-Host "=== Syncing Phase 4 changes to Dev ===" -ForegroundColor Cyan

foreach ($file in $files) {
    $from = Join-Path $src $file
    $to   = Join-Path $dev $file
    Copy-Item -Force $from $to
    Write-Host "  Copied: $file" -ForegroundColor Green
}

Write-Host ""
Write-Host "=== Committing to Git ===" -ForegroundColor Cyan

Set-Location $dev
git add "apps/web/src/components/EbookReader.tsx"
git add "apps/web/src/components/library/BookDetail.tsx"
git add "apps/web/src/styles/book-detail.css"

git commit -m "Phase 4: CTA placement, Maps labels, Profile card layout

- Move Companion CTA card from ClosingPage to ReflectionPage (after Action Point)
- Remove secondary CTA button from ReflectionPage
- Remove CTA from ClosingPage entirely
- Add context prefixes to all 12 map location lesson chips
- Future locations now use event-based labels (Coming Soon)
- Profile card arabic-band changed from row to column layout
- Arabic name centred on own line; relationship label below in band
- Status field moved from band into card body"

git push origin main

Write-Host ""
Write-Host "DONE - Dev is synced and pushed." -ForegroundColor Green
