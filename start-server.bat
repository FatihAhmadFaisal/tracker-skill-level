@echo off
setlocal
cd /d "%~dp0"

where python >nul 2>nul
if not errorlevel 1 (
  python server.py %*
  goto :done
)

where py >nul 2>nul
if not errorlevel 1 (
  py -3 server.py %*
  goto :done
)

where node >nul 2>nul
if not errorlevel 1 (
  node server.mjs --open %*
  goto :done
)

echo.
echo   Python atau Node.js tidak ditemukan.
echo   Install salah satunya, lalu jalankan file ini lagi.
echo   Alternatif cepat jika Python sudah ada:
echo     python -m http.server 4173
echo.
pause

:done
endlocal
