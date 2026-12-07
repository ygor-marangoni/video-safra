param(
  [string]$OutputDirectory = (Join-Path $PSScriptRoot '..\out')
)

$ErrorActionPreference = 'Stop'
$expected = @(
  @{ Name = 'merco-safra-field-reel-60fps.mp4'; Fps = '60/1' },
  @{ Name = 'merco-safra-field-reel-30fps.mp4'; Fps = '30/1' },
  @{ Name = 'merco-safra-field-no-music.mp4'; Fps = '60/1' }
)

foreach ($item in $expected) {
  $path = Join-Path $OutputDirectory $item.Name
  if (-not (Test-Path -LiteralPath $path)) { throw "Arquivo ausente: $path" }
  $raw = & ffprobe -v error -show_entries format=duration -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt,sample_rate,channels -of json $path
  if ($LASTEXITCODE -ne 0) { throw "FFprobe falhou: $path" }
  $probe = $raw | ConvertFrom-Json
  $video = $probe.streams | Where-Object { $_.codec_name -eq 'h264' } | Select-Object -First 1
  $audio = $probe.streams | Where-Object { $_.codec_name -eq 'aac' } | Select-Object -First 1
  $duration = [double]$probe.format.duration
  if (-not $video) { throw "Faixa H.264 ausente: $path" }
  if ($video.width -ne 1080 -or $video.height -ne 1920) { throw "Resolução inválida: $path ($($video.width)x$($video.height))" }
  if ($video.r_frame_rate -ne $item.Fps) { throw "FPS inválido: $path ($($video.r_frame_rate))" }
  if ($video.pix_fmt -ne 'yuv420p') { throw "Pixel format incompatível: $path ($($video.pix_fmt))" }
  if ($duration -lt 26.9 -or $duration -gt 27.1) { throw "Duração inválida: $path ($duration s)" }
  if (-not $audio -or $audio.sample_rate -ne '48000' -or $audio.channels -ne 2) { throw "Faixa AAC estéreo/48 kHz ausente: $path" }
  [pscustomobject]@{ File = $item.Name; Resolution = '1080x1920'; FPS = $video.r_frame_rate; Duration = [math]::Round($duration, 3); Video = $video.codec_name; PixelFormat = $video.pix_fmt; Audio = 'AAC 48 kHz stereo' }
}

$cover = Join-Path $OutputDirectory 'merco-safra-field-cover.png'
$stills = Join-Path $OutputDirectory 'stills'
if (-not (Test-Path -LiteralPath $cover)) { throw "Capa ausente: $cover" }
if ((Get-ChildItem -LiteralPath $stills -File -Filter '*.png').Count -lt 6) { throw "Menos de seis stills em $stills" }
Write-Host 'Render, capa e stills validados.'
