"""Module 4 (My first sales) screens for approval, 22 December 2026.

Same building blocks as proto_screens.py. Usage: python3 proto_screens_m2.py <out dir>
Content comes from curriculum.md section 6.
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



P.update({
    "video": '<rect x="3" y="6" width="13" height="12" rx="2"></rect><path d="M16 10l5-3v10l-5-3z"></path>',
    "flag": '<path d="M5 21V4M5 4h11l-2 4 2 4H5"></path>',
    "rocket": '<path d="M12 15l-3-3c1-5 4-8 9-9-1 5-4 8-9 9"></path><path d="M9 12l-4 1 2-4 3-1M12 15l-1 4 4-2 1-3"></path>',
    "award": '<circle cx="12" cy="9" r="6"></circle><path d="M8.5 14L7 21l5-3 5 3-1.5-7"></path>',
    "trend": '<path d="M3 17l6-6 4 4 8-8"></path><path d="M15 7h6v6"></path>',
    "pause": P["pause"],
    "eye_off": '<path d="M3 3l18 18"></path><path d="M10.6 6.1A10 10 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-3.2 3.9M6.6 6.6C3.8 8.4 2 12 2 12s3.5 6 10 6c1.6 0 3-.4 4.3-.9"></path>',
})


def mtitle(t):
    return f'<span style="font-size: 16px; font-weight: 900; color: {PLUM}">{t}</span>'


def toggle(on=True):
    return (f'<span style="width: 52px; height: 32px; flex-shrink: 0; border-radius: 999px; background: {GREEN if on else "#D9C3E0"}; position: relative">'
            f'<span style="position: absolute; top: 3px; {"right" if on else "left"}: 3px; width: 26px; height: 26px; border-radius: 50%; background: #FFFFFF"></span></span>')


# 1. Module 4 page -----------------------------------------------------------------------------
lessons = [("flag", "4.1", "Plan a small test", "About 15 min"), ("list", "4.2", "Take orders without stress", "About 14 min"),
           ("rocket", "", "My launch", "You choose: 2 weeks"), ("trend", "4.3", "Look back and improve", "About 14 min"),
           ("star", "4.4", "What's next for me?", "About 12 min")]
bub = ""
for i, (icn, n, name, mins) in enumerate(lessons):
    lab = f"Lesson {n}" if n else "Real selling"
    if i == 0:
        bub += (f'<a href="L41Ready.dc.html" style="display: flex; align-items: center; gap: 12px; padding: 12px 12px 12px 14px; border-radius: 26px; background: {PLUM}; color: #FFFFFF; text-decoration: none; box-shadow: 0 8px 18px rgba(91,42,110,0.25)">'
                f'<span style="width: 48px; height: 48px; flex-shrink: 0; border-radius: 50%; background: rgba(255,255,255,0.18); display: flex; align-items: center; justify-content: center">{ic(icn, 24)}</span>'
                f'<span style="flex: 1; display: flex; flex-direction: column; gap: 1px"><span style="font-size: 13px; font-weight: 800; color: #FFC9BC">{lab}</span>'
                f'<span style="font-size: 18px; line-height: 23px; font-weight: 900">{name}</span><span style="font-size: 13px; font-weight: 700; color: #EBD9F0">{mins}</span></span>'
                f'<span style="height: 44px; padding: 0 14px; border-radius: 999px; background: #FFFFFF; color: {CORAL}; display: flex; align-items: center; gap: 4px; font-size: 15px; font-weight: 900">{ic("play", 16)}Start</span></a>')
    else:
        launch = not n
        bub += (f'<div style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 26px; background: {"#FFF6E0" if launch else "#FFFFFF"}; color: {MUTED}; {"border: 2px dashed #E0B54A;" if launch else SHADOW}">'
                f'<span style="width: 48px; height: 48px; flex-shrink: 0; border-radius: 50%; background: {"#FFFFFF" if launch else ROSE}; display: flex; align-items: center; justify-content: center">{ic(icn, 22)}</span>'
                f'<span style="flex: 1; display: flex; flex-direction: column; gap: 1px"><span style="font-size: 13px; font-weight: 800">{lab}</span>'
                f'<span style="font-size: 17px; line-height: 22px; font-weight: 900; color: {INK}">{name}</span><span style="font-size: 13px; font-weight: 700">{mins}</span></span>{ic("lock", 20)}</div>')
add("M4Lessons.dc.html", "Module 4 lessons", f'''
{topbar(None, "Module 4")}
<div style="display: flex; flex-direction: column; gap: 6px">
<h1 style="margin: 0; font-size: 30px; line-height: 36px; font-weight: 900; color: {PLUM}">My first sales</h1>
<p style="margin: 0; font-size: 16px; line-height: 22px; font-weight: 700; color: {MUTED}">Plan a small test. Sell. Learn. Try again.</p>
</div>
<div style="display: flex; flex-direction: column; gap: 10px">{bub}</div>''')

# 2. 4.1 Ready? --------------------------------------------------------------------------------
add("L41Ready.dc.html", "Lesson 4.1: where are you now?", f'''
{topbar("M4Lessons.dc.html", "Lesson 4.1", 1)}
{title("Where are you now?", "Every choice is OK. You can change it later.", 24)}
<div style="display: flex; flex-direction: column; gap: 10px">
{choice("rocket", "I want to start selling", "Plan, then sell for real.")}
{choice("book", "I'm learning for now", "Practise with Mariam's Sambal. No real selling.", sel=True)}
{choice("scissors", "I want to offer a service", "Sewing repairs, henna, cooking for events.")}
</div>
{feedback("That's OK!", "Learning about business is a great first step. When you have an idea, or want to start for real, you can do this module again, or any module.")}''',
    bottom([primary("L41Small.dc.html", "Next", "arrow")]))

# 3. 4.1 Start small ------------------------------------------------------------------------------
ss = [("flag", f"{W('Test')} first", "Make 10 jars, not 50. Sell them first. Then you know what people like."),
      ("users", "Sell to people you trust", "Neighbours, friends, your CSB group. They pay, and they tell you the truth."),
      ("star", f"A small {W('goal')}", "“Sell 10 jars in 2 weeks” is better than “sell 100”.")]
sr = "".join(f'<div style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 22px; background: #FFFFFF; {SHADOW}">{dot(i, CORAL_BG, CORAL_TXT, 46, 23)}'
             f'<span style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 17px; font-weight: 900">{t}</span><span style="font-size: 14px; line-height: 19px; font-weight: 700; color: {MUTED}">{d}</span></span>'
             f'<span style="color: {CORAL_TXT}">{ic("speaker", 18)}</span></div>' for i, t, d in ss)
add("L41Small.dc.html", "Lesson 4.1: start small", f'''
{topbar("L41Ready.dc.html", "Lesson 4.1", 1)}
{watched("Mariam's first 2 weeks · 2 min")}
{title("Start small", None, 24)}
<div style="display: flex; flex-direction: column; gap: 10px">{sr}</div>''', bottom([primary("L41Product.dc.html", "Next", "arrow")]))

# 4. 4.1 Product card ----------------------------------------------------------------------------------
chips = [("Fresh", True), ("Homemade", True), ("Halal ingredients", True), ("Not too spicy", False), ("Made to order", False), ("Easy gift", False), ("Good price", False), ("Other", False)]
ch = "".join(f'<span style="height: 40px; padding: 0 12px; border-radius: 999px; background: {PLUM if on else "#FFFFFF"}; color: {"#FFFFFF" if on else PLUM}; display: inline-flex; align-items: center; gap: 4px; font-size: 14px; font-weight: 800; {SHADOW}">{ic("check", 14, 3) if on else ""}{t}</span>' for t, on in chips)
add("L41Product.dc.html", "Lesson 4.1: my product card", f'''
{topbar("L41Small.dc.html", "Lesson 4.1", 1)}
{title("My product card", "What makes it special? Pick up to 3.", 24)}
<div style="display: flex; gap: 12px; padding: 14px; border-radius: 26px; background: #FFFFFF; box-shadow: 0 8px 20px rgba(91,42,110,0.14)">
<div style="width: 96px; height: 112px; flex-shrink: 0; border-radius: 18px; background: #FBF7F2; display: flex; align-items: center; justify-content: center">{jar(64)}</div>
<div style="flex: 1; display: flex; flex-direction: column; gap: 6px">
<span style="font-size: 19px; font-weight: 900; color: {PLUM}">Mariam's Sambal</span>
<span style="font-size: 14px; line-height: 19px; font-weight: 700">My sambal is fresh and homemade, with halal ingredients.</span>
<span style="font-size: 22px; font-weight: 900; color: {CORAL}">RM12</span></div></div>
<div style="display: flex; flex-wrap: wrap; gap: 8px">{ch}</div>
<span style="font-size: 14px; font-weight: 700; color: {MUTED}">Only about your product. Your price comes from lesson 3.2.</span>''',
    bottom([primary("L41Customers.dc.html", "Save card", "check")]))

# 4b. 4.1 Product card: her own (selling or service) ------------------------------------------------
own = (f'<span style="height: 40px; padding: 0 8px 0 14px; border-radius: 999px; background: {PLUM}; color: #FFFFFF; display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 800">Strong stitching'
       f'<span aria-label="Remove" style="width: 28px; height: 28px; border-radius: 50%; background: rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center">{ic("x", 14, 3)}</span></span>')
add("L41ProductOwn.dc.html", "Lesson 4.1: my product card (her own)", f'''
{topbar("L41Small.dc.html", "Lesson 4.1", 1)}
{title("My product card", "What makes yours special? Add at least 2.", 24)}
<div style="display: flex; gap: 12px; padding: 14px; border-radius: 26px; background: #FFFFFF; box-shadow: 0 8px 20px rgba(91,42,110,0.14)">
<div style="width: 96px; height: 112px; flex-shrink: 0; border-radius: 18px; background: #E7DDF4; color: {PLUM}; display: flex; align-items: center; justify-content: center">{ic("scissors", 40)}</div>
<div style="flex: 1; display: flex; flex-direction: column; gap: 6px">
<span style="font-size: 19px; font-weight: 900; color: {PLUM}">Amina's Sewing</span>
<span style="font-size: 14px; line-height: 19px; font-weight: 700">Sewing repairs: strong stitching and ...</span>
<span style="font-size: 22px; font-weight: 900; color: {CORAL}">RM8</span></div></div>
<div style="display: flex; flex-wrap: wrap; gap: 8px">{own}
<button style="height: 40px; padding: 0 14px; border-radius: 999px; border: 2.5px dashed #C9A9D6; background: transparent; color: {PLUM}; display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 800">{ic("plus", 16, 3)}Add</button></div>
<div style="display: flex; align-items: center; gap: 8px; height: 50px; box-sizing: border-box; padding: 0 8px 0 14px; border-radius: 16px; border: 2.5px solid {ACCENT}; background: #FFFFFF">
<input aria-label="What makes it special" value="Same-day rep" style="flex: 1; min-width: 0; border: none; font-size: 16px; font-weight: 800; color: {INK}">
<span style="height: 36px; padding: 0 12px; border-radius: 999px; background: {PLUM}; color: #FFFFFF; display: flex; align-items: center; font-size: 14px; font-weight: 900">Add</span></div>
{tip("You can use the microphone on your phone's keyboard to speak instead of typing.")}
<span style="font-size: 14px; font-weight: 800; color: {CORAL_TXT}">1 of 2 added. Add 1 more to go on.</span>''',
    bottom([f'<span style="flex: 1; height: 56px; border-radius: 999px; background: #D9C3E0; color: #FFFFFF; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 18px; font-weight: 900">Save card{ic("check", 22, 2.6)}</span>']))

# 5. 4.1 First customers -----------------------------------------------------------------------------------
def cust(nick, tag, icn):
    return (f'<div style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 20px; background: #FFFFFF; {SHADOW}">'
            f'<span style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 50%; background: #E7DDF4; color: {PLUM}; display: flex; align-items: center; justify-content: center; font-size: 17px; font-weight: 900">{nick[0]}</span>'
            f'<span style="flex: 1; font-size: 16px; font-weight: 900">{nick}</span>'
            f'<span style="height: 30px; padding: 0 10px; border-radius: 999px; background: {ROSE}; color: {MUTED}; display: flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 800">{ic(icn, 14)}{tag}</span></div>')


add("L41Customers.dc.html", "Lesson 4.1: my first customers", f'''
{topbar("L41Product.dc.html", "Lesson 4.1", 1)}
{title("My first customers", "Who could you ask first? Pick 3 to 5.", 24)}
<div style="display: flex; flex-direction: column; gap: 8px">
{cust("Kak Siti", "Neighbour", "home")}{cust("Amina", "CSB group", "users")}{cust("Lina", "School mums", "school")}
<button style="height: 52px; border-radius: 20px; border: 2.5px dashed #C9A9D6; background: transparent; color: {PLUM}; display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 16px; font-weight: 800">{ic("plus", 18)}Add someone</button></div>
{private_note("Nicknames only. No phone numbers. Your chats stay in WhatsApp.")}
{tip("You don't need to ask them yet. Just think who.")}''', bottom([primary("L41Plan.dc.html", "Next", "arrow")]))

# 6. 4.1 Plan card ----------------------------------------------------------------------------------------
def prow(icn, lbl, val, src):
    return (f'<div style="display: flex; align-items: center; gap: 10px; padding: 8px 0; border-bottom: 1.5px solid {ROSE}">{dot(icn, "#E7DDF4", PLUM, 34, 17)}'
            f'<span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 12px; font-weight: 800; color: {MUTED}">{lbl} · from {src}</span><span style="font-size: 15px; font-weight: 900">{val}</span></span>'
            f'<span style="color: {MUTED}">{ic("pencil", 16)}</span></div>')


add("L41Plan.dc.html", "Lesson 4.1: my plan card", f'''
{topbar("L41Customers.dc.html", "Lesson 4.1", 1)}
{title("My plan card", "We filled it in from your lessons. Check it.", 24)}
<div style="display: flex; flex-direction: column; padding: 6px 14px 10px; border-radius: 24px; background: #FFFFFF; {SHADOW}">
{prow("pot", "What I sell", "Fresh sambal in small jars", "1.2")}
{prow("users", "Who buys", "Neighbours, CSB group, school mums", "4.1")}
{prow("tag", "Price and cost", "RM12 · cost RM7.50", "3.2")}
{prow("chat", "How they hear", "WhatsApp Status and groups", "2.4")}
<div style="display: flex; gap: 8px; padding-top: 10px">
<div style="flex: 1; padding: 10px 12px; border-radius: 16px; background: {CORAL_BG}"><span style="font-size: 12px; font-weight: 800; color: {CORAL_TXT}">My {W("goal")}</span><br><b style="font-size: 18px; color: {INK}">Sell 10 jars</b></div>
<div style="flex: 1; padding: 10px 12px; border-radius: 16px; background: {ROSE}"><span style="font-size: 12px; font-weight: 800; color: {MUTED}">First {W("batch")}</span><br><b style="font-size: 18px; color: {INK}">Make 10</b></div></div>
</div>''', bottom([primary("L41Length.dc.html", "Looks good", "check")]))

# 7. 4.1 Launch length slider -------------------------------------------------------------------------------
stops = ["1", "2", "3", "4", "5", "6", "My own"]
ticks = "".join(f'<span style="display: flex; flex-direction: column; align-items: center; gap: 6px; width: {44 if s_ == "My own" else 30}px"><span style="width: 4px; height: 12px; border-radius: 2px; background: {PLUM if s_ in ("1", "2") else "#D9C3E0"}"></span><span style="font-size: {12 if s_ == "My own" else 15}px; font-weight: 900; color: {PLUM if s_ == "2" else MUTED}; white-space: nowrap">{s_}</span></span>' for s_ in stops)
add("L41Length.dc.html", "Lesson 4.1: how long is my launch?", f'''
{topbar("L41Plan.dc.html", "Lesson 4.1", 1)}
{title("How long is my launch?", "How many weeks to sell your first batch?", 24)}
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 22px 16px 18px; border-radius: 28px; background: #FFFFFF; {SHADOW}">
<span style="font-size: 52px; line-height: 56px; font-weight: 900; color: {CORAL}">2</span><span style="font-size: 18px; font-weight: 900; color: {PLUM}">weeks</span>
<div style="position: relative; width: 100%; height: 40px; margin-top: 10px; display: flex; align-items: center">
<div style="position: absolute; left: 12px; right: 18px; height: 10px; border-radius: 999px; background: #E8D3DE"></div>
<div style="position: absolute; left: 12px; width: 16%; height: 10px; border-radius: 999px; background: {PLUM}"></div>
<span style="position: absolute; left: calc(12px + 16% - 18px); width: 36px; height: 36px; border-radius: 50%; background: {PLUM}; border: 4px solid #FFFFFF; box-sizing: border-box; box-shadow: 0 4px 10px rgba(91,42,110,0.3)"></span></div>
<div style="width: 100%; display: flex; justify-content: space-between">{ticks}</div>
</div>
{card(f'<div style="display: flex; align-items: center; gap: 10px">{dot("calendar", GREEN_BG, GREEN_TXT, 40, 20)}<span style="flex: 1; font-size: 15px; line-height: 21px; font-weight: 800">About <b>1 small task a day</b>, 5 minutes. Ends on Sunday 4 January.</span></div>')}
<span style="font-size: 14px; font-weight: 700; color: {MUTED}; text-align: center">You can change this later.</span>''',
    bottom([primary("L41Advert.dc.html", "Next", "arrow")]))

# 8. 4.1 My own length (sheet open) --------------------------------------------------------------------------
sheet = f'''<div style="position: absolute; inset: 0; background: rgba(58,31,71,0.45)"></div>
<div role="dialog" aria-label="My own time" style="position: absolute; left: 0; right: 0; bottom: 0; padding: 20px 20px 30px; border-radius: 32px 32px 0 0; background: #FFFFFF; display: flex; flex-direction: column; gap: 16px">
<div style="align-self: center; width: 44px; height: 5px; border-radius: 999px; background: #E3CDE9"></div>
<span style="font-size: 22px; font-weight: 900; color: {PLUM}">My own time</span>
<div style="display: flex; gap: 8px">{pill("Days", False)}{pill("Weeks", True)}</div>
<div style="display: flex; align-items: center; justify-content: center; gap: 22px">
{round_btn("minus", "Less", None, ROSE, PLUM, 56)}<span style="display: flex; flex-direction: column; align-items: center"><span style="font-size: 48px; line-height: 52px; font-weight: 900; color: {CORAL}">8</span><span style="font-size: 16px; font-weight: 900; color: {PLUM}">weeks</span></span>{round_btn("plus", "More", None, ROSE, PLUM, 56)}</div>
<span style="font-size: 14px; font-weight: 700; color: {MUTED}; text-align: center">From 3 days to 12 weeks.</span>
<a href="L41Advert.dc.html" style="height: 56px; border-radius: 999px; background: {PLUM}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; gap: 8px; text-decoration: none; font-size: 18px; font-weight: 900">Use 8 weeks{ic("check", 20, 3)}</a></div>'''
add("L41Custom.dc.html", "Lesson 4.1: my own time (sheet open)", f'''
{topbar("L41Plan.dc.html", "Lesson 4.1", 1)}
{title("How long is my launch?", "How many weeks to sell your first batch?", 24)}''', sheet)

# 9. 4.1 Build my advert ---------------------------------------------------------------------------------------
blocks = [("Hello and a question", "Do you come home tired and want something tasty with your rice?"), ("What I sell", "I make fresh sambal at home every week."),
          ("Why it's special", "It's homemade, with halal ingredients."), ("Price", "One jar is RM12, or 3 for RM33."), ("How to order", "Message me on WhatsApp. Collect near the market.")]
bl = "".join(f'<div style="display: flex; gap: 10px; align-items: flex-start; padding: 10px 12px; border-radius: 18px; background: #FFFFFF; {SHADOW}">{numbadge(i + 1)}'
             f'<span style="flex: 1; display: flex; flex-direction: column; gap: 1px"><span style="font-size: 12px; font-weight: 900; letter-spacing: 0.04em; color: {CORAL_TXT}">{t.upper()}</span><span style="font-size: 15px; line-height: 20px; font-weight: 800">{d}</span></span>'
             f'<span style="color: {MUTED}">{ic("pencil", 16)}</span></div>' for i, (t, d) in enumerate(blocks))
add("L41Advert.dc.html", "Lesson 4.1: build my advert", f'''
{topbar("L41Length.dc.html", "Lesson 4.1", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{title(f"My {W('advert')}", None, 24)}<button style="height: 44px; padding: 0 12px; border-radius: 999px; border: none; background: {CORAL_BG}; color: {CORAL_TXT}; display: flex; align-items: center; gap: 4px; font-size: 14px; font-weight: 800">{ic("play", 14)}Hear Mariam's</button></div>
<span style="margin-top: -8px; font-size: 15px; font-weight: 700; color: {MUTED}">5 parts. Under 1 minute. Tap to change.</span>
<div style="display: flex; flex-direction: column; gap: 8px">{bl}</div>''', bottom([primary("L41Record.dc.html", "Record it", "arrow")]))

# 10. 4.1 Video or voice note -----------------------------------------------------------------------------------
add("L41Record.dc.html", "Lesson 4.1: video or voice note", f'''
{topbar("L41Advert.dc.html", "Lesson 4.1", 2)}
{title("How do you want to record it?", "Both are good. Pick what feels right.", 24)}
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">
<button style="display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 18px 10px; border-radius: 26px; border: none; background: #FFFFFF; color: {INK}; {SHADOW}">{dot("video", CORAL_BG, CORAL_TXT, 60, 30)}<span style="font-size: 18px; font-weight: 900">Video</span><span style="font-size: 13px; line-height: 18px; font-weight: 700; color: {MUTED}">If you're happy to film</span></button>
<button style="display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 18px 10px; border-radius: 26px; border: none; background: #FFF4F0; color: {INK}; outline: 3px solid {ACCENT}; {SHADOW}">{dot("mic", CORAL_BG, CORAL_TXT, 60, 30)}<span style="font-size: 18px; font-weight: 900">Voice note</span><span style="font-size: 13px; line-height: 18px; font-weight: 700; color: {MUTED}">Just your voice</span></button>
</div>
{note("hand", "Video tip: you don't have to show your face. Film your hands and your product.", ROSE, PLUM)}
<div style="display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 16px; border-radius: 26px; background: #FFFFFF; {SHADOW}">
<span style="font-size: 30px; font-weight: 900; color: {PLUM}">0:24</span>
<div style="display: flex; align-items: center; gap: 3px; height: 30px">{"".join(f'<span style="width: 4px; height: {h}px; border-radius: 2px; background: {CORAL if i < 14 else "#E3CDE9"}"></span>' for i, h in enumerate([8, 14, 22, 12, 26, 18, 10, 24, 16, 28, 12, 20, 14, 22, 10, 18, 26, 12, 16, 8, 20, 14]))}</div>
{round_btn("pause", "Pause", None, CORAL, "#FFFFFF", 64)}</div>
{private_note("Private until you share it.")}''',
    bottom([secondary("L42Board.dc.html", "Not now", None), primary("L42Board.dc.html", "Save", "check")]))

# 11. 4.2 Order board ------------------------------------------------------------------------------------------------
def order(nick, what, day, paid):
    return (f'<div style="display: flex; flex-direction: column; gap: 4px; padding: 8px; border-radius: 14px; background: #FFFFFF; {SHADOW}">'
            f'<span style="font-size: 14px; font-weight: 900">{nick}</span><span style="font-size: 12px; line-height: 16px; font-weight: 700; color: {MUTED}">{what}<br>{day}</span>'
            f'<span style="align-self: flex-start; height: 24px; padding: 0 8px; border-radius: 999px; background: {GREEN_BG if paid else YEL_BG}; color: {GREEN_TXT if paid else YEL_TXT}; display: flex; align-items: center; gap: 3px; font-size: 11px; font-weight: 900">{ic("check", 11, 3) if paid else ""}{"Paid" if paid else "Not paid"}</span></div>')


def col(name, c, bg, cards):
    return (f'<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; padding: 8px 6px 10px; border-radius: 18px; background: {bg}; min-height: 300px">'
            f'<span style="text-align: center; font-size: 14px; font-weight: 900; color: {c}">{name}</span>{"".join(cards)}</div>')


add("L42Board.dc.html", "Lesson 4.2: my order board", f'''
{topbar("M4Lessons.dc.html", "Lesson 4.2", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{title(f"My {W('order')} board", None, 24)}<span style="font-size: 14px; font-weight: 800; color: {MUTED}">Practice</span></div>
<span style="margin-top: -8px; font-size: 15px; font-weight: 700; color: {MUTED}">Drag a card when it moves on.</span>
<div style="display: flex; gap: 6px">
{col("New", PLUM, "#F7F1FA", [order("Kak Siti", "2 jars", "Sat 10am", False), order("Lina", "1 jar", "Sat 11am", False)])}
{col("Ready", "#7A5600", "#FFFBEB", [order("Amina", "3 jars", "Fri 5pm", True)])}
{col("Done", GREEN_TXT, "#F2FAF5", [order("Neighbour 3B", "1 jar", "Wed", True)])}
</div>
{note("wallet", "Paid means the money is really there. A screenshot is not payment.")}''',
    bottom([secondary("L42Board.dc.html", "Add order", "plus"), primary("L42Deposit.dc.html", "Next", "arrow")]))

# 12. 4.2 Deposit quiz -------------------------------------------------------------------------------------------------
add("L42Deposit.dc.html", "Lesson 4.2: big orders and deposits", f'''
{topbar("L42Board.dc.html", "Lesson 4.2", 1)}
{label("BIG ORDERS")}
<div style="display: flex; gap: 10px; align-items: flex-start">{dot("users", "#E7DDF4", PLUM, 40, 20)}
<div style="flex: 1; padding: 12px 14px; border-radius: 6px 22px 22px 22px; background: #FFFFFF; {SHADOW}"><span style="font-size: 13px; font-weight: 800; color: {MUTED}">New customer</span><br><span style="font-size: 18px; line-height: 24px; font-weight: 900">Can you make 20 jars for my wedding next week?</span></div></div>
<span style="font-size: 16px; font-weight: 900; color: {PLUM}">What do you do?</span>
<div style="display: flex; flex-direction: column; gap: 8px">
{choice("pot", "Start cooking now")}
{choice("coins", f"Ask for a {W('deposit')}: half first, RM120. Agree the day and place.", sel=True)}
{choice("x", "Say no")}
</div>
{feedback("Smart and safe!", "If they don't come, you haven't lost your ingredients. Agree everything on WhatsApp.")}''',
    bottom([primary("L42SayNo.dc.html", "Next", "arrow")]))

# 13. 4.2 Say no kindly -----------------------------------------------------------------------------------------------
phr = ["Sorry, I'm full this week. Can I make it for you next week?", "I need payment before I make it.", "I only meet at the market, in the daytime.",
       "Sorry, I can't deliver. Pickup is at the market.", "Let's talk only about the order, thank you."]
pr = "".join(f'<div style="display: flex; align-items: center; gap: 10px; padding: 10px 10px 10px 14px; border-radius: 18px; background: #FFFFFF; {SHADOW}"><span style="flex: 1; font-size: 15px; line-height: 20px; font-weight: 800">“{t}”</span>'
             f'<span style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 50%; background: {CORAL_BG}; color: {CORAL_TXT}; display: flex; align-items: center; justify-content: center">{ic("speaker", 16)}</span>'
             f'<span style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 50%; background: {ROSE}; color: {PLUM}; display: flex; align-items: center; justify-content: center">{ic("copy", 16)}</span></div>' for t in phr)
add("L42SayNo.dc.html", "Lesson 4.2: it's OK to say no", f'''
{topbar("L42Deposit.dc.html", "Lesson 4.2", 1)}
{title("It's OK to say no", "You choose how much you make. Your rest matters too.", 24)}
<div style="display: flex; flex-direction: column; gap: 8px">{pr}</div>''', bottom([primary("HomeLaunch.dc.html", "Start my launch", "rocket")]))

# 14. Home: launch card --------------------------------------------------------------------------------------------------
add("HomeLaunch.dc.html", "Home: my launch", f'''
{topbar(None, "Home")}
<div style="display: flex; flex-direction: column; gap: 12px; padding: 16px; border-radius: 28px; background: {PLUM}; color: #FFFFFF; box-shadow: 0 8px 18px rgba(91,42,110,0.25)">
<div style="display: flex; justify-content: space-between; align-items: center"><span style="font-size: 14px; font-weight: 800; color: #FFC9BC">MY LAUNCH · DAY 5 OF 14</span>{ic("rocket", 20)}</div>
<div style="display: flex; flex-direction: column; gap: 6px"><span style="font-size: 15px; font-weight: 800; color: #EBD9F0">My goal: sell 10 jars</span>
<div style="height: 12px; border-radius: 999px; background: rgba(255,255,255,0.2)"><div style="width: 40%; height: 12px; border-radius: 999px; background: {ACCENT}"></div></div>
<span style="font-size: 22px; font-weight: 900">4 of 10 sold</span></div></div>
<div style="display: flex; flex-direction: column; gap: 12px; padding: 16px; border-radius: 26px; background: #FFFFFF; {SHADOW}">
<span style="font-size: 13px; font-weight: 900; letter-spacing: 0.06em; color: {CORAL_TXT}">TODAY · 5 MIN</span>
<div style="display: flex; align-items: center; gap: 12px">{dot("chat", CORAL_BG, CORAL_TXT, 52, 26)}<span style="flex: 1; font-size: 18px; line-height: 24px; font-weight: 900">Ask one customer what they liked</span></div>
<span style="font-size: 14px; line-height: 19px; font-weight: 700; color: {MUTED}">“What did you like? What one thing would you change?” Record their answer.</span>
<div style="display: flex; gap: 8px"><a href="#" style="flex: 1; height: 50px; border-radius: 999px; background: {GREEN}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; gap: 6px; text-decoration: none; font-size: 16px; font-weight: 900">{ic("check", 18, 3)}Done</a>
{round_btn("mic", "Record", None, CORAL_BG, CORAL_TXT, 50)}</div></div>
<div style="display: flex; gap: 8px">
<a href="L42Board.dc.html" style="flex: 1; height: 56px; border-radius: 20px; background: #FFFFFF; color: {PLUM}; display: flex; align-items: center; justify-content: center; gap: 6px; text-decoration: none; font-size: 15px; font-weight: 800; {SHADOW}">{ic("list", 18)}Orders</a>
<a href="L43Proud.dc.html" style="flex: 1; height: 56px; border-radius: 20px; background: #FFFFFF; color: {PLUM}; display: flex; align-items: center; justify-content: center; gap: 6px; text-decoration: none; font-size: 15px; font-weight: 800; {SHADOW}">{ic("image", 18)}Proud wall</a></div>
<span style="font-size: 14px; font-weight: 700; color: {MUTED}; text-align: center">Every step counts. Pause or change your launch any time.</span>''')

# 15. 4.3 Results ------------------------------------------------------------------------------------------------------------
def stat(lbl, val, c=INK, bg="#FFFFFF"):
    return f'<div style="padding: 12px 14px; border-radius: 20px; background: {bg}; {SHADOW}"><span style="font-size: 13px; font-weight: 800; color: {MUTED}">{lbl}</span><br><b style="font-size: 24px; color: {c}">{val}</b></div>'


add("L43Results.dc.html", "Lesson 4.3: my results", f'''
{topbar("M4Lessons.dc.html", "Lesson 4.3", 1)}
<div style="display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 18px 16px; border-radius: 28px; background: {PLUM}; color: #FFFFFF; position: relative; overflow: hidden">
<span style="position: absolute; left: 20px; top: 14px; width: 10px; height: 10px; border-radius: 3px; background: {ACCENT}; transform: rotate(20deg)"></span><span style="position: absolute; right: 30px; top: 24px; width: 8px; height: 8px; border-radius: 50%; background: #E0B54A"></span><span style="position: absolute; right: 70px; bottom: 16px; width: 12px; height: 6px; border-radius: 3px; background: #9FD9B9"></span><span style="position: absolute; left: 60px; bottom: 20px; width: 8px; height: 8px; border-radius: 50%; background: #FFC9BC"></span>
{ic("award", 36)}<span style="font-size: 24px; font-weight: 900">You did it!</span><span style="font-size: 15px; font-weight: 700; color: #EBD9F0">You started selling.</span></div>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">
{stat("Sold", "8 of 10")}{stat("Money in", "RM96")}{stat(W("Cost"), "RM60")}{stat(W("Profit"), "RM36", GREEN_TXT, "#F2FAF5")}
</div>
{note("clock", "Not paid yet: 1 jar, Lina. Send a kind reminder?", ROSE, PLUM)}''', bottom([primary("L43KeepStop.dc.html", "What did I learn?", "arrow")]))

# 16. 4.3 Keep, stop, try -------------------------------------------------------------------------------------------------------
def kcol(name, icn, c, bg, items):
    it = "".join(f'<div style="display: flex; align-items: center; gap: 6px; padding: 8px; border-radius: 12px; background: #FFFFFF; {"outline: 2.5px solid " + ACCENT + ";" if on else ""} font-size: 13px; line-height: 17px; font-weight: 800">{tick("", on)[0]}<span style="flex: 1">{t}</span></div>' for t, on in items)
    return (f'<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; padding: 10px 6px; border-radius: 20px; background: {bg}">'
            f'<span style="display: flex; align-items: center; justify-content: center; gap: 4px; font-size: 15px; font-weight: 900; color: {c}">{ic(icn, 16, 3)}{name}</span>{it}</div>')


add("L43KeepStop.dc.html", "Lesson 4.3: keep, stop, try", f'''
{topbar("L43Results.dc.html", "Lesson 4.3", 1)}
{title("Keep, stop, try", "Tap one or more in each.", 24)}
<div style="display: flex; gap: 6px">
{kcol("Keep", "check", GREEN_TXT, "#F2FAF5", [("Same price", True), ("Pickup place", False), ("Posting on Status", True)])}
{kcol("Stop", "x", CORAL_TXT, "#FFF1EC", [("Making too many", False), ("Selling on credit", True), ("Posting at night", False)])}
{kcol("Try", "bulb", "#7A5600", "#FFFBEB", [("Bundle price", True), ("New flavour", False), ("Better packing", False)])}
</div>
<div style="display: flex; flex-direction: column; gap: 6px; padding: 14px 16px; border-radius: 22px; background: #E3F3EA">
<span style="display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 900; color: #23603F">{ic("check", 18, 3)}One thing you did well</span>
<span style="font-size: 15px; line-height: 21px; font-weight: 700">You sold 8 jars and made RM36 profit.</span>
<span style="display: flex; align-items: center; gap: 8px; margin-top: 2px; font-size: 16px; font-weight: 900; color: {CORAL_TXT}">{ic("bulb", 18)}One thing to try next</span>
<span style="font-size: 15px; line-height: 21px; font-weight: 700">A bundle price: 3 jars for RM33.</span></div>''',
    bottom([primary("L43Proud.dc.html", "Next", "arrow")]))

# 17. 4.3 Proud wall --------------------------------------------------------------------------------------------------------------
def tile(content, lbl, bg="#FBF7F2"):
    return (f'<div style="display: flex; flex-direction: column; gap: 4px"><div style="aspect-ratio: 1; border-radius: 18px; background: {bg}; display: flex; align-items: center; justify-content: center; overflow: hidden; {SHADOW}">{content}</div>'
            f'<span style="font-size: 12px; font-weight: 800; color: {MUTED}; text-align: center">{lbl}</span></div>')


tiles = (tile(jar(60), "First order!") + tile(f'<div style="display: flex; gap: 2px">{jar(34)}{jar(34)}{jar(34)}</div>', "10 jars made", "#FFE1D9")
         + tile(f'<span style="color: {PLUM}">{ic("image", 34)}</span>', "Market day", "#E7DDF4") + tile(f'<span style="color: {GREEN_TXT}">{ic("award", 34)}</span>', "Goal: 8 sold", "#DDF0E5")
         + tile(f'<span style="color: {CORAL_TXT}">{ic("star", 34)}</span>', "My label", "#FFF1C2")
         + f'<button aria-label="Add a photo" style="aspect-ratio: 1; border-radius: 18px; border: 2.5px dashed #C9A9D6; background: transparent; color: {PLUM}; display: flex; align-items: center; justify-content: center">{ic("plus", 30)}</button>')
add("L43Proud.dc.html", "Lesson 4.3: my proud wall", f'''
{topbar("L43KeepStop.dc.html", "Lesson 4.3", 2)}
{title("My proud wall", "Things you made and sold. Add more any time.", 24)}
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">{tiles}</div>
{private_note("Private. Share a photo only if you want.")}''', bottom([primary("L44Next.dc.html", "Next", "arrow")]))

# 18. 4.4 What's next ----------------------------------------------------------------------------------------------------------------
add("L44Next.dc.html", "Lesson 4.4: what's next for me?", f'''
{topbar("M4Lessons.dc.html", "Lesson 4.4", 1)}
{title("What's next for me?", "Pick one. You can change it later.", 24)}
<div style="display: flex; flex-direction: column; gap: 10px">
{choice("refresh", "Do another round", "A new goal and a new launch. Your 'try' ideas are ready.", sel=True)}
{choice("trend", "Grow a little", "More customers, a second product, or a bundle.")}
{choice("moon", "Take a break", "Rest is OK. Everything is saved.")}
</div>
{note("refresh", "You can redo any lesson or module, any time. Your work is saved.", ROSE, PLUM)}''',
    bottom([primary("L44Then.dc.html", "Next", "arrow")]))

# 19. 4.4 Confidence then and now ---------------------------------------------------------------------------------------------------------
add("L44Then.dc.html", "Lesson 4.4: then and now", f'''
{topbar("L44Next.dc.html", "Lesson 4.4", 1)}
{title("My confidence, then and now", None, 24)}
<div style="display: flex; gap: 10px">
<div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 18px 10px; border-radius: 26px; background: #FFFFFF; {SHADOW}"><span style="font-size: 14px; font-weight: 800; color: {MUTED}">Module 1</span>{face(1, 72)}<span style="font-size: 16px; font-weight: 900">A little</span></div>
<div style="display: flex; align-items: center; color: {PLUM}">{ic("arrow", 28, 3)}</div>
<div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 18px 10px; border-radius: 26px; background: #FFFFFF; outline: 3px solid {GREEN}; {SHADOW}"><span style="font-size: 14px; font-weight: 800; color: {MUTED}">Today</span>{face(3, 72)}<span style="font-size: 16px; font-weight: 900">Very</span></div>
</div>
{feedback("Look how far you've come!", "You planned, sold and learned. Be proud of yourself.")}''', bottom([primary("L44Kit.dc.html", "See my Business Kit", "arrow")]))

# 20. 4.4 My Business Kit --------------------------------------------------------------------------------------------------------------------
def kit(icn, name, items, c, bg):
    it = "".join(f'<span style="height: 30px; padding: 0 10px; border-radius: 999px; background: #FFFFFF; display: inline-flex; align-items: center; font-size: 13px; font-weight: 800">{t}</span>' for t in items)
    return (f'<div style="display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; border-radius: 22px; background: {bg}">'
            f'<div style="display: flex; align-items: center; gap: 10px">{dot(icn, "#FFFFFF", c, 36, 18)}<span style="flex: 1; font-size: 16px; font-weight: 900; color: {c}">{name}</span>{ic("arrow", 18)}</div>'
            f'<div style="display: flex; flex-wrap: wrap; gap: 6px">{it}</div></div>')


add("L44Kit.dc.html", "Lesson 4.4: my Business Kit", f'''
{topbar("L44Then.dc.html", "Lesson 4.4", 2)}
{title("My Business Kit", "Everything you made. Tap to open or share.", 24)}
<div style="display: flex; flex-direction: column; gap: 8px">
{kit("star", "My strengths", ["Skills map", "Vision", "Goals", "First step"], PLUM, "#F7F1FA")}
{kit("phone", "My shop", ["Shop profile", "3 photos", "Poster"], "#3F4C8A", "#EEF0FA")}
{kit("coins", "My money", ["Budget", "Price sheet", "Saving plan"], "#7A5600", "#FFF6E0")}
{kit("rocket", "My first sales", ["Product card", "Plan card", "Advert", "Results", "Proud wall"], GREEN_TXT, "#F2FAF5")}
</div>''', bottom([primary("L44Cert.dc.html", "My certificate", "award")]))

# 21. 4.4 Certificate -------------------------------------------------------------------------------------------------------------------------
badges = "".join(f'<span style="width: 40px; height: 40px; border-radius: 50%; background: {bg}; color: {c}; display: flex; align-items: center; justify-content: center">{ic(i, 20)}</span>'
                 for i, c, bg in [("star", PLUM, "#E7DDF4"), ("phone", "#3F4C8A", "#E3E6F6"), ("coins", "#7A5600", "#FFF1C2"), ("rocket", GREEN_TXT, GREEN_BG)])
add("L44Cert.dc.html", "Lesson 4.4: my certificate", f'''
{topbar("L44Kit.dc.html", "Lesson 4.4", 2)}
<div style="display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 22px 18px; border-radius: 24px; background: #FFFFFF; border: 3px solid {ACCENT}; outline: 6px solid #FFE1D9; box-shadow: 0 10px 24px rgba(91,42,110,0.16); text-align: center">
{logo(36)}
<span style="font-size: 13px; font-weight: 900; letter-spacing: 0.1em; color: {CORAL_TXT}">CERTIFICATE</span>
<span style="font-size: 16px; font-weight: 700; color: {MUTED}">This is to say that</span>
<span style="font-size: 30px; line-height: 34px; font-weight: 900; color: {PLUM}">Mariam</span>
<span style="font-size: 17px; line-height: 23px; font-weight: 800">finished EmpowerHER Online</span>
<div style="display: flex; gap: 8px">{badges}</div>
<span style="font-size: 14px; font-weight: 700; color: {MUTED}">22 December 2026 · Cahaya Surya Bakti</span></div>
<div style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 20px; background: #FFFFFF; {SHADOW}">{dot("eye", ROSE, PLUM, 36, 18)}<span style="flex: 1; font-size: 16px; font-weight: 800">Show my nickname</span>{toggle(True)}</div>''',
    bottom([secondary("#", "Save", "image"), primary("#", "Share", "send")]))

os.makedirs(OUT, exist_ok=True)
for f, src in S.items():
    open(os.path.join(OUT, f), "w").write(src)
print(len(S))
