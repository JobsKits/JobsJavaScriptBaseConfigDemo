package com.jobs.javascript.demo.android;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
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

import androidx.webkit.JavaScriptReplyProxy;
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;

import org.json.JSONException;
import org.json.JSONObject;

import java.util.Collections;

public final class MainActivity extends Activity {
    private static final String APP_ORIGIN = "https://appassets.androidplatform.net";
    private static final String ENTRY_PATH = "/demo/index.html";
    private static final int CHOOSE_IMAGE = 201;
    private WebView webView;
    private Button nativeEvent;
    private JavaScriptReplyProxy page;
    private AlertDialog alert;
    private ValueCallback<Uri[]> imageSelection;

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
                if (imageSelection != null) {
                    result.onReceiveValue(null);
                    return true;
                }
                Intent picker = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE)
                        .setType("image/*");
                imageSelection = result;
                try {
                    startActivityForResult(picker, CHOOSE_IMAGE);
                } catch (ActivityNotFoundException error) {
                    imageSelection = null;
                    result.onReceiveValue(null);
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

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request == CHOOSE_IMAGE && imageSelection != null) {
            ValueCallback<Uri[]> callback = imageSelection;
            imageSelection = null;
            Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
            callback.onReceiveValue(uri != null && "content".equals(uri.getScheme()) ? new Uri[]{uri} : null);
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
        if (imageSelection != null) {
            imageSelection.onReceiveValue(null);
            imageSelection = null;
        }
        if (alert != null) {
            alert.dismiss();
        }
        page = null;
        if (webView != null) {
            ((LinearLayout) webView.getParent()).removeView(webView);
            webView.destroy();
        }
        super.onDestroy();
    }
}
