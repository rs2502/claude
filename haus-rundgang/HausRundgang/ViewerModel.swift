import AppKit
import Network
import SwiftUI
import UniformTypeIdentifiers
import WebKit

/// The viewer pages are served by a tiny HTTP server inside the app, bound to 127.0.0.1 only,
/// so that ES modules, fetch() and the Draco WebAssembly decoder behave exactly as on a web server.
/// house.glb, nav.json and minimap.png come from the folder the user opened, or from the bundled
/// sample house when no folder is open.
let houseFiles: Set<String> = ["house.glb", "nav.json", "minimap.png"]

@MainActor
final class ViewerModel: ObservableObject {
    @Published private(set) var houseFolder: URL?
    @Published private(set) var baseURL: URL?
    weak var webView: WKWebView?
    let server: LocalServer

    init() {
        guard let webRoot = Bundle.main.url(forResource: "Web", withExtension: nil) else {
            fatalError("Web folder is missing from the app bundle")
        }
        server = LocalServer(webRoot: webRoot)
        server.start { [weak self] port in
            guard let self else { return }
            self.baseURL = URL(string: "http://127.0.0.1:\(port)/")
            self.load()
        } failed: { message in
            let alert = NSAlert()
            alert.messageText = "Der interne Server konnte nicht starten"
            alert.informativeText = message
            alert.runModal()
        }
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
        server.houseFolder = folder
        NSDocumentController.shared.noteNewRecentDocumentURL(folder)
        load()
    }

    func loadSample() {
        houseFolder = nil
        server.houseFolder = nil
        load()
    }

    func reload() { load() }

    func playDemo() { load(query: "?demo=1") }

    func load(query: String = "") {
        guard let base = baseURL, let url = URL(string: "index.html" + query, relativeTo: base) else { return }
        guard let webView else { return }
        webView.load(URLRequest(url: url, cachePolicy: .reloadIgnoringLocalAndRemoteCacheData))
        // keyboard goes straight to the 3D view, no click needed first
        DispatchQueue.main.async { webView.window?.makeFirstResponder(webView) }
    }
}

// MARK: - Web view

@MainActor
struct ViewerWebView: NSViewRepresentable {
    @ObservedObject var model: ViewerModel

    func makeNSView(context: Context) -> DropWebView {
        let config = WKWebViewConfiguration()
        config.preferences.setValue(true, forKey: "developerExtrasEnabled")
        let webView = DropWebView(frame: .zero, configuration: config)
        webView.setValue(false, forKey: "drawsBackground")
        if #available(macOS 13.3, *) { webView.isInspectable = true }
        webView.onDrop = { [weak model] url in model?.open(url) }
        model.webView = webView
        model.load()                       // no-op until the server is ready; it loads itself then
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

// MARK: - Local HTTP server (127.0.0.1 only)

final class LocalServer {
    let webRoot: URL
    private let queue = DispatchQueue(label: "haus-rundgang.server")
    private var listener: NWListener?
    private let lock = NSLock()
    private var folder: URL?

    var houseFolder: URL? {
        get { lock.withLock { folder } }
        set { lock.withLock { folder = newValue } }
    }

    init(webRoot: URL) { self.webRoot = webRoot }

    func start(ready: @escaping @MainActor (UInt16) -> Void, failed: @escaping @MainActor (String) -> Void) {
        do {
            let params = NWParameters.tcp
            params.requiredLocalEndpoint = .hostPort(host: "127.0.0.1", port: .any)
            params.allowLocalEndpointReuse = true
            let listener = try NWListener(using: params)
            listener.stateUpdateHandler = { [weak listener] state in
                switch state {
                case .ready:
                    let port = listener?.port?.rawValue ?? 0
                    Task { @MainActor in ready(port) }
                case .failed(let error):
                    Task { @MainActor in failed(error.localizedDescription) }
                default: break
                }
            }
            listener.newConnectionHandler = { [weak self] connection in self?.accept(connection) }
            listener.start(queue: queue)
            self.listener = listener
        } catch {
            Task { @MainActor in failed(error.localizedDescription) }
        }
    }

    private func accept(_ connection: NWConnection) {
        connection.start(queue: queue)
        receive(connection, buffer: Data())
    }

    private func receive(_ connection: NWConnection, buffer: Data) {
        connection.receive(minimumIncompleteLength: 1, maximumLength: 65536) { [weak self] data, _, isComplete, error in
            guard let self else { connection.cancel(); return }
            var buffer = buffer
            if let data { buffer.append(data) }
            if let end = buffer.range(of: Data("\r\n\r\n".utf8)) {
                self.respond(connection, head: String(decoding: buffer[..<end.lowerBound], as: UTF8.self))
            } else if isComplete || error != nil || buffer.count > 65536 {
                connection.cancel()
            } else {
                self.receive(connection, buffer: buffer)
            }
        }
    }

    private func respond(_ connection: NWConnection, head: String) {
        let requestLine = head.split(separator: "\r\n").first ?? ""
        let parts = requestLine.split(separator: " ")
        let method = parts.first.map(String.init) ?? ""
        var target = parts.count > 1 ? String(parts[1]) : "/"
        if let q = target.firstIndex(where: { $0 == "?" || $0 == "#" }) { target = String(target[..<q]) }

        let (status, body, type): (Int, Data, String) =
            (method == "GET" || method == "HEAD") ? file(for: target) : (405, Data("method not allowed".utf8), "text/plain")
        let reason = status == 200 ? "OK" : (status == 404 ? "Not Found" : "Error")
        let header = "HTTP/1.1 \(status) \(reason)\r\n"
            + "Content-Type: \(type)\r\n"
            + "Content-Length: \(body.count)\r\n"
            + "Cache-Control: no-store\r\n"
            + "Connection: close\r\n\r\n"
        var out = Data(header.utf8)
        if method != "HEAD" { out.append(body) }
        connection.send(content: out, isComplete: true, completion: .contentProcessed { _ in connection.cancel() })
    }

    private func file(for target: String) -> (Int, Data, String) {
        var path = target.removingPercentEncoding ?? target
        while path.hasPrefix("/") { path.removeFirst() }
        if path.isEmpty { path = "index.html" }
        guard !path.split(separator: "/").contains("..") else { return (404, Data("not found".utf8), "text/plain") }

        var candidates: [URL] = []
        if houseFiles.contains(path) {
            if let folder = houseFolder {
                candidates.append(folder.appendingPathComponent(path))
                // a custom house without its own minimap must not show the sample's map
                if path != "minimap.png" { candidates.append(webRoot.appendingPathComponent("sample/" + path)) }
            } else {
                candidates.append(webRoot.appendingPathComponent("sample/" + path))
            }
        } else {
            candidates.append(webRoot.appendingPathComponent(path))
        }
        for url in candidates {
            if let data = try? Data(contentsOf: url) { return (200, data, Self.mimeType(url.pathExtension)) }
        }
        return (404, Data("not found".utf8), "text/plain")
    }

    private static func mimeType(_ ext: String) -> String {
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
