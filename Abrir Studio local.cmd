@echo off
setlocal
cd /d "%~dp0"
echo Iniciando o Remotion Studio do Safra Field...
echo Mantenha esta janela aberta enquanto usa o Studio.
call npm.cmd run dev -- --no-open
if errorlevel 1 (
  echo.
  echo O Studio foi encerrado. Confira o erro acima.
  pause
)
