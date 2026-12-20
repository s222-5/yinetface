# Development record

The editor was built locally on 20 December 2026 and later imported into GitHub. This is a summary of the original local snapshots. Their IDs and times refer to local Git history. The public history contains the initial prototype and the current source, with intermediate snapshots omitted.

| Time (UTC+5) | Local ID | Change |
|---|---|---|
| 18:53:53 | `24ef846` | First sketch editor |
| 19:25:16 | `ae1dc37` | Separate geometry and rendering, add tests |
| 19:34:39 | `be708a4` | Expand shape recognition and shortcut checks |
| 19:42:35 | `63cf6a2` | Continue strokes across pointer lifts |
| 19:47:10 | `35c4f3c` | Color and transparency controls |
| 19:52:25 | `a628a62` | Custom component workshop |
| 19:59:48 | `777fa03` | Reversible shape operations |
| 20:17:56 | `7a8e6e5` | English and Turkish editor redesign |
| 20:23:10 | `98ce174` | Application identity and launcher artwork |
| 20:59:20 | `7cfe0dc` | Offline Android build and PNG document picker |
| 21:06:07 | `6c183ed` | Yinetface 4.3 branding and packaging |

## Android test build

The 4.3 APK was built with Android Build Tools 35.0.0, Android Platform 35, OpenJDK 21 and ECJ 3.39.0. It is signed with a test key that is excluded from this repository.

SHA-256 of the downloadable APK

`8027aa0a73021d1d7f6b5eebb540a5e336173a6a4412468a10bb6f3d76c051c8`

## Android 4.4 test build

Verified APK signing schemes v2 and v3. The signer matches 4.3.

SHA-256

`95168403a62c139fe7a2e2dc7e7b24271f703062c4be51cebf4d6802f3b0442b`

## Android 4.5 test build

Verified v2 and v3 signatures with the same signer as 4.4.

SHA-256

`8299997855b25d26fbf372ca37154129ac9a8a9f7b2b2d7a02e824d0f9561e97`

## Android 4.6 test build

The APK passed v2 and v3 signature verification. The signer matches 4.3. Verified the bundled editor assets with the two Chromium test scripts after extraction.

SHA-256

`d1c6cc24027a6f1da038fa26dd7899972ececadbe4d88de27a98b69c80df70e3`
