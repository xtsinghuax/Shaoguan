# Local-only visual survey. Does not write to the camera folder or include frames in the site.
param([string]$Folder=(Join-Path ([Environment]::GetFolderPath('Desktop')) '1/cam'))
$ErrorActionPreference='Stop'
$cache=Join-Path $PSScriptRoot '../temp/cam'
$null=New-Item -ItemType Directory -Path $cache -Force
$sheet = @()
foreach ($file in (Get-ChildItem -LiteralPath $Folder -File | Sort-Object Name)) {
    $stem = $file.BaseName.Substring(0,4)
    $path = Join-Path $cache ($stem + '.jpg')
    if ($file.Extension -eq '.jpg') {
        if (!(Test-Path -LiteralPath $path)) {
            ffmpeg -hide_banner -loglevel error -i "$($file.FullName)" -vf 'scale=440:308:force_original_aspect_ratio=decrease,pad=440:308:(ow-iw)/2:(oh-ih)/2:color=0x162131' -frames:v 1 -q:v 3 -update 1 $path
        }
        $sheet+=$path
    } elseif ($file.Extension -eq '.mp4') {
        $duration=[double](ffprobe -v error -show_entries format=duration -of 'csv=p=0' $file.FullName)
        $n=if($duration -gt 30){8}elseif($duration -gt 10){5}else{3}
        $step=$duration/$n
        if (!(Test-Path -LiteralPath $path)) {
            ffmpeg -hide_banner -loglevel error -i "$($file.FullName)" -vf "fps=$n/$duration,scale=186:330,tile=$($n)x1:padding=2:color=0x162131" -frames:v 1 -q:v 2 -update 1 $path
        }
        Write-Output "$stem $n views (~$([Math]::Round($step,1))s apart)"
    }
}
if ($sheet.Length) {
    $params = @()
    $file=Join-Path $cache 'stills.jpg'
    foreach ($photo in $sheet){ $params+='-i'; $params+=$photo }
    $place = for ($i=0; $i -lt $sheet.Length; $i++) { "$(($i%3)*442)_$([Math]::Floor($i/3)*310)" }
    ffmpeg -hide_banner -loglevel error @params -filter_complex "xstack=inputs=$($sheet.Length):layout=$($place -join '|'):fill=0x162131" -frames:v 1 -update 1 -q:v 2 -y $file
    Write-Output ($sheet | ForEach-Object { [IO.Path]::GetFileNameWithoutExtension($_) })
}
