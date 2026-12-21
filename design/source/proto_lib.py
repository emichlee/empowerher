"""Style A building blocks for the EmpowerHER prototype screens."""
import html as _h

PLUM = "#5B2A6E"
CORAL = "#D04530"
CORAL_TXT = "#A33A22"
CORAL_BG = "#FFE1D9"
ACCENT = "#FF8A70"
INK = "#3A1F47"
MUTED = "#6E4A7A"
BG = "#FBF0F3"
SHADOW = "box-shadow: 0 4px 14px rgba(91,42,110,0.08)"

P = {
    "speaker": '<path d="M4 9v6h4l5 4V5L8 9H4z"></path><path d="M16 9a3 3 0 0 1 0 6"></path><path d="M18.5 6.5a7 7 0 0 1 0 11"></path>',
    "play": '<path d="M8 5v14l11-7z" fill="currentColor"></path>',
    "pause": '<path d="M8 5v14M16 5v14"></path>',
    "lock": '<rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path>',
    "check": '<path d="M5 12l5 5L19 7"></path>',
    "gear": '<circle cx="12" cy="12" r="3"></circle><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"></path>',
    "home": '<path d="M3 11l9-8 9 8"></path><path d="M5 10v10h14V10"></path>',
    "grid": '<rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect>',
    "bag": '<rect x="3" y="7" width="18" height="13" rx="2"></rect><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>',
    "book": '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"></path><path d="M4 19V5"></path>',
    "bulb": '<path d="M9 18h6M10 21h4"></path><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"></path>',
    "heart": '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"></path>',
    "star": '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"></path>',
    "phone": '<rect x="7" y="2" width="10" height="20" rx="2"></rect><path d="M11 18h2"></path>',
    "coins": '<ellipse cx="12" cy="6" rx="7" ry="3"></ellipse><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"></path><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"></path>',
    "shop": '<path d="M3 9l2-5h14l2 5"></path><path d="M4 9v11h16V9"></path><path d="M9 20v-6h6v6"></path>',
    "arrow": '<path d="M5 12h14M13 6l6 6-6 6"></path>',
    "back": '<path d="M15 5l-7 7 7 7"></path>',
    "pot": '<path d="M4 10h16v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"></path><path d="M2 10h20"></path><path d="M9 6c0-1 1-1 1-2M14 6c0-1 1-1 1-2"></path>',
    "scissors": '<circle cx="6" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M8.1 8.1L20 20M8.1 15.9L20 4"></path>',
    "child": '<circle cx="12" cy="5" r="2.5"></circle><path d="M12 8v7M7 11h10M9 21l3-6 3 6"></path>',
    "pencil": '<path d="M4 20h4L19 9l-4-4L4 16z"></path><path d="M13 7l4 4"></path>',
    "list": '<path d="M9 6h11M9 12h11M9 18h11"></path><circle cx="4.5" cy="6" r="1"></circle><circle cx="4.5" cy="12" r="1"></circle><circle cx="4.5" cy="18" r="1"></circle>',
    "wrench": '<path d="M14.5 5.5a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9"></path><path d="M14.5 5.5L17 3l4 4-2.5 2.5"></path>',
    "chat": '<path d="M4 5h16v11H9l-5 4z"></path>',
    "plus": '<path d="M12 5v14M5 12h14"></path>',
    "mic": '<rect x="9" y="3" width="6" height="11" rx="3"></rect><path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path>',
    "camera": '<path d="M4 8h3l2-3h6l2 3h3v11H4z"></path><circle cx="12" cy="13" r="3.5"></circle>',
    "image": '<rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><path d="M21 16l-5-5-9 9"></path>',
    "type": '<path d="M5 7V4h14v3M12 4v16M9 20h6"></path>',
    "trash": '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"></path>',
    "users": '<circle cx="9" cy="8" r="3"></circle><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"></path><circle cx="17" cy="9" r="2.5"></circle><path d="M16 14c3 0 5 2.2 5 5"></path>',
    "globe": '<circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"></path>',
    "refresh": '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"></path>',
    "moon": '<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"></path>',
    "leaf": '<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"></path><path d="M5 19l8-8"></path>',
    "sun": '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"></path>',
    "flower": '<circle cx="12" cy="12" r="2.5"></circle><circle cx="12" cy="6" r="3"></circle><circle cx="12" cy="18" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="12" r="3"></circle>',
    "school": '<path d="M2 9l10-5 10 5-10 5z"></path><path d="M6 11v5c3 2 9 2 12 0v-5"></path>',
    "medal": '<circle cx="12" cy="14" r="6"></circle><path d="M8 3l2 5M16 3l-2 5"></path>',
    "x": '<path d="M6 6l12 12M18 6L6 18"></path>',
    "bot": '<rect x="4" y="8" width="16" height="12" rx="3"></rect><path d="M12 4v4"></path><circle cx="9" cy="14" r="1"></circle><circle cx="15" cy="14" r="1"></circle>',
    "hand": '<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7 6 6 0 0 1-5-3l-2.5-4.5a1.5 1.5 0 0 1 2.6-1.5L8 14"></path>',
}


def ic(name, size=22, sw=2.2):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{sw}" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{P[name]}</svg>')


def logo(h, mode="light"):
    w = round(h * 96 / 110)
    body, head = (PLUM, "#E4573F") if mode == "light" else ("#FFFFFF", ACCENT)
    return (f'<svg viewBox="12 14 96 110" width="{w}" height="{h}" role="img" aria-label="EmpowerHER logo">'
            f'<path d="M60 64 C46 64 40 94 34 120 H86 C80 94 74 64 60 64 Z" fill="{body}"></path>'
            f'<path d="M22 22 Q40 66 60 70 Q80 66 98 22" fill="none" stroke="{body}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"></path>'
            f'<circle cx="60" cy="40" r="13" fill="{head}"></circle></svg>')


FACE_FILL = ["#E4D6EA", "#F1D5E2", "#FFE1D9", "#FFCBB0", "#FFB38A"]
MOUTH = ["M16 34 Q24 27 32 34", "M16 33 Q24 30 32 33", "M17 31 L31 31", "M16 29 Q24 35 32 29", "M15 28 Q24 39 33 28"]
FACE_NAMES = ["Not yet", "A little", "Okay", "Good", "Very good"]


def face(level, size=48):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 48 48" role="img" aria-label="{FACE_NAMES[level]}">'
            f'<circle cx="24" cy="24" r="22" fill="{FACE_FILL[level]}"></circle>'
            f'<circle cx="17" cy="20" r="2.6" fill="{INK}"></circle><circle cx="31" cy="20" r="2.6" fill="{INK}"></circle>'
            f'<path d="{MOUTH[level]}" fill="none" stroke="{INK}" stroke-width="2.6" stroke-linecap="round"></path></svg>')


def esc(s):
    return _h.escape(s, quote=False)


def round_btn(icon_name, label, href=None, bg="#FFFFFF", color=PLUM, size=44):
    style = (f"width: {size}px; height: {size}px; flex-shrink: 0; border-radius: 50%; border: none; background: {bg}; color: {color}; "
             f"display: flex; align-items: center; justify-content: center; text-decoration: none; {SHADOW}")
    if href:
        return f'<a href="{href}" aria-label="{label}" style="{style}">{ic(icon_name, 22)}</a>'
    return f'<button aria-label="{label}" style="{style}">{ic(icon_name, 22)}</button>'


BEATS = ["Watch", "Do", "Show", "Feel"]


def topbar(back, label, beat=None, steps=None):
    """Back button, lesson label with progress bars, Listen button."""
    if beat is not None:
        bars = "".join(
            f'<span style="width: 34px; height: 6px; border-radius: 999px; background: {PLUM if i < beat else (ACCENT if i == beat else "#E8D3DE")}"></span>'
            for i in range(4))
        sub = f'<span style="font-size: 13px; font-weight: 800; color: {MUTED}">{esc(label)} · {BEATS[beat]}</span><span style="display: flex; gap: 4px">{bars}</span>'
    elif steps:
        n, total = steps
        bars = "".join(
            f'<span style="width: 48px; height: 6px; border-radius: 999px; background: {PLUM if i <= n else "#E8D3DE"}"></span>'
            for i in range(total))
        sub = f'<span style="font-size: 13px; font-weight: 800; color: {MUTED}">{esc(label)}</span><span style="display: flex; gap: 4px">{bars}</span>'
    else:
        sub = f'<span style="font-size: 14px; font-weight: 800; color: {MUTED}">{esc(label)}</span>'
    left = round_btn("back", "Back", back) if back else '<span style="width: 44px"></span>'
    return (f'<div style="display: flex; align-items: center; justify-content: space-between; gap: 10px">{left}'
            f'<div style="display: flex; flex-direction: column; align-items: center; gap: 6px">{sub}</div>'
            f'{round_btn("speaker", "Listen", None, CORAL_BG, CORAL_TXT)}</div>')


def title(h1, sub=None, size=26):
    s = f'<h1 style="margin: 0; font-size: {size}px; line-height: {size + 6}px; font-weight: 900; color: {PLUM}">{esc(h1)}</h1>'
    if sub:
        s += f'<p style="margin: 0; font-size: 16px; line-height: 23px; font-weight: 700; color: {MUTED}">{esc(sub)}</p>'
    return f'<div style="display: flex; flex-direction: column; gap: 6px">{s}</div>'


def primary(href, text, icon_name=None, grow=True):
    i = ic(icon_name, 22, 2.6) if icon_name else ""
    flex = "flex: 1; " if grow else ""
    return (f'<a href="{href}" style="{flex}height: 56px; padding: 0 24px; border-radius: 999px; background: {PLUM}; color: #FFFFFF; '
            f'display: flex; align-items: center; justify-content: center; gap: 8px; text-decoration: none; font-size: 18px; font-weight: 900; '
            f'box-shadow: 0 8px 18px rgba(91,42,110,0.25)">{esc(text)}{i}</a>')


def secondary(href, text, icon_name=None, grow=False):
    i = ic(icon_name, 20) if icon_name else ""
    flex = "flex: 1; " if grow else ""
    return (f'<a href="{href}" style="{flex}height: 56px; padding: 0 20px; border-radius: 999px; background: #FFFFFF; color: {PLUM}; '
            f'display: flex; align-items: center; justify-content: center; gap: 8px; text-decoration: none; font-size: 16px; font-weight: 800; {SHADOW}">{i}{esc(text)}</a>')


def bottom(*rows):
    inner = "".join(f'<div style="display: flex; gap: 10px">{"".join(r)}</div>' for r in rows)
    return (f'<div style="position: absolute; left: 0; right: 0; bottom: 0; padding: 12px 20px 26px; background: {BG}; '
            f'display: flex; flex-direction: column; gap: 10px">{inner}</div>')


def watched(text="Watch first · 2 min"):
    return (f'<div style="display: flex; align-items: center; gap: 12px; padding: 8px 14px 8px 8px; border-radius: 999px; background: #FFFFFF; {SHADOW}">'
            f'<span style="width: 36px; height: 36px; border-radius: 50%; background: {PLUM}; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic("play", 18)}</span>'
            f'<span style="flex: 1; font-size: 14px; font-weight: 800; color: {INK}">{esc(text)}</span>'
            f'<span style="display: flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 800; color: #2F7A55">{ic("check", 16, 3)}Watched</span></div>')


def private_note(text="Private. Only you can see this."):
    return (f'<div style="display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 14px; font-weight: 800; color: {MUTED}">'
            f'{ic("lock", 16)}{esc(text)}</div>')


def page(name, body, extra="", after="", w=390, h=844):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{esc(name)}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">
<style>
body{{margin:0}}
button,a,input{{font-family:inherit}}
</style>
</helmet>
<div style="position: relative; width: {w}px; height: {h}px; overflow: hidden; background: {BG}; font-family: 'Nunito', system-ui, sans-serif; color: {INK}">
{extra}
<div style="position: relative; display: flex; flex-direction: column; gap: 18px; padding: 16px 20px 0">
{body}
</div>
{after}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":{h}}}}}'>
class Component extends DCLogic {{
renderVals() {{
return {{}};
}}
}}
</script>
</body>
</html>
'''
