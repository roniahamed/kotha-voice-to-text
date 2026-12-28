// Reads base64 lines and types them into the app in front. Built by "npm run helper".
import Cocoa

let source = CGEventSource(stateID: .privateState)
while let line = readLine() {
  guard let data = Data(base64Encoded: line) else { continue }
  for character in String(decoding: data, as: UTF8.self) {
    let units = Array(character.utf16)
    for down in [true, false] {
      let event = CGEvent(keyboardEventSource: source, virtualKey: 0, keyDown: down)
      event?.flags = [] // A shortcut key still held down must not change the letter.
      event?.keyboardSetUnicodeString(stringLength: units.count, unicodeString: units)
      event?.post(tap: .cghidEventTap)
    }
    usleep(1500) // Some apps drop letters that come faster.
  }
}
