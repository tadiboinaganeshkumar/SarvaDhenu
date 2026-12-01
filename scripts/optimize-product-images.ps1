# Generates the square, cream-backed card/detail thumbnails referenced by
# src/data/products.js. Originals in public/products/<Category>/ are only read.
#
# Usage: powershell -ExecutionPolicy Bypass -File scripts/optimize-product-images.ps1
#        ... -Force   (rebuild existing thumbnails)

param(
  [switch]$Force
)

Add-Type -AssemblyName System.Drawing

$projectRoot = Split-Path -Parent $PSScriptRoot
$manifestPath = Join-Path $PSScriptRoot 'image-manifest.json'

if (-not (Test-Path $manifestPath)) {
  throw "Missing $manifestPath. Run: node scripts/generate-products.mjs"
}

$manifest = Get-Content $manifestPath -Raw | ConvertFrom-Json
$canvasSize = 900
$padding = 34
$background = [System.Drawing.Color]::FromArgb(246, 242, 231)

$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]84)

$created = 0
$skipped = 0
$failed = @()

foreach ($entry in $manifest) {
  $relativeThumb = $entry.thumbnail.TrimStart('/') -replace '/', '\'
  $destination = Join-Path (Join-Path $projectRoot 'public') $relativeThumb

  if ((Test-Path $destination) -and -not $Force) {
    $skipped++
    continue
  }

  if (-not (Test-Path $entry.sourceFile)) {
    $failed += "$($entry.sourceFile) (missing source)"
    continue
  }

  try {
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $destination) | Out-Null

    $source = [System.Drawing.Image]::FromFile($entry.sourceFile)
    $canvas = New-Object System.Drawing.Bitmap($canvasSize, $canvasSize)
    $graphics = [System.Drawing.Graphics]::FromImage($canvas)

    $graphics.Clear($background)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality

    $available = $canvasSize - ($padding * 2)
    $scale = [math]::Min($available / $source.Width, $available / $source.Height)
    $drawWidth = [int][math]::Round($source.Width * $scale)
    $drawHeight = [int][math]::Round($source.Height * $scale)
    $drawX = [int][math]::Round(($canvasSize - $drawWidth) / 2)
    $drawY = [int][math]::Round(($canvasSize - $drawHeight) / 2)

    $graphics.DrawImage($source, $drawX, $drawY, $drawWidth, $drawHeight)

    $canvas.Save($destination, $jpegCodec, $encoderParams)

    $graphics.Dispose()
    $canvas.Dispose()
    $source.Dispose()
    $created++
  }
  catch {
    $failed += "$($entry.sourceFile) ($($_.Exception.Message))"
  }
}

Write-Output "Thumbnails created: $created, skipped: $skipped, failed: $($failed.Count)"
if ($failed.Count -gt 0) {
  $failed | ForEach-Object { Write-Output "  FAILED: $_" }
  exit 1
}
