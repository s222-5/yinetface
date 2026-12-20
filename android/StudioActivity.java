package com.vekrit.studio;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.io.*;
import java.util.Collections;

/** The editor only loads resources shipped inside this APK. */
public final class StudioActivity extends Activity {
    private static final String ORIGIN = "https://appassets.androidplatform.net/";
    private static final int EXPORT = 8, PICK_PHOTO = 9;
    private ValueCallback<Uri[]> photoCallback;
    private WebView editor;
    private volatile boolean choosing;
    private File pending;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        pending = new File(getCacheDir(), "pending.png");
        choosing = state != null && state.getBoolean("choosing") && pending.isFile();
        useEnglish = state != null && state.getBoolean("english");
        if (!choosing) pending.delete();
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.WHITE);
        getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        getWindow().setStatusBarColor(Color.WHITE);
        getWindow().setNavigationBarColor(Color.WHITE);
        if (Build.VERSION.SDK_INT >= 35) {
            root.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets edges = insets.getInsets(WindowInsets.Type.systemBars()
                    | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(edges.left, edges.top, edges.right, edges.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        editor = new WebView(this);
        root.addView(editor, -1, -1);
        setContentView(root);
        WebSettings settings = editor.getSettings();
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setDomStorageEnabled(true);
        settings.setJavaScriptEnabled(true);
        editor.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback,
                                                        FileChooserParams params) {
                if (photoCallback != null) return false;
                photoCallback = callback;
                Intent pick = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("image/*")
                    .putExtra(Intent.EXTRA_MIME_TYPES,
                        new String[]{"image/jpeg", "image/png", "image/webp"});
                try { startActivityForResult(pick, PICK_PHOTO); }
                catch (RuntimeException e) {
                    photoCallback = null;
                    callback.onReceiveValue(null);
                }
                return true;
            }
        });
        editor.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest req) {
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView w, WebResourceRequest req) {
                String url = req.getUrl().toString();
                if (url.startsWith(ORIGIN)) {
                    String path = url.substring(ORIGIN.length());
                    String type = null;
                    switch (path) {
                        case "index.html": type = "text/html"; break;
                        case "geometry.js": case "studio.js": type = "application/javascript"; break;
                        case "mobile.css": type = "text/css"; break;
                    }
                    if (type != null) {
                        try {
                            return new WebResourceResponse(type, "UTF-8", 200, "OK",
                                Collections.singletonMap("Cache-Control", "no-store"), getAssets().open(path));
                        } catch (IOException ignored) { }
                    }
                }
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                    Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
            }
        });
        editor.addJavascriptInterface(new ExportBridge(), "YinetfaceAndroid");
        editor.loadUrl(ORIGIN + "index.html");
    }

    private void notice(boolean ok, boolean english) {
        String text = ok ? (english ? "PNG saved" : "PNG kaydedildi")
                         : (english ? "Could not save PNG" : "PNG kaydedilemedi");
        Toast.makeText(this, text, Toast.LENGTH_SHORT).show();
    }
    private boolean useEnglish;
    private final class ExportBridge {
        @JavascriptInterface public synchronized void save(String image, boolean transparent, boolean english) {
            if (choosing || image == null || image.length() > 12000000
                    || !image.startsWith("data:image/png;base64,")) return;
            try (FileOutputStream stream = new FileOutputStream(pending)) {
                byte[] png = Base64.decode(image.substring(22), Base64.DEFAULT);
                if (png.length < 24 || png[0] != (byte)137 || png[1] != 80 || png[2] != 78 || png[3] != 71)
                    throw new IOException("Invalid PNG");
                stream.write(png);
            } catch (IOException | IllegalArgumentException e) {
                runOnUiThread(() -> notice(false, english));
                return;
            }
            choosing = true;
            useEnglish = english;
            runOnUiThread(() -> {
                Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE).setType("image/png")
                    .putExtra(Intent.EXTRA_TITLE, transparent ? "yinetface-transparent.png" : "yinetface.png");
                try { startActivityForResult(intent, EXPORT); }
                catch (RuntimeException e) { choosing = false; pending.delete(); notice(false, english); }
            });
        }
    }

    @Override protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        out.putBoolean("choosing", choosing);
        out.putBoolean("english", useEnglish);
    }
    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request == PICK_PHOTO) {
            ValueCallback<Uri[]> callback = photoCallback;
            photoCallback = null;
            Uri photo = data == null ? null : data.getData();
            boolean valid = result == RESULT_OK && photo != null && "content".equals(photo.getScheme());
            if (callback != null) callback.onReceiveValue(valid ? new Uri[]{photo} : null);
            return;
        }
        if (request != EXPORT) return;
        Uri uri = data == null ? null : data.getData();
        if (result != RESULT_OK || uri == null || !"content".equals(uri.getScheme())) {
            choosing = false;
            pending.delete();
            return;
        }
        new Thread(() -> {
            boolean saved = false;
            try {
                try (InputStream src = new FileInputStream(pending);
                     OutputStream out = getContentResolver().openOutputStream(uri, "wt")) {
                    if (out == null) throw new IOException("No output");
                    byte[] buf = new byte[32768];
                    int n;
                    while ((n = src.read(buf)) != -1) out.write(buf, 0, n);
                }
                saved = true;
            } catch (IOException | RuntimeException ignored) { }
            pending.delete();
            choosing = false;
            final boolean ok = saved;
            runOnUiThread(() -> notice(ok, useEnglish));
        }).start();
    }
    @Override public void onBackPressed() {
        editor.evaluateJavascript("window.yinetfaceBack && window.yinetfaceBack()", value -> {
            if (!"true".equals(value)) moveTaskToBack(true);
        });
    }
    @Override protected void onDestroy() {
        if (photoCallback != null) photoCallback.onReceiveValue(null);
        photoCallback = null;
        editor.removeJavascriptInterface("YinetfaceAndroid");
        ((FrameLayout)editor.getParent()).removeView(editor);
        editor.destroy();
        super.onDestroy();
    }
}
