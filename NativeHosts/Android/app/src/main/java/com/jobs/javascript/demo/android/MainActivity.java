package com.jobs.javascript.demo.android;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.MediaStore;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.LinearLayout;

import androidx.core.content.FileProvider;
import androidx.webkit.JavaScriptReplyProxy;
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashSet;

public final class MainActivity extends Activity {
    private static final String APP_ORIGIN = "https://appassets.androidplatform.net";
    private static final String ENTRY_PATH = "/demo/index.html";
    private static final int CHOOSE_MEDIA = 201;
    private static final int CAPTURE_PHOTO = 202;
    private WebView webView;
    private Button nativeEvent;
    private JavaScriptReplyProxy page;
    private AlertDialog alert;
    private ValueCallback<Uri[]> mediaSelection;
    private final ArrayList<File> captures = new ArrayList<>();
    private File pendingCapture;
    private Uri pendingCaptureUri;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        WebView.setWebContentsDebuggingEnabled(
                (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0);

        LinearLayout content = new LinearLayout(this);
        content.setOrientation(LinearLayout.VERTICAL);
        content.setBackgroundColor(Color.WHITE);
        if (Build.VERSION.SDK_INT >= 30) {
            content.setOnApplyWindowInsetsListener((view, insets) -> {
                Insets safe = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                view.setPadding(safe.left, safe.top, safe.right, safe.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        webView = new WebView(this);
        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);
        webView.getSettings().setAllowFileAccess(false);
        webView.getSettings().setAllowContentAccess(false);
        content.addView(webView, new LinearLayout.LayoutParams(-1, 0, 1));
        nativeEvent = new Button(this);
        nativeEvent.setVisibility(View.GONE);
        nativeEvent.setOnClickListener(view -> sendEvent());
        content.addView(nativeEvent, new LinearLayout.LayoutParams(-1, -2));
        setContentView(content);
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController insets = getWindow().getInsetsController();
            int light = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                    | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            if (insets != null) {
                insets.setSystemBarsAppearance(light, light);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
                    | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        }

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> result, FileChooserParams params) {
                String url = view.getUrl();
                if (mediaSelection != null || url == null || !fromApp(Uri.parse(url))) {
                    result.onReceiveValue(null);
                    return true;
                }
                mediaSelection = result;
                if (params.isCaptureEnabled() && startPhotoCapture()) {
                    return true;
                }
                Intent picker = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE);
                var acceptedTypes = new LinkedHashSet<String>();
                for (String type : params.getAcceptTypes()) {
                    for (String value : type.split(",")) {
                        if (value.trim().startsWith("image/") || value.trim().startsWith("video/")) {
                            acceptedTypes.add(value.trim());
                        }
                    }
                }
                if (acceptedTypes.isEmpty()) {
                    acceptedTypes.add("image/*");
                }
                if (acceptedTypes.size() == 1) {
                    picker.setType(acceptedTypes.iterator().next());
                } else {
                    picker.setType("*/*");
                    picker.putExtra(Intent.EXTRA_MIME_TYPES, acceptedTypes.toArray(new String[0]));
                }
                picker.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
                try {
                    startActivityForResult(picker, CHOOSE_MEDIA);
                } catch (ActivityNotFoundException error) {
                    finishMediaSelection(null);
                }
                return true;
            }
        });

        WebViewAssetLoader assets = new WebViewAssetLoader.Builder()
                .addPathHandler("/demo/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if (!fromApp(url)) {
                    return new WebResourceResponse("text/plain", "UTF-8", 403, "Forbidden",
                            Collections.emptyMap(), null);
                }
                WebResourceResponse response = assets.shouldInterceptRequest(url);
                return response != null ? response : new WebResourceResponse("text/plain", "UTF-8", 404,
                        "Not Found", Collections.emptyMap(), null);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                return !fromApp(url) || (request.isForMainFrame() && !ENTRY_PATH.equals(url.getPath()));
            }

            @Override
            public void onPageStarted(WebView view, String url, android.graphics.Bitmap icon) {
                page = null;
                nativeEvent.setVisibility(View.GONE);
            }
        });

        if (WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) {
            WebViewCompat.addWebMessageListener(webView, "JobsNative", Collections.singleton(APP_ORIGIN),
                    (view, message, origin, mainFrame, proxy) -> {
                        if (mainFrame && fromApp(origin) && message.getData() != null) {
                            receive(message.getData(), proxy);
                        }
                    });
        }
        String route = getIntent().getBooleanExtra("bridgeDemo", false) ? "#demo/NativeSDKBridgeDemo" : "";
        webView.loadUrl(APP_ORIGIN + ENTRY_PATH + route);
    }

    private static boolean fromApp(Uri url) {
        return "https".equals(url.getScheme()) && "appassets.androidplatform.net".equals(url.getHost())
                && (url.getPort() == -1 || url.getPort() == 443);
    }

    private boolean startPhotoCapture() {
        var directory = new File(getCacheDir(), "web-captures");
        if (!directory.isDirectory() && !directory.mkdirs()) {
            return false;
        }
        try {
            pendingCapture = File.createTempFile("photo-", ".jpg", directory);
            pendingCaptureUri = FileProvider.getUriForFile(this, getPackageName() + ".captures", pendingCapture);
            Intent camera = new Intent(MediaStore.ACTION_IMAGE_CAPTURE)
                    .putExtra(MediaStore.EXTRA_OUTPUT, pendingCaptureUri)
                    .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
            camera.setClipData(ClipData.newRawUri("photo", pendingCaptureUri));
            startActivityForResult(camera, CAPTURE_PHOTO);
            return true;
        } catch (IOException | ActivityNotFoundException error) {
            clearPendingCapture();
            return false;
        }
    }

    private void clearPendingCapture() {
        if (pendingCaptureUri != null) {
            revokeUriPermission(pendingCaptureUri, Intent.FLAG_GRANT_READ_URI_PERMISSION
                    | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
        }
        if (pendingCapture != null) {
            pendingCapture.delete();
        }
        pendingCapture = null;
        pendingCaptureUri = null;
    }

    private void finishMediaSelection(Uri[] selection) {
        ValueCallback<Uri[]> callback = mediaSelection;
        mediaSelection = null;
        if (callback != null) {
            callback.onReceiveValue(selection);
        }
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request == CAPTURE_PHOTO) {
            Uri[] selection = null;
            if (result == RESULT_OK && pendingCapture != null && pendingCapture.length() > 0) {
                selection = new Uri[]{pendingCaptureUri};
                captures.add(pendingCapture);
                pendingCapture = null;
            }
            clearPendingCapture();
            finishMediaSelection(selection);
        } else if (request == CHOOSE_MEDIA) {
            var selection = new LinkedHashSet<Uri>();
            if (result == RESULT_OK && data != null) {
                var files = data.getClipData();
                if (files != null) {
                    for (int index = 0; index < files.getItemCount(); index++) {
                        Uri uri = files.getItemAt(index).getUri();
                        if (uri != null && "content".equals(uri.getScheme())) {
                            selection.add(uri);
                        }
                    }
                } else if (data.getData() != null && "content".equals(data.getData().getScheme())) {
                    selection.add(data.getData());
                }
            }
            finishMediaSelection(selection.isEmpty() ? null : selection.toArray(new Uri[0]));
        }
    }

    private void receive(String raw, JavaScriptReplyProxy proxy) {
        if (raw.length() > 2048) {
            return;
        }
        try {
            JSONObject request = new JSONObject(raw);
            String id = request.optString("id");
            if (id.isEmpty() || id.length() > 80) {
                return;
            }
            switch (request.optString("method")) {
                case "ready" -> {
                    page = proxy;
                    JSONObject params = request.optJSONObject("params");
                    String title = params == null ? "" : params.optString("title");
                    nativeEvent.setText(title.isEmpty() || title.length() > 100 ? "Send native event" : title);
                    nativeEvent.setVisibility(View.VISIBLE);
                    reply(proxy, id, json("platform", "android"));
                }
                case "detach" -> {
                    page = null;
                    nativeEvent.setVisibility(View.GONE);
                    reply(proxy, id, json("platform", "android"));
                }
                case "getDeviceInfo" -> reply(proxy, id, json("platform", "android", "osVersion",
                        Build.VERSION.RELEASE, "model", Build.MODEL, "appVersion", appVersion()));
                case "showAlert" -> showAlert(proxy, id, request.optJSONObject("params"));
                default -> fail(proxy, id, "Unknown native method");
            }
        } catch (JSONException error) {
            android.util.Log.w("JobsJavaScriptDemo", "Ignored invalid bridge message", error);
        }
    }

    private void showAlert(JavaScriptReplyProxy proxy, String id, JSONObject params) {
        Object input = params == null ? null : params.opt("message");
        if (!(input instanceof String message) || message.trim().isEmpty() || message.length() > 160) {
            fail(proxy, id, "Expected a non-empty message up to 160 characters");
            return;
        }
        if (alert != null) {
            fail(proxy, id, "Native alert is already shown");
            return;
        }
        alert = new AlertDialog.Builder(this)
                .setTitle("Android SDK")
                .setMessage(message)
                .setPositiveButton(android.R.string.ok, (dialog, which) ->
                        reply(proxy, id, json("acknowledged", true)))
                .setOnCancelListener(dialog -> reply(proxy, id, json("acknowledged", false)))
                .create();
        alert.setOnDismissListener(dialog -> alert = null);
        alert.show();
    }

    private String appVersion() {
        try {
            return getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
        } catch (PackageManager.NameNotFoundException error) {
            return "";
        }
    }

    private void sendEvent() {
        if (page != null) {
            page.postMessage(json("type", "event", "detail", json("type", "nativeButton", "platform",
                    "android", "timestamp", System.currentTimeMillis())).toString());
        }
    }

    private static void reply(JavaScriptReplyProxy proxy, String id, JSONObject result) {
        proxy.postMessage(json("type", "response", "id", id, "result", result).toString());
    }

    private static void fail(JavaScriptReplyProxy proxy, String id, String message) {
        proxy.postMessage(json("type", "response", "id", id, "error", message).toString());
    }

    private static JSONObject json(Object... pairs) {
        JSONObject result = new JSONObject();
        try {
            for (int index = 0; index < pairs.length; index += 2) {
                result.put((String) pairs[index], pairs[index + 1]);
            }
        } catch (JSONException error) {
            throw new IllegalArgumentException(error);
        }
        return result;
    }

    @Override
    protected void onDestroy() {
        finishMediaSelection(null);
        clearPendingCapture();
        if (alert != null) {
            alert.dismiss();
        }
        page = null;
        if (webView != null) {
            ((LinearLayout) webView.getParent()).removeView(webView);
            webView.destroy();
        }
        for (File file : captures) {
            file.delete();
        }
        super.onDestroy();
    }
}
