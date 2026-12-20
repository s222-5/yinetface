# Yinetface — draw a mobile flow
Code Olympics Winter Championship 2026 · Freestyle

Yinetface turns finger strokes into editable mobile UI and links the screens into a working prototype. Geometry, saved examples and the project stay on the device. No account, AI service, build step or external package is required for this source distribution.

[Android build script](android/build.sh)

## Why it exists
Sketch an idea on a phone and try the flow immediately. Draw a card, a head inside a circle, and two short text lines. The editor uses their positions to turn those marks into a profile component. If recognition gets in the way, switch to Freehand. No screenshots or sketches leave the phone.

## Android 4.3
The APK embeds this editor in a Java activity using Android System WebView. All editor assets are packaged locally. The app requests no permissions. The Android file picker saves transparent or white PNG files. The app and browser have independent local storage. Clearing app data or uninstalling removes the app's local project.

Use Android 8 or later with an updated Android System WebView. To build a test APK on Linux or macOS, install JDK 17 or 21, Android SDK Platform 35, Build Tools 35.0.0, Python 3 and zip. Set ANDROID_HOME to the SDK root, then run

    bash android/build.sh

The signed test APK is in build/. The script creates a local test key outside the repo on first use. Reuse that key for updates. Use a separate production signing process for store releases.

## Run the web version
Open dist/index.html in a current Chromium browser, or from the extracted project run

    python3 -m http.server 8080 --directory dist

Visit http://localhost:8080. Use localhost or HTTPS for the service worker. Open the hosted build online once and let the cache finish installing before testing a reload offline. File URL storage depends on the browser.

## One-minute demo
- Tap a component. Choose a color, swatch or 3/6-digit HEX. Şeffaflık is transparency (0% opaque, 100% invisible). Check the live preview, then select Uygula. Export with a transparent or white background under PNG.
- Çoklu çiz starts a multi-stroke draft. Lift the pointer between strokes. Undo and redo affect the draft until Bitir commits one item or İptal discards it. Smart mode joins nearby endpoints and tries recognition. Free drawing preserves separate strokes. In regular drawing you may resume a recent open stroke near either endpoint.
- On a fresh origin, choose Önizle (preview). Tap Rotayı keşfet to open the route, then Geri dön. Tap Edit to edit again.
- Open the screen counter and choose + Boş ekran (blank screen). Draw a closed rectangle roughly 290 × 125 logical units. Draw a circle on the left. Add a smaller circle just above its center to mark it as an avatar. Draw two horizontal lines to the right of that avatar to form a profile card. Tap to change the name, style or color. Uygula applies edits.
- Use + for the component and drawing guide. Draw a half ellipse. Tap it to set orientation, outline and fill. Tick Kütüphaneme kaydet, name it Horizon, then draw Z on the optional shortcut pad. Apply. Draw Z on the canvas in smart mode to recall that saved shape. Shortcut conflicts block saving until you change or remove the shortcut. You may save a named item without a shortcut.
- Choose Serbest çizim to preserve arbitrary single strokes, incomplete arcs and irregular outlines. Choose Akıllı çizim to return to recognition. Built-in gestures take priority and ambiguous template matches preserve the outline. Circles and ellipses use a 15% bounding-box tolerance. Half ellipses support the four axis-aligned orientations, open or with a straight closing edge. Tilted or unusual contours can be retained as freehand. There is no handwriting OCR.
- Choose Bağlantı çiz from the screen counter. Drag a component from the left thumbnail onto the target on the right, or tap both. Select Bitti, then preview and test. Alternatively edit a component and pick Hedef ekran and a trigger. Default is tap. Hold, swipe left/right and a two-second delay are available.
- Taşı moves and resizes via the lower right handle. Pinch to zoom. Two or three finger taps undo or redo. The corner control hides tools. PNG exports the current artwork at 1080 × 1800 without editor marks.

## Personal component studio
Open Bileşenlerim (four tiles) or + → Bileşenlerim. Choose Yeni bileşen and name the component. Draw or add elements, position them in Taşı mode, tap to edit, and use Kaydet. Add an independent copy to the active screen with Ekle. Its individual parts can be changed through Parçaları düzenle. Library edits affect future copies only. A draft is stored separately in local browser storage. The library holds 32 entries. Groups contain primitive layers, with navigation assigned to the whole instance. Nested groups are not supported.

## Engineering
dist/geometry.js resamples strokes at equal arc intervals before simplifying them with Ramer–Douglas–Peucker. We keep aspect ratio and test how closely the normalized stroke follows an ellipse. For a small user library (up to 32 single strokes), a $Q-inspired greedy cloud matcher uses exact pairwise distances to build directional lower bounds instead of a quantized lookup table. This is our implementation, not a port of the reference code. See https://depts.washington.edu/acelab/proj/dollar/qdollar.pdf for the algorithm. We make no benchmark speed or accuracy claim.
dist/studio.js uses spatial rules for composite elements, Canvas rendering and localStorage snapshots. A preview uses a temporary state so switches and navigation do not rewrite the design. Screen IDs decouple links from editable names. Deleting a screen clears inbound links. Undo keeps up to 80 revisions for this session.
The interface supports English and Turkish. Styles are simplified visual presets, not official component kits. This is a fixed 360 × 600 logical canvas. Ambiguous shapes may need manual correction. This version supports one local project per origin. Browser data deletion erases that copy. The service worker caches static assets only. No account sync or code export.

## Tests
Run node geometry.test.cjs from this directory with Node.js 20 or later. 164 assertions cover synthetic strokes, directional arcs, component assembly, shortcut precedence and collisions. These do not measure real-world recognition accuracy.

## AI use
OpenAI ChatGPT/Codex generated much of the implementation, including the Android wrapper, and assisted with research, planning, coding, the sample artwork, automated tests, browser checks, debugging and documentation. The product direction, scope and design choices were developed in conversation with the participant. The runtime has no AI calls.

## Geometric components

In Bileşenlerim, start a new component and place two or more shapes. Open İşlemler, select the layers and choose the base for subtraction. Preview union, subtraction, intersection or exclusion before applying. Operations use filled areas and keep source shapes editable. Tap the result to change the operation or split the shapes. Save to reuse the component in a screen.

## Studio 4.0
The EN and TR controls switch the editor language without changing authored content. The first launch follows the browser language (Turkish for tr or tk, English otherwise). Use the plus next to the screen name to create a blank screen. The plus in the bottom toolbar opens searchable components. Undo and redo support Ctrl or Command + Z and Shift + Ctrl or Command + Z.

Projects and the component library are stored in the browser on this device. Clearing site data removes them. PNG files are flattened images. Opening a standalone file or switching browsers may use different storage. The standalone file embeds the UI, engine and styles and needs no network.
