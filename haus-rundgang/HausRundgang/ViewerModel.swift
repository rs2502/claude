import AppKit
import SwiftUI
import UniformTypeIdentifiers
import WebKit

/// The pages are served from the app bundle through a custom `haus://` scheme, so that
/// fetch(), ES modules and the Draco WebAssembly decoder work exactly as they do on a web server.
/// house.glb, nav.json and minimap.png come from the folder the user opened, or from the
/// bundled sample house when no folder is open.
let appScheme = "haus"
let startURL = URL(string: "\(appScheme)://app/index.html")!
let houseFiles: Set<String> = ["house.glb", "nav.json", "minimap.png"]

@MainActor
final class ViewerModel: ObservableObject {
    @Published private(set) var houseFolder: URL?
    weak var webView: WKWebView?
    let schemeHandler: HouseSchemeHandler

    init() {
        guard let webRoot = Bundle.main.url(forResource: "Web", withExtension: nil) else {
            fatalError("Web folder is missing from the app bundle")
        }
        schemeHandler = HouseSchemeHandler(webRoot: webRoot)
    }

    var windowTitle: String {
        houseFolder?.lastPathComponent ?? "Haus-Rundgang · Beispielhaus"
    }

    func openFolderPanel() {
        let panel = NSOpenPanel()
        panel.title = "Haus-Ordner wählen"
        panel.message = "Wähle einen Ordner mit house.glb und nav.json (minimap.png ist optional)."
        panel.prompt = "Öffnen"
        panel.canChooseDirectories = true
        panel.canChooseFiles = true
        panel.allowsMultipleSelection = false
        panel.allowedContentTypes = [.folder, UTType(filenameExtension: "glb") ?? .data, .json]
        guard panel.runModal() == .OK, let url = panel.url else { return }
        open(url)
    }

    /// Accepts a folder, or any file inside one (e.g. a dropped house.glb).
    func open(_ url: URL) {
        var isDir: ObjCBool = false
        FileManager.default.fileExists(atPath: url.path, isDirectory: &isDir)
        let folder = isDir.boolValue ? url : url.deletingLastPathComponent()
        let missing = ["house.glb", "nav.json"].filter {
            !FileManager.default.fileExists(atPath: folder.appendingPathComponent($0).path)
        }
        guard missing.isEmpty else {
            let alert = NSAlert()
            alert.messageText = "Kein Haus in „\(folder.lastPathComponent)“ gefunden"
            alert.informativeText = "Es fehlt: \(missing.joined(separator: ", ")).\n\nEin Haus-Ordner braucht house.glb und nav.json; minimap.png ist optional."
            alert.alertStyle = .warning
            alert.runModal()
            return
        }
        houseFolder = folder
        schemeHandler.houseFolder = folder
        NSDocumentController.shared.noteNewRecentDocumentURL(folder)
        load()
    }

    func loadSample() {
        houseFolder = nil
        schemeHandler.houseFolder = nil
        load()
    }

    func reload() { load() }

    func playDemo() {
        webView?.load(URLRequest(url: URL(string: "\(appScheme)://app/index.html?demo=1")!))
    }

    func load() {
        webView?.load(URLRequest(url: startURL, cachePolicy: .reloadIgnoringLocalAndRemoteCacheData))
    }
}

// MARK: - Web view

@MainActor
struct ViewerWebView: NSViewRepresentable {
    @ObservedObject var model: ViewerModel

    func makeNSView(context: Context) -> DropWebView {
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(model.schemeHandler, forURLScheme: appScheme)
        config.preferences.setValue(true, forKey: "developerExtrasEnabled")
        let webView = DropWebView(frame: .zero, configuration: config)
        webView.setValue(false, forKey: "drawsBackground")
        if #available(macOS 13.3, *) { webView.isInspectable = true }
        webView.onDrop = { [weak model] url in model?.open(url) }
        model.webView = webView
        webView.load(URLRequest(url: startURL))
        return webView
    }

    func updateNSView(_ nsView: DropWebView, context: Context) {}
}

/// WKWebView that accepts a house folder (or a file inside one) dropped onto the window.
@MainActor
final class DropWebView: WKWebView {
    var onDrop: ((URL) -> Void)?

    override init(frame: CGRect, configuration: WKWebViewConfiguration) {
        super.init(frame: frame, configuration: configuration)
        registerForDraggedTypes([.fileURL])
    }

    required init?(coder: NSCoder) { fatalError("init(coder:) is not used") }

    private func droppedURL(_ info: NSDraggingInfo) -> URL? {
        let urls = info.draggingPasteboard.readObjects(
            forClasses: [NSURL.self], options: [.urlReadingFileURLsOnly: true]) as? [URL]
        return urls?.first
    }

    override func draggingEntered(_ sender: NSDraggingInfo) -> NSDragOperation {
        droppedURL(sender) != nil ? .copy : []
    }

    override func draggingUpdated(_ sender: NSDraggingInfo) -> NSDragOperation {
        droppedURL(sender) != nil ? .copy : []
    }

    override func performDragOperation(_ sender: NSDraggingInfo) -> Bool {
        guard let url = droppedURL(sender) else { return false }
        onDrop?(url)
        return true
    }
}

// MARK: - haus:// scheme

@MainActor
final class HouseSchemeHandler: NSObject, WKURLSchemeHandler {
    let webRoot: URL
    /// WebKit calls the scheme handler on the main thread, like everything else here.
    var houseFolder: URL?

    init(webRoot: URL) { self.webRoot = webRoot }

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return }
        var path = url.path.removingPercentEncoding ?? url.path
        while path.hasPrefix("/") { path.removeFirst() }
        if path.isEmpty { path = "index.html" }

        var candidates: [URL] = []
        if !path.split(separator: "/").contains("..") {
            if houseFiles.contains(path) {
                if let folder = houseFolder { candidates.append(folder.appendingPathComponent(path)) }
                candidates.append(webRoot.appendingPathComponent("sample").appendingPathComponent(path))
            } else {
                candidates.append(webRoot.appendingPathComponent(path))
            }
        }

        // A custom house folder without its own minimap must not fall back to the sample's map.
        if path == "minimap.png", houseFolder != nil { candidates = Array(candidates.prefix(1)) }

        for file in candidates {
            if let data = try? Data(contentsOf: file) {
                respond(task, url: url, status: 200, data: data, type: mimeType(file.pathExtension))
                return
            }
        }
        respond(task, url: url, status: 404, data: Data("not found".utf8), type: "text/plain")
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}

    private func respond(_ task: WKURLSchemeTask, url: URL, status: Int, data: Data, type: String) {
        let headers = [
            "Content-Type": type,
            "Content-Length": String(data.count),
            "Cache-Control": "no-store",
            "Access-Control-Allow-Origin": "*",
        ]
        let response = HTTPURLResponse(url: url, statusCode: status, httpVersion: "HTTP/1.1", headerFields: headers)!
        task.didReceive(response)
        task.didReceive(data)
        task.didFinish()
    }

    private func mimeType(_ ext: String) -> String {
        switch ext.lowercased() {
        case "html": return "text/html; charset=utf-8"
        case "js", "mjs": return "text/javascript; charset=utf-8"
        case "json": return "application/json"
        case "wasm": return "application/wasm"
        case "glb": return "model/gltf-binary"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "css": return "text/css"
        default: return "application/octet-stream"
        }
    }
}
