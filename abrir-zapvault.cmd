@echo off
setlocal

cd /d "%~dp0"

where npm.cmd >nul 2>nul
if errorlevel 1 (
  echo Node.js/npm nao foi encontrado no PATH.
  echo Instale Node.js 20 ou superior e tente novamente.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Instalando dependencias do ZAPVault...
  call npm.cmd install
  if errorlevel 1 (
    echo Falha ao instalar dependencias.
    pause
    exit /b 1
  )
)

echo Abrindo ZAPVault em http://127.0.0.1:5173
call npm.cmd run dev:open

