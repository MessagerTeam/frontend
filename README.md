# Messanger mobile application


## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Set the API URL in `.env.local`

   ```dotenv
   EXPO_PUBLIC_API_URL=http://192.168.1.10:5000/api/v1
   EXPO_PUBLIC_API_URL_IOS=http://192.168.1.10:5000/api/v1
   ```

   Use the Gateway URL (port `5000` by default), not the User Service port.
   Set both URLs to the development computer's LAN IP when testing on
   BlueStacks or physical devices. Android emulators can instead use
   `http://localhost:5000/api/v1`, which the app maps to `10.0.2.2`.
   Android cleartext HTTP is currently enabled to allow local backend testing;
   HTTP is unencrypted, so use HTTPS and disable `usesCleartextTraffic` before
   distributing a production build. The device and computer must be on the
   same network and the Gateway must be reachable over that network. Expo's
   tunnel only exposes Metro, not the backend. The development Gateway's
   Docker Compose bind address defaults to `0.0.0.0`.
   After changing Gateway code or CORS settings, rebuild the running image from
   the backend directory with `docker compose up --build -d gateway`; a plain
   `docker compose up -d` can keep serving an older image.

3. Start the app

   ```bash
   npx expo start
   ```

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

