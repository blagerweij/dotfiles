// Menu bar item with your Claude plan usage; click it for a small card with the 5-hour and weekly limits.
// Data: the plan limits from Claude's usage endpoint (Claude Code login from the Keychain).

const W = 420, ARROW = 10

// the usage endpoint's `limits` array, shaped for row() as {used_percentage, resets_at}
let U = []
const limits = () => {
    const w = (x) => x && { used_percentage: x.percent, resets_at: Date.parse(x.resets_at) / 1000 }
    return { session: w(U.find((x) => x.kind === "session")), weekly: U.filter((x) => x.group === "weekly").map((x) => [x.scope?.model?.display_name ?? "All models", w(x)]) }
}
// Claude Code's login token from the Keychain (read with `security`; hs.keychain can't see other apps' items), then the usage endpoint
// active model = the one on the newest assistant message of the most recently touched Claude Code transcript
const activeModel = async () => {
    const r = await hs.task.runAsync("/bin/sh", ["-c", `f=$(ls -t ~/.claude/projects/*/*.jsonl | head -1); tail -c 300000 "$f" | grep -o '"model":"claude-[^"]*"' | tail -1`], {}, null)
    const id = r.stdout.match(/claude-([a-z]+)-([\d-]+?)(-\d{8})?"/)
    return id ? `${id[1][0].toUpperCase()}${id[1].slice(1)} ${id[2].replace(/-/g, ".")}` : null
}
const refresh = async () => {
    try {
        const m = await activeModel().catch(() => null)
        item.setTooltip(m ? `Claude plan usage - active model: ${m}` : "Claude plan usage")
        const k = await hs.task.runAsync("/usr/bin/security", ["find-generic-password", "-s", "Claude Code-credentials", "-w"], {}, null)
        const token = JSON.parse(k.stdout).claudeAiOauth.accessToken
        const r = await hs.http.get("https://api.anthropic.com/api/oauth/usage", { Authorization: `Bearer ${token}`, "anthropic-beta": "oauth-2025-04-20" })
        U = JSON.parse(r.body).limits
        updateTitle()
    } catch (e) { console.error(`claude-usage: ${e.message ?? e}`) }
}
// a window whose reset time has passed starts over at 0%
const used = (w) => (w && w.resets_at * 1000 > Date.now() ? Math.round(w.used_percentage) : 0)
const color = (p) => (p >= 70 ? "#ff4500" : p >= 40 ? "#ffe600" : "#00e676")
const resetIn = (at) => {
    const m = Math.max(1, Math.ceil((at - Date.now() / 1000) / 60))
    return m < 60 ? `${m} min` : `${Math.floor(m / 60)}h ${m % 60}m`
}

const row = (label, w, weekly) => {
    const p = used(w)
    const reset = !w ? "no data yet" : weekly
        ? `Resets ${new Date(w.resets_at * 1000).toLocaleString("en-US", { weekday: "short", hour: "numeric", minute: "2-digit" }).replace(",", "")}`
        : `Resets in ${resetIn(w.resets_at)}`
    return `<div class=u><div><div>${label}</div><i>${reset}</i></div>
        <div class=t><b style="width:${p}%;background:${color(p)}"></b></div>
        <div class=p>${p}% used<i>${100 - p}% left</i></div></div>`
}

const html = (arrowX, S = limits()) => `<style>
html,body{margin:0;background:transparent;font:13px -apple-system,system-ui;color:#fff;-webkit-font-smoothing:antialiased}
.c{margin-top:${ARROW}px;background:#000;border-radius:20px;padding:16px 18px 14px;position:relative}
.c:before{content:"";position:absolute;top:-${ARROW - 1}px;left:${arrowX - 9}px;border:9px solid transparent;border-top:0;border-bottom:${ARROW}px solid #000}
h1{margin:0 0 10px;font-size:17px;font-weight:500;display:flex;align-items:center;gap:8px}
.t{height:6px;border-radius:3px;background:#2c2c2e;margin:7px 0 5px;overflow:hidden}.t b{display:block;height:100%;border-radius:3px}
.p{font-size:12.5px}
.u{display:grid;grid-template-columns:120px 1fr 64px;align-items:center;gap:12px;margin-top:12px}.u i{display:block;font-style:normal;color:#8e8e93;font-size:12px}
.u .t{margin:0}.u .p{text-align:right}
h2{margin:16px 0 2px;font-size:13px;font-weight:500;color:#8e8e93}
</style><div class=c><h1><svg width=22 height=22 viewBox="-12 -12 24 24" stroke=#fff stroke-width=2 stroke-linecap=round>
${[0, 45, 90, 135].map((a) => `<line y1=-10 y2=10 transform="rotate(${a})"/>`).join("")}</svg>Claude Usage</h1>
${row("Current session", S.session, false)}<h2>Weekly limits</h2>${S.weekly.map(([n, w]) => row(n, w, true)).join("")}</div>`

// --- menu bar item -----------------------------------------------------------------------------------------------
const item = hs.menubar.create()
item.setIcon(HSImage.fromSymbol("sparkle"))
item.setTooltip("Claude plan usage")
function updateTitle() {
    const s = limits().session
    item.title = s ? ` ${used(s)}%` : ""
}
refresh()
hs.timer.doEvery(30, updateTitle)
hs.timer.doEvery(120, refresh)

// --- card --------------------------------------------------------------------------------------------------------
let card = null, tap = null, esc = null

function close() {
    esc?.destroy()
    if (tap) hs.eventtap.removeWatcher(tap)
    card?.destroy()
    card = tap = esc = null
}

function open() {
    const H = 215 + (limits().weekly.length - 1) * 58
    const screen = hs.mouse.getCurrentScreen() ?? hs.screen.primary()
    const f = screen.frame, mouse = hs.mouse.absolutePosition()
    const x = Math.max(f.x + 8, Math.min(mouse.x - W / 2, f.x + f.w - W - 8)) // under the icon, kept on screen
    const rect = { x, y: f.y + 2, w: W, h: H + ARROW }
    const arrowX = Math.max(28, Math.min(mouse.x - x, W - 28))

    card = hs.ui.window(rect).titled(false).level("floating").behavior("canJoinAllSpaces")
        .backgroundColor(HSColor.rgb(0, 0, 0, 0))
        .webview(hs.ui.webview().contentBackground(false).loadHTML(html(arrowX)))
        .show()

    // no focus-loss hook, so close on Esc or a click outside (clicks in the menu bar are left to the icon's own toggle)
    const bar = f.y - screen.fullFrame.y + 4
    esc = hs.hotkey.bind([], "escape", close)
    tap = hs.eventtap.addWatcher([hs.eventtap.eventTypes.leftMouseDown, hs.eventtap.eventTypes.rightMouseDown], (e) => {
        const p = e.location
        if (p.y > bar && !(p.x >= rect.x && p.x <= rect.x + rect.w && p.y <= rect.y + rect.h)) close()
    }, true)
    tap.start()
}

item.setClickCallback(() => (card ? close() : open()))
