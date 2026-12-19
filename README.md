# Farm Toolkit – Android app

Your `FarmToolkit.tsx` wrapped with Capacitor (Vite + React + native Android project).

## Option A – Android Studio (on your computer)
1. Install Node 20+ and Android Studio.
2. `npm install`
3. `npm run android`   (builds the web app, syncs it, opens Android Studio)
4. In Android Studio press Run ▶ (phone or emulator), or
   Build > Build Bundle(s)/APK(s) > Build APK(s) for an installable file.

## Option B – No installs: build in the cloud
Push this folder to a GitHub repo, open Actions > "Build Android APK" > Run workflow,
then download `app-debug.apk` from the run's Artifacts and install it on your phone.

## After editing FarmToolkit.tsx
`npm run sync` then rebuild in Android Studio.

## Settings
- Photo diagnosis backend: set `DIAGNOSE_URL` in `src/main.tsx`.
- App name / id: `capacitor.config.json` (changing the id after publishing = a new app).
- Icon & splash: put `icon.png` (1024x1024) in `assets/` and run `npx capacitor-assets generate --android`.
- Play Store release needs a signed AAB (Build > Generate Signed Bundle) and a keystore you keep safe.
