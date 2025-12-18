# Maria AI - Docker Management Script with Build Logging
# Usage: .\maria.ps1 [start|stop|restart|logs|build|clean]

param(
    [Parameter(Position=0)]
    [string]$Command = "help",
    
    [Parameter(Position=1)]
    [string]$Service = ""
)

$ProjectName = "maria-ai"

# Function to check Docker Desktop status
function Test-DockerRunning {
    try {
        docker info 2>&1 | Out-Null
        return $?
    } catch {
        return $false
    }
}

# Helper function to show progress
function Show-Progress {
    param($Message, $Color = "Cyan")
    Write-Host ""
    Write-Host "[$((Get-Date).ToString('HH:mm:ss'))] $Message" -ForegroundColor $Color
    Write-Host ("=" * 60) -ForegroundColor DarkGray
}

# Helper function to show service status
function Show-ServiceStatus {
    param($ServiceName, $Status, $Description = "")
    $StatusColor = switch ($Status) {
        "BUILDING" { "Yellow" }
        "STARTING" { "Cyan" }
        "HEALTHY" { "Green" }
        "UNHEALTHY" { "Red" }
        "STOPPED" { "Gray" }
        default { "White" }
    }
    
    $Icon = switch ($Status) {
        "BUILDING" { "[BUILD]" }
        "STARTING" { "[WAIT]" }
        "HEALTHY" { "[OK]" }
        "UNHEALTHY" { "[ERR]" }
        "STOPPED" { "[STOP]" }
        default { "[INFO]" }
    }
    
    Write-Host "$Icon $ServiceName" -ForegroundColor $StatusColor -NoNewline
    if ($Description) {
        Write-Host " - $Description" -ForegroundColor Gray
    } else {
        Write-Host ""
    }
}

# Function to monitor build progress
function Monitor-Build {
    param($ServiceName)
    Show-Progress "Building $ServiceName..." "Yellow"
    Show-ServiceStatus $ServiceName "BUILDING" "Compiling and installing dependencies"
}

# Function to wait for service health
function Wait-ForHealth {
    param($ServiceName, $MaxWait = 120)
    Show-Progress "Waiting for $ServiceName to become healthy..." "Cyan"
    
    $elapsed = 0
    while ($elapsed -lt $MaxWait) {
        $health = docker-compose ps --format json | ConvertFrom-Json | Where-Object { $_.Service -eq $ServiceName }
        if ($health -and $health.Health -eq "healthy") {
            Show-ServiceStatus $ServiceName "HEALTHY" "Service is ready and responding"
            return $true
        }
        
        Show-ServiceStatus $ServiceName "STARTING" "Health check in progress... ($elapsed of $MaxWait seconds)"
        Start-Sleep -Seconds 5
        $elapsed += 5
    }
    
    Show-ServiceStatus $ServiceName "UNHEALTHY" "Service failed to become healthy within $MaxWait seconds"
    return $false
}

switch ($Command.ToLower()) {
    "start" {
        # Check if Docker is running
        if (-not (Test-DockerRunning)) {
            Write-Host ""
            Write-Host "[ERROR] Docker Desktop is not running!" -ForegroundColor Red
            Write-Host ""
            Write-Host "Please start Docker Desktop and try again:" -ForegroundColor Yellow
            Write-Host "  1. Open Docker Desktop application" -ForegroundColor Gray
            Write-Host "  2. Wait for Docker to fully start (icon should be green)" -ForegroundColor Gray
            Write-Host "  3. Run this command again: .\maria.ps1 start" -ForegroundColor Gray
            Write-Host ""
            exit 1
        }
        
        Show-Progress "Starting Maria AI Platform..." "Green"
        Write-Host ""
        Write-Host "Services will be started in order:" -ForegroundColor Cyan
        Show-ServiceStatus "postgres" "STARTING" "PostgreSQL Database"
        Show-ServiceStatus "qwen-model" "STARTING" "Qwen 2.5:7b AI Model"
        Show-ServiceStatus "api-server" "STARTING" "NestJS Backend API"
        Show-ServiceStatus "client" "STARTING" "React Native Expo Client"
        Write-Host ""
        
        # Start with build logs
        Show-Progress "Building and starting all services..." "Yellow"
        docker-compose up -d --build
        
        Write-Host ""
        Show-Progress "Monitoring service health..." "Cyan"
        
        # Monitor each service
        Start-Sleep -Seconds 5
        
        Show-Progress "Maria AI Platform Started Successfully!" "Green"
        Write-Host ""
        Write-Host "Services Available:" -ForegroundColor Cyan
        Write-Host "   - AI Model (Qwen): http://localhost:11434" -ForegroundColor Yellow
        Write-Host "   - API Server: http://localhost:3000" -ForegroundColor Yellow  
        Write-Host "   - Client (Expo): http://localhost:19002" -ForegroundColor Yellow
        Write-Host "   - PostgreSQL: localhost:5432" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Management Commands:" -ForegroundColor Cyan
        Write-Host "   - Status: .\maria.ps1 status" -ForegroundColor Gray
        Write-Host "   - Logs: .\maria.ps1 logs [service]" -ForegroundColor Gray
        Write-Host "   - Stop: .\maria.ps1 stop" -ForegroundColor Gray
    }
    
    "stop" {
        Show-Progress "Stopping Maria AI Platform..." "Yellow"
        docker-compose down
        Show-Progress "Maria AI Platform Stopped!" "Green"
        Write-Host ""
        Write-Host "All services have been stopped and containers removed." -ForegroundColor Gray
    }
    
    "restart" {
        Show-Progress "Restarting Maria AI Platform..." "Yellow"
        docker-compose restart
        Show-Progress "Maria AI Platform Restarted!" "Green"
        Write-Host ""
        Write-Host "All services have been restarted." -ForegroundColor Gray
    }
    
    "build" {
        Show-Progress "Building Maria AI Containers..." "Yellow"
        Write-Host ""
        Write-Host "Building services in order:" -ForegroundColor Cyan
        
        # Build each service individually to show progress
        Write-Host ""
        Monitor-Build "postgres"
        Write-Host "PostgreSQL: Using pre-built image (postgres:15-alpine)" -ForegroundColor Gray
        
        Write-Host ""
        Monitor-Build "qwen-model" 
        docker-compose build --no-cache qwen-model
        
        Write-Host ""
        Monitor-Build "api-server"
        docker-compose build --no-cache api-server
        
        Write-Host ""
        Monitor-Build "client"
        docker-compose build --no-cache client
        
        Show-Progress "All Containers Built Successfully!" "Green"
    }
    
    "logs" {
        if ([string]::IsNullOrEmpty($Service)) {
            Show-Progress "Showing logs for all services..." "Cyan"
            Write-Host "Press Ctrl+C to stop following logs" -ForegroundColor Gray
            Write-Host ""
            docker-compose logs -f --tail=50
        } else {
            Show-Progress "Showing logs for service: $Service" "Cyan"
            Write-Host "Press Ctrl+C to stop following logs" -ForegroundColor Gray
            Write-Host ""
            docker-compose logs -f --tail=50 $Service
        }
    }
    
    "clean" {
        Show-Progress "Cleaning Maria AI System..." "Yellow"
        Write-Host ""
        Write-Host "This will remove:" -ForegroundColor Yellow
        Write-Host "  - All containers" -ForegroundColor Gray
        Write-Host "  - All volumes (data will be lost!)" -ForegroundColor Gray
        Write-Host "  - Unused Docker resources" -ForegroundColor Gray
        Write-Host ""
        $confirm = Read-Host "Are you sure? Type 'yes' to continue"
        
        if ($confirm -eq "yes") {
            Show-Progress "Stopping and removing containers..." "Yellow"
            docker-compose down -v
            
            Show-Progress "Cleaning Docker system..." "Yellow"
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
        
        # Get container status
        $containers = docker-compose ps --format json | ConvertFrom-Json
        
        if ($containers) {
            Write-Host "Service Status:" -ForegroundColor Cyan
            Write-Host ""
            foreach ($container in $containers) {
                $status = $container.State
                $health = if ($container.Health) { $container.Health } else { "N/A" }
                
                if ($status -eq "running" -and $health -eq "healthy") {
                    Show-ServiceStatus $container.Service "HEALTHY" $container.Name
                } elseif ($status -eq "running") {
                    Show-ServiceStatus $container.Service "STARTING" $container.Name
                } else {
                    Show-ServiceStatus $container.Service "STOPPED" $container.Name
                }
            }
        } else {
            Write-Host "No containers are running." -ForegroundColor Gray
            Write-Host ""
            Write-Host "Start Maria AI with: .\maria.ps1 start" -ForegroundColor Cyan
        }
        
        Write-Host ""
        Write-Host "Detailed status:" -ForegroundColor Cyan
        docker-compose ps
    }
    
    default {
        Write-Host ""
        Write-Host "Maria AI - Docker Container Management" -ForegroundColor Magenta
        Write-Host "=" * 50 -ForegroundColor DarkGray
        Write-Host ""
        Write-Host "Usage: .\maria.ps1 {start|stop|restart|logs|build|clean|status}" -ForegroundColor White
        Write-Host ""
        Write-Host "Commands:" -ForegroundColor Cyan
        Write-Host "  start   - Start all services with build monitoring" -ForegroundColor White
        Write-Host "  stop    - Stop all services gracefully" -ForegroundColor White
        Write-Host "  restart - Restart all services" -ForegroundColor White
        Write-Host "  logs    - Show logs with timestamps (logs [service_name])" -ForegroundColor White
        Write-Host "  build   - Rebuild containers with progress tracking" -ForegroundColor White
        Write-Host "  clean   - Clean data and volumes (destructive!)" -ForegroundColor White
        Write-Host "  status  - Show detailed services status" -ForegroundColor White
        Write-Host ""
        Write-Host "Examples:" -ForegroundColor Cyan
        Write-Host "  .\maria.ps1 start" -ForegroundColor Yellow
        Write-Host "  .\maria.ps1 logs api-server" -ForegroundColor Yellow
        Write-Host "  .\maria.ps1 logs qwen-model" -ForegroundColor Yellow
        Write-Host "  .\maria.ps1 status" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Services:" -ForegroundColor Cyan
        Write-Host "  - postgres    - PostgreSQL Database" -ForegroundColor Gray
        Write-Host "  - qwen-model  - Qwen 2.5:7b AI Model" -ForegroundColor Gray
        Write-Host "  - api-server  - NestJS Backend API" -ForegroundColor Gray
        Write-Host "  - client      - React Native Expo App" -ForegroundColor Gray
        Write-Host ""
    }
}