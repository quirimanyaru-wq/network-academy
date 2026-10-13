@echo off
REM Previsualizar Network Academy en el navegador (servidor local).
REM Doble clic en este archivo: abre el navegador y arranca el servidor.
REM Para detener el servidor, cierra esta ventana.
REM
REM Se abre index.html porque es la ÚNICA entrada del proyecto. Antes se abría
REM "Network Academy.html", que era un segundo árbol de scripts duplicado.
cd /d "%~dp0"
echo Iniciando Network Academy en http://localhost:8000 ...
start "" "http://localhost:8000/index.html"
python -m http.server 8000
