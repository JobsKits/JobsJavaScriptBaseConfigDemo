//
//  BundledWebAssets.swift
//  JobsJavaScriptDemoHost
//
//  Created by Jobs on 2026年11月30日，星期一.
//

import UniformTypeIdentifiers
import WebKit

final class BundledWebAssets: NSObject, WKURLSchemeHandler {

    static let scheme = "jobs-js-demo"
    private static let host = "app"
    private static let page = "/index.html"

    private let root: URL

    init(root: URL) {
        self.root = root.resolvingSymlinksInPath().standardizedFileURL
        super.init()
    }

    static func entryURL(fragment: String?) -> URL? {
        var components = URLComponents()
        components.scheme = scheme
        components.host = host
        components.path = page
        components.fragment = fragment
        return components.url
    }

    static func contains(_ url: URL) -> Bool {
        return url.scheme == scheme && url.host == host &&
            url.port == nil && url.user == nil && url.password == nil
    }

    static func isEntryPage(_ url: URL?) -> Bool {
        guard let url else {
            return false
        }

        return contains(url) && url.path == page && url.query == nil
    }

    func webView(_ webView: WKWebView, start urlSchemeTask: any WKURLSchemeTask) {
        let request = urlSchemeTask.request
        guard request.httpMethod == "GET",
              let url = request.url,
              Self.contains(url),
              let file = fileURL(for: url),
              let data = try? Data(contentsOf: file) else {
            urlSchemeTask.didFailWithError(URLError(.resourceUnavailable))
            return
        }

        let mimeType = switch file.pathExtension.lowercased() {
        case "js", "mjs": "text/javascript"
        case "css": "text/css"
        case "json": "application/json"
        default: UTType(filenameExtension: file.pathExtension)?.preferredMIMEType ?? "application/octet-stream"
        }

        let response = URLResponse(url: url,
                                   mimeType: mimeType,
                                   expectedContentLength: data.count,
                                   textEncodingName: nil)
        urlSchemeTask.didReceive(response)
        urlSchemeTask.didReceive(data)
        urlSchemeTask.didFinish()
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: any WKURLSchemeTask) {}

    private func fileURL(for url: URL) -> URL? {
        let candidate = root.appendingPathComponent(String(url.path.dropFirst()))
            .resolvingSymlinksInPath()
            .standardizedFileURL
        guard candidate.path.hasPrefix(root.path + "/") else {
            return nil
        }

        return candidate
    }
}
