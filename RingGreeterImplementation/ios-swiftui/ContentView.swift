import SwiftUI

struct ContentView: View {
    @State private var lastEvent: String = "No events yet."

    var body: some View {
        NavigationView {
            VStack(spacing: 16) {
                Text("Ring Visitor Identifier")
                    .font(.title2).bold()
                Text(lastEvent).font(.body).foregroundColor(.secondary)
                Spacer()
            }.padding()
             .navigationTitle("Home")
        }
    }
}
