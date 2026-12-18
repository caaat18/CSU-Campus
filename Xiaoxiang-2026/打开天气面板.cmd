@echo off
setlocal
set "SCENE=%~dp0Xiaoxiang-2026.blend"
set "PANEL=%~dp0src\panels.py"
set "BLENDER=%~dp0..\work\blender-4.5.18-windows-x64\blender.exe"
if not exist "%SCENE%" goto missing
if not exist "%PANEL%" goto missing
if exist "%BLENDER%" goto found
set "BLENDER=%ProgramFiles%\Blender Foundation\Blender 4.5\blender.exe"
if exist "%BLENDER%" goto found
where.exe blender.exe >nul 2>nul
if errorlevel 1 goto missing
set "BLENDER=blender.exe"
:found
start "" "%BLENDER%" --disable-autoexec "%SCENE%" --python "%PANEL%"
exit /b 0
:missing
echo Open Xiaoxiang-2026.blend in Blender 4.5 LTS, then run panels.py in the Text Editor.
pause
exit /b 1
