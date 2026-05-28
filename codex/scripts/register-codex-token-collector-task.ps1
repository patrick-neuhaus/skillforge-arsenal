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

# 27/05/2026: usar pythonw.exe (Python sem console window) em vez de python.exe
# via PowerShell wrapper. Dois problemas resolvidos:
#  (1) Console flicker: powershell.exe + -WindowStyle Hidden ainda pisca janela
#      por milissegundos em cada run. pythonw.exe e GUI subsystem, zero console.
#  (2) NativeCommandError exit 1: PowerShell 5.1 envenena exit code quando
#      script Python escreve stderr (--profile flag por exemplo). Cada linha
#      stderr vira ErrorRecord, $LASTEXITCODE final = 1 mesmo Python OK.
#      Documentado em ~/.claude/rules/windows-shell-prefs.md.
# Solucao: action chama pythonw.exe direto, sem wrapper PowerShell.
$pythonw = (Get-Command pythonw -ErrorAction SilentlyContinue).Source
if (-not $pythonw) {
    # Fallback: derivar pythonw do python.exe path (mesmo dir)
    $python = (Get-Command python -ErrorAction SilentlyContinue).Source
    if (-not $python) {
        $python = (Get-Command py -ErrorAction SilentlyContinue).Source
    }
    if (-not $python) {
        Write-Error "Python not found in PATH."
        exit 1
    }
    $pythonw = Join-Path (Split-Path $python -Parent) "pythonw.exe"
    if (-not (Test-Path -LiteralPath $pythonw)) {
        Write-Error "pythonw.exe not found at $pythonw. Install Python with GUI launcher."
        exit 1
    }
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

# Action chama pythonw.exe direto. Sem PowerShell wrapper, sem console flicker,
# sem NativeCommandError envenamento de exit code.
# Argument = caminho do script entre aspas (acomoda spaces no path do user).
$argument = "`"$scriptPath`""

$action = New-ScheduledTaskAction -Execute $pythonw -Argument $argument
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes 1) -RepetitionDuration ([TimeSpan]::FromDays(3650))

# 27/05/2026: LogonType=Interactive (revertido de S4U).
# S4U nao herda env vars do user profile (HKCU\Environment) confiavelmente.
# Resultado: task rodava sem TOKEN_TRACKER_TOKEN, retornava exit 1.
# Interactive herda env via user logon session. Trade-off: task so roda quando
# user logged in (= claude-token-tracker e single-user local de qualquer jeito).
$principal = New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType Interactive -RunLevel Limited
$settings = New-ScheduledTaskSettingsSet `
    -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries `
    -MultipleInstances IgnoreNew `
    -StartWhenAvailable

Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger -Principal $principal -Settings $settings -Force | Out-Null
Write-Host "Scheduled task registered: $TaskName (LogonType=S4U, StartWhenAvailable=true)"
