@echo off
REM Headless + CURSOR_API_KEY — у официального CLI (скрипт: irm 'https://cursor.com/install?win32=true' | iex).
REM Официальный установщик кладёт в %%LOCALAPPDATA%%\cursor-agent\ файлы agent.cmd + versions\<версия>\node.exe (без agent.exe в корне).
setlocal
set "CURSOR_AGENT_PKG=%LOCALAPPDATA%\cursor-agent\agent.cmd"
if exist "%CURSOR_AGENT_PKG%" (
  call "%CURSOR_AGENT_PKG%" %*
  exit /b %ERRORLEVEL%
)
set "AGENT_LOCAL=%USERPROFILE%\.local\bin\agent.exe"
if exist "%AGENT_LOCAL%" (
  "%AGENT_LOCAL%" %*
  exit /b %ERRORLEVEL%
)
REM Fallback: IDE — часто только Warning Electron и пустой ответ в -p/--print.
set "CURSOR_CLI=%LOCALAPPDATA%\Programs\cursor\resources\app\bin\cursor.cmd"
if not exist "%CURSOR_CLI%" (
  echo Cursor не найден: "%CURSOR_CLI%" 1>&2
  exit /b 1
)
"%CURSOR_CLI%" agent %*
