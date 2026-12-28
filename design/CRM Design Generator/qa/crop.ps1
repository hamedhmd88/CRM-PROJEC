param([string]$ImagePath, [int]$Width, [int]$Height)
Add-Type -AssemblyName System.Drawing
$source = [System.Drawing.Image]::FromFile($ImagePath)
try {
  if ($source.Width -lt $Width -or $source.Height -lt $Height) { throw "Screenshot is smaller than the scene." }
  $bitmap = New-Object System.Drawing.Bitmap($Width, $Height)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  try {
    $rect = New-Object System.Drawing.Rectangle(0, 0, $Width, $Height)
    $graphics.DrawImage($source, $rect, $rect, [System.Drawing.GraphicsUnit]::Pixel)
  } finally { $graphics.Dispose() }
} finally { $source.Dispose() }
try { $bitmap.Save($ImagePath, [System.Drawing.Imaging.ImageFormat]::Png) }
finally { $bitmap.Dispose() }
