@echo off
rem ----------------------------------------------------------------------------
rem Maven Wrapper for Windows
rem Robustified for paths containing parentheses by using delayed expansion
rem ----------------------------------------------------------------------------
setlocal ENABLEDELAYEDEXPANSION
set "SCRIPT_DIR=%~dp0"
set "WRAPPER_JAR=%SCRIPT_DIR%.mvn\wrapper\maven-wrapper.jar"
if not exist "!WRAPPER_JAR!" (
  echo Maven wrapper JAR not found: "!WRAPPER_JAR!"
  echo Run scripts\setup-wrapper.ps1 to download it, or install Maven and run mvn directly.
  exit /b 1
)
java -jar "!WRAPPER_JAR!" %*
endlocal
