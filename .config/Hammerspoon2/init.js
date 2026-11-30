//
// Spoons from https://github.com/blagerweij/Spoons2, installed on first use.
// Pull in newer versions with hs.spoons.update("<name>").
// Remap keys per spoon, e.g. use("Spotify", { hotkeys: { playpause: [["cmd", "alt"], "p"] } })
//
const use = (name, options = {}) =>
    hs.spoons.use(name, { source: "blagerweij/Spoons2", ref: "main", hotkeys: "default", start: true, ...options })
        .catch(e => console.error(`${name}: ${e.code} ${e.message}`))

// meetings + Azure-AD settings for the Zoom / Calendar spoons (never commit this file)
const zoom = hs.fs.exists(`${hs.appinfo.configDir}/zoom.json`) ? require("./zoom.json") : {}

use("WindowManagement")
use("TerminalSwitch")
use("ScreenManagement")
use("Spotlight")
use("Mouse")
use("TimeMachine", { disable: true })
use("Zoom", { config: { meetings: zoom.meetings ?? [], microsoft: zoom.microsoft } })
use("Calendar", { config: { meetings: zoom.meetings ?? [] } })
use("Mute")
use("Spotify")
use("Reminder")
use("Presentify")
use("Slack")
require("./claude-usage") // menu bar: Claude token usage dashboard
use("Clipboard")
use("ModifiersBinding", { config: { modifier: "ctrl", presses: 3, action: () => hs.spoons.Mouse.showMouseCircle() }, })

hs.ui.alert("Hammerspoon loaded").show()
