# Maria AI - Advanced Build Monitor
# Usage: .\maria-monitor.ps1

param(
    [Parameter(Position=0)]
    [string]$Command = "monitor",
    
    [Parameter(Position=1)]
    [int]$RefreshInterval = 5
)

# Function to clear console and show header
function Show-Header {
    Clear-Host
    Write-Host "🤖 Maria AI - Real-time Build & Status Monitor" -ForegroundColor Magenta
    Write-Host "=" * 60 -ForegroundColor DarkGray
    Write-Host "Last Updated: $((Get-Date).ToString('yyyy-MM-dd HH:mm:ss'))" -ForegroundColor Gray
    Write-Host "Refresh Interval: $RefreshInterval seconds (Ctrl+C to exit)" -ForegroundColor Gray
    Write-Host ""
}

# Function to show detailed container info
function Show-ContainerDetails {
    $containers = docker ps -a --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}" | Out-String
    if ($containers) {
        Write-Host "📦 Container Status:" -ForegroundColor Cyan
        Write-Host $containers -ForegroundColor White
    }
}

# Function to show resource usage
function Show-ResourceUsage {
    Write-Host "💾 Resource Usage:" -ForegroundColor Cyan
    try {
        $stats = docker stats --no-stream --format "table {{.Name}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.NetIO}}" 2>$null
        if ($stats) {
            Write-Host $stats -ForegroundColor White
        } else {
            Write-Host "No running containers to show stats for." -ForegroundColor Gray
        }
    } catch {
        Write-Host "Unable to retrieve resource stats." -ForegroundColor Red
    }
    Write-Host ""
}

# Function to show service health
function Show-ServiceHealth {
    Write-Host "🏥 Health Status:" -ForegroundColor Cyan
    
    $services = @("postgres", "qwen-model", "api-server", "client")
    foreach ($service in $services) {
        try {
            $health = docker-compose ps $service --format json | ConvertFrom-Json
            if ($health) {
                $status = $health.State
                $healthStatus = if ($health.Health) { $health.Health } else { "N/A" }
                
                $icon = switch ($healthStatus) {
                    "healthy" { "✅" }
                    "unhealthy" { "❌" }
                    "starting" { "⏳" }
                    default { "⚪" }
                }
                
                Write-Host "  $icon $service`: $status ($healthStatus)" -ForegroundColor White
            } else {
                Write-Host "  ⚪ $service`: not running" -ForegroundColor Gray
            }
        } catch {
            Write-Host "  ❌ $service`: error checking status" -ForegroundColor Red
        }
    }
    Write-Host ""
}

# Function to show recent logs
function Show-RecentLogs {
    param($Lines = 5)
    Write-Host "📋 Recent Logs (last $Lines lines):" -ForegroundColor Cyan
    try {
        $logs = docker-compose logs --tail=$Lines 2>$null
        if ($logs) {
            $logs | ForEach-Object {
                if ($_ -match "ERROR|FATAL|error|Error") {
                    Write-Host $_ -ForegroundColor Red
                } elseif ($_ -match "WARN|warning|Warning") {
                    Write-Host $_ -ForegroundColor Yellow
                } elseif ($_ -match "INFO|info|Info") {
                    Write-Host $_ -ForegroundColor Cyan
                } else {
                    Write-Host $_ -ForegroundColor White
                }
            }
        } else {
            Write-Host "No recent logs available." -ForegroundColor Gray
        }
    } catch {
        Write-Host "Unable to retrieve logs." -ForegroundColor Red
    }
    Write-Host ""
}

# Function to show network info
function Show-NetworkInfo {
    Write-Host "🌐 Network Information:" -ForegroundColor Cyan
    try {
        $networkInfo = docker network ls --filter name=maria-ai --format "table {{.Name}}\t{{.Driver}}\t{{.Scope}}"
        if ($networkInfo) {
            Write-Host $networkInfo -ForegroundColor White
        }
    } catch {
        Write-Host "Unable to retrieve network information." -ForegroundColor Red
    }
    Write-Host ""
}

# Function to show volumes info
function Show-VolumeInfo {
    Write-Host "💽 Volume Information:" -ForegroundColor Cyan
    try {
        $volumes = docker volume ls --filter name=mariaai --format "table {{.Name}}\t{{.Driver}}\t{{.Size}}"
        if ($volumes) {
            Write-Host $volumes -ForegroundColor White
        }
    } catch {
        Write-Host "Unable to retrieve volume information." -ForegroundColor Red
    }
    Write-Host ""
}

# Main monitoring loop
switch ($Command.ToLower()) {
    "monitor" {
        Write-Host "Starting Maria AI Monitor..." -ForegroundColor Green
        Write-Host "Press Ctrl+C to stop monitoring" -ForegroundColor Yellow
        Start-Sleep -Seconds 2
        
        while ($true) {
            try {
                Show-Header
                Show-ServiceHealth
                Show-ContainerDetails
                Write-Host ""
                Show-ResourceUsage
                Show-RecentLogs -Lines 3
                
                Write-Host "Press Ctrl+C to exit monitoring..." -ForegroundColor DarkGray
                Start-Sleep -Seconds $RefreshInterval
            } catch [System.Management.Automation.BreakException] {
                Write-Host ""
                Write-Host "Monitoring stopped by user." -ForegroundColor Yellow
                break
            } catch {
                Write-Host "Error during monitoring: $($_.Exception.Message)" -ForegroundColor Red
                Start-Sleep -Seconds $RefreshInterval
            }
        }
    }
    
    "full" {
        Show-Header
        Show-ServiceHealth
        Show-ContainerDetails
        Write-Host ""
        Show-ResourceUsage
        Show-NetworkInfo
        Show-VolumeInfo
        Show-RecentLogs -Lines 10
    }
    
    "logs" {
        Show-Header
        Show-RecentLogs -Lines 20
    }
    
    default {
        Write-Host "Maria AI - Advanced Monitor" -ForegroundColor Magenta
        Write-Host ""
        Write-Host "Usage: .\maria-monitor.ps1 [monitor|full|logs] [refresh_interval]" -ForegroundColor White
        Write-Host ""
        Write-Host "Commands:" -ForegroundColor Cyan
        Write-Host "  monitor  - Real-time monitoring (default)" -ForegroundColor White
        Write-Host "  full     - Full status snapshot" -ForegroundColor White
        Write-Host "  logs     - Recent logs only" -ForegroundColor White
        Write-Host ""
        Write-Host "Examples:" -ForegroundColor Cyan
        Write-Host "  .\maria-monitor.ps1" -ForegroundColor Yellow
        Write-Host "  .\maria-monitor.ps1 monitor 10" -ForegroundColor Yellow
        Write-Host "  .\maria-monitor.ps1 full" -ForegroundColor Yellow
    }
}