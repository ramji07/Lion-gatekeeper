$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$iconDir = Join-Path $root "extension\icons"
New-Item -ItemType Directory -Force -Path $iconDir | Out-Null

$sizes = @(16, 32, 48, 128)

foreach ($size in $sizes) {
  $bitmap = New-Object System.Drawing.Bitmap $size, $size
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.Clear([System.Drawing.Color]::FromArgb(5, 5, 5))

  $rect = New-Object System.Drawing.RectangleF 0, 0, $size, $size
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect,
    ([System.Drawing.Color]::FromArgb(255, 232, 170)),
    ([System.Drawing.Color]::FromArgb(255, 122, 24)),
    45

  $margin = [Math]::Max(2, [int]($size * 0.13))
  $shield = New-Object System.Drawing.Drawing2D.GraphicsPath
  $shield.AddPolygon(@(
    (New-Object System.Drawing.PointF ($size * 0.5), $margin),
    (New-Object System.Drawing.PointF ($size - $margin), ($size * 0.27)),
    (New-Object System.Drawing.PointF ($size - $margin * 1.25), ($size * 0.62)),
    (New-Object System.Drawing.PointF ($size * 0.5), ($size - $margin)),
    (New-Object System.Drawing.PointF ($margin * 1.25), ($size * 0.62)),
    (New-Object System.Drawing.PointF $margin, ($size * 0.27))
  ))
  $graphics.FillPath($brush, $shield)

  $fontSize = [Math]::Max(7, [int]($size * 0.28))
  $font = New-Object System.Drawing.Font "Segoe UI", $fontSize, ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)
  $format = New-Object System.Drawing.StringFormat
  $format.Alignment = [System.Drawing.StringAlignment]::Center
  $format.LineAlignment = [System.Drawing.StringAlignment]::Center
  $textBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(8, 6, 2))
  $graphics.DrawString("LG", $font, $textBrush, $rect, $format)

  $out = Join-Path $iconDir "icon$size.png"
  $bitmap.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)

  $graphics.Dispose()
  $bitmap.Dispose()
  $brush.Dispose()
  $font.Dispose()
  $format.Dispose()
  $textBrush.Dispose()
}

Write-Host "Generated extension PNG icons in $iconDir"
