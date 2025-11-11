#!/usr/bin/env sh
# Maven Wrapper (POSIX)
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)/"
WRAPPER_JAR="$SCRIPT_DIR.mvn/wrapper/maven-wrapper.jar"
if [ ! -f "$WRAPPER_JAR" ]; then
  echo "Maven wrapper JAR not found: $WRAPPER_JAR"
  echo "Run scripts/setup-wrapper.ps1 on Windows or create .mvn/wrapper/maven-wrapper.jar"
  exit 1
fi
exec java -jar "$WRAPPER_JAR" "$@"
