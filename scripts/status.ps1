#!/usr/bin/env pwsh
# Ver estado del proyecto y agentes de Antigravity

Write-Host "`n🚀 Vestite a tu Estilo - Estado del Proyecto" -ForegroundColor Cyan
Write-Host "=" * 60 -ForegroundColor Gray

# Leer status.json
$statusFile = ".antigravity\status.json"
if (Test-Path $statusFile) {
    $status = Get-Content $statusFile -Raw | ConvertFrom-Json
    
    Write-Host "`n📊 Progreso General" -ForegroundColor Yellow
    Write-Host "   Milestone: $($status.milestones.current)" -ForegroundColor White
    Write-Host "   Deadline:  $($status.milestones.deadline)" -ForegroundColor White
    Write-Host "   Progreso:  $($status.milestones.progress)%" -ForegroundColor White
    
    Write-Host "`n🤖 Estado de Agentes" -ForegroundColor Yellow
    
    $agents = $status.agents | Get-Member -MemberType NoteProperty | ForEach-Object { $_.Name }
    
    foreach ($agentName in $agents) {
        $agent = $status.agents.$agentName
        $emoji = switch ($agent.status) {
            "active" { "🟢" }
            "pending" { "🟡" }
            "idle" { "⚪" }
            default { "⚪" }
        }
        
        Write-Host "`n   $emoji $agentName" -ForegroundColor White
        Write-Host "      Estado: $($agent.status)" -ForegroundColor Gray
        if ($agent.currentTask) {
            Write-Host "      Tarea: $($agent.currentTask)" -ForegroundColor Gray
        }
        if ($agent.completedTasks.Count -gt 0) {
            Write-Host "      Completadas: $($agent.completedTasks.Count)" -ForegroundColor Green
        }
        if ($agent.pendingTasks.Count -gt 0) {
            Write-Host "      Pendientes: $($agent.pendingTasks.Count)" -ForegroundColor Yellow
        }
    }
    
    Write-Host "`n📝 Actividad Reciente" -ForegroundColor Yellow
    $status.recentActivity | ForEach-Object {
        Write-Host "   • $($_.action)" -ForegroundColor Gray
        Write-Host "     $($_.timestamp)" -ForegroundColor DarkGray
    }
} else {
    Write-Host "⚠️  No se encontró status.json" -ForegroundColor Yellow
    Write-Host "   Ejecutá el script de inicialización primero." -ForegroundColor Gray
}

Write-Host "`n" -NoNewline
