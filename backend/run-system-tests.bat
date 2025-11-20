@echo off
REM Script para ejecutar pruebas de sistema de MuhuTravel
REM Uso: run-system-tests.bat [opción]
REM Opciones: all, watch, coverage, quick

setlocal enabledelayedexpansion

echo ================================
echo ^🧪 MuhuTravel System Tests
echo ================================
echo.

set "option=%1"

if "%option%"=="all" (
    echo 📋 Ejecutando todas las pruebas...
    call npm run test:all
) else if "%option%"=="watch" (
    echo 👀 Ejecutando en modo observador...
    call npm run test:system:watch
) else if "%option%"=="coverage" (
    echo 📊 Generando reporte de cobertura...
    call npm run test:coverage
) else if "%option%"=="quick" (
    echo ⚡ Ejecutando solo pruebas de sistema...
    call npm run test:system
) else (
    echo Opciones disponibles:
    echo   run-system-tests.bat all      - Ejecutar todas las pruebas
    echo   run-system-tests.bat watch    - Modo observador
    echo   run-system-tests.bat coverage - Reporte de cobertura
    echo   run-system-tests.bat quick    - Solo pruebas de sistema
    echo.
    echo Ejecutando pruebas de sistema por defecto...
    call npm run test:system
)

endlocal
pause
