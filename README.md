# iSeaTree

Android and iOS app for TreeMama. This branch, `fresh-expo`, is a new Expo SDK 58 / React Native 0.88 app with the same store identity as the previous app.

| | |
| --- | --- |
| App name | iSeaTree |
| Package / bundle id | `com.treemama.iseatree` |
| Version | 4.2.4 (101) |
| Expo SDK | 58.1.2 |
| React Native | 0.88.2 |
| Node.js | 22.13 or newer (22.22 and 26 LTS are known to work) |

The old app stays on `develop`. Do not merge `develop` into this branch. Copy source from it when a later step needs an old screen.

What runs today is a navigation shell: Log in, Create account, Reset password, and the tabs Profile, Explore, Add tree, Challenge, and Info. Sign-in, the map, the camera, and the tree screens are not connected yet.

Paths below are not tied to one computer. Set `JAVA_HOME` to wherever you installed JDK 17, and `ANDROID_HOME` to wherever you installed the Android SDK. On Windows those are often `%LOCALAPPDATA%\Android\Sdk` for the SDK and a folder you choose for the JDK.

## What a new person has to add

Git does not contain secrets or the generated native projects. After a clone you still need files from a teammate:

- `envVariables.ts`
- `google-services.json`
- `GoogleService-Info.plist`
- the Play upload keystore `iSeaTree.jks`, its key alias, and its two passwords

You also generate:

- an `android/` folder from `expo prebuild`, plus a local `secrets.properties`
- on a Mac, an `ios/` folder from `expo prebuild`

Those native folders are gitignored on purpose. `npx expo prebuild` creates them. Running prebuild again replaces `android/` and drops the hand-edited signing block, so put the signing block back afterward.

## 1. Install the tools

On Windows, install these before the first build.

1. **Git** and access to `https://github.com/TreeMama/iSeaTree-React-Prototype`.
2. **Node.js 22.13 or newer.** Check with `node -v`.
3. **JDK 17.** Gradle’s Kotlin plugin refuses any other major version. Android Studio’s bundled JDK 21 is not enough. Install a JDK 17 (Microsoft OpenJDK 17 or Temurin 17) and set `JAVA_HOME` to that directory, the folder that contains `bin\java.exe`.
4. **Android Studio** (or the command-line SDK). Set `ANDROID_HOME` to the SDK root. Install:
   - SDK Platform 36 and 37
   - Build-Tools 37.0.0
   - NDK **27.1.12297006** (the r27b package), so `%ANDROID_HOME%\ndk\27.1.12297006\source.properties` contains `Pkg.Revision = 27.1.12297006`
   - CMake 3.22.1 (Gradle installs this during the first native build if it is missing)
5. **An Android emulator or a device** on API 24 or newer. This project has been installed on LD Player (x86_64). A phone over USB debugging works the same way. The release build includes `armeabi-v7a`, `arm64-v8a`, `x86`, and `x86_64`.

In PowerShell, for the rest of this guide:

```powershell
$env:JAVA_HOME = "<path to JDK 17>"
$env:ANDROID_HOME = "<path to Android SDK>"
$env:Path = "$env:JAVA_HOME\bin;$env:ANDROID_HOME\platform-tools;$env:Path"
```

iOS cannot be compiled on Windows. A Mac with Xcode 26.4 or newer is required for an iOS build. The iOS deployment target for this SDK is 16.4.

## 2. Get the code and install packages

```powershell
git clone https://github.com/TreeMama/iSeaTree-React-Prototype.git
cd iSeaTree-React-Prototype
git checkout fresh-expo
npm install
```

Use `npm install`. Do not use `npm install <package>` for Expo libraries later. Use `npx expo install <package>` so the version matches SDK 58.

Check the TypeScript:

```powershell
npx tsc --noEmit
npm run lint
```

## 2b. Run the shell in Expo Go (Mac or Windows)

This is the fastest way to see the current navigation shell. You do not need JDK, Android Studio, or the Firebase secret files for this path. Expo Go only runs the JavaScript UI. Later steps (real Firebase auth, maps, camera) need a development build or a signed native build instead.

1. Create a free Expo account at https://expo.dev if you do not have one.
2. On the computer, sign in:

```bash
npx expo login
```

Confirm with `npx expo whoami`.

3. Install **Expo Go** on your phone (App Store or Google Play). Open Expo Go and sign in with the **same** Expo account.
4. Start Metro from the repo root:

```bash
npm start
```

5. Open the project from Expo Go (scan the QR code, or pick the project from the list once both sides are logged in).

If Expo Go will not open the project, you are almost always not logged into the same account on the computer and on the phone. Sign in on both sides and try again.

You should see **Log in**, with **Create account**, **Reset password**, and **Continue to the app**. That last button opens the five tabs.

## 3. Add the config files

Ask a teammate for the production Firebase files and the upload keystore. They are not in git, and they are not stored at one shared path. Keep the keystore outside the repo.

Check the files before you copy them. The production project id is `iseatree`. The Android package and the iOS bundle id are both `com.treemama.iseatree`. A second set of files exists for the dev project `iseatree-dev`. Do not use those for this Play app. Folder names on someone else’s disk are not a reliable guide. Open the file.

| File from a teammate | Put it here | How to confirm it |
| --- | --- | --- |
| `envVariables.ts` | repo root | `PROJECT_ID` is `iseatree` |
| `google-services.json` | repo root | `project_id` is `iseatree`, package is `com.treemama.iseatree` |
| `GoogleService-Info.plist` | repo root | `PROJECT_ID` is `iseatree`, `BUNDLE_ID` is `com.treemama.iseatree` |
| `iSeaTree.jks` | any folder outside the repo | same upload keystore already used on Play |

`envVariables.example.ts` lists every key with empty strings. Fill a real `envVariables.ts` from the teammate’s file. Leave the example file in git. Never commit `envVariables.ts`, `google-services.json`, `GoogleService-Info.plist`, or the keystore.

After `android/` exists, copy the same production `google-services.json` to `android\app\google-services.json`.

## 4. Generate the Android project

Skip this if `android\` is already on the machine and you are not trying to regenerate it.

```powershell
npx expo prebuild --platform android
```

Create `android\local.properties`. `sdk.dir` is your `ANDROID_HOME`, with each backslash doubled:

```properties
sdk.dir=C:\\Users\\<you>\\AppData\\Local\\Android\\Sdk
```

## 5. Point Gradle at JDK 17

Create or edit `%USERPROFILE%\.gradle\gradle.properties`. Both paths are your JDK 17 directory, with doubled backslashes:

```properties
org.gradle.java.installations.auto-download=false
org.gradle.java.installations.paths=C:\\path\\to\\jdk-17
org.gradle.java.home=C:\\path\\to\\jdk-17
```

If Gradle says `Cannot find a Java installation matching languageVersion=17`, `JAVA_HOME` is still JDK 11 or 21.

## 6. Release signing

Create `android\secrets.properties` (gitignored with the rest of `android\`). `MYAPP_UPLOAD_STORE_FILE` is the full path to the keystore you received. Forward slashes are fine. Do not commit this file.

```properties
MYAPP_UPLOAD_STORE_FILE=<full path to iSeaTree.jks>
MYAPP_UPLOAD_KEY_ALIAS=<alias from a teammate>
MYAPP_UPLOAD_STORE_PASSWORD=<store password>
MYAPP_UPLOAD_KEY_PASSWORD=<key password>
```

`android\app\build.gradle` must load that file. `expo prebuild` removes this block. Put it back inside the `android { }` block, and make the release build type use it:

```gradle
def keystorePropertiesFile = rootProject.file("secrets.properties")
def keystoreProperties = new Properties()
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}
```

```gradle
signingConfigs {
    debug {
        storeFile file('debug.keystore')
        storePassword 'android'
        keyAlias 'androiddebugkey'
        keyPassword 'android'
    }
    release {
        if (keystorePropertiesFile.exists()) {
            storeFile file(keystoreProperties['MYAPP_UPLOAD_STORE_FILE'])
            storePassword keystoreProperties['MYAPP_UPLOAD_STORE_PASSWORD']
            keyAlias keystoreProperties['MYAPP_UPLOAD_KEY_ALIAS']
            keyPassword keystoreProperties['MYAPP_UPLOAD_KEY_PASSWORD']
        }
    }
}
buildTypes {
    debug {
        signingConfig signingConfigs.debug
    }
    release {
        signingConfig keystorePropertiesFile.exists() ? signingConfigs.release : signingConfigs.debug
        // leave the existing shrinkResources / minify / proguard lines in place
    }
}
```

`versionCode` is **101** and `versionName` is **4.2.4**. Play already accepted version code 100. Do not upload 100 again.

## 7. Allow long file paths on Windows

Native builds of `react-native-gesture-handler` and `react-native-screens` create object-file paths longer than 260 characters. Windows refuses them until long paths are enabled.

In an elevated PowerShell:

```powershell
reg add HKLM\SYSTEM\CurrentControlSet\Control\FileSystem /v LongPathsEnabled /t REG_DWORD /d 1 /f
```

The Ninja that ships with CMake 3.22.1 does not opt into long paths. Replace it with Ninja 1.13.1 or newer (https://github.com/ninja-build/ninja/releases). Back up the old binary, then copy the new `ninja.exe` over:

```text
%ANDROID_HOME%\cmake\3.22.1\bin\ninja.exe
```

Confirm with `ninja --version`. New processes pick up the registry change. A reboot is not required.

## 8. Build a signed release APK

`JAVA_HOME` and `ANDROID_HOME` must already be set (section 1). From `android\`:

```powershell
.\gradlew.bat assembleRelease
```

The first build downloads Maven artifacts, the NDK pieces it is missing, and compiles native code for four ABIs. Plan on 15–40 minutes the first time. Later builds are shorter.

Output:

```text
android\app\build\outputs\apk\release\app-release.apk
```

An app bundle for Play Console:

```powershell
.\gradlew.bat bundleRelease
```

```text
android\app\build\outputs\bundle\release\app-release.aab
```

Confirm the package before you install or upload it. Build-tools live under your SDK:

```powershell
& "$env:ANDROID_HOME\build-tools\37.0.0\aapt.exe" dump badging app\build\outputs\apk\release\app-release.apk
```

You want `com.treemama.iseatree`, `versionCode='101'`, `versionName='4.2.4'`, `targetSdkVersion:'36'`.

16 KB page alignment (required by Play):

```powershell
& "$env:ANDROID_HOME\build-tools\37.0.0\zipalign.exe" -c -P 16 -v 4 app\build\outputs\apk\release\app-release.apk
```

`Verification successful` is the result you want.

## 9. Install on a device or emulator

```powershell
adb devices
adb install -r app\build\outputs\apk\release\app-release.apk
adb shell am start -n com.treemama.iseatree/.MainActivity
```

`adb` is `%ANDROID_HOME%\platform-tools\adb.exe`. If more than one device is listed, add `-s <serial>` to `install` and `shell`.

For LD Player, turn on ADB debugging in the emulator settings. It usually listens on `127.0.0.1:5555`:

```powershell
adb connect 127.0.0.1:5555
adb devices
```

Use the serial that `adb devices` prints. If the list is empty, ADB debugging is still off.

The app opens on **Log in**. **Continue to the app** opens the five tabs. Those screens are placeholders.

## 10. Day-to-day JavaScript work

For the current shell, Expo Go plus `npm start` is enough (section 2b).

For a native debug install on a connected Android device or emulator (after sections 4–6 exist on that machine):

```powershell
npm start
npm run android
```

`npm run android` is `expo run:android`. It compiles a debug native build and installs it. A release APK does not pick up Metro. After you change native dependencies (`npx expo install` of a library with native code), build and install again.

## 11. iOS

On a Mac, from a checkout that already has `GoogleService-Info.plist` in the repo root:

```bash
npm install
npx expo prebuild --platform ios
npx expo run:ios
```

The bundle id is `com.treemama.iseatree` and the build number is `101`. Archive and upload with Xcode or `eas build` when you are ready for TestFlight. That has not been done on this branch.

## Where the migration is

1. **Android toolchain** — done. Signed release, targetSdk 36, 16 KB alignment.
2. **Config and assets** — done. Firebase files, `envVariables`, species data, launcher and tab icons.
3. **Navigation shell** — done. Placeholder screens only.
4. **Auth** — next. Existing `@react-native-firebase/auth` accounts.
5. **Map** — map plus Firestore reads.
6. **Add a tree** — camera, location, species, i-Tree, Firestore, Storage.
7. **The rest of the screens** — info, profile, intro, challenges.
8. **Store builds** — Play AAB from Windows. iOS archive on a Mac. Version code above whatever Play has already accepted (100 is used; this branch is 101).

## Troubleshooting

**`Cannot find a Java installation matching languageVersion=17`.** `JAVA_HOME` and `org.gradle.java.home` must be JDK 17. See section 5.

**Maven Central connection refused, host `127.0.1.x`.** Some VPNs make Java resolve Maven to a local address where nothing is listening. Windows itself can still open Maven. Gradle then fails while configuring a native module.

```powershell
Resolve-DnsName repo.maven.apache.org -Type A
```

Gradle’s error names the address Java actually used. If that is `127.0.1.x` and `Resolve-DnsName` shows a public address, write the public addresses into `android\maven-hosts.txt` (one or more hosts per line: `<ip> <hostname>`) and start Gradle from the `android` folder with:

```powershell
$hostsFile = (Resolve-Path .\maven-hosts.txt).Path -replace '\\','/'
$env:JAVA_TOOL_OPTIONS = "-Djdk.net.hosts.file=$hostsFile"
```

`jdk.net.hosts.file` replaces DNS for that JVM, so every host Gradle contacts has to be listed (Maven Central, `dl.google.com`, `repo.gradle.org`, GitHub, JitPack). Re-resolve the addresses when they go stale. This file is inside gitignored `android\`.

**`react-android-0.88.2-release.aar` times out.** Download the AAR (about 171,569,627 bytes, file starts with `PK`) and the matching `.pom` and `.module` into:

```text
android\local-maven\com\facebook\react\react-android\0.88.2\
```

Add this as the first repository inside `allprojects { repositories { ... } }` in `android\build.gradle`. A fresh prebuild removes the line.

```gradle
maven { url uri("${rootDir}/local-maven") }
```

**`Filename longer than 260 characters` from Ninja.** Section 7 was skipped, or Gradle is still using the old `ninja.exe`.

**Keystore file not found.** `MYAPP_UPLOAD_STORE_FILE` in `android\secrets.properties` does not point at the `iSeaTree.jks` on this machine. Fix that path. Do not commit the file.

**NDK zip is not a valid zip.** Delete the partial `%ANDROID_HOME%\ndk\27.1.12297006` directory and unpack a complete `android-ndk-r27b-windows.zip` (781,495,902 bytes) so `source.properties` contains `Pkg.Revision = 27.1.12297006`.

**Play rejects the upload.** Version code 100 is already used. This branch must stay at 101 or higher. `targetSdkVersion` must stay 36, and native libraries must stay 16 KB aligned (`expo.useLegacyPackaging=false`).
