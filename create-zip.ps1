# LinkedIn BS Filter - Create Release ZIP
# This script creates a clean ZIP file for Chrome Web Store submission

Write-Host "🎯 Creating LinkedIn BS Filter release ZIP..." -ForegroundColor Cyan

# Create a temporary directory
$tempDir = "linkedin-bs-filter-release"
if (Test-Path $tempDir) {
    Remove-Item -Recurse -Force $tempDir
}
New-Item -ItemType Directory -Force -Path $tempDir | Out-Null

Write-Host "📁 Copying extension files..." -ForegroundColor Yellow

# Copy only the necessary files
$filesToCopy = @(
    "manifest.json",
    "background.js",
    "content.js",
    "popup.html",
    "popup.js",
    "styles.css",
    "README.md"
)

foreach ($file in $filesToCopy) {
    if (Test-Path $file) {
        Copy-Item $file -Destination $tempDir
        Write-Host "  ✓ $file" -ForegroundColor Green
    } else {
        Write-Host "  ✗ $file (not found)" -ForegroundColor Red
    }
}

# Copy icons folder
if (Test-Path "icons") {
    Copy-Item "icons" -Destination $tempDir -Recurse
    Write-Host "  ✓ icons/" -ForegroundColor Green
} else {
    Write-Host "  ✗ icons/ (not found)" -ForegroundColor Red
}

# Get version from manifest.json
$manifest = Get-Content "manifest.json" | ConvertFrom-Json
$version = $manifest.version

# Create ZIP
$zipName = "linkedin-bs-filter-v$version.zip"
if (Test-Path $zipName) {
    Remove-Item $zipName
}

Write-Host "📦 Creating ZIP file..." -ForegroundColor Yellow
Compress-Archive -Path "$tempDir\*" -DestinationPath $zipName -Force

# Clean up
Remove-Item -Recurse -Force $tempDir

# Get file size
$zipSize = (Get-Item $zipName).Length / 1KB
$zipSizeFormatted = "{0:N2}" -f $zipSize

Write-Host ""
Write-Host "✅ SUCCESS!" -ForegroundColor Green
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "📦 ZIP file created: $zipName" -ForegroundColor Cyan
Write-Host "📊 Size: $zipSizeFormatted KB" -ForegroundColor Cyan
Write-Host "📋 Version: $version" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Test the ZIP by loading it in Chrome (chrome://extensions/)" -ForegroundColor White
Write-Host "2. Upload to Chrome Web Store Developer Dashboard" -ForegroundColor White
Write-Host "3. Fill in store listing details" -ForegroundColor White
Write-Host ""
Write-Host "Ready to publish! 🚀" -ForegroundColor Green
