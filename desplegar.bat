@echo off
echo ========================================
echo   LexPro - Despliegue en Vercel
echo ========================================
echo.

REM Verificar si Vercel CLI está instalado
where vercel >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Vercel CLI no esta instalado.
    echo.
    echo Para instalar, ejecuta:
    echo   npm install -g vercel
    echo.
    echo O usa el metodo de arrastrar y soltar en vercel.com
    pause
    exit /b 1
)

echo [INFO] Vercel CLI detectado
echo.

REM Cambiar al directorio del proyecto
cd /d "%~dp0"

echo [INFO] Desplegando proyecto...
echo.

REM Desplegar en Vercel
vercel --prod

echo.
echo ========================================
echo   Despliegue completado!
echo ========================================
echo.
echo Comparte la URL con tus clientes.
echo.
pause
