import SwiftUI

@main
struct HausRundgangApp: App {
    @StateObject private var model = ViewerModel()

    var body: some Scene {
        WindowGroup {
            ViewerWebView(model: model)
                .frame(minWidth: 480, minHeight: 600)
                .navigationTitle(model.windowTitle)
        }
        .defaultSize(width: 1100, height: 760)
        .commands {
            CommandGroup(replacing: .newItem) {
                Button("Haus-Ordner öffnen …") { model.openFolderPanel() }
                    .keyboardShortcut("o")
                Button("Beispielhaus laden") { model.loadSample() }
                    .keyboardShortcut("1")
            }
            CommandGroup(after: .toolbar) {
                Button("Neu laden") { model.reload() }
                    .keyboardShortcut("r")
                Button("Demo-Rundgang abspielen") { model.playDemo() }
                    .keyboardShortcut("d")
            }
        }
    }
}
