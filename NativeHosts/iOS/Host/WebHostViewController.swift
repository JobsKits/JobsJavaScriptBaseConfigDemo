//
//  WebHostViewController.swift
//  JobsJavaScriptDemoHost
//
//  Created by Jobs on 2026年11月30日，星期一.
//

import UIKit
import WebKit

final class WebHostViewController: UIViewController, WKNavigationDelegate {

    private static let handlerName = "jobsNative"
    private var webView: WKWebView?
    private var eventButton: UIButton?
    private var fullHeight: NSLayoutConstraint?
    private var heightWithEventButton: NSLayoutConstraint?

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .systemBackground

        let bridgeRoute = ProcessInfo.processInfo.arguments.contains("--bridge-demo") ? "demo/NativeSDKBridgeDemo" : nil
        guard let resources = Bundle.main.resourceURL,
              let url = BundledWebAssets.entryURL(fragment: bridgeRoute) else {
            showLoadError()
            return
        }

        let assets = BundledWebAssets(root: resources.appendingPathComponent("dist", isDirectory: true))
        let bridge = WebHostMessageHandler(host: self)
        let webView = WKWebView.make(assets: assets, bridge: bridge, handlerName: Self.handlerName, delegate: self)
        let eventButton = UIButton.makeNativeEventButton(target: self, action: #selector(sendNativeEvent))
        self.webView = webView
        self.eventButton = eventButton

        view.addSubview(webView)
        view.addSubview(eventButton)
        let safeArea = view.safeAreaLayoutGuide
        fullHeight = webView.bottomAnchor.constraint(equalTo: safeArea.bottomAnchor)
        heightWithEventButton = webView.bottomAnchor.constraint(equalTo: eventButton.topAnchor, constant: -4)
        NSLayoutConstraint.activate([
            webView.topAnchor.constraint(equalTo: safeArea.topAnchor),
            webView.leadingAnchor.constraint(equalTo: safeArea.leadingAnchor),
            webView.trailingAnchor.constraint(equalTo: safeArea.trailingAnchor),
            eventButton.centerXAnchor.constraint(equalTo: safeArea.centerXAnchor),
            eventButton.leadingAnchor.constraint(greaterThanOrEqualTo: safeArea.leadingAnchor, constant: 12),
            eventButton.trailingAnchor.constraint(lessThanOrEqualTo: safeArea.trailingAnchor, constant: -12),
            eventButton.heightAnchor.constraint(greaterThanOrEqualToConstant: 44),
            eventButton.bottomAnchor.constraint(equalTo: safeArea.bottomAnchor, constant: -4)
        ])
        setEventButton(visible: false)
        webView.load(URLRequest(url: url))
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction) async -> WKNavigationActionPolicy {
        guard let url = navigationAction.request.url else {
            return .cancel
        }

        if navigationAction.targetFrame?.isMainFrame == false && BundledWebAssets.contains(url) {
            return .allow
        }
        if navigationAction.targetFrame?.isMainFrame == true && BundledWebAssets.isEntryPage(url) {
            return .allow
        }
        if navigationAction.sourceFrame.isMainFrame,
           navigationAction.navigationType == .linkActivated,
           url.scheme == "http" || url.scheme == "https" {
            await UIApplication.shared.open(url)
        }

        return .cancel
    }

    func webView(_ webView: WKWebView, didStartProvisionalNavigation navigation: WKNavigation!) {
        setEventButton(visible: false)
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: any Error) {
        if (error as? URLError)?.code != .cancelled {
            showLoadError()
        }
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        setEventButton(visible: false)
        webView.reload()
    }

    func setEventButton(visible: Bool, title: String? = nil) {
        if let title {
            eventButton?.configuration?.title = title
        }
        if visible {
            fullHeight?.isActive = false
            heightWithEventButton?.isActive = true
        } else {
            heightWithEventButton?.isActive = false
            fullHeight?.isActive = true
        }
        eventButton?.isHidden = !visible
    }

    func presentBridgeAlert(message: String, reply: @escaping (Any?, String?) -> Void) {
        guard view.window != nil, presentedViewController == nil else {
            reply(nil, "The iOS host cannot present an alert at this moment.")
            return
        }

        let alert = UIAlertController.makeHostAlert(title: NSLocalizedString("nativeAlert", comment: ""),
                                                    message: message) {
            reply(["acknowledged": true], nil)
        }
        present(alert, animated: true)
    }

    @objc private func sendNativeEvent() {
        guard let webView, BundledWebAssets.isEntryPage(webView.url) else {
            return
        }

        let detail: [String: Any] = [
            "type": "nativeButton",
            "platform": "ios",
            "timestamp": Int64(Date().timeIntervalSince1970 * 1000)
        ]
        webView.callAsyncJavaScript(
            "window.dispatchEvent(new CustomEvent('jobs-native-event', { detail }));",
            arguments: ["detail": detail],
            in: nil,
            in: .page
        )
    }

    private func showLoadError() {
        setEventButton(visible: false)
        guard presentedViewController == nil else {
            return
        }

        let alert = UIAlertController.makeHostAlert(title: NSLocalizedString("loadError", value: "Page unavailable", comment: ""),
                                                    message: NSLocalizedString("loadErrorDetails",
                                                                               value: "Build the JavaScript project and rebuild the iOS app.",
                                                                               comment: "")) {}
        present(alert, animated: true)
    }
}

private final class WebHostMessageHandler: NSObject, WKScriptMessageHandlerWithReply {

    private weak var host: WebHostViewController?

    init(host: WebHostViewController) {
        self.host = host
        super.init()
    }

    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage,
                               replyHandler: @escaping (Any?, String?) -> Void) {
        guard message.frameInfo.isMainFrame, BundledWebAssets.isEntryPage(message.frameInfo.request.url) else {
            replyHandler(nil, "Only the bundled main page can call the iOS bridge.")
            return
        }
        guard let request = message.body as? [String: Any], let method = request["method"] as? String else {
            replyHandler(nil, "A bridge request requires a method.")
            return
        }

        switch method {
        case "ready":
            let params = request["params"] as? [String: Any]
            guard let title = params?["title"] as? String, !title.isEmpty, title.utf8.count <= 160 else {
                replyHandler(nil, "Provide a short title for the native event button.")
                return
            }
            host?.setEventButton(visible: true, title: title)
            replyHandler(["platform": "ios"], nil)
        case "detach":
            host?.setEventButton(visible: false)
            replyHandler(["platform": "ios"], nil)
        case "getDeviceInfo":
            replyHandler([
                "platform": "ios",
                "osVersion": UIDevice.current.systemVersion,
                "model": UIDevice.current.model,
                "appVersion": Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? ""
            ], nil)
        case "showAlert":
            let params = request["params"] as? [String: Any]
            guard let host, let rawMessage = params?["message"] as? String,
                  rawMessage.utf8.count <= 640 else {
                replyHandler(nil, "Provide a message of at most 160 characters.")
                return
            }
            let text = rawMessage.trimmingCharacters(in: .whitespacesAndNewlines)
            guard !text.isEmpty, text.count <= 160 else {
                replyHandler(nil, "Provide a message of at most 160 characters.")
                return
            }
            host.presentBridgeAlert(message: text, reply: replyHandler)
        default:
            replyHandler(nil, "The iOS bridge does not support this method.")
        }
    }
}

private extension WKWebView {

    static func make(assets: BundledWebAssets,
                     bridge: any WKScriptMessageHandlerWithReply,
                     handlerName: String,
                     delegate: any WKNavigationDelegate) -> WKWebView {
        let configuration = WKWebViewConfiguration.make(assets: assets, bridge: bridge, handlerName: handlerName)
        let webView = WKWebView(frame: .zero, configuration: configuration)
        webView.translatesAutoresizingMaskIntoConstraints = false
        webView.navigationDelegate = delegate
        return webView
    }
}

private extension WKWebViewConfiguration {

    static func make(assets: BundledWebAssets,
                     bridge: any WKScriptMessageHandlerWithReply,
                     handlerName: String) -> WKWebViewConfiguration {
        let configuration = WKWebViewConfiguration()
        configuration.allowsInlineMediaPlayback = true
        configuration.setURLSchemeHandler(assets, forURLScheme: BundledWebAssets.scheme)
        configuration.userContentController.addScriptMessageHandler(bridge, contentWorld: .page, name: handlerName)
        return configuration
    }
}

private extension UIButton {

    static func makeNativeEventButton(target: Any, action: Selector) -> UIButton {
        var configuration = UIButton.Configuration.bordered()
        configuration.title = NSLocalizedString("nativeEvent", value: "Send native event", comment: "")
        configuration.titleLineBreakMode = .byWordWrapping
        let button = UIButton(configuration: configuration)
        button.translatesAutoresizingMaskIntoConstraints = false
        button.accessibilityIdentifier = "native-event"
        button.addTarget(target, action: action, for: .touchUpInside)
        return button
    }
}

private extension UIAlertController {

    static func makeHostAlert(title: String, message: String, onConfirm: @escaping () -> Void) -> UIAlertController {
        let alert = UIAlertController(title: title, message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction.makeHostConfirmation(onConfirm: onConfirm))
        return alert
    }
}

private extension UIAlertAction {

    static func makeHostConfirmation(onConfirm: @escaping () -> Void) -> UIAlertAction {
        return UIAlertAction(title: NSLocalizedString("confirm", value: "OK", comment: ""), style: .default) { _ in
            onConfirm()
        }
    }
}
