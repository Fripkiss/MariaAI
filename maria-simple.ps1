# Maria AI - Docker Management Script with Build Logging
# Usage: .\maria-simple.ps1 [start|stop|restart|logs|build|clean|status]

param(
    [Parameter(Position=0)]
    [string]$Command = "help",
    
    [Parameter(Position=1)]
    [string]$Service = ""
)

function Show-Progress {
    param($Message, $Color = "Cyan")
    Write-Host ""
    Write-Host "[$((Get-Date).ToString('HH:mm:ss'))] $Message" -ForegroundColor $Color
    Write-Host ("=" * 60) -ForegroundColor DarkGray
}

function Show-BuildStep {
    param($ServiceName, $Step)
    Write-Host "Building $ServiceName - $Step" -ForegroundColor Yellow
}

function Show-ServiceInfo {
    param($ServiceName, $Status, $Description = "")
    $StatusColor = switch ($Status) {
        "BUILDING" { "Yellow" }
        "STARTING" { "Cyan" }
        "HEALTHY" { "Green" }
        "UNHEALTHY" { "Red" }
        "STOPPED" { "Gray" }
        default { "White" }
    }
    
    Write-Host "$ServiceName [$Status]" -ForegroundColor $StatusColor -NoNewline
    if ($Description) {
        Write-Host " - $Description" -ForegroundColor Gray
    } else {
        Write-Host ""
    }
}

switch ($Command.ToLower()) {
    "start" {
        Show-Progress "Starting Maria AI Platform..." "Green"
        Write-Host ""
        Write-Host "Services will be started in order:" -ForegroundColor Cyan
        Show-ServiceInfo "postgres" "STARTING" "PostgreSQL Database"
        Show-ServiceInfo "qwen-model" "STARTING" "Qwen 2.5:7b AI Model"
        Show-ServiceInfo "api-server" "STARTING" "NestJS Backend API"
        Show-ServiceInfo "client" "STARTING" "React Native Expo Client"
        Write-Host ""
        
        Show-Progress "Building and starting all services..." "Yellow"
        docker-compose up -d --build
        
        Show-Progress "Maria AI Platform Started Successfully!" "Green"
        Write-Host ""
        Write-Host "Services Available:" -ForegroundColor Cyan
        Write-Host "   AI Model (Qwen): http://localhost:11434" -ForegroundColor Yellow
        Write-Host "   API Server: http://localhost:3000" -ForegroundColor Yellow  
        Write-Host "   Client (Expo): http://localhost:19002" -ForegroundColor Yellow
        Write-Host "   PostgreSQL: localhost:5432" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Management Commands:" -ForegroundColor Cyan
        Write-Host "   Status: .\maria-simple.ps1 status" -ForegroundColor Gray
        Write-Host "   Logs: .\maria-simple.ps1 logs [service]" -ForegroundColor Gray
        Write-Host "   Stop: .\maria-simple.ps1 stop" -ForegroundColor Gray
    }
    
    "stop" {
        Show-Progress "Stopping Maria AI Platform..." "Yellow"
        docker-compose down
        Show-Progress "Maria AI Platform Stopped!" "Green"
    }
    
    "restart" {
        Show-Progress "Restarting Maria AI Platform..." "Yellow"
        docker-compose restart
        Show-Progress "Maria AI Platform Restarted!" "Green"
    }
    
    "build" {
        Show-Progress "Building Maria AI Containers..." "Yellow"
        Write-Host ""
        
        Show-BuildStep "postgres" "Using pre-built image"
        Show-BuildStep "qwen-model" "Installing Ollama and downloading Qwen model"
        docker-compose build --no-cache --progress=plain qwen-model
        
        Show-BuildStep "api-server" "Installing Node.js dependencies and building NestJS"
        docker-compose build --no-cache --progress=plain api-server
        
        Show-BuildStep "client" "Installing React Native dependencies"
        docker-compose build --no-cache --progress=plain client
        
        Show-Progress "All Containers Built Successfully!" "Green"
    }
    
    "logs" {
        if ([string]::IsNullOrEmpty($Service)) {
            Show-Progress "Showing logs for all services..." "Cyan"
            Write-Host "Press Ctrl+C to stop following logs" -ForegroundColor Gray
            Write-Host ""
            docker-compose logs -f --tail=50 --timestamps
        } else {
            Show-Progress "Showing logs for service: $Service" "Cyan"
            Write-Host "Press Ctrl+C to stop following logs" -ForegroundColor Gray
            Write-Host ""
            docker-compose logs -f --tail=50 --timestamps $Service
        }
    }
    
    "clean" {
        Show-Progress "Cleaning Maria AI System..." "Yellow"
        Write-Host ""
        Write-Host "This will remove all containers, volumes, and data!" -ForegroundColor Red
        $confirm = Read-Host "Are you sure? Type 'yes' to continue"
        
        if ($confirm -eq "yes") {
            docker-compose down -v
            docker system prune -f
            docker volume prune -f
            Show-Progress "System Cleaned Successfully!" "Green"
        } else {
            Write-Host "Operation cancelled." -ForegroundColor Gray
        }
    }
    
    "status" {
        Show-Progress "Maria AI Platform Status" "Cyan"
        Write-Host ""
        
        Write-Host "Container Status:" -ForegroundColor Cyan
        docker-compose ps
        
        Write-Host ""
        Write-Host "Resource Usage:" -ForegroundColor Cyan
        try {
            docker stats --no-stream --format "table {{.Name}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.NetIO}}"
        } catch {
            Write-Host "No running containers" -ForegroundColor Gray
        }
    }
    
    "monitor" {
        Show-Progress "Starting Real-time Monitor..." "Cyan"
        .\maria-monitor.ps1 monitor
    }
    
    default {
        Write-Host ""
        Write-Host "Maria AI - Docker Container Management" -ForegroundColor Magenta
        Write-Host "=" * 50 -ForegroundColor DarkGray
        Write-Host ""
        Write-Host "Usage: .\maria-simple.ps1 {start|stop|restart|logs|build|clean|status|monitor}" -ForegroundColor White
        Write-Host ""
        Write-Host "Commands:" -ForegroundColor Cyan
        Write-Host "  start   - Start all services with build progress" -ForegroundColor White
        Write-Host "  stop    - Stop all services gracefully" -ForegroundColor White
        Write-Host "  restart - Restart all services" -ForegroundColor White
        Write-Host "  logs    - Show logs with timestamps" -ForegroundColor White
        Write-Host "  build   - Rebuild containers with detailed progress" -ForegroundColor White
        Write-Host "  clean   - Clean all data and volumes" -ForegroundColor White
        Write-Host "  status  - Show detailed status and resource usage" -ForegroundColor White
        Write-Host "  monitor - Start real-time monitoring" -ForegroundColor White
        Write-Host ""
        Write-Host "Examples:" -ForegroundColor Cyan
        Write-Host "  .\maria-simple.ps1 start" -ForegroundColor Yellow
        Write-Host "  .\maria-simple.ps1 logs api-server" -ForegroundColor Yellow
        Write-Host "  .\maria-simple.ps1 build" -ForegroundColor Yellow
        Write-Host "  .\maria-simple.ps1 monitor" -ForegroundColor Yellow
        Write-Host ""
    }
}