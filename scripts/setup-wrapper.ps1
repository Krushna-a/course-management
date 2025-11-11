# Download the Maven wrapper JAR (takari wrapper) into .mvn\wrapper\maven-wrapper.jar
param(
    [string]$WrapperUrl = 'https://repo1.maven.org/maven2/io/takari/maven-wrapper/0.5.6/maven-wrapper-0.5.6.jar',
    [string]$Dest = '.mvn\wrapper\maven-wrapper.jar'
)
$destDir = Split-Path $Dest -Parent
if (-not (Test-Path $destDir)) {
    New-Item -ItemType Directory -Path $destDir -Force | Out-Null
}
Write-Host "Downloading Maven wrapper JAR from $WrapperUrl to $Dest ..."
try {
    Invoke-WebRequest -Uri $WrapperUrl -OutFile $Dest -UseBasicParsing -ErrorAction Stop
    Write-Host "Downloaded wrapper JAR successfully."
} catch {
    Write-Host "Failed to download wrapper JAR: $_"
    Write-Host "You can download it manually from: $WrapperUrl and place it at: $Dest"
    exit 1
}
Write-Host "Wrapper setup complete. You can now run .\mvnw.cmd -DskipTests package" 
