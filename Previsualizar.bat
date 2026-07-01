@echo off
REM Previsualizar Network Academy en el navegador (servidor local).
REM Doble clic en este archivo: abre el navegador y arranca el servidor.
REM Para detener el servidor, cierra esta ventana.
cd /d "%~dp0"
echo Iniciando Network Academy en http://localhost:8000 ...
start "" "http://localhost:8000/Network%%20Academy.html"
python -m http.server 8000
