# Mengambil gambar diam dari video MP4 memakai pembaca bawaan Windows.
# Contoh: powershell -File ambil-bingkai.ps1 -In "D:\film.mp4" -Ke "D:\gambar" -Detik "28.4,84.2"  ->  D:\gambar\28.4.png
param([Parameter(Mandatory = $true)][string]$In, [Parameter(Mandatory = $true)][string]$Ke, [Parameter(Mandatory = $true)][string]$Detik, [int]$W = 1920, [int]$H = 1080)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Media.Editing.MediaClip, Windows.Media, ContentType = WindowsRuntime]
$null = [Windows.Media.Editing.MediaComposition, Windows.Media, ContentType = WindowsRuntime]
$null = [Windows.Graphics.Imaging.ImageStream, Windows.Graphics, ContentType = WindowsRuntime]
$asOp = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function Wait-Op($op, $type) { $t = $asOp.MakeGenericMethod($type).Invoke($null, @($op)); $t.Wait(); $t.Result }
$film = Wait-Op ([Windows.Storage.StorageFile]::GetFileFromPathAsync($In)) ([Windows.Storage.StorageFile])
$susunan = New-Object Windows.Media.Editing.MediaComposition
$klip = Wait-Op ([Windows.Media.Editing.MediaClip]::CreateFromFileAsync($film)) ([Windows.Media.Editing.MediaClip])
[System.Collections.Generic.ICollection[Windows.Media.Editing.MediaClip]].GetMethod('Add').Invoke($susunan.Clips, @($klip)) | Out-Null
New-Item -ItemType Directory -Force $Ke | Out-Null
foreach ($d in $Detik.Split(',')) {
	$waktu = [TimeSpan]::FromSeconds([double]::Parse($d, [Globalization.CultureInfo]::InvariantCulture))
	$gambar = Wait-Op ($susunan.GetThumbnailAsync($waktu, $W, $H, [Windows.Media.Editing.VideoFramePrecision]::NearestFrame)) ([Windows.Graphics.Imaging.ImageStream])
	$aliran = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($gambar)
	$isi = [IO.File]::Create((Join-Path $Ke "$d.png"))
	$aliran.CopyTo($isi); $isi.Close(); $aliran.Close()
}
