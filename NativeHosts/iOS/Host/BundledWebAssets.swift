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

        let range = request.value(forHTTPHeaderField: "Range")
        let isMedia = mimeType.hasPrefix("video/") || mimeType.hasPrefix("audio/")
        if isMedia, let range {
            let readableRange = Self.byteRange(range, count: data.count)
            let statusCode = readableRange == nil ? 416 : 206
            var fields = ["Content-Type": mimeType, "Accept-Ranges": "bytes"]
            if let readableRange {
                fields["Content-Range"] = "bytes \(readableRange.lowerBound)-\(readableRange.upperBound)/\(data.count)"
                fields["Content-Length"] = String(readableRange.count)
            } else {
                fields["Content-Range"] = "bytes */\(data.count)"
                fields["Content-Length"] = "0"
            }
            guard let response = HTTPURLResponse(url: url, statusCode: statusCode,
                                                 httpVersion: "HTTP/1.1", headerFields: fields) else {
                urlSchemeTask.didFailWithError(URLError(.badServerResponse))
                return
            }
            urlSchemeTask.didReceive(response)
            if let readableRange {
                urlSchemeTask.didReceive(data.subdata(in: readableRange.lowerBound..<(readableRange.upperBound + 1)))
            }
        } else {
            let response = URLResponse(url: url, mimeType: mimeType,
                                       expectedContentLength: data.count, textEncodingName: nil)
            urlSchemeTask.didReceive(response)
            urlSchemeTask.didReceive(data)
        }
        urlSchemeTask.didFinish()
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: any WKURLSchemeTask) {}

    private static func byteRange(_ value: String, count: Int) -> ClosedRange<Int>? {
        guard value.hasPrefix("bytes="), count > 0 else {
            return nil
        }

        let ends = value.dropFirst("bytes=".count).split(separator: "-", omittingEmptySubsequences: false)
        guard ends.count == 2 else {
            return nil
        }
        if ends[0].isEmpty, let suffix = Int(ends[1]), suffix > 0 {
            return max(0, count - suffix)...(count - 1)
        }
        guard let start = Int(ends[0]), start >= 0, start < count,
              let end = ends[1].isEmpty ? count - 1 : Int(ends[1]), end >= start else {
            return nil
        }

        return start...min(end, count - 1)
    }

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
