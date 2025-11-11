# Downloads Apache Maven binary ZIP per .mvn/wrapper/maven-wrapper.properties,
# extracts it to .mvn\apache-maven and runs its mvn to build the project.
param(
    [string]$DistributionUrl = (Get-Content -Path ".mvn\wrapper\maven-wrapper.properties" -ErrorAction SilentlyContinue | Select-String -Pattern 'distributionUrl=(.*)' | ForEach-Object { $_.Matches[0].Groups[1].Value }),
    [string]$ZipDest = '.mvn\apache-maven.zip',
    [string]$ExtractDir = '.mvn\apache-maven'
)
if ([string]::IsNullOrEmpty($DistributionUrl)) {
    Write-Host "distributionUrl not found in .mvn\wrapper\maven-wrapper.properties"
    exit 1
}
Write-Host "Distribution URL: $DistributionUrl"
if (-not (Test-Path (Split-Path $ExtractDir -Parent))) { New-Item -ItemType Directory -Path (Split-Path $ExtractDir -Parent) -Force | Out-Null }
if (-not (Test-Path $ZipDest)) {
    Write-Host "Downloading Maven binary to $ZipDest ..."
    try {
        Invoke-WebRequest -Uri $DistributionUrl -OutFile $ZipDest -UseBasicParsing -ErrorAction Stop
    } catch {
        Write-Host "Failed to download Maven binary: $_"
        exit 1
    }
} else {
    Write-Host "Maven zip already downloaded: $ZipDest"
}
if (Test-Path $ExtractDir) {
    Write-Host "Removing existing extract dir: $ExtractDir"
    Remove-Item -Recurse -Force $ExtractDir
}
Write-Host "Extracting $ZipDest to $ExtractDir ..."
try {
    Expand-Archive -Path $ZipDest -DestinationPath $ExtractDir -Force
} catch {
    Write-Host "Failed to extract archive: $_"
    exit 1
}
# The archive typically extracts to a directory apache-maven-3.6.3; find that dir
$inner = Get-ChildItem -Directory -Path $ExtractDir | Select-Object -First 1
if ($null -eq $inner) {
    Write-Host "Unexpected archive structure - no folder found inside $ExtractDir"
    exit 1
}
$binMvn = Join-Path $inner.FullName 'bin\mvn.cmd'
if (-not (Test-Path $binMvn)) {
    Write-Host "mvn.cmd not found at expected path: $binMvn"
    exit 1
}
Write-Host "Running local Maven: $binMvn -DskipTests package"
& "$binMvn" -DskipTests package
if ($LASTEXITCODE -ne 0) {
    Write-Host "Local Maven build failed with exit code $LASTEXITCODE"
    exit $LASTEXITCODE
}
Write-Host "Build succeeded using local Maven." 
