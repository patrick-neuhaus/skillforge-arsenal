# Register a Windows Scheduled Task to run the Codex token collector every minute.
#
# Wave 1 hardening:
#  - Token NUNCA inline no Argument. Vai pro user env (HKCU\Environment) e o
#    scheduled task heredada-o por executar como InteractiveToken do user.
#  - Sem string template `$WebhookToken` interpolado direto.
#
# Onda 7 hardening (A5 P1-5):
#  Hardcoded paths resolvidos dinamicamente:
#  - $PSScriptRoot (computed) — repo location ao tempo de exec
#  - python.exe (via Get-Command) — Python install ao tempo de exec
#
#  Se Patrick renomear user Windows OU upgrade Python OU mover repo:
#  - Rodar este script de novo pra re-registrar com paths corretos
#  - OU desregistrar manualmente:
#      Unregister-ScheduledTask -TaskName "CodexTokenCollector" -Confirm:$false
#  Task XML existente fica com paths antigos congelados ate re-register.

param(
    [string]$TaskName = "CodexTokenCollector",
    [string]$WebhookUrl = "http://localhost:3002/api/webhook/track-tokens",
    [string]$WebhookToken = ""
)

$ErrorActionPreference = "Stop"

$scriptPath = Join-Path $PSScriptRoot "codex-token-collector.py"
# Pre-flight check: collector script existe no PSScriptRoot atual?
# Se repo foi movido/renomeado, este check pega antes do Register falhar silencioso.
if (-not (Test-Path -LiteralPath $scriptPath)) {
    Write-Error "Collector not found: $scriptPath. Repo moved? Re-run este script do novo local."
    exit 1
}

$python = (Get-Command python -ErrorAction SilentlyContinue).Source
if (-not $python) {
    $python = (Get-Command py -ErrorAction SilentlyContinue).Source
}
if (-not $python) {
    Write-Error "Python not found in PATH."
    exit 1
}

# Save webhook config to user env if provided. Scheduled task (LogonType=InteractiveToken)
# herda HKCU\Environment do user profile na hora de rodar.
if ($WebhookUrl) {
    [Environment]::SetEnvironmentVariable('TOKEN_TRACKER_WEBHOOK', $WebhookUrl, 'User')
    Write-Host "TOKEN_TRACKER_WEBHOOK saved to user env."
}
if ($WebhookToken) {
    [Environment]::SetEnvironmentVariable('TOKEN_TRACKER_TOKEN', $WebhookToken, 'User')
    Write-Host "TOKEN_TRACKER_TOKEN saved to user env (not embedded in task arg)."
}

# Argument NAO contem token. Backtick-quote escape pra path com espaco.
# ExecutionPolicy Bypass: necessario porque task roda sem perfil interativo
# (S4U + sem profile). Sem Bypass, scripts nao-signed falham com
# UnauthorizedAccess. Trade-off: scripts maliciosos rodariam, mitigado por:
#  (1) script invocado e arquivo local do repo (PSScriptRoot)
#  (2) lockfile previne re-spawn concorrente
#  (3) audit-only env (nao tem side-effect destrutivo)
$argument = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -Command & `"$python`" `"$scriptPath`""

$action = New-ScheduledTaskAction -Execute "powershell.exe" -Argument $argument
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes 1) -RepetitionDuration ([TimeSpan]::FromDays(3650))

# Wave 3 hardening (A5 P1-4):
#  - LogonType=S4U: roda como user-no-password, tolera logoff/session lock.
#    InteractiveToken (default) falha 0x80070520 quando user logged off.
#  - StartWhenAvailable: recupera missed runs (ex: maquina dormindo).
$principal = New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType S4U
$settings = New-ScheduledTaskSettingsSet `
    -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries `
    -MultipleInstances IgnoreNew `
    -StartWhenAvailable

Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger -Principal $principal -Settings $settings -Force | Out-Null
Write-Host "Scheduled task registered: $TaskName (LogonType=S4U, StartWhenAvailable=true)"
