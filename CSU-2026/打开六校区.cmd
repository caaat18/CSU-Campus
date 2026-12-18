@echo off
setlocal
chcp 65001 >nul
set "APP=%~dp0..\work\blender-4.5.18-windows-x64\blender.exe"
if exist "%APP%" goto select
set "APP=%ProgramFiles%\Blender Foundation\Blender 4.5\blender.exe"
if exist "%APP%" goto select
where.exe blender.exe >nul 2>nul
if errorlevel 1 goto missing
set "APP=blender.exe"
:select
echo.
echo     中南大学    /    六校区
echo.
echo     0    六校区合并工程
echo     1    潇湘校区
echo     2    麓南校区
echo     3    岳麓山校区
echo     4    杏林校区
echo     5    开福校区
echo     6    天心校区
echo.
choice /c 0123456 /n /m "按数字键打开工程和天气面板  "
set "ID=%ERRORLEVEL%"
if "%ID%"=="1" set "NAME=中南大学·六校区"
if "%ID%"=="2" set "NAME=潇湘校区"
if "%ID%"=="3" set "NAME=麓南校区"
if "%ID%"=="4" set "NAME=岳麓山校区"
if "%ID%"=="5" set "NAME=杏林校区"
if "%ID%"=="6" set "NAME=开福校区"
if "%ID%"=="7" set "NAME=天心校区"
if not defined NAME exit /b 1
if not exist "%~dp0models\%NAME%.blend" goto missing
if not exist "%~dp0src\control.py" goto missing
start "" "%APP%" --disable-autoexec "%~dp0models\%NAME%.blend" --python "%~dp0src\control.py"
exit /b 0
:missing
echo 请在 Blender 4.5 LTS 中打开 models 下的文件，然后在文本编辑器中运行 control.py。
pause
exit /b 1
