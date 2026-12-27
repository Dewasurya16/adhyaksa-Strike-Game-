# Merangkai beberapa potongan sebuah film MP4 menjadi satu klip bisu.
# Contoh: powershell -File rangkai-klip.ps1 -In "D:\film.mp4" -Out "D:\klip.mp4" -Potongan "27.2-29.6,31.4-33.8" -W 1280 -H 720 -Mbps 1.8
param([Parameter(Mandatory = $true)][string]$In, [Parameter(Mandatory = $true)][string]$Out, [Parameter(Mandatory = $true)][string]$Potongan, [int]$W = 1920, [int]$H = 1080, [int]$Fps = 30, [double]$Mbps = 4.5)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Storage.StorageFolder, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Media.Editing.MediaClip, Windows.Media, ContentType = WindowsRuntime]
$null = [Windows.Media.Editing.MediaComposition, Windows.Media, ContentType = WindowsRuntime]
$null = [Windows.Media.MediaProperties.MediaEncodingProfile, Windows.Media, ContentType = WindowsRuntime]
$null = [Windows.Media.Transcoding.TranscodeFailureReason, Windows.Media, ContentType = WindowsRuntime]
$cara = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 }
$asOp = ($cara | Where-Object { $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
$asMaju = ($cara | Where-Object { $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperationWithProgress`2' })[0]
function Wait-Op($op, $type) { $t = $asOp.MakeGenericMethod($type).Invoke($null, @($op)); $t.Wait(); $t.Result }
$film = Wait-Op ([Windows.Storage.StorageFile]::GetFileFromPathAsync($In)) ([Windows.Storage.StorageFile])
$folder = Wait-Op ([Windows.Storage.StorageFolder]::GetFolderFromPathAsync((Split-Path $Out))) ([Windows.Storage.StorageFolder])
$tujuan = Wait-Op ($folder.CreateFileAsync((Split-Path $Out -Leaf), [Windows.Storage.CreationCollisionOption]::ReplaceExisting)) ([Windows.Storage.StorageFile])
$susunan = New-Object Windows.Media.Editing.MediaComposition
$tambah = [System.Collections.Generic.ICollection[Windows.Media.Editing.MediaClip]].GetMethod('Add')
$angka = [Globalization.CultureInfo]::InvariantCulture
foreach ($p in $Potongan.Split(',')) {
	$a, $b = $p.Split('-') | ForEach-Object { [double]::Parse($_, $angka) }
	$klip = Wait-Op ([Windows.Media.Editing.MediaClip]::CreateFromFileAsync($film)) ([Windows.Media.Editing.MediaClip])
	$klip.TrimTimeFromStart = [TimeSpan]::FromSeconds($a)
	$klip.TrimTimeFromEnd = $klip.OriginalDuration - [TimeSpan]::FromSeconds($b)
	$tambah.Invoke($susunan.Clips, @($klip)) | Out-Null
}
$prof = [Windows.Media.MediaProperties.MediaEncodingProfile]::CreateMp4([Windows.Media.MediaProperties.VideoEncodingQuality]::HD1080p)
$prof.Video.Width = $W; $prof.Video.Height = $H
$prof.Video.Bitrate = [uint32]($Mbps * 1000000)
$prof.Video.FrameRate.Numerator = $Fps; $prof.Video.FrameRate.Denominator = 1
$prof.Audio = $null
$t = $asMaju.MakeGenericMethod([Windows.Media.Transcoding.TranscodeFailureReason], [double]).Invoke($null, @($susunan.RenderToFileAsync($tujuan, [Windows.Media.Editing.MediaTrimmingPreference]::Precise, $prof)))
$t.Wait()
"$($t.Result): $([math]::Round((Get-Item $Out).Length / 1KB)) KB"
