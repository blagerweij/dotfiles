//
// Spoons from https://github.com/blagerweij/Spoons2, installed on first use.
// Pull in newer versions with hs.spoons.update("<name>").
// Remap keys per spoon, e.g. use("Spotify", { hotkeys: { playpause: [["cmd", "alt"], "p"] } })
//
const use = (name, options = {}) =>
    hs.spoons.use(name, { source: "blagerweij/Spoons2", ref: "main", hotkeys: "default", start: true, ...options })
        .catch(e => console.error(`${name}: ${e.code} ${e.message}`))

use("WindowManagement")
use("TerminalSwitch")
use("ScreenManagement")
use("Spotlight")
use("Mouse")
use("TimeMachine", { disable: true })
use("Calendar", { config: { configFile: "calendar.json" } })
use("Mute")
use("Spotify")
use("Reminder")
use("Presentify")
use("Slack")
require("./claude-usage") // menu bar: Claude token usage dashboard
use("Clipboard")
use("ModifiersBinding", { config: { modifier: "ctrl", presses: 3, action: () => hs.spoons.Mouse.showMouseCircle() }, })
use("Stats", { disable: true })

hs.ipc.start()
hs.ui.alert("Hammerspoon loaded").show()
