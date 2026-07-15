$DevFile = "C:\Dev\SirajOne\OUR_LEGACY_APP\apps\web\src\data\lessonEnrichmentData.ts"

Write-Host ""
Write-Host "=== Dev file export map section ===" -ForegroundColor Cyan
$content = Get-Content $DevFile -Raw -Encoding UTF8

# Extract and print the export map
$mapStart = $content.IndexOf('export const lessonEnrichmentData')
if ($mapStart -ge 0) {
    $mapEnd = $content.IndexOf('};', $mapStart) + 2
    Write-Host $content.Substring($mapStart, $mapEnd - $mapStart)
} else {
    Write-Host "ERROR: export map not found" -ForegroundColor Red
}

Write-Host ""
Write-Host "=== lesson5 const presence ===" -ForegroundColor Cyan
if ($content -match 'const lesson5') {
    Write-Host "lesson5 const: FOUND" -ForegroundColor Green
} else {
    Write-Host "lesson5 const: MISSING" -ForegroundColor Red
}

Write-Host ""
Write-Host "=== sirah_journey:5 key presence ===" -ForegroundColor Cyan
if ($content -match '"sirah_journey:5"') {
    Write-Host "sirah_journey:5 key: FOUND" -ForegroundColor Green
} else {
    Write-Host "sirah_journey:5 key: MISSING" -ForegroundColor Red
}
