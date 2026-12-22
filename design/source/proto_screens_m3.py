"""Module 3 (Money) screens for approval, 21 December 2026.

Same building blocks as proto_screens.py. Usage: python3 proto_screens_m2.py <out dir>
Content comes from curriculum.md section 5.
"""
import sys, os
from proto_lib import *

P.update({
    "help": '<circle cx="12" cy="12" r="9"></circle><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7"></path><path d="M12 17h.01"></path>',
    "shield": '<path d="M12 3l8 3v6c0 4.5-3.5 8-8 9-4.5-1-8-4.5-8-9V6z"></path>',
    "link": '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"></path><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"></path>',
    "copy": '<rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15V5a1 1 0 0 1 1-1h10"></path>',
    "pin": '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"></path><circle cx="12" cy="9" r="2.5"></circle>',
    "clock": '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
    "sparkle": '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"></path><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"></path>',
    "flash": '<path d="M13 2L4 14h7l-1 8 9-12h-7z"></path>',
    "window": '<rect x="4" y="3" width="16" height="18" rx="1.5"></rect><path d="M12 3v18M4 12h16"></path>',
    "warn": '<path d="M12 3l10 18H2z"></path><path d="M12 10v5M12 18h.01"></path>',
    "sim": '<path d="M7 3h7l4 4v14H7z"></path><rect x="10" y="11" width="5" height="6" rx="1"></rect>',
    "eye": '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"></path><circle cx="12" cy="12" r="2.5"></circle>',
    "screen": '<rect x="6" y="2" width="12" height="20" rx="2"></rect><path d="M9 7h6v6H9z"></path>',
})

OUT = sys.argv[1]
S = {}
BLOB = '<div style="position: absolute; left: -70px; top: -90px; width: 260px; height: 260px; border-radius: 50%; background: #F6DDE5"></div>'
GREEN, GREEN_BG, GREEN_TXT = "#3E9B6E", "#DDF0E5", "#2F7A55"
YEL_BG, YEL_TXT = "#FFF1C2", "#5C4100"


def add(file, name, body, after="", h=844, extra=BLOB):
    S[file] = page(name, body, extra, after, 390, h)


def label(text):
    return f'<span style="font-size: 15px; font-weight: 900; letter-spacing: 0.06em; color: {CORAL_TXT}">{esc(text)}</span>'


def dot(icn, bg, c, size=40, isz=20):
    return (f'<span style="width: {size}px; height: {size}px; flex-shrink: 0; border-radius: 50%; background: {bg}; color: {c}; '
            f'display: flex; align-items: center; justify-content: center">{ic(icn, isz)}</span>')


def card(inner, extra_style=""):
    return f'<div style="display: flex; flex-direction: column; gap: 10px; padding: 14px 16px; border-radius: 24px; background: #FFFFFF; {SHADOW}; {extra_style}">{inner}</div>'


def note(icn, text, bg=YEL_BG, c=YEL_TXT):
    return (f'<div style="display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 20px; background: {bg}; color: {c}; '
            f'font-size: 15px; line-height: 20px; font-weight: 800">{ic(icn, 20)}<span style="flex: 1">{text}</span></div>')


def tick(name, on, sub=None):
    mark = (f'<span style="width: 26px; height: 26px; flex-shrink: 0; border-radius: 8px; background: {GREEN if on else "#FFFFFF"}; border: 2px solid {GREEN if on else "#C9A9D6"}; '
            f'color: #FFFFFF; display: flex; align-items: center; justify-content: center; box-sizing: border-box">{ic("check", 16, 3.4) if on else ""}</span>')
    s = f'<span style="font-size: 13px; font-weight: 700; color: {MUTED}">{sub}</span>' if sub else ""
    return mark, s


def pill(text, sel=False, icn=None, grow=True):
    i = ic(icn, 16, 2.6) if icn else ""
    return (f'<button style="{"flex: 1; " if grow else ""}height: 44px; padding: 0 14px; border-radius: 999px; border: none; background: {PLUM if sel else "#FFFFFF"}; '
            f'color: {"#FFFFFF" if sel else PLUM}; display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 15px; font-weight: 800; {SHADOW}">{i}{esc(text)}</button>')


def field(lbl, value, icn=None):
    i = f'<span style="color: {MUTED}">{ic(icn, 18)}</span>' if icn else ""
    return (f'<div style="display: flex; flex-direction: column; gap: 4px"><label style="font-size: 14px; font-weight: 800; color: {INK}">{lbl}</label>'
            f'<div style="display: flex; align-items: center; gap: 8px; height: 48px; box-sizing: border-box; padding: 0 14px; border-radius: 16px; border: 2px solid #E3CDE9; background: #FFFFFF">'
            f'{i}<input value="{value}" aria-label="{lbl}" style="flex: 1; min-width: 0; border: none; background: transparent; font-size: 16px; font-weight: 800; color: {INK}"></div></div>')


def blank(text):
    return (f'<span style="display: inline-block; margin: 2px 0; padding: 1px 8px; border-radius: 8px; background: {CORAL_BG}; color: {CORAL_TXT}; '
            f'border-bottom: 2.5px solid {ACCENT}">{text}</span>')


def jar(w=110, good=True):
    """A simple drawn jar of sambal, for photo examples."""
    lid = "#7A3B8C" if good else "#4A2F52"
    body = "#D04530" if good else "#8E3A2A"
    lab = "#FFF4E0" if good else "#B9A98F"
    return (f'<svg width="{w}" height="{round(w * 1.15)}" viewBox="0 0 100 115" aria-hidden="true">'
            f'<ellipse cx="50" cy="110" rx="38" ry="5" fill="rgba(0,0,0,{0.12 if good else 0.35})"></ellipse>'
            f'<rect x="22" y="8" width="56" height="16" rx="4" fill="{lid}"></rect>'
            f'<rect x="16" y="22" width="68" height="86" rx="14" fill="{body}"></rect>'
            f'<rect x="24" y="48" width="52" height="30" rx="6" fill="{lab}"></rect>'
            f'<path d="M32 58h36M32 67h24" stroke="{"#A33A22" if good else "#6B5A40"}" stroke-width="4" stroke-linecap="round"></path></svg>')



P.update({
    "wallet": '<path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1z"></path><path d="M4 7l11-3v3"></path><circle cx="16" cy="13.5" r="1.2"></circle>',
    "qr": '<rect x="4" y="4" width="6" height="6" rx="1"></rect><rect x="14" y="4" width="6" height="6" rx="1"></rect><rect x="4" y="14" width="6" height="6" rx="1"></rect><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"></path>',
    "send": '<path d="M4 12l16-8-6 16-3-6z"></path><path d="M11 14l9-10"></path>',
    "rain": '<path d="M7 15a5 5 0 1 1 9.7-2A3.5 3.5 0 1 1 17 15z"></path><path d="M8 19l-1 2M12 19l-1 2M16 19l-1 2"></path>',
    "calendar": '<rect x="4" y="5" width="16" height="16" rx="2"></rect><path d="M4 10h16M9 3v4M15 3v4"></path>',
    "tag": '<path d="M3 12V4h8l10 10-8 8z"></path><circle cx="7.5" cy="8.5" r="1.5"></circle>',
    "minus": '<path d="M5 12h14"></path>',
    "receipt": '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"></path><path d="M9 8h6M9 12h6"></path>',
    "jarS": '<path d="M8 3h8v3H8z"></path><path d="M7 6h10a1 1 0 0 1 1 1v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a1 1 0 0 1 1-1z"></path><path d="M9 12h6"></path>',
    "flame": '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 2 3 4"></path>',
    "bus": '<rect x="4" y="4" width="16" height="13" rx="2"></rect><path d="M4 11h16"></path><circle cx="8" cy="20" r="1.5"></circle><circle cx="16" cy="20" r="1.5"></circle>',
    "box": '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"></path><path d="M3 7l9 4 9-4M12 11v10"></path>',
    "bag": P["bag"] if "bag" in P else "",
})
ROSE = "#F3E6EE"


def title(h1, sub=None, size=26):
    """Like proto_lib.title, but h1 may hold word-help markup (all text here is our own)."""
    t = f'<h1 style="margin: 0; font-size: {size}px; line-height: {size + 8}px; font-weight: 900; color: {PLUM}">{h1}</h1>'
    if sub:
        t += f'<p style="margin: 0; font-size: 16px; line-height: 23px; font-weight: 700; color: {MUTED}">{esc(sub)}</p>'
    return f'<div style="display: flex; flex-direction: column; gap: 6px">{t}</div>'


def W(text):
    """A word-help word: dotted underline, tap or hold for the meaning."""
    return (f'<span role="button" tabindex="0" style="border-bottom: 2.5px dotted {CORAL}; cursor: help; padding-bottom: 1px">{text}</span>')


def tip(text="Tap a word with dots under it to hear what it means."):
    return (f'<div style="display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 18px; background: {ROSE}; color: {PLUM}; font-size: 14px; line-height: 19px; font-weight: 800">'
            f'{ic("help", 18)}<span style="flex: 1">{text}</span></div>')


def numbadge(n):
    return (f'<span style="width: 26px; height: 26px; flex-shrink: 0; border-radius: 50%; background: {PLUM}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 900">{n}</span>')


def row(left, right, bold=False, color=INK, line=True):
    return (f'<div style="display: flex; justify-content: space-between; align-items: center; padding: 7px 0; {"border-bottom: 1.5px solid " + ROSE + ";" if line else ""} '
            f'font-size: 15px; font-weight: {900 if bold else 700}; color: {color}"><span>{left}</span><span>{right}</span></div>')


def chip(text, on=False, icn=None):
    return (f'<span style="height: 36px; padding: 0 12px; border-radius: 999px; background: {GREEN_BG if on else ROSE}; color: {GREEN_TXT if on else MUTED}; '
            f'display: inline-flex; align-items: center; gap: 4px; font-size: 14px; font-weight: 800">{ic(icn or "check", 14, 3) if (on or icn) else ""}{text}</span>')


def choice(icn, t, d=None, sel=False, tone=None):
    bg = {"good": "#F2FAF5", "sel": "#FFF4F0"}.get(tone or ("sel" if sel else ""), "#FFFFFF")
    out = {"good": f"outline: 3px solid {GREEN};", "sel": f"outline: 3px solid {ACCENT};"}.get(tone or ("sel" if sel else ""), "")
    sub = f'<span style="font-size: 13px; line-height: 17px; font-weight: 700; color: {MUTED}">{d}</span>' if d else ""
    return (f'<button style="display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 20px; border: none; text-align: left; background: {bg}; color: {INK}; {out} {SHADOW}">'
            f'{dot(icn, "#E7DDF4", PLUM, 40, 20)}<span style="flex: 1; display: flex; flex-direction: column; gap: 1px"><span style="font-size: 15px; line-height: 20px; font-weight: 900">{t}</span>{sub}</span>'
            f'{ic("check", 20, 3) if (sel or tone) else ""}</button>')


def feedback(head, text, tone="good"):
    bg, hc, icn = ("#E3F3EA", "#23603F", "check") if tone == "good" else ((CORAL_BG, CORAL_TXT, "bulb") if tone == "try" else (YEL_BG, "#7A5600", "warn"))
    return (f'<div style="display: flex; flex-direction: column; gap: 6px; padding: 14px 16px; border-radius: 22px; background: {bg}">'
            f'<span style="display: flex; align-items: center; gap: 8px; font-size: 17px; line-height: 22px; font-weight: 900; color: {hc}">{ic(icn, 20, 3)}{head}</span>'
            f'<span style="font-size: 15px; line-height: 21px; font-weight: 700; color: {INK}">{text}</span></div>')


# 1. Module 3 page -------------------------------------------------------------------------------
lessons = [("list", "3.1", "Needs, wants and my money plan", "About 14 min"),
           ("tag", "3.2", "Price my product", "About 15 min"),
           ("jarS", "3.3", "Saving for good and bad weeks", "About 13 min"),
           ("wallet", "3.4", "Safe money", "About 15 min")]
bub = ""
for i, (icn, n, name, mins) in enumerate(lessons):
    if i == 0:
        bub += (f'<a href="L31Sort.dc.html" style="display: flex; align-items: center; gap: 12px; padding: 14px 12px 14px 14px; border-radius: 28px; background: {PLUM}; color: #FFFFFF; text-decoration: none; box-shadow: 0 8px 18px rgba(91,42,110,0.25)">'
                f'<span style="width: 52px; height: 52px; flex-shrink: 0; border-radius: 50%; background: rgba(255,255,255,0.18); display: flex; align-items: center; justify-content: center">{ic(icn, 26)}</span>'
                f'<span style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 13px; font-weight: 800; color: #FFC9BC">Lesson {n}</span>'
                f'<span style="font-size: 18px; line-height: 23px; font-weight: 900">{name}</span><span style="font-size: 13px; font-weight: 700; color: #EBD9F0">{mins}</span></span>'
                f'<span style="height: 44px; padding: 0 14px; border-radius: 999px; background: #FFFFFF; color: {CORAL}; display: flex; align-items: center; gap: 4px; font-size: 15px; font-weight: 900">{ic("play", 16)}Start</span></a>')
    else:
        bub += (f'<div style="display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 28px; background: #FFFFFF; color: {MUTED}; {SHADOW}">'
                f'<span style="width: 52px; height: 52px; flex-shrink: 0; border-radius: 50%; background: {ROSE}; display: flex; align-items: center; justify-content: center">{ic(icn, 24)}</span>'
                f'<span style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 13px; font-weight: 800">Lesson {n}</span>'
                f'<span style="font-size: 17px; line-height: 22px; font-weight: 900; color: {INK}">{name}</span><span style="font-size: 13px; font-weight: 700">{mins}</span></span>{ic("lock", 20)}</div>')
add("M3Lessons.dc.html", "Module 3 lessons", f'''
{topbar(None, "Module 3")}
<div style="display: flex; flex-direction: column; gap: 6px">
<h1 style="margin: 0; font-size: 30px; line-height: 36px; font-weight: 900; color: {PLUM}">Money</h1>
<p style="margin: 0; font-size: 16px; line-height: 22px; font-weight: 700; color: {MUTED}">4 lessons. We use pretend numbers first. Your own numbers stay private.</p>
<div style="display: flex; align-items: center; gap: 10px; margin-top: 4px"><div style="flex: 1; height: 10px; border-radius: 999px; background: #E8D3DE"></div><span style="font-size: 14px; font-weight: 800; color: {MUTED}">0 of 4</span></div>
</div>
<div style="display: flex; flex-direction: column; gap: 12px">{bub}</div>''')

# 2. 3.1 Sorting game -----------------------------------------------------------------------------------
def sortcard(icn, t, w=None):
    return (f'<span style="display: inline-flex; align-items: center; gap: 6px; height: 40px; padding: 0 12px 0 6px; border-radius: 14px; background: #FFFFFF; font-size: 13px; font-weight: 800; overflow: hidden; white-space: nowrap; {SHADOW}">'
            f'<span style="width: 28px; flex-shrink: 0; height: 28px; border-radius: 50%; background: {ROSE}; color: {PLUM}; display: flex; align-items: center; justify-content: center">{ic(icn, 16)}</span>{t}</span>')


def pile(name, color, bg, cards):
    return (f'<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 10px 8px 12px; border-radius: 22px; background: {bg}; border: 2.5px dashed {color}; min-height: 150px">'
            f'<span style="text-align: center; font-size: 15px; font-weight: 900; color: {color}">{name}</span>'
            f'<div style="display: flex; flex-direction: column; gap: 6px; align-items: stretch">{"".join(cards)}</div></div>')


add("L31Sort.dc.html", "Lesson 3.1: needs and wants", f'''
{topbar("M3Lessons.dc.html", "Lesson 3.1", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{label("SORT THE CARDS")}<span style="font-size: 15px; font-weight: 800; color: {MUTED}">6 of 12</span></div>
{title(f"{W('Need')} or {W('want')}?", "Drag the card into a box.", 24)}
<div style="align-self: center; display: flex; flex-direction: column; align-items: center; gap: 8px; width: 150px; padding: 12px; border-radius: 24px; background: #FFFFFF; box-shadow: 0 10px 24px rgba(91,42,110,0.18); transform: rotate(-3deg)">
<span style="width: 64px; height: 64px; border-radius: 50%; background: {CORAL_BG}; color: {CORAL_TXT}; display: flex; align-items: center; justify-content: center">{ic("phone", 32)}</span>
<span style="font-size: 18px; font-weight: 900">Phone data</span><span style="color: {CORAL_TXT}">{ic("speaker", 18)}</span></div>
<div style="display: flex; gap: 8px">
{pile("Need", GREEN_TXT, "#F2FAF5", [sortcard("pot", "Rice"), sortcard("home", "Rent")])}
{pile("Want", PLUM, "#F7F1FA", [sortcard("star", "Snacks"), sortcard("bag", "Takeout")])}
{pile("It depends", "#7A5600", "#FFFBEB", [sortcard("users", "Tudung")])}
</div>''')

# 3. 3.1 Practice family budget ----------------------------------------------------------------------
def bar(parts):
    segs = "".join(f'<span style="width: {w}%; background: {c}"></span>' for w, c in parts)
    return f'<div style="display: flex; height: 18px; border-radius: 999px; overflow: hidden; background: #E8D3DE">{segs}</div>'


def money_row(icn, t, amt, kind, placed=True):
    k = {"fixed": ("Fixed", "#E7DDF4", PLUM), "flex": ("Flexible", YEL_BG, "#7A5600"), "save": ("Saving", GREEN_BG, GREEN_TXT)}[kind]
    return (f'<div style="display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 16px; background: {"#FFFFFF" if placed else "transparent"}; '
            f'{"border: 2px dashed #C9A9D6;" if not placed else SHADOW}">{dot(icn, k[1], k[2], 32, 16)}<span style="flex: 1; font-size: 15px; font-weight: 800">{t}</span>'
            f'<span style="font-size: 12px; font-weight: 900; color: {k[2]}; padding: 2px 8px; border-radius: 999px; background: {k[1]}">{k[0]}</span>'
            f'<span style="width: 62px; text-align: right; font-size: 15px; font-weight: 900">{amt}</span></div>')


add("L31Family.dc.html", "Lesson 3.1: practice family budget", f'''
{topbar("L31Sort.dc.html", "Lesson 3.1", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{label("PRACTICE FAMILY")}<span style="font-size: 14px; font-weight: 800; color: {MUTED}">Pretend numbers</span></div>
{title(f"Their {W('money plan')}", "Drag each cost into the plan.", 24)}
<div style="display: flex; flex-direction: column; gap: 8px; padding: 14px; border-radius: 22px; background: #FFFFFF; {SHADOW}">
<div style="display: flex; justify-content: space-between; font-size: 15px; font-weight: 900"><span style="color: {GREEN_TXT}">Money in RM1,440</span><span style="color: {CORAL_TXT}">Out so far RM1,230</span></div>
{bar([(42, PLUM), (31, "#E0B54A"), (8, "#E0B54A"), (4, PLUM), (3, GREEN)])}
<span style="font-size: 13px; font-weight: 700; color: {MUTED}">Family work RM1,200 · Sambal sales RM240</span>
</div>
<div style="display: flex; flex-direction: column; gap: 6px">
{money_row("home", "Rent", "RM600", "fixed")}
{money_row("pot", "Food", "RM450", "flex")}
{money_row("bus", "Transport", "RM120", "flex")}
{money_row("phone", "Phone and data", "RM60", "fixed")}
{money_row("jarS", "Saving", "?", "save", False)}
</div>
{tip("Pay for needs first. Save a little. Then wants.")}''', bottom([primary("L31Mine.dc.html", "Next", "arrow")]))

# 4. 3.1 My own plan (optional) ----------------------------------------------------------------------------
quick = "".join(f'<button style="flex: 1; height: 44px; border-radius: 14px; border: none; background: {"#FFF4F0" if q == "RM100" else "#FFFFFF"}; color: {INK}; font-size: 15px; font-weight: 800; {"outline: 3px solid " + ACCENT + ";" if q == "RM100" else ""} {SHADOW}">{q}</button>' for q in ["RM50", "RM100", "RM200", "More"])
add("L31Mine.dc.html", "Lesson 3.1: my own plan", f'''
{topbar("L31Family.dc.html", "Lesson 3.1", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{label("MY OWN PLAN")}<span style="font-size: 14px; font-weight: 800; color: {MUTED}">Optional</span></div>
{title("Make your own plan?", "Rough numbers are fine.", 24)}
{private_note("Private. Only you can see this. It stays on your phone.")}
<div style="display: flex; flex-direction: column; gap: 10px; padding: 14px; border-radius: 22px; background: #FFFFFF; {SHADOW}">
<div style="display: flex; align-items: center; gap: 10px">{dot("pot", YEL_BG, "#7A5600", 40, 20)}<span style="flex: 1; font-size: 17px; font-weight: 900">Food, about how much?</span><span style="color: {CORAL_TXT}">{ic("speaker", 18)}</span></div>
<div style="display: flex; gap: 8px">{quick}</div>
<div style="display: flex; justify-content: space-between; font-size: 14px; font-weight: 800; color: {MUTED}"><span>3 of 7</span><span>Money changes a lot? Use a low month.</span></div>
</div>''', bottom([secondary("L32Costs.dc.html", "Skip", "skip" if "skip" in P else None), primary("L32Costs.dc.html", "Next", "arrow")]))

# 5. 3.2 Costs teaching card + word help open ---------------------------------------------------------------
cost_cards = [("pot", "Inside each item", "Ingredients, the jar, the label."),
              ("flame", "For the whole batch", "Gas, transport, phone data. Share it across all items."),
              ("clock", "Your time", "Your time has value. Count it, or you work for free."),
              ("box", "Costs people forget", "Free samples, broken items, the bus.")]
cc = "".join(f'<div style="display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 20px; background: #FFFFFF; {SHADOW}">{dot(i, CORAL_BG, CORAL_TXT, 42, 21)}'
             f'<span style="flex: 1; display: flex; flex-direction: column; gap: 1px"><span style="font-size: 16px; font-weight: 900">{t}</span><span style="font-size: 13px; line-height: 18px; font-weight: 700; color: {MUTED}">{d}</span></span></div>' for i, t, d in cost_cards)
sheet = f'''<div style="position: absolute; inset: 0; background: rgba(58,31,71,0.45)"></div>
<div role="dialog" aria-label="Word help: batch" style="position: absolute; left: 0; right: 0; bottom: 0; padding: 20px 20px 30px; border-radius: 32px 32px 0 0; background: #FFFFFF; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 -10px 30px rgba(58,31,71,0.2)">
<div style="align-self: center; width: 44px; height: 5px; border-radius: 999px; background: #E3CDE9"></div>
<div style="display: flex; align-items: center; gap: 12px">{dot("pot", CORAL_BG, CORAL_TXT, 52, 26)}
<span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 13px; font-weight: 900; letter-spacing: 0.06em; color: {CORAL_TXT}">WORD HELP</span><span style="font-size: 26px; font-weight: 900; color: {PLUM}">batch</span></span>
{round_btn("speaker", "Listen", None, CORAL_BG, CORAL_TXT)}</div>
<p style="margin: 0; font-size: 19px; line-height: 27px; font-weight: 800; color: {INK}">All the items you make in one go.</p>
<div style="display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 18px; background: {ROSE}; font-size: 16px; font-weight: 800; color: {INK}"><span style="font-size: 13px; font-weight: 900; color: {MUTED}">EXAMPLE</span>10 jars of sambal.</div>
<a href="L32Costs.dc.html" style="height: 56px; border-radius: 999px; background: {PLUM}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; gap: 8px; text-decoration: none; font-size: 18px; font-weight: 900">Got it{ic("check", 20, 3)}</a></div>'''
body_costs = f'''
{topbar("L31Mine.dc.html", "Lesson 3.2", 1)}
{title(f"What does it {W('cost')}?", "To find a fair price, first count your costs.", 24)}
<div style="display: flex; flex-direction: column; gap: 8px">{cc.replace("whole batch", "whole " + W("batch"))}</div>
{tip()}'''
add("L32Costs.dc.html", "Lesson 3.2: costs", body_costs, bottom([primary("L32Example.dc.html", "See Mariam's costs", "arrow")]))
add("L32Word.dc.html", "Word help card (open)", body_costs, sheet)

# 6. 3.2 Mariam's cost sheet ------------------------------------------------------------------------------
lines = [("Chillies, shallots, garlic", "23", True), ("Oil, sugar, salt, tamarind", "9", True), ("Jars and lids", "20", True),
         ("Labels", "5", True), ("Gas", "3", True), ("My time (3 hours)", "15", False)]
lr = "".join(row(f'<span style="display: flex; align-items: center; gap: 8px">{ic("check", 14, 3) if shown else ic("plus", 14)}{t}</span>', f"RM{a}" if shown else f'<span style="color: {CORAL_TXT}">Tap</span>') for t, a, shown in lines)
add("L32Example.dc.html", "Lesson 3.2: Mariam's costs", f'''
{topbar("L32Costs.dc.html", "Lesson 3.2", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{label("WORKED EXAMPLE")}<span style="font-size: 14px; font-weight: 800; color: {MUTED}">Tap each line</span></div>
{title(f"Mariam's {W('batch')}: 10 jars", None, 24)}
<div style="display: flex; flex-direction: column; padding: 8px 16px 12px; border-radius: 22px; background: #FFFFFF; {SHADOW}">{lr}
{row("Total for 10 jars", "RM75", True, PLUM, False)}</div>
<div style="display: flex; align-items: center; gap: 10px; padding: 14px 16px; border-radius: 22px; background: {PLUM}; color: #FFFFFF">
<span style="flex: 1; font-size: 16px; line-height: 22px; font-weight: 800">RM75 ÷ 10 jars =<br><b style="font-size: 22px; font-weight: 900">RM7.50 for one jar</b></span>{jar(46)}</div>''',
    bottom([primary("L32Calc.dc.html", "Now my costs", "arrow")]))

# 7. 3.2 My cost calculator ----------------------------------------------------------------------------------
def costline(icn, t, amt, on=True):
    return (f'<div style="display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 16px; background: #FFFFFF; {SHADOW}">{dot(icn, CORAL_BG, CORAL_TXT, 36, 18)}'
            f'<span style="flex: 1; font-size: 15px; font-weight: 800">{t}</span>'
            f'<span style="min-width: 76px; height: 40px; padding: 0 10px; box-sizing: border-box; border-radius: 12px; border: 2px solid {"#E3CDE9" if on else ACCENT}; display: flex; align-items: center; justify-content: flex-end; font-size: 16px; font-weight: 900; color: {INK if on else MUTED}">{amt}</span></div>')


add("L32Calc.dc.html", "Lesson 3.2: my costs", f'''
{topbar("L32Example.dc.html", "Lesson 3.2", 1)}
{title("My costs", "Tap a box. A rough number is fine.", 24)}
<div style="display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 800"><span style="color: {MUTED}">Product</span>{chip("Kuih lapis", True, "pot")}<span style="margin-left: auto; color: {MUTED}">Makes</span><span style="height: 36px; padding: 0 12px; border-radius: 12px; background: #FFFFFF; display: flex; align-items: center; font-weight: 900; {SHADOW}">20 pieces</span></div>
<div style="display: flex; flex-direction: column; gap: 6px">
{costline("pot", "Ingredients", "RM18")}
{costline("box", "Boxes and bags", "RM6")}
{costline("flame", "Gas", "RM2")}
{costline("bus", "Transport", "RM4")}
{costline("clock", "My time", "RM10", False)}
<button style="align-self: flex-start; height: 44px; padding: 0 14px; border-radius: 999px; border: 2.5px dashed #C9A9D6; background: transparent; color: {PLUM}; display: flex; align-items: center; gap: 6px; font-size: 15px; font-weight: 800">{ic("plus", 18)}Other cost</button>
</div>
<div style="display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-radius: 22px; background: {PLUM}; color: #FFFFFF">
<span style="flex: 1; font-size: 15px; line-height: 21px; font-weight: 800">RM40 ÷ 20 pieces<br><b style="font-size: 20px; font-weight: 900">One piece costs about RM2</b></span></div>''',
    bottom([primary("L32Strategy.dc.html", "Next", "arrow")]))

# 8. 3.2 Price strategies (card 3 of 6) ------------------------------------------------------------------------
dots_ = "".join(f'<span style="width: {22 if i == 2 else 8}px; height: 8px; border-radius: 999px; background: {PLUM if i == 2 else "#E3CDE9"}"></span>' for i in range(6))
add("L32Strategy.dc.html", "Lesson 3.2: price strategies", f'''
{topbar("L32Calc.dc.html", "Lesson 3.2", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{label("6 WAYS TO PRICE")}<span style="font-size: 15px; font-weight: 800; color: {MUTED}">3 of 6</span></div>
<div style="display: flex; flex-direction: column; gap: 12px; padding: 20px 18px; border-radius: 28px; background: #FFFFFF; {SHADOW}">
<div style="display: flex; align-items: center; gap: 12px">{dot("box", CORAL_BG, CORAL_TXT, 52, 26)}<span style="flex: 1; font-size: 24px; font-weight: 900; color: {PLUM}">{W("Bundle")} deal</span><span style="color: {CORAL_TXT}">{ic("speaker", 22)}</span></div>
<p style="margin: 0; font-size: 18px; line-height: 26px; font-weight: 800">A lower price when they buy more.</p>
<div style="display: flex; justify-content: center; gap: 4px; padding: 10px 0">{jar(56)}{jar(56)}{jar(56)}</div>
<div style="display: flex; flex-direction: column; gap: 2px; padding: 12px 14px; border-radius: 18px; background: {ROSE}">
{row("1 jar", "RM12")}{row("3 jars", "<b style='color: " + CORAL + "; font-size: 18px'>RM33</b>", True)}{row("Mariam's " + W("profit") + " on 3 jars", "RM10.50", True, GREEN_TXT, False)}
</div>
<span style="font-size: 15px; line-height: 21px; font-weight: 700; color: {MUTED}">She sells more at once, and makes fewer trips.</span>
</div>
<div style="display: flex; justify-content: center; gap: 6px">{dots_}</div>''',
    bottom([secondary("L32Strategy.dc.html", "Back", "back"), primary("L32Profit.dc.html", "Next way", "arrow")]))

# 9. 3.2 Profit game ---------------------------------------------------------------------------------------------
add("L32Profit.dc.html", "Lesson 3.2: profit game", f'''
{topbar("L32Strategy.dc.html", "Lesson 3.2", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{label("PROFIT GAME")}<span style="font-size: 14px; font-weight: 800; color: {MUTED}">Mariam's sambal</span></div>
{title("Move the price", "Cost of one jar: RM7.50", 24)}
<div style="display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 18px 16px; border-radius: 28px; background: #FFFFFF; {SHADOW}">
<span style="font-size: 15px; font-weight: 800; color: {MUTED}">Price</span><span style="font-size: 44px; line-height: 48px; font-weight: 900; color: {CORAL}">RM12</span>
<div style="position: relative; width: 100%; height: 44px; display: flex; align-items: center">
<div style="position: absolute; left: 0; right: 0; height: 10px; border-radius: 999px; background: linear-gradient(90deg, {CORAL_BG} 0 13%, #FFF1C2 13% 25%, {GREEN_BG} 25% 75%, #FFF1C2 75%)"></div>
<span style="position: absolute; left: 50%; margin-left: -18px; width: 36px; height: 36px; border-radius: 50%; background: {PLUM}; border: 4px solid #FFFFFF; box-sizing: border-box; box-shadow: 0 4px 10px rgba(91,42,110,0.3)"></span></div>
<div style="width: 100%; display: flex; justify-content: space-between; font-size: 13px; font-weight: 800; color: {MUTED}"><span>RM6</span><span>RM18</span></div>
</div>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">
<div style="padding: 12px 14px; border-radius: 20px; background: #FFFFFF; {SHADOW}"><span style="font-size: 13px; font-weight: 800; color: {MUTED}">{W("Profit")} on 1 jar</span><br><b style="font-size: 24px; color: {GREEN_TXT}">RM4.50</b></div>
<div style="padding: 12px 14px; border-radius: 20px; background: #FFFFFF; {SHADOW}"><span style="font-size: 13px; font-weight: 800; color: {MUTED}">20 jars a week</span><br><b style="font-size: 24px; color: {GREEN_TXT}">RM90</b></div>
</div>
{feedback("A fair price!", "You cover your costs and your time. Try RM7: what happens?")}''',
    bottom([primary("L32Sheet.dc.html", "Set my price", "arrow")]))

# 10. 3.2 My price sheet --------------------------------------------------------------------------------------------
add("L32Sheet.dc.html", "Lesson 3.2: my price sheet", f'''
{topbar("L32Profit.dc.html", "Lesson 3.2", 2)}
{title("My price sheet", "Saved to your Business Kit.", 24)}
<div style="display: flex; flex-direction: column; gap: 2px; padding: 14px 16px; border-radius: 24px; background: #FFFFFF; {SHADOW}">
<div style="display: flex; align-items: center; gap: 10px; padding-bottom: 8px">{dot("pot", CORAL_BG, CORAL_TXT, 40, 20)}<span style="font-size: 19px; font-weight: 900; color: {PLUM}">Kuih lapis</span></div>
{row("Cost of 1 piece", "RM2")}{row("My price", "<b style='color: " + CORAL + "; font-size: 18px'>RM3</b>", True)}{row("My profit on 1", "RM1", True, GREEN_TXT)}
{row("My bundle", "4 for RM10")}{row("My way to price", "Cost plus profit · Bundle", False, INK, False)}
</div>
<div style="display: flex; flex-direction: column; gap: 8px; padding: 14px 16px; border-radius: 22px; background: #FFFFFF; {SHADOW}">
<span style="font-size: 15px; font-weight: 900; color: {PLUM}">Price check</span>
<div style="display: flex; flex-wrap: wrap; gap: 6px">{chip("More than my cost", True)}{chip("Time counted", True)}{chip("Easy number", True)}{chip("Close to others?", False, "help")}</div></div>
{note("image", "Your price is now on your poster and shop. You can change it there.", ROSE, PLUM)}''',
    bottom([primary("L32Hold.dc.html", "Next", "arrow")]))

# 11. 3.2 Hold your price ----------------------------------------------------------------------------------------------
add("L32Hold.dc.html", "Lesson 3.2: hold your price", f'''
{topbar("L32Sheet.dc.html", "Lesson 3.2", 1)}
{label("HOLD YOUR PRICE")}
<div style="display: flex; gap: 10px; align-items: flex-start">{dot("users", "#E7DDF4", PLUM, 40, 20)}
<div style="flex: 1; padding: 12px 14px; border-radius: 6px 22px 22px 22px; background: #FFFFFF; {SHADOW}"><span style="font-size: 13px; font-weight: 800; color: {MUTED}">A customer</span><br><span style="font-size: 19px; line-height: 25px; font-weight: 900">Your jar is RM10. Can I pay RM7?</span></div></div>
<span style="font-size: 16px; font-weight: 900; color: {PLUM}">What do you say?</span>
<div style="display: flex; flex-direction: column; gap: 8px">
{choice("check", "OK, RM7.")}
{choice("x", "No.")}
{choice("box", "Sorry, the price covers my ingredients and work. But 3 jars are RM27.", sel=True)}
</div>
<div style="display: flex; flex-direction: column; gap: 6px; padding: 14px 16px; border-radius: 22px; background: #E3F3EA">
<span style="display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 900; color: #23603F">{ic("check", 18, 3)}One thing you did well</span>
<span style="font-size: 15px; line-height: 21px; font-weight: 700">Kind and clear. You kept your value, and gave another choice.</span>
<span style="display: flex; align-items: center; gap: 8px; margin-top: 2px; font-size: 16px; font-weight: 900; color: {CORAL_TXT}">{ic("mic", 18)}One thing to try</span>
<span style="font-size: 15px; line-height: 21px; font-weight: 700">Say it out loud now, with a smile.</span></div>''',
    bottom([secondary("L32Hold.dc.html", "Say it", "mic"), primary("L33Purses.dc.html", "Next", "arrow")]))

# 12. 3.3 Two purses ----------------------------------------------------------------------------------------------------
def purse(name, icn, amt, lines_, bg, c):
    li = "".join(f'<span style="font-size: 13px; line-height: 18px; font-weight: 700; color: {INK}">{l}</span>' for l in lines_)
    return (f'<div style="flex: 1; display: flex; flex-direction: column; gap: 6px; padding: 14px 12px; border-radius: 24px; background: {bg}">'
            f'<div style="display: flex; align-items: center; gap: 8px">{dot(icn, "#FFFFFF", c, 36, 18)}<span style="font-size: 15px; line-height: 19px; font-weight: 900; color: {c}">{name}</span></div>'
            f'<span style="font-size: 26px; font-weight: 900; color: {c}">{amt}</span>{li}</div>')


add("L33Purses.dc.html", "Lesson 3.3: two purses", f'''
{topbar("M3Lessons.dc.html", "Lesson 3.3", 1)}
{title("Two purses", "Keep business money and home money apart.", 24)}
<div style="display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 20px; background: #FFFFFF; {SHADOW}">{jar(36)}<span style="flex: 1; font-size: 15px; line-height: 20px; font-weight: 800">Mariam sold 20 jars: <b style="color: {CORAL}">RM240</b>. Tap to split it.</span></div>
<div style="display: flex; gap: 10px">
{purse("Business purse", "shop", "RM170", ["RM120 next batch", "RM50 " + W("profit") + " for later"], "#F7F1FA", PLUM)}
{purse("Home purse", "home", "RM70", ["Her pay each week.", "The same amount every week."], "#F2FAF5", GREEN_TXT)}
</div>
{feedback("Pay yourself the same amount", "Don't take more in a good week. Leave it for the next batch.", "try")}''',
    bottom([primary("L33Week.dc.html", "Next", "arrow")]))

# 13. 3.3 Good week, bad week ----------------------------------------------------------------------------------------------
def opt(t, on):
    return (f'<div style="display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 14px; background: #FFFFFF; {"outline: 2.5px solid " + ACCENT + ";" if on else ""} font-size: 14px; line-height: 18px; font-weight: 800">'
            f'{tick("", on)[0]}<span style="flex: 1">{t}</span></div>')


add("L33Week.dc.html", "Lesson 3.3: good week, bad week", f'''
{topbar("L33Purses.dc.html", "Lesson 3.3", 1)}
{title("Good week, bad week", "Tap what you will do.", 24)}
<div style="display: flex; gap: 10px">
<div style="flex: 1; display: flex; flex-direction: column; gap: 8px; padding: 12px 10px; border-radius: 24px; background: #FFF6E0">
<span style="display: flex; align-items: center; gap: 6px; font-size: 16px; font-weight: 900; color: #7A5600">{ic("sun", 20)}Good week</span>
{opt("Save first, then spend", True)}{opt("Buy jars in bulk", False)}{opt("Keep extra in the business purse", True)}</div>
<div style="flex: 1; display: flex; flex-direction: column; gap: 8px; padding: 12px 10px; border-radius: 24px; background: #EEF0FA">
<span style="display: flex; align-items: center; gap: 6px; font-size: 16px; font-weight: 900; color: #3F4C8A">{ic("rain", 20)}Bad week</span>
{opt("Use my small jar", True)}{opt("Make a smaller batch", True)}{opt("Ask customers to pre-order", False)}{opt("Talk to CSB", False)}</div>
</div>
{note("warn", f"Not a {W('loan shark')}. We learn why in lesson 3.4.")}''', bottom([primary("L33Jar.dc.html", "Next", "arrow")]))

# 14. 3.3 Name and start my jar ----------------------------------------------------------------------------------------------
names = [("rain", "Hard weeks", True), ("school", "School things", False), ("moon", "Eid", False), ("shop", "My business", False)]
nm = "".join(f'<button style="height: 76px; border-radius: 20px; border: none; background: {"#FFF4F0" if on else "#FFFFFF"}; color: {INK}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 14px; font-weight: 800; {"outline: 3px solid " + ACCENT + ";" if on else ""} {SHADOW}"><span style="color: {PLUM}">{ic(i, 24)}</span>{t}</button>' for i, t, on in names)
goals = "".join(pill(t, t == "RM1 a day", None) for t in ["Any amount", "RM1 a day", "RM5 a week"])
add("L33Jar.dc.html", "Lesson 3.3: my small jar", f'''
{topbar("L33Week.dc.html", "Lesson 3.3", 2)}
{title("Name your jar", "A name helps money stay in the jar.", 24)}
<div style="display: flex; align-items: center; gap: 14px; padding: 12px 16px; border-radius: 24px; background: #FFFFFF; {SHADOW}">
<svg width="64" height="76" viewBox="0 0 64 76" aria-hidden="true"><rect x="14" y="4" width="36" height="10" rx="3" fill="{PLUM}"></rect><rect x="8" y="14" width="48" height="58" rx="12" fill="#EAF6EF" stroke="{GREEN}" stroke-width="3"></rect><circle cx="24" cy="58" r="6" fill="#E0B54A"></circle><circle cx="38" cy="60" r="6" fill="#E0B54A"></circle><circle cx="31" cy="49" r="6" fill="#E0B54A"></circle></svg>
<span style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 13px; font-weight: 800; color: {MUTED}">My jar</span><span style="font-size: 22px; font-weight: 900; color: {PLUM}">For hard weeks</span></span></div>
<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px">{nm}</div>
<span style="font-size: 16px; font-weight: 900; color: {PLUM}">How much?</span>
<div style="display: flex; gap: 8px">{goals}</div>
<span style="font-size: 14px; font-weight: 700; color: {MUTED}">Any amount counts. Even 50 sen.</span>''',
    bottom([primary("HomeJar.dc.html", "Start my jar", "check")]))

# 15. Home: small jar challenge -------------------------------------------------------------------------------------------------
days = ["M", "T", "W", "T", "F", "S", "S"]
wk = [[1, 1, 0, 1, 1, 0, 1], [1, 0, 1, 2, 3, 3, 3], [3] * 7, [3] * 7]


def daycell(state, d):
    if state == 1:
        return f'<span style="height: 36px; border-radius: 10px; background: {GREEN}; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic("check", 18, 3)}</span>'
    if state == 2:
        return f'<span style="height: 36px; border-radius: 10px; background: #FFFFFF; border: 2.5px solid {ACCENT}; box-sizing: border-box; color: {CORAL_TXT}; display: flex; align-items: center; justify-content: center">{ic("plus", 16, 3)}</span>'
    return f'<span style="height: 36px; border-radius: 10px; background: {ROSE}"></span>'


grid = ""
for w_i, w in enumerate(wk[:2]):
    grid += f'<span style="font-size: 12px; font-weight: 900; color: {MUTED}; align-self: center">W{w_i + 1}</span>' + "".join(daycell(s_, d) for s_, d in zip(w, days))
add("HomeJar.dc.html", "Home: small jar challenge", f'''
{topbar(None, "Home")}
{title("This week", None, 24)}
<div style="display: flex; flex-direction: column; gap: 12px; padding: 16px; border-radius: 28px; background: #FFFFFF; {SHADOW}">
<div style="display: flex; align-items: center; gap: 12px">{dot("jarS", GREEN_BG, GREEN_TXT, 48, 24)}
<span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 13px; font-weight: 800; color: {MUTED}">Small jar challenge · week 2 of 4</span><span style="font-size: 19px; font-weight: 900; color: {PLUM}">For hard weeks</span></span></div>
<div style="display: grid; grid-template-columns: 26px repeat(7, minmax(0, 1fr)); gap: 5px">
<span></span>{"".join(f'<span style="text-align: center; font-size: 12px; font-weight: 900; color: {MUTED}">{d}</span>' for d in days)}{grid}</div>
<span style="font-size: 15px; font-weight: 800; color: {GREEN_TXT}">8 days saved. Every tick counts.</span>
<div style="display: flex; flex-direction: column; gap: 8px; padding: 12px; border-radius: 20px; background: {ROSE}">
<span style="font-size: 15px; font-weight: 900">Did you save today?</span>
<div style="display: flex; gap: 8px"><a href="#" style="flex: 1; height: 48px; border-radius: 999px; background: {GREEN}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; gap: 6px; text-decoration: none; font-size: 16px; font-weight: 900">{ic("check", 18, 3)}Yes, I saved</a>
<button style="height: 48px; padding: 0 14px; border-radius: 999px; border: none; background: #FFFFFF; color: {PLUM}; display: flex; align-items: center; gap: 6px; font-size: 15px; font-weight: 800">{ic("plus", 16)}Add amount</button></div>
<span style="font-size: 13px; font-weight: 700; color: {MUTED}">Amount is optional and private.</span></div>
</div>''', h=844)

# 16. 3.4 Practice wallet ---------------------------------------------------------------------------------------------------------
PRACT = f'<div style="position: absolute; left: 0; right: 0; top: 0; height: 8px; background: repeating-linear-gradient(45deg, #E0B54A 0 10px, #FFF1C2 10px 20px)"></div>' + BLOB
tasks = [("Pay in a shop", True), ("Send RM5 to a friend", False), ("Get paid by a customer", False), ("See the receipt", False)]
tk = "".join(f'<div style="display: flex; align-items: center; gap: 10px; padding: 6px 0">{tick(t, on)[0]}<span style="font-size: 15px; font-weight: 800; {"color: " + MUTED + ";" if on else ""}">{t}</span></div>' for t, on in tasks)
acts = [("qr", "Scan to pay"), ("send", "Send"), ("receipt", "History")]
ac = "".join(f'<button style="flex: 1; height: 76px; border-radius: 20px; border: none; background: #FFFFFF; color: {PLUM}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 14px; font-weight: 800; {"outline: 3px solid " + ACCENT + ";" if i == "send" else ""} {SHADOW}">{ic(i, 26)}{t}</button>' for i, t in acts)
add("L34Wallet.dc.html", "Lesson 3.4: practice wallet", f'''
{topbar("M3Lessons.dc.html", "Lesson 3.4", 1)}
<div style="display: flex; align-items: center; gap: 8px; align-self: flex-start; height: 32px; padding: 0 12px; border-radius: 999px; background: {YEL_BG}; color: {YEL_TXT}; font-size: 14px; font-weight: 900">{ic("wallet", 16)}PRACTICE · pretend money</div>
<div style="display: flex; flex-direction: column; gap: 4px; padding: 18px; border-radius: 28px; background: {PLUM}; color: #FFFFFF; box-shadow: 0 8px 18px rgba(91,42,110,0.25)">
<span style="font-size: 14px; font-weight: 800; color: #EBD9F0">My practice {W("e-wallet")} · {W("balance")}</span><span style="font-size: 38px; line-height: 44px; font-weight: 900">RM42.00</span></div>
<div style="display: flex; gap: 8px">{ac}</div>
<div style="display: flex; flex-direction: column; padding: 10px 14px; border-radius: 22px; background: #FFFFFF; {SHADOW}"><span style="font-size: 15px; font-weight: 900; color: {PLUM}; padding-bottom: 2px">Your tasks · 1 of 4</span>{tk}</div>''',
    bottom([primary("L34Send.dc.html", "Send RM5", "send")]), extra=PRACT)

# 17. 3.4 Check the name before sending ------------------------------------------------------------------------------------------
add("L34Send.dc.html", "Lesson 3.4: check before you send", f'''
{topbar("L34Wallet.dc.html", "Lesson 3.4", 1)}
<div style="display: flex; align-items: center; gap: 8px; align-self: flex-start; height: 32px; padding: 0 12px; border-radius: 999px; background: {YEL_BG}; color: {YEL_TXT}; font-size: 14px; font-weight: 900">{ic("wallet", 16)}PRACTICE · pretend money</div>
{title("Check before you send", None, 24)}
<div style="display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 18px; border-radius: 28px; background: #FFFFFF; {SHADOW}">
<span style="font-size: 14px; font-weight: 800; color: {MUTED}">Send to</span>
<span style="width: 60px; height: 60px; border-radius: 50%; background: #E7DDF4; color: {PLUM}; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: 900">N</span>
<span style="font-size: 22px; font-weight: 900; color: {PLUM}">Nadia</span><span style="font-size: 15px; font-weight: 700; color: {MUTED}">Practice friend</span>
<span style="font-size: 36px; font-weight: 900; color: {INK}">RM5.00</span></div>
<div style="display: flex; flex-direction: column; gap: 8px">
<div style="display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 800">{tick("", True)[0]}Is the name right?</div>
<div style="display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 800">{tick("", True)[0]}Is the amount right?</div></div>
{note("lock", f"This is practice. Never tell anyone your real {W('PIN')}.")}''',
    bottom([primary("L34Loan.dc.html", "Send", "send")]), extra=PRACT)

# 18. 3.4 Borrowing game: Aisha's hard week -----------------------------------------------------------------------------------------
add("L34Loan.dc.html", "Lesson 3.4: Aisha's hard week", f'''
{topbar("L34Send.dc.html", "Lesson 3.4", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{label("AISHA'S HARD WEEK")}<span style="font-size: 14px; font-weight: 800; color: {MUTED}">Story game</span></div>
<div style="display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 24px; background: #EEF0FA">{dot("rain", "#FFFFFF", "#3F4C8A", 48, 24)}
<span style="flex: 1; font-size: 17px; line-height: 23px; font-weight: 800">Aisha needs <b>RM200</b> for rent this week. What can she do?</span></div>
<div style="display: flex; flex-direction: column; gap: 8px">
{choice("phone", "Answer a WhatsApp loan ad", "“Easy money! No documents!”", tone="sel")}
{choice("jarS", "Use her small jar", "And make a smaller batch")}
{choice("users", "Ask family or a friend", "Agree the day to pay back")}
{choice("help", "Ask CSB for help")}
</div>
{feedback("Careful! This is a loan shark (Ah Long).", f"Soon she owes much more than RM200. They ask for her UNHCR card and family photos, and send scary messages. A {W('loan shark')} is against the law.", "warn")}''',
    bottom([primary("L34Signs.dc.html", "Try another choice", "arrow")]))

# 19. 3.4 Loan shark warning signs ---------------------------------------------------------------------------------------------------
signs = [("clock", "“No documents. Approved in 5 minutes.”"), ("chat", "Offers by WhatsApp, SMS or stickers"), ("lock", "They want your card or family photos"),
         ("coins", "A fee before you get the loan"), ("warn", "You owe much more than you borrowed"), ("x", "Threats if you pay late")]
sg = "".join(f'<div style="display: flex; align-items: center; gap: 10px; padding: 7px 0; border-bottom: 1.5px solid {ROSE}">{dot(i, CORAL_BG, CORAL_TXT, 34, 17)}<span style="flex: 1; font-size: 15px; line-height: 20px; font-weight: 800">{t}</span></div>' for i, t in signs)
add("L34Signs.dc.html", "Lesson 3.4: loan shark signs", f'''
{topbar("L34Loan.dc.html", "Lesson 3.4", 1)}
{title(f"Is it a {W('loan shark')}?", "Look for these signs.", 24)}
<div style="display: flex; flex-direction: column; padding: 4px 14px 6px; border-radius: 22px; background: #FFFFFF; {SHADOW}">{sg}</div>
<div style="display: flex; gap: 8px">
<div style="flex: 1; display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 20px; background: {PLUM}; color: #FFFFFF">{ic("phone", 22)}<span style="display: flex; flex-direction: column"><b style="font-size: 18px">999</b><span style="font-size: 12px; font-weight: 700; color: #EBD9F0">If you are in danger</span></span></div>
<div style="flex: 1; display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 20px; background: #FFFFFF; color: {PLUM}; {SHADOW}">{ic("shield", 22)}<span style="display: flex; flex-direction: column"><b style="font-size: 18px">997</b><span style="font-size: 12px; font-weight: 700; color: {MUTED}">For scams</span></span></div>
</div>''', bottom([primary("L34Real.dc.html", "Next", "arrow")]))

# 20. 3.4 Do it for real: Touch 'n Go ----------------------------------------------------------------------------------------------------
rules = [("check", "Free to sign up. For UNHCR card or UC letter holders, age 12+."), ("users", "Use your own phone number, email and UNHCR card."),
         ("lock", "Never share your PIN, TAC or OTP. Not even with Touch 'n Go.")]
rl = "".join(f'<div style="display: flex; align-items: center; gap: 10px">{dot(i, YEL_BG, "#7A5600", 32, 16)}<span style="font-size: 14px; line-height: 19px; font-weight: 800">{t}</span></div>' for i, t in rules)


def linkrow(icn, t, d, primary_row=False):
    return (f'<a href="#" style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 20px; background: {PLUM if primary_row else "#FFFFFF"}; '
            f'color: {"#FFFFFF" if primary_row else INK}; text-decoration: none; {"box-shadow: 0 8px 18px rgba(91,42,110,0.25)" if primary_row else SHADOW}">'
            f'{dot(icn, "#FFFFFF" if primary_row else "#E7DDF4", PLUM, 40, 20)}<span style="flex: 1; display: flex; flex-direction: column; gap: 1px">'
            f'<span style="font-size: 16px; font-weight: 900">{t}</span><span style="font-size: 13px; font-weight: 700; color: {"#EBD9F0" if primary_row else MUTED}">{d}</span></span>{ic("link", 18)}</a>')


add("L34Real.dc.html", "Lesson 3.4: do it for real", f'''
{topbar("L34Signs.dc.html", "Lesson 3.4", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{label("DO IT FOR REAL")}<span style="font-size: 14px; font-weight: 800; color: {MUTED}">Optional · Uses data</span></div>
{title("Touch 'n Go eWallet", None, 24)}
{card(rl, "background: #FFFBEB; gap: 10px")}
{linkrow("phone", "Get the app", "Opens Google Play", True)}
{linkrow("book", "UNHCR guide", "Official steps for refugees")}
{linkrow("book", "Touch 'n Go guide", "Official handbook")}''',
    bottom([primary("Badge.dc.html", "Finish lesson", "check")]))

os.makedirs(OUT, exist_ok=True)
for f, src in S.items():
    open(os.path.join(OUT, f), "w").write(src)
print("\n".join(f"{f} {len(s)}" for f, s in S.items()))
