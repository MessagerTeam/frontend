#!/usr/bin/env bash
set -euo pipefail

export EXPO_PACKAGER_PROXY_URL=http://localhost:8081

adb reverse tcp:8081 tcp:8081

npx expo start --localhost --port 8081 > /tmp/expo-metro.log 2>&1 &
METRO_PID=$!
cleanup() {
  status=$?
  if [ "$status" -ne 0 ]; then
    echo "Metro logs:"
    cat /tmp/expo-metro.log || true
    echo "Android app logs:"
    adb logcat -d -t 500 | grep -Ei 'ReactNativeJS|AndroidRuntime|FATAL EXCEPTION|Unable to load script' || true
  fi
  kill "$METRO_PID" 2>/dev/null || true
  exit "$status"
}
trap cleanup EXIT

for attempt in $(seq 1 60); do
  if curl --silent --fail http://127.0.0.1:8081/status > /dev/null; then
    break
  fi
  sleep 2
done

curl --fail --silent http://127.0.0.1:8081/status > /dev/null
npx expo run:android --no-bundler
npm run test:maestro
