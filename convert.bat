@echo off
rem Trascina file .png / .mp4 su questo .bat: crea .jpg / .gif accanto all'originale.
for %%F in (%*) do (
  if /i "%%~xF"==".png" ffmpeg -y -loglevel error -i "%%~F" -q:v 2 "%%~dpnF.jpg" && echo OK %%~nxF -^> jpg
  if /i "%%~xF"==".mp4" ffmpeg -y -loglevel error -i "%%~F" -vf "fps=15,scale=480:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse" -loop 0 "%%~dpnF.gif" && echo OK %%~nxF -^> gif
)
pause
