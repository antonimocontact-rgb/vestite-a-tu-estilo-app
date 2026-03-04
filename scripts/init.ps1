#!/usr/bin/env pwsh
# Inicialización del proyecto Vestite a tu Estilo

Write-Host "🚀 Inicializando proyecto Vestite a tu Estilo..." -ForegroundColor Cyan

$envExample = ".env.local.example"
$envFile = ".env.local"

# 1. Crear .env.local si no existe
if (!(Test-Path $envFile)) {
    Write-Host "📝 Creando .env.local desde el ejemplo..." -ForegroundColor Yellow
    Copy-Item $envExample $envFile
    Write-Host "✅ .env.local creado. Editá con tus credenciales de Supabase." -ForegroundColor Green
} else {
    Write-Host "✅ .env.local ya existe." -ForegroundColor Green
}

# 2. Verificar node_modules
if (!(Test-Path "node_modules")) {
    Write-Host "📦 Instalando dependencias..." -ForegroundColor Yellow
    npm install
    Write-Host "✅ Dependencias instaladas." -ForegroundColor Green
} else {
    Write-Host "✅ node_modules ya existe." -ForegroundColor Green
}

# 3. Verificar Supabase
Write-Host "`n🔍 Verificando configuración de Supabase..." -ForegroundColor Cyan
if (Test-Path $envFile) {
    $content = Get-Content $envFile -Raw
    if ($content -match "your-project-id" -or $content -match "your-anon-key") {
        Write-Host "⚠️  ATENCIÓN: .env.local tiene valores por defecto." -ForegroundColor Yellow
        Write-Host "   Editá el archivo con tus credenciales reales de Supabase." -ForegroundColor Yellow
    } else {
        Write-Host "✅ .env.local configurado correctamente." -ForegroundColor Green
    }
}

# 4. Instrucciones para Supabase
Write-Host "`n📚 Próximos pasos:" -ForegroundColor Cyan
Write-Host "   1. Crear proyecto en https://supabase.com" -ForegroundColor White
Write-Host "   2. Ir al SQL Editor y ejecutar: supabase_setup.sql" -ForegroundColor White
Write-Host "   3. Crear bucket 'products' en Storage" -ForegroundColor White
Write-Host "   4. Copiar URL y Anon Key a .env.local" -ForegroundColor White
Write-Host "   5. Ejecutar: npm run dev" -ForegroundColor White

Write-Host "`n✨ ¡Listo! El proyecto está configurado con Antigravity." -ForegroundColor Green
Write-Host "   Leé ANTIGRAVITY.md para más información sobre la orquestación." -ForegroundColor Gray
