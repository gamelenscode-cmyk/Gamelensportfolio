<#
.SYNOPSIS
  One-click launcher for the GameLens website (React frontend + FastAPI backend + MongoDB).

.DESCRIPTION
  Normally used through run.bat and stop.bat in the project root.
    start   Install whatever is missing (first run only), make sure MongoDB is running, start the
            backend and the frontend, wait until they answer, then open the website in the browser.
    stop    Stop the backend and frontend that "start" launched (MongoDB keeps running as a normal
            Windows service, the same way it would for any other app on this machine).
    status  Show what is running.
    setup   Install everything but do not start it.

  MongoDB is installed via winget as a Windows service (MongoDB.Server) rather than as a raw
  downloaded binary, because Windows 11 Smart App Control blocks unsigned/unrecognized .exe files
  run directly - a winget/MSI install is the properly signed, trusted path. The Python virtual
  environment and the logs live in %LOCALAPPDATA%\GameLens instead of the project folder, since
  neither needs to be there. frontend\node_modules has to stay inside frontend\ (npm requires that),
  so OneDrive will sync it; that is normal for any OneDrive-synced JS project.
#>
[CmdletBinding()]
param(
    [ValidateSet('start', 'stop', 'status', 'setup')]
    [string]$Action = 'start',
    [switch]$NoBrowser
)

# Not 'Stop': with that setting, Windows PowerShell 5.1 turns ANY stderr text from a native .exe
# (npm, pip, cmd, node...) into a terminating exception even when redirected to $null. Cmdlets that
# must hard-fail use -ErrorAction Stop explicitly; native .exe calls are checked via $LASTEXITCODE.
$ErrorActionPreference = 'Continue'
$ProgressPreference    = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

# ---------------------------------------------------------------------------
# Settings
# ---------------------------------------------------------------------------
$MongoPort = 27017

$Root     = Split-Path -Parent $PSScriptRoot
$FrontDir = Join-Path $Root 'frontend'
$BackDir  = Join-Path $Root 'backend'

$Data        = Join-Path $env:LOCALAPPDATA 'GameLens'
$LogDir      = Join-Path $Data 'logs'
$VenvDir     = Join-Path $Data 'backend-venv'
$StateFile   = Join-Path $Data 'running.json'

# ---------------------------------------------------------------------------
# Small helpers
# ---------------------------------------------------------------------------
function Write-Banner($text) { Write-Host "`n=== $text ===" -ForegroundColor Cyan }
function Write-Ok($text)      { Write-Host "  [ok] $text" -ForegroundColor Green }
function Write-Info($text)    { Write-Host "  $text" -ForegroundColor Gray }
function Write-Warn2($text)   { Write-Host "  [!] $text" -ForegroundColor Yellow }
function Write-Err2($text)    { Write-Host "  [x] $text" -ForegroundColor Red }

function Ensure-Dir($path) {
    if (-not (Test-Path -LiteralPath $path)) { New-Item -ItemType Directory -Force -Path $path | Out-Null }
}

function Get-Sha256($path) { (Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash }

function Test-MarkerFresh($markerPath, $sourceFile) {
    if (-not (Test-Path -LiteralPath $markerPath)) { return $false }
    if (-not (Test-Path -LiteralPath $sourceFile)) { return $false }
    return (Get-Content -LiteralPath $markerPath -Raw).Trim() -eq (Get-Sha256 $sourceFile)
}
function Set-Marker($markerPath, $sourceFile) {
    Get-Sha256 $sourceFile | Set-Content -LiteralPath $markerPath -Encoding ASCII
}

function Test-PortFree($port) {
    $c = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
    return -not $c
}
function Find-FreePort($start, $maxTries = 25) {
    $p = $start
    for ($i = 0; $i -lt $maxTries; $i++) {
        if (Test-PortFree $p) { return $p }
        $p++
    }
    throw "No free TCP port found starting from $start"
}

function Wait-HttpOk($Url, $TimeoutSec = 90) {
    $sw = [Diagnostics.Stopwatch]::StartNew()
    while ($sw.Elapsed.TotalSeconds -lt $TimeoutSec) {
        try {
            $r = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 5
            if ($r.StatusCode -ge 200 -and $r.StatusCode -lt 500) { return $true }
        } catch {
            if ($_.Exception.Response) { return $true } # server answered with an error status, but it IS up
        }
        Start-Sleep -Milliseconds 1500
    }
    return $false
}

function Wait-TcpOpen($HostName, $Port, $TimeoutSec = 60) {
    $sw = [Diagnostics.Stopwatch]::StartNew()
    while ($sw.Elapsed.TotalSeconds -lt $TimeoutSec) {
        try {
            $client = New-Object System.Net.Sockets.TcpClient
            $client.Connect($HostName, $Port)
            $client.Close()
            return $true
        } catch { Start-Sleep -Milliseconds 1000 }
    }
    return $false
}

function Get-LogTail($path, $n = 20) {
    if (Test-Path -LiteralPath $path) { return (Get-Content -LiteralPath $path -Tail $n) }
    return @("(no log found at $path)")
}

# Idempotent KEY=VALUE upsert into a .env file; keeps any other lines untouched.
function Set-EnvValues($Path, [hashtable]$Values) {
    $lines = New-Object System.Collections.Generic.List[string]
    if (Test-Path -LiteralPath $Path) { Get-Content -LiteralPath $Path | ForEach-Object { $lines.Add($_) } }
    foreach ($key in $Values.Keys) {
        $pattern = "^\s*$([regex]::Escape($key))\s*="
        $idx = -1
        for ($i = 0; $i -lt $lines.Count; $i++) { if ($lines[$i] -match $pattern) { $idx = $i; break } }
        $newLine = "$key=$($Values[$key])"
        if ($idx -ge 0) { $lines[$idx] = $newLine } else { $lines.Add($newLine) }
    }
    Set-Content -LiteralPath $Path -Value $lines -Encoding UTF8
}

function Stop-ProcessTree($pid0) {
    Get-CimInstance Win32_Process -Filter "ParentProcessId=$pid0" -ErrorAction SilentlyContinue | ForEach-Object { Stop-ProcessTree $_.ProcessId }
    Stop-Process -Id $pid0 -Force -ErrorAction SilentlyContinue
}

# ---------------------------------------------------------------------------
# Setup steps (install only what's missing / changed)
# ---------------------------------------------------------------------------
function Setup-Mongo {
    Write-Banner 'MongoDB'
    $svc = Get-Service -Name 'MongoDB' -ErrorAction SilentlyContinue
    if (-not $svc) {
        Write-Info 'installing MongoDB (via winget, one-time)...'
        $out = winget install --id MongoDB.Server --source winget --accept-package-agreements --accept-source-agreements 2>&1 | Out-String
        $out | Set-Content -LiteralPath (Join-Path $LogDir 'mongodb-install.log') -Encoding UTF8
        if ($LASTEXITCODE -ne 0) { throw "MongoDB install failed (winget exit $LASTEXITCODE) - see $(Join-Path $LogDir 'mongodb-install.log')" }
        $svc = Get-Service -Name 'MongoDB' -ErrorAction SilentlyContinue
        if (-not $svc) { throw 'MongoDB installed but the MongoDB Windows service was not found afterwards.' }
    }
    if ($svc.Status -ne 'Running') {
        Write-Info 'starting the MongoDB service...'
        Start-Service -Name 'MongoDB' -ErrorAction Stop
    }
    if (-not (Wait-TcpOpen '127.0.0.1' $MongoPort 30)) { throw "MongoDB service is running but port $MongoPort is not answering." }
    Write-Ok "running as a Windows service on port $MongoPort"
}

function Setup-Frontend {
    Write-Banner 'Frontend dependencies (React)'
    $nodeModules = Join-Path $FrontDir 'node_modules'
    Ensure-Dir $nodeModules
    $marker = Join-Path $nodeModules '.gamelens-lock-hash'
    $lockFile = Join-Path $FrontDir 'package-lock.json'
    if (Test-MarkerFresh $marker $lockFile) {
        Write-Ok 'already installed and up to date, skipping npm install'
        return
    }
    Write-Info 'running npm install --legacy-peer-deps (first run only, can take a few minutes)...'
    Push-Location $FrontDir
    try {
        & npm install --legacy-peer-deps --no-audit --no-fund 2>&1 | Tee-Object -FilePath (Join-Path $LogDir 'npm-install.log')
        if ($LASTEXITCODE -ne 0) { throw "npm install exited with code $LASTEXITCODE - see $(Join-Path $LogDir 'npm-install.log')" }
    } finally { Pop-Location }
    Set-Marker $marker $lockFile
    Write-Ok 'frontend dependencies installed'
}

function Setup-Backend {
    Write-Banner 'Backend dependencies (Python / FastAPI)'
    $venvPython = Join-Path $VenvDir 'Scripts\python.exe'
    if (-not (Test-Path -LiteralPath $venvPython)) {
        Write-Info 'creating Python virtual environment...'
        & python -m venv $VenvDir
        if ($LASTEXITCODE -ne 0) { throw "python -m venv failed with code $LASTEXITCODE" }
    }
    $reqFile = Join-Path $BackDir 'requirements.txt'
    $marker  = Join-Path $VenvDir '.gamelens-req-hash'
    if (Test-MarkerFresh $marker $reqFile) {
        Write-Ok 'already installed and up to date, skipping pip install'
        return $venvPython
    }
    Write-Info 'running pip install -r requirements.txt (first run only, can take a few minutes)...'
    & $venvPython -m pip install --upgrade pip --disable-pip-version-check -q
    & $venvPython -m pip install -r $reqFile --disable-pip-version-check 2>&1 | Tee-Object -FilePath (Join-Path $LogDir 'pip-install.log')
    if ($LASTEXITCODE -ne 0) { throw "pip install exited with code $LASTEXITCODE - see $(Join-Path $LogDir 'pip-install.log')" }
    Set-Marker $marker $reqFile
    Write-Ok 'backend dependencies installed'
    return $venvPython
}

# ---------------------------------------------------------------------------
# Start / Stop / Status
# ---------------------------------------------------------------------------
function Start-All {
    Ensure-Dir $Data; Ensure-Dir $LogDir

    Setup-Mongo
    Setup-Frontend
    $venvPython = Setup-Backend

    Write-Banner 'Choosing ports'
    $backendPort = if (Test-PortFree 8000) { 8000 } else { Find-FreePort 8001 }
    if (Test-PortFree 3000) {
        $frontendPort = 3000
    } else {
        $frontendPort = Find-FreePort 3001
        Write-Warn2 "port 3000 is already in use (maybe another copy of this project is running) - using $frontendPort instead."
    }
    Write-Ok "backend=$backendPort frontend=$frontendPort"

    Write-Banner 'Writing configuration (.env files)'
    Ensure-Dir $BackDir
    Set-EnvValues (Join-Path $BackDir '.env') @{
        MONGO_URL = "mongodb://127.0.0.1:$MongoPort"
        DB_NAME   = 'gamelens'
    }
    # The contact form and pricing pages now go through our own backend + local database
    # (see backend/server.py and backend/gamelens.db), so no Supabase credentials are needed here.
    Set-EnvValues (Join-Path $FrontDir '.env') @{ REACT_APP_BACKEND_URL = "http://localhost:$backendPort" }
    Write-Ok 'done'

    Write-Banner 'Starting services'
    $backendProc = Start-Process -FilePath $venvPython -ArgumentList @('-m','uvicorn','server:app','--host','127.0.0.1','--port',$backendPort) -WorkingDirectory $BackDir -PassThru -WindowStyle Hidden `
        -RedirectStandardOutput (Join-Path $LogDir 'backend.log') -RedirectStandardError (Join-Path $LogDir 'backend.err.log')
    if (-not (Wait-HttpOk "http://127.0.0.1:$backendPort/api/" 60)) {
        Write-Err2 'Backend did not answer in time.'
        Write-Info ((Get-LogTail (Join-Path $LogDir 'backend.err.log')) -join "`n")
        throw 'Backend failed to start'
    }
    Write-Ok "Backend running on http://localhost:$backendPort (pid $($backendProc.Id))"

    $env:PORT = "$frontendPort"
    $env:BROWSER = 'none'
    $cracoJs = Join-Path $FrontDir 'node_modules\@craco\craco\dist\bin\craco.js'
    $frontendProc = Start-Process -FilePath 'node' -ArgumentList @("`"$cracoJs`"", 'start') -WorkingDirectory $FrontDir -PassThru -WindowStyle Hidden `
        -RedirectStandardOutput (Join-Path $LogDir 'frontend.log') -RedirectStandardError (Join-Path $LogDir 'frontend.err.log')
    Write-Info 'compiling frontend for the first time - this can take a couple of minutes...'
    if (-not (Wait-HttpOk "http://localhost:$frontendPort" 240)) {
        Write-Err2 'Frontend did not answer in time.'
        Write-Info ((Get-LogTail (Join-Path $LogDir 'frontend.log')) -join "`n")
        Write-Info ((Get-LogTail (Join-Path $LogDir 'frontend.err.log')) -join "`n")
        throw 'Frontend failed to start'
    }
    Write-Ok "Frontend running on http://localhost:$frontendPort (pid $($frontendProc.Id))"

    @{ backendPid = $backendProc.Id; frontendPid = $frontendProc.Id;
       backendPort = $backendPort; frontendPort = $frontendPort } |
       ConvertTo-Json | Set-Content -LiteralPath $StateFile -Encoding UTF8

    if (-not $NoBrowser) { Start-Process "http://localhost:$frontendPort" }

    Write-Banner 'GameLens is running'
    Write-Host "  Website:     http://localhost:$frontendPort" -ForegroundColor White
    Write-Host "  Admin panel: http://localhost:$frontendPort/admin" -ForegroundColor White
    Write-Host "  Backend API: http://localhost:$backendPort/api" -ForegroundColor White
    Write-Host "  Logs:        $LogDir" -ForegroundColor White
    Write-Host "  To stop everything, run stop.bat" -ForegroundColor White
}

function Stop-All {
    Write-Banner 'Stopping GameLens'
    Write-Info '(MongoDB is left running as a Windows service, like any other installed database.)'
    if (-not (Test-Path -LiteralPath $StateFile)) { Write-Info 'nothing to stop (no running.json found).'; return }
    $state = Get-Content -LiteralPath $StateFile -Raw | ConvertFrom-Json
    foreach ($prop in 'backendPid', 'frontendPid') {
        $p = $state.$prop
        if ($p -and (Get-Process -Id $p -ErrorAction SilentlyContinue)) {
            Stop-ProcessTree $p
            Write-Ok "stopped $prop ($p)"
        }
    }
    Remove-Item -LiteralPath $StateFile -Force
    Write-Ok 'stopped'
}

function Show-Status {
    Write-Banner 'GameLens status'
    $mongoSvc = Get-Service -Name 'MongoDB' -ErrorAction SilentlyContinue
    Write-Host ("  {0,-10} {1,-8} {2}" -f 'MongoDB', $(if ($mongoSvc) { $mongoSvc.Status } else { 'not installed' }), "127.0.0.1:$MongoPort")
    if (-not (Test-Path -LiteralPath $StateFile)) { Write-Info 'frontend/backend: not running (use run.bat to start them).'; return }
    $state = Get-Content -LiteralPath $StateFile -Raw | ConvertFrom-Json
    foreach ($row in @(
        @{ name = 'Backend';  pid0 = $state.backendPid;  url = "http://localhost:$($state.backendPort)/api" },
        @{ name = 'Frontend'; pid0 = $state.frontendPid; url = "http://localhost:$($state.frontendPort)" })) {
        $running = [bool](Get-Process -Id $row.pid0 -ErrorAction SilentlyContinue)
        $mark = if ($running) { 'running' } else { 'STOPPED' }
        Write-Host ("  {0,-10} {1,-8} pid={2,-7} {3}" -f $row.name, $mark, $row.pid0, $row.url)
    }
}

# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------
try {
    switch ($Action) {
        'start'  { Start-All }
        'stop'   { Stop-All }
        'status' { Show-Status }
        'setup'  { Ensure-Dir $Data; Ensure-Dir $LogDir; Setup-Mongo | Out-Null; Setup-Frontend; Setup-Backend | Out-Null; Write-Ok 'setup complete' }
    }
    exit 0
} catch {
    Write-Err2 $_.Exception.Message
    Write-Host $_.InvocationInfo.PositionMessage -ForegroundColor DarkRed
    Write-Host $_.ScriptStackTrace -ForegroundColor DarkRed
    exit 1
}
