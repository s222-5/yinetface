# Yinetface

**Code Olympics Winter Championship 2026 · Freestyle**

Sketch an interface with your finger, turn the marks into editable controls, then tap through the result on the same phone. Yinetface runs offline in English and Turkish.

[Download Yinetface 4.6 for Android](https://github.com/s222-5/yinetface/raw/refs/heads/main/downloads/Yinetface-v4.6.apk) · [Android source](android/) · [Build log](BUILD.md)

<p>
  <img src="docs/editor.png" alt="Explore screen being edited on a phone" width="270">
  <img src="docs/inspector.png" alt="Button editor with position, gradient and shadow controls" width="270">
</p>

Android 8 or later with an up-to-date System WebView. This is a test-signed build. It uses the same signing certificate as the [original 4.3 APK](downloads/Yinetface-v4.3.apk). Install over the earlier version to retain local projects.

## New in 4.6

- Tap **Draw** while drawing to choose **Smart**, **Suggest** or **Freehand**. Suggest keeps your original strokes until you pick a conversion below the canvas. The editor remembers the mode.
- Tap a freehand layer and drag its control points to reshape a stroke. Reset restores the stroke from when you opened the editor.
- Select an **Image** or **Avatar** and tap **Choose photo**. Position the crop with the zoom and position sliders. The editor stores a reduced copy locally. JPEG, PNG and WebP files up to 16 MB are accepted, subject to available storage. Large images may be converted to JPEG.
- Choose a gradient direction and end color for buttons, text, cards and shapes. Set a shadow or switch text between system, serif and monospace fonts.

## Try it in a minute

1. On a fresh install, tap **Preview** and then **Explore route**. Tap **Go back** and exit preview. If the editor opens in Turkish, tap **EN** in the top bar.
2. Tap the plus next to the screen name to create a blank screen. Draw a wide, shallow rectangle in one stroke. Tap the resulting button, give it a label and set **Target screen** to the first screen. Tap **Apply**.
3. Preview again and press your new button to follow the link. Exit preview to keep editing.
4. Open **My components → New component**. Add two overlapping circles. Choose **Operations → Subtract**, check the preview and apply it. Tap the crescent and choose **Separate shapes** to recover the two circles.

## Drawing in 4.5

Draw a square in one stroke or join four strokes at their ends. The recognizer checks for four straight edges even with rounded corners. Near-square boxes get equal sides. After drawing a closed shape, swipe the options below the canvas and tap **Square**, **Oval** or **Original** before starting another stroke. Undo reverses a conversion. Choose **Freehand** to keep automatic recognition off.

## Design tools in 4.4

- Open **Layers** to name, hide or lock objects. Check one layer to align it to the canvas. Check multiple layers to align within the selection, change stacking order, duplicate or copy to another screen. Choose three or more for equal gaps when there is enough room.
- Group unlinked objects to move them together. Nested groups are unsupported. To ungroup, remove any link on the group and set its transparency to zero.
- For a **Text** layer, choose alignment, weight and italics. **Fit text** measures the wrapped lines at the current width and adjusts height.
- Tap the screen name to change the background and enable grid snapping. The grid stays out of exports. **Checkpoints** saves all screens and the component library locally. Restoring can be undone. Clearing app storage removes checkpoints.

## Why draw on a phone?

A quick sketch often captures intent better than a list of controls. A circle can be a shape, part of an avatar or part of a switch. Yinetface uses the surrounding marks to decide which interpretation fits. It keeps an ordinary circle editable until another stroke supplies the missing context. If the guess is wrong, tap the object to change its type or use **Freehand** to keep the original lines.

- **Multi-stroke** lets you lift your finger between strokes and finish them as one object.
- The component library stores up to 32 entries. You can assign a single-stroke shortcut. Built-in gestures take priority and similar shortcuts trigger a warning.
- **Move** lets you drag and resize. Pinch to zoom. Two- and three-finger taps undo and redo.
- Screen links support taps, long presses, swipes and a timer. PNG export produces a 1080 × 1800 image with the canvas color or a transparent background.

## Run without Android

Download the source ZIP from GitHub and open `dist/index.html` in a recent Chromium browser. For persistent browser storage and service worker testing, run the following command at the repository root and visit [localhost](http://localhost:8080).

```sh
python3 -m http.server 8080 --directory dist
```

## Android

The test APK targets Android 15 and has a minimum of Android 8. Use a current Android System WebView. A Java activity serves packaged assets to WebView and saves PNGs through the Android document picker. The manifest requests no permissions. The app does not require a network connection or an account.

To build on Linux or macOS, install JDK 17 or 21, Android SDK Platform 35, Build Tools 35.0.0, Python 3 and zip. Set `ANDROID_HOME` to the SDK root and run the following command.

```sh
bash android/build.sh
```

The script generates a developer test key outside the repository and writes a signed APK to `build/`. Your locally signed build uses a different key from the download. Use a separate device or profile for testing if you want to keep the installed version and its data.

## Tests and limits

With Node.js 20 or later, run the suite from the repository root. No package installation is required.

```sh
node geometry.test.cjs
```

The 280 checks cover synthetic strokes, recognition rules, shortcuts, component geometry, alignment, spacing and localization. They do not measure real-world recognition accuracy. The test APK passed signature verification. Physical Android device testing is pending.

The canvas is 360 × 600 logical units. Each browser origin and the Android app store independent local projects. Clearing storage or uninstalling the app removes the corresponding project. PNG exports are flattened. The editor does not generate application code.

## Engineering decisions

- [Geometry](dist/geometry.js) resamples strokes at equal distances and simplifies them with Ramer–Douglas–Peucker. It preserves aspect ratio for ellipse recognition. For a small gesture library, the matcher uses exact pairwise distances to build directional lower bounds, inspired by [the $Q recognizer](https://depts.washington.edu/acelab/proj/dollar/qdollar.pdf).
- [Editor](dist/studio.js) combines nearby strokes with spatial rules. Compound shapes retain their source geometry and render through compositing masks. Copies of saved components remain independent of later library edits.
- Preview runs against a temporary state. Stable screen IDs keep links intact after renaming. Local snapshots support up to 80 undo steps per session. Image-heavy projects may retain fewer steps.

## AI use

The participant directed the concept, scope, interaction rules and design changes. OpenAI ChatGPT and Codex generated much of the code, including the Android wrapper, and assisted with research, artwork, tests, browser checks, debugging, packaging and documentation. Recognition runs locally without an AI service.

Run the mobile layout and checkpoint tests with Python Playwright and its Chromium browser installed by running `python mobile_test.py`. The tests cover English and Turkish at 320, 360 and 412 CSS pixels. Run `python effects_test.py` for image import, cropping, PNG download, gradient persistence, point editing and shape suggestions. These tests exercise Chromium. Native Android file pickers still need device testing.
