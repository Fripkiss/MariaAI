# PowerShell скрипт для переключения модели Qwen

$models = @(
    "qwen2.5:1.5b",
    "qwen2.5:3b", 
    "qwen2.5:7b",
    "qwen2.5:14b",
    "qwen2.5:32b"
)

$descriptions = @(
    "1.5B - Самая быстрая (~1GB)",
    "3B - Легкая (~2GB)", 
    "7B - Рекомендуемая (~4GB)",
    "14B - Качественная (~8GB)",
    "32B - Максимальная (~18GB)"
)

Write-Host "Выберите модель Qwen:" -ForegroundColor Cyan
Write-Host "==================" -ForegroundColor Cyan
Write-Host ""

for ($i = 0; $i -lt $models.Length; $i++) {
    Write-Host "$($i + 1). $($descriptions[$i])" -ForegroundColor Yellow
}

Write-Host ""
$choice = Read-Host "Введите номер модели (1-$($models.Length))"

if ($choice -match '^\d+$' -and [int]$choice -ge 1 -and [int]$choice -le $models.Length) {
    $selectedModel = $models[[int]$choice - 1]
    Write-Host ""
    Write-Host "Выбрана модель: $selectedModel" -ForegroundColor Green
    Write-Host ""
    
    # Обновляем init-model.sh
    $initContent = Get-Content "init-model.sh" -Raw
    $initContent = $initContent -replace "qwen2\.5:[0-9\.]*[a-z]*", $selectedModel
    $initContent | Out-File "init-model.sh" -Encoding UTF8 -NoNewline
    
    # Обновляем client.py
    $clientContent = Get-Content "client.py" -Raw
    $clientContent = $clientContent -replace "qwen2\.5:[0-9\.]*[a-z]*", $selectedModel
    $clientContent | Out-File "client.py" -Encoding UTF8 -NoNewline
    
    Write-Host "✅ Файлы обновлены для модели $selectedModel" -ForegroundColor Green
    Write-Host ""
    Write-Host "Для применения изменений выполните:" -ForegroundColor Cyan
    Write-Host "docker-compose down" -ForegroundColor White
    Write-Host "docker-compose up --build -d" -ForegroundColor White
    
} else {
    Write-Host "❌ Неверный выбор" -ForegroundColor Red
    exit 1
}