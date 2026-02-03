# Android Battery & Hardware Monitor App - Implementation Plan

## Goal
Develop a modern, premium Android application to monitor battery status and hardware information.
The app will be built using **React + Vite** for the UI and **Capacitor** to access native Android hardware APIs. Use "Bento Grid" layout for a dashboard view.

## User Review Required
> [!IMPORTANT]
> **Android Build Requirement**: This project provides the *source code*. To generate the installable `.apk` file, you will need a computer with **Android Studio** installed. I will provide a script/instructions to build it, but I cannot generate the binary file directly in this environment.

> [!NOTE]
> **Web Browser Preview**: The app can be run in the browser (`npm run dev`), but hardware APIs (Battery, Memory) will show mock/placeholder data in the browser. They will work nicely on the real device.

## Proposed Tech Stack
- **Framework**: React 18 + Vite
- **Language**: TypeScript (standard for Capacitor)
- **Styling**: Vanilla CSS (Variables, Flexbox/Grid) - *No Tailwind as per default rules unless requested, but Design System implies Tailwind classes in output. I will use Vanilla CSS mimicking the Design System's values.*
- **Mobile Runtime**: Capacitor 7
- **Plugins**: 
    - `@capacitor/core`
    - `@capacitor/android`
    - `@capacitor/device` (Battery, Info)
    - `@capacitor/status-bar`

## Design System (Generated)
- **Theme**: Dark Modern (`#0F172A` Background)
- **Typography**: Outfit (Headers), Work Sans (Body)
- **Layout**: Bento Grid Dashboard
- **Visuals**: Glassmorphism cards (`bg-white/5` with `backdrop-filter: blur(20px)`), subtle borders.

## Proposed Changes

### Project Structure
New directory: `app/` (to keep root clean)

#### [NEW] `app/package.json`
- Dependencies: `react`, `react-dom`, `@capacitor/core`, `@capacitor/device`
- DevDeps: `vite`, `@vitejs/plugin-react`, `typescript`, `@capacitor/cli`, `@capacitor/android`

#### [NEW] `app/index.html`
- Entry point with Google Fonts (Outfit, Work Sans).

#### [NEW] `app/src/main.tsx`
- App entry.

#### [NEW] `app/src/App.tsx`
- Main Dashboard Component.
- **State**: `batteryInfo` (level, charging, time), `deviceInfo` (model, platform, etc.).
- **Effect**: `setInterval` to poll battery status every few seconds (or use listeners).

#### [NEW] `app/src/components/InfoCard.tsx`
- Reusable "Bento" card component with glass style.

#### [NEW] `app/src/index.css`
- CSS Variables for colors (`--bg-primary`, `--text-primary`).
- Reset and base styles.

#### [NEW] `app/capacitor.config.ts`
- App ID: `com.antigravity.batterymonitor`
- App Name: "Battery Monitor"

## Verification Plan

### Automated Tests
- None for this phase (UI focus).

### Manual Verification
1.  **Browser Preview**:
    - Run `cd app && npm install && npm run dev`.
    - Open local URL.
    - Verify UI layout (Bento Grid), Fonts, and Colors.
    - Verify "Mock" data is displayed (since browser API differs).

2.  **Android Build (User Step)**:
    - Run `npx cap add android`.
    - Run `npx cap sync`.
    - Run `npx cap open android` (Opens Android Studio).
    - Run app on Emulator/Device.
    - Verify Battery % matches system bar.
