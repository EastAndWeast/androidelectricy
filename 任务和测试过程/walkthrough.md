# Android Battery Monitor - Walkthrough

I have successfully built the **Battery & Hardware Monitor** app using React + Capacitor.
The app allows you to monitor battery level, charging status, and device hardware information in a premium "Bento Grid" interface.

![Dashboard Preview](dashboard_preview_1770119392442.png)

## Features
- **Real-time Battery Monitoring**: Level and Charging status.
- **Hardware Info**: Model, Platform, Manufacturer, Memory usage.
- **Premium UI**: Dark mode, Glassmorphism, Responsive design.
- **Cross-Platform**: Runs on Web (preview) and Android (Native).

## How to Build the APK
To generate the installable Android App (`.apk`), follow these steps on your machine:

1.  **Open the Project**:
    Navigate to the `app` directory in your terminal:
    ```powershell
    cd app
    ```

2.  **Sync Capacitor**:
    Ensure all web assets are updated in the Android project:
    ```powershell
    npm run build
    npx cap sync
    ```

3.  **Open Android Studio**:
    Run the following command to open the project in Android Studio:
    ```powershell
    npx cap open android
    ```

4.  **Build & Run**:
    - In Android Studio, wait for Gradle sync to finish.
    - Connect your Android phone (USB Debugging enabled) or use an Emulator.
    - Click the **Run** button (Green Play Icon) to install the app on your device.
    - To build an APK for sharing: Go to **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

## Web Preview
You can also run the web version to see the UI (Mock data will be shown for battery):
```powershell
cd app
npm run dev
```
