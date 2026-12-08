# Hammerspoon 2 config

Port of `~/.hammerspoon` to [Hammerspoon 2](https://cmsj.github.io/Hammerspoon2/main/js/index.html).

## Window management
- `ctrl + ⌥ + ⌘ + Left`  - move window to the left half of the screen
- `ctrl + ⌥ + ⌘ + Right` - move window to the right half of the screen
- `⌥ + ⌘ + Return` - maximize window

## Screen management
- `ctrl + ⌥ + ⌘ + Up`   - move window to the next monitor
- `ctrl + ⌥ + ⌘ + Down` - move window to the previous monitor

## Other
- `⌥ + space` - switch between terminal and focussed app
- `ctrl + ⌥ + ⌘ + space` - app / IntelliJ project launcher
- `ctrl + ⌥ + ⌘ + M` / `ctrl (3x)` - show location of mouse (rings show ping to 8.8.8.8)
- `ctrl + ⌥ + space` / `F20` - toggle microphone mute (also Zoom / Teams)
- `ctrl + ⌥ + ⌘ + K` - switch to a Slack channel from any app
- `ctrl + ⌥ + ⌘ + P` - Spotify play/pause
- `ctrl + ⌥ + ⌘ + R` - new reminder
- `ctrl + ⌥ + ⌘ + V` - clipboard history
- `ctrl + ⌥ + ⌘ + Z` - pick a meeting from your Outlook agenda (needs `zoom.json`)
- `ctrl + ⌥ + ⌘ + X` - pick a Zoom/Teams meeting from the calendar
- `⇧ + ⌘ + S` - start Zoom screen share
- `ctrl + A` - draw on screen with the left mouse button (`ctrl + A` / `Esc` to stop). Pick tool and colour from the menu bar icon (or right-click); `+` / `-` change thickness. With `drawHotkeys: true` in the Presentify config: `ctrl + F` free draw, `L` line, `R` rectangle, `O` ellipse, `1`-`6` red/green/blue/yellow/white/black
- `ctrl + S` - spotlight: dim the screen except around the mouse (`ctrl + S` again to stop)
- `ctrl + H` - highlight: circle around the mouse cursor (`ctrl + H` again to stop)

`time-machine.js` (disabled in `init.js`) excludes caches and build folders from Time Machine.
