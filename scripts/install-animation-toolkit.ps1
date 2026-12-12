param([switch]$SkipKokoro)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

function Say([string]$m) { Write-Host "[Rahul Animation Studio] $m" -ForegroundColor Cyan }
function Install-App([string]$id) {
  winget install --id $id --exact --silent --accept-package-agreements --accept-source-agreements
  if ($LASTEXITCODE -ne 0) { Write-Warning "winget returned $LASTEXITCODE for $id; verifying after install." }
}
function Get-Verified([string]$url, [string]$file, [string]$hash) {
  if (Test-Path $file) {
    $old = (Get-FileHash $file -Algorithm SHA256).Hash.ToLowerInvariant()
    if ($old -eq $hash) { return }
    Remove-Item $file -Force
  }
  $part = "$file.part"
  Say "Downloading $(Split-Path $file -Leaf)"
  Invoke-WebRequest -Uri $url -OutFile $part -UseBasicParsing
  $actual = (Get-FileHash $part -Algorithm SHA256).Hash.ToLowerInvariant()
  if ($actual -ne $hash) { Remove-Item $part -Force; throw "SHA-256 mismatch: $file" }
  Move-Item $part $file -Force
}

$root = Split-Path -Parent $PSScriptRoot
$data = Join-Path $env:LOCALAPPDATA 'RahulAnimationStudio'
New-Item -ItemType Directory -Force -Path $data | Out-Null

if (-not (Get-Command winget -ErrorAction SilentlyContinue)) {
  throw "winget is missing. Install/update App Installer from Microsoft Store, then rerun."
}
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { Say 'Installing Node.js LTS'; Install-App 'OpenJS.NodeJS.LTS' }
if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) { Say 'Installing FFmpeg'; Install-App 'Gyan.FFmpeg' }
if (-not (Get-Command uv -ErrorAction SilentlyContinue)) { Say 'Installing uv'; Install-App 'astral-sh.uv' }

$extra = @("$env:ProgramFiles\nodejs", "$env:LOCALAPPDATA\Microsoft\WinGet\Links", "$env:USERPROFILE\.local\bin")
foreach ($p in $extra) { if ((Test-Path $p) -and ($env:Path -notlike "*$p*")) { $env:Path = "$p;$env:Path" } }
if (-not (Get-Command node -ErrorAction SilentlyContinue) -or -not (Get-Command npm -ErrorAction SilentlyContinue)) {
  throw 'Node/npm not visible yet. Restart the runner terminal and rerun this workflow.'
}

Say 'Installing Three.js, React Three Fiber and Remotion'
Push-Location (Join-Path $root 'tools')
try {
  npm install
  if ($LASTEXITCODE -ne 0) { throw 'npm install failed' }
  npx remotion browser ensure
  if ($LASTEXITCODE -ne 0) { throw 'Remotion Chromium install failed' }
} finally { Pop-Location }

if (-not $SkipKokoro) {
  if (-not (Get-Command uv -ErrorAction SilentlyContinue)) { throw 'uv not available; restart runner and rerun.' }
  $k = Join-Path $data 'kokoro'
  $venv = Join-Path $k '.venv'
  New-Item -ItemType Directory -Force -Path $k | Out-Null
  Say 'Creating isolated Python 3.12 Kokoro environment'
  uv python install 3.12
  if ($LASTEXITCODE -ne 0) { throw 'Python 3.12 install failed' }
  if (-not (Test-Path (Join-Path $venv 'Scripts\python.exe'))) {
    uv venv --python 3.12 $venv
    if ($LASTEXITCODE -ne 0) { throw 'Kokoro venv creation failed' }
  }
  $py = Join-Path $venv 'Scripts\python.exe'
  uv pip install --python $py 'kokoro-onnx==0.6.1' soundfile numpy scipy
  if ($LASTEXITCODE -ne 0) { throw 'Kokoro Python packages failed' }
  Get-Verified 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1/kokoro-v1.0.int8.onnx' (Join-Path $k 'kokoro-v1.0.int8.onnx') 'ae315a79b623f244700e4afb9246c46a26066782e049ba174bf3ba433970ee9c'
  Get-Verified 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1/voices-v1.0.bin' (Join-Path $k 'voices-v1.0.bin') 'bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d'
  Say 'Kokoro int8 model and 54-voice pack downloaded and hash-verified'
}

$tools = Join-Path $root 'tools\node_modules'
$report = [ordered]@{
  checkedAt = (Get-Date).ToString('o')
  node = if (Get-Command node -ErrorAction SilentlyContinue) { node --version } else { 'missing' }
  npm = if (Get-Command npm -ErrorAction SilentlyContinue) { npm --version } else { 'missing' }
  ffmpeg = [bool](Get-Command ffmpeg -ErrorAction SilentlyContinue)
  three = Test-Path (Join-Path $tools 'three')
  reactThreeFiber = Test-Path (Join-Path $tools '@react-three\fiber')
  remotion = Test-Path (Join-Path $tools 'remotion')
  kokoroModel = Test-Path (Join-Path $data 'kokoro\kokoro-v1.0.int8.onnx')
  kokoro54VoicePack = Test-Path (Join-Path $data 'kokoro\voices-v1.0.bin')
}
$reportFile = Join-Path $data 'installation-report.json'
$report | ConvertTo-Json -Depth 4 | Set-Content -Encoding UTF8 $reportFile
$report | ConvertTo-Json -Depth 4 | Set-Content -Encoding UTF8 (Join-Path $root 'installation-report.json')
Say "Completed. Verification report: $reportFile"
Get-Content $reportFile
