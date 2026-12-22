"""Module 2 (Phone and online) screens for approval, 21 December 2026.

Same building blocks as proto_screens.py. Usage: python3 proto_screens_m2.py <out dir>
Content comes from curriculum.md section 4.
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


# 1. Module 2 page ------------------------------------------------------------------------
lessons = [("shield", "2.1", "Phone basics and staying safe", "About 14 min"),
           ("chat", "2.2", "Set up my shop on WhatsApp", "About 15 min"),
           ("camera", "2.3", "Photos and poster", "About 15 min"),
           ("shop", "2.4", "Post and sell safely", "About 15 min")]
bub = ""
for i, (icn, n, name, mins) in enumerate(lessons):
    if i == 0:
        bub += (f'<a href="L21Skills.dc.html" style="display: flex; align-items: center; gap: 12px; padding: 14px 12px 14px 14px; border-radius: 28px; background: {PLUM}; color: #FFFFFF; '
                f'text-decoration: none; box-shadow: 0 8px 18px rgba(91,42,110,0.25)">'
                f'<span style="width: 52px; height: 52px; flex-shrink: 0; border-radius: 50%; background: rgba(255,255,255,0.18); display: flex; align-items: center; justify-content: center">{ic(icn, 26)}</span>'
                f'<span style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 13px; font-weight: 800; color: #FFC9BC">Lesson {n}</span>'
                f'<span style="font-size: 18px; line-height: 23px; font-weight: 900">{name}</span><span style="font-size: 13px; font-weight: 700; color: #EBD9F0">{mins}</span></span>'
                f'<span style="height: 44px; padding: 0 14px; border-radius: 999px; background: #FFFFFF; color: {CORAL}; display: flex; align-items: center; gap: 4px; font-size: 15px; font-weight: 900">{ic("play", 16)}Start</span></a>')
    else:
        bub += (f'<div style="display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 28px; background: #FFFFFF; color: {MUTED}; {SHADOW}">'
                f'<span style="width: 52px; height: 52px; flex-shrink: 0; border-radius: 50%; background: #F3E6EE; display: flex; align-items: center; justify-content: center">{ic(icn, 24)}</span>'
                f'<span style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 13px; font-weight: 800">Lesson {n}</span>'
                f'<span style="font-size: 17px; line-height: 22px; font-weight: 900; color: {INK}">{name}</span><span style="font-size: 13px; font-weight: 700">{mins}</span></span>'
                f'{ic("lock", 20)}</div>')
add("M2Lessons.dc.html", "Module 2 lessons", f'''
{topbar(None, "Module 2")}
<div style="display: flex; flex-direction: column; gap: 6px">
<h1 style="margin: 0; font-size: 30px; line-height: 36px; font-weight: 900; color: {PLUM}">Phone and online</h1>
<p style="margin: 0; font-size: 16px; line-height: 22px; font-weight: 700; color: {MUTED}">4 lessons. Practise here first. Use the real apps only if you want to.</p>
<div style="display: flex; align-items: center; gap: 10px; margin-top: 4px"><div style="flex: 1; height: 10px; border-radius: 999px; background: #E8D3DE"></div><span style="font-size: 14px; font-weight: 800; color: {MUTED}">0 of 4</span></div>
</div>
<div style="display: flex; flex-direction: column; gap: 12px">{bub}</div>''')

# 2. 2.1 Skill check ----------------------------------------------------------------------------
skills = [("camera", "Take a photo", "yes"), ("image", "Find a photo", "yes"), ("screen", "Take a screenshot", "show"),
          ("mic", "Send a voice note", None), ("globe", "Search on Google", None)]
rows = ""
for icn, name, st in skills:
    yes = st == "yes"
    show = st == "show"
    rows += (f'<div style="display: flex; align-items: center; gap: 10px; padding: 10px 10px 10px 12px; border-radius: 22px; background: #FFFFFF; {SHADOW}">'
             f'{dot(icn, "#E7DDF4", PLUM, 36, 18)}<span style="flex: 1; min-width: 0; font-size: 15px; line-height: 19px; font-weight: 900">{name}</span>'
             f'<button style="height: 44px; padding: 0 12px; border-radius: 999px; border: none; background: {GREEN_BG if yes else "#F6EEF2"}; color: {GREEN_TXT if yes else MUTED}; '
             f'display: flex; align-items: center; gap: 4px; flex-shrink: 0; white-space: nowrap; font-size: 14px; font-weight: 800; {"outline: 2.5px solid " + GREEN + ";" if yes else ""}">{ic("check", 16, 3)}I can</button>'
             f'<a href="L21Screenshot.dc.html" style="height: 44px; padding: 0 12px; border-radius: 999px; background: {CORAL if show else CORAL_BG}; color: {"#FFFFFF" if show else CORAL_TXT}; '
             f'display: flex; align-items: center; gap: 4px; flex-shrink: 0; white-space: nowrap; text-decoration: none; font-size: 14px; font-weight: 800">{ic("play", 14)}Show me</a></div>')
add("L21Skills.dc.html", "Lesson 2.1: skill check", f'''
{topbar("M2Lessons.dc.html", "Lesson 2.1", 1)}
{watched("Using your phone safely · 2 min")}
{title("What can you do already?", "Tap “I can” or “Show me”.", 24)}
<div style="display: flex; flex-direction: column; gap: 10px">{rows}</div>''', bottom([primary("L21Private.dc.html", "Next", "arrow")]))

# 3. 2.1 Show me: screenshot -------------------------------------------------------------------
def phone(btns):
    """A drawn phone with its buttons highlighted."""
    return (f'<svg width="120" height="200" viewBox="0 0 120 200" aria-hidden="true">'
            f'<rect x="20" y="6" width="80" height="188" rx="16" fill="#FFFFFF" stroke="{PLUM}" stroke-width="4"></rect>'
            f'<rect x="30" y="22" width="60" height="150" rx="6" fill="#F3E6EE"></rect>{btns}</svg>')


android = phone(f'<rect x="100" y="50" width="8" height="26" rx="3" fill="{CORAL}"></rect><rect x="100" y="86" width="8" height="40" rx="3" fill="{CORAL}"></rect>'
                f'<text x="112" y="68" font-size="0"></text>')
iphone = phone(f'<rect x="100" y="56" width="8" height="34" rx="3" fill="{CORAL}"></rect><rect x="12" y="50" width="8" height="26" rx="3" fill="{CORAL}"></rect>'
               f'<rect x="12" y="84" width="8" height="26" rx="3" fill="#D9C3E0"></rect>')
add("L21Screenshot.dc.html", "Lesson 2.1: how to take a screenshot", f'''
{topbar("L21Skills.dc.html", "Lesson 2.1", 1)}
{title("Take a screenshot", "A screenshot is a picture of your screen.", 24)}
<div style="display: flex; gap: 8px">{pill("Android", True, "phone")}{pill("iPhone", False, "phone")}</div>
{card(f"""<div style="display: flex; align-items: center; gap: 12px">{android}
<div style="flex: 1; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; gap: 8px; align-items: flex-start"><span style="width: 26px; height: 26px; flex-shrink: 0; border-radius: 50%; background: {PLUM}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 900">1</span><span style="font-size: 16px; line-height: 21px; font-weight: 800">Press <b style="color: {CORAL_TXT}">power</b> and <b style="color: {CORAL_TXT}">volume down</b> together.</span></div>
<div style="display: flex; gap: 8px; align-items: flex-start"><span style="width: 26px; height: 26px; flex-shrink: 0; border-radius: 50%; background: {PLUM}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 900">2</span><span style="font-size: 16px; line-height: 21px; font-weight: 800">Let go quickly.</span></div>
<div style="display: flex; gap: 8px; align-items: flex-start"><span style="width: 26px; height: 26px; flex-shrink: 0; border-radius: 50%; background: {PLUM}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 900">3</span><span style="font-size: 16px; line-height: 21px; font-weight: 800">Find it in your gallery, in <b>Screenshots</b>.</span></div>
</div></div>""")}
<a href="#" style="display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 20px; border: 2.5px dashed #C9A9D6; color: {PLUM}; text-decoration: none; font-size: 15px; font-weight: 800">{ic("link", 20)}<span style="flex: 1">Official help from Google</span>{ic("arrow", 18)}</a>''',
    bottom([secondary("L21Screenshot.dc.html", "Show me again", "refresh"), primary("L21Skills.dc.html", "I did it", "check")]))

# 4. 2.1 Keep my phone private --------------------------------------------------------------------
items = [("lock", "Set a screen lock", True), ("chat", "Lock a private chat in WhatsApp", False),
         ("x", "Log out of apps on a shared phone", False), ("trash", "This app has “Delete my data”", True)]
prow = ""
for icn, t, on in items:
    mark, _ = tick(t, on)
    prow += (f'<div style="display: flex; align-items: center; gap: 10px; padding: 10px 10px 10px 12px; border-radius: 22px; background: #FFFFFF; {SHADOW}">'
             f'{mark}<span style="flex: 1; font-size: 16px; line-height: 21px; font-weight: 900; {"color: " + MUTED + ";" if on else ""}">{t}</span>'
             f'<button style="height: 44px; padding: 0 12px; border-radius: 999px; border: none; background: {CORAL_BG}; color: {CORAL_TXT}; display: flex; align-items: center; gap: 4px; font-size: 14px; font-weight: 800">{ic("play", 14)}Show me</button></div>')
add("L21Private.dc.html", "Lesson 2.1: keep my phone private", f'''
{topbar("L21Skills.dc.html", "Lesson 2.1", 1)}
{title("Keep your phone private", "Many families share a phone. That is normal. These steps help.", 24)}
<div style="display: flex; flex-direction: column; gap: 10px">{prow}</div>
{note("help", "Tick what you have done. You can do the rest later.", "#F3E6EE", PLUM)}''',
    bottom([primary("L21Scam.dc.html", "Next: real or scam?", "arrow")]))

# 5. 2.1 Real or scam? (question) ----------------------------------------------------------------
def bubble(sender, text, icn):
    return (f'<div style="display: flex; flex-direction: column; gap: 10px; padding: 16px; border-radius: 28px; background: #FFFFFF; {SHADOW}">'
            f'<div style="display: flex; align-items: center; gap: 10px">{dot(icn, "#E7DDF4", PLUM, 40, 20)}<span style="font-size: 15px; font-weight: 900; color: {MUTED}">{sender}</span></div>'
            f'<div style="padding: 14px 16px; border-radius: 6px 22px 22px 22px; background: #F6EEF2; font-size: 19px; line-height: 27px; font-weight: 800; color: {INK}">{text}</div></div>')


add("L21Scam.dc.html", "Lesson 2.1: real or scam?", f'''
{topbar("L21Private.dc.html", "Lesson 2.1", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{label("REAL OR SCAM?")}<span style="font-size: 15px; font-weight: 800; color: {MUTED}">3 of 8</span></div>
{title("A buyer sends this", None, 24)}
{bubble("New buyer", "I paid RM36 for 3 jars. Here is my receipt. Please send today!", "users")}
<div style="align-self: center; width: 200px; padding: 14px; border-radius: 18px; background: #FFFFFF; border: 2px solid #E3CDE9; display: flex; flex-direction: column; gap: 6px; align-items: center">
<span style="color: {GREEN}">{ic("check", 28, 3)}</span><span style="font-size: 14px; font-weight: 900">Transfer successful</span><span style="font-size: 22px; font-weight: 900; color: {PLUM}">RM36.00</span><span style="font-size: 12px; font-weight: 700; color: {MUTED}">Screenshot</span></div>''',
    bottom([f'<a href="L21ScamResult.dc.html" style="flex: 1; height: 64px; border-radius: 22px; background: {GREEN_BG}; color: {GREEN_TXT}; display: flex; align-items: center; justify-content: center; gap: 8px; text-decoration: none; font-size: 18px; font-weight: 900; {SHADOW}">{ic("check", 22, 3)}Real</a>',
            f'<a href="L21ScamResult.dc.html" style="flex: 1; height: 64px; border-radius: 22px; background: {CORAL_BG}; color: {CORAL_TXT}; display: flex; align-items: center; justify-content: center; gap: 8px; text-decoration: none; font-size: 18px; font-weight: 900; {SHADOW}">{ic("warn", 22)}Scam</a>']))

# 6. 2.1 Real or scam? (answer) --------------------------------------------------------------------
add("L21ScamResult.dc.html", "Lesson 2.1: scam answer", f'''
{topbar("L21Scam.dc.html", "Lesson 2.1", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{label("REAL OR SCAM?")}<span style="font-size: 15px; font-weight: 800; color: {MUTED}">3 of 8</span></div>
<div style="display: flex; flex-direction: column; gap: 10px; padding: 18px; border-radius: 24px; background: #E3F3EA">
<div style="display: flex; align-items: center; gap: 10px">{dot("check", GREEN, "#FFFFFF", 40, 22)}<span style="font-size: 20px; font-weight: 900; color: #23603F">Good eye! It can be a scam.</span></div>
<p style="margin: 0; font-size: 17px; line-height: 25px; font-weight: 700; color: {INK}">A screenshot is easy to change. Some buyers send a fake one.</p>
</div>
<div style="display: flex; flex-direction: column; gap: 10px; padding: 18px; border-radius: 24px; background: {CORAL_BG}">
<div style="display: flex; align-items: center; gap: 10px">{dot("bulb", CORAL, "#FFFFFF", 40, 22)}<span style="font-size: 18px; font-weight: 900; color: {CORAL_TXT}">What to do</span></div>
<p style="margin: 0; font-size: 17px; line-height: 25px; font-weight: 700; color: {INK}">Open your bank or e-wallet app. Send the jars only when the money is really there.</p>
</div>
{note("warn", "Warning sign: they rush you. “Please send today!”")}''', bottom([primary("L21WhatToDo.dc.html", "Next message", "arrow")]))

# 7. 2.1 What to do -------------------------------------------------------------------------------
signs = [("lock", "They ask for your TAC, OTP or PIN."), ("clock", "They rush you to pay or send."), ("coins", "They ask you to pay a personal account.")]
srow = "".join(f'<div style="display: flex; align-items: center; gap: 12px">{dot(i, CORAL_BG, CORAL_TXT, 40, 20)}<span style="font-size: 16px; line-height: 21px; font-weight: 800">{t}</span></div>' for i, t in signs)
add("L21WhatToDo.dc.html", "Lesson 2.1: what to do", f'''
{topbar("L21ScamResult.dc.html", "Lesson 2.1", 1)}
{title("Is it a scam?", "Look for these 3 signs.", 24)}
{card(srow)}
<span style="font-size: 17px; font-weight: 900; color: {PLUM}">Then</span>
<div style="display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 20px; background: #FFFFFF; {SHADOW}">{dot("x", "#F3E6EE", PLUM, 40, 20)}<span style="flex: 1; font-size: 16px; font-weight: 900">Don’t reply. Don’t pay.</span></div>
<a href="#" style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 20px; background: #FFFFFF; color: {INK}; text-decoration: none; {SHADOW}">{dot("shield", GREEN_BG, GREEN_TXT, 40, 20)}<span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 16px; font-weight: 900">Check the number on Semak Mule</span><span style="font-size: 13px; font-weight: 700; color: {MUTED}">Police website</span></span>{ic("link", 18)}</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 20px; background: {PLUM}; color: #FFFFFF; text-decoration: none; box-shadow: 0 8px 18px rgba(91,42,110,0.25)">{dot("phone", "#FFFFFF", PLUM, 40, 20)}<span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 18px; font-weight: 900">Call 997</span><span style="font-size: 13px; font-weight: 700; color: #EBD9F0">Scam help line · open 24 hours</span></span></a>
</div>''', bottom([primary("L22OneNumber.dc.html", "Next", "arrow")]))

# 8. 2.2 One phone, one number ---------------------------------------------------------------------
sees = [("users", "Everyone who chats with you sees your shop. Family too."), ("chat", "Family and customer chats are in one place."),
        ("phone", "If you share the phone, they see it too.")]
seerow = "".join(f'<div style="display: flex; align-items: center; gap: 12px">{dot(i, YEL_BG, "#7A5600", 36, 18)}<span style="font-size: 15px; line-height: 20px; font-weight: 800">{t}</span></div>' for i, t in sees)
choices = [("chat", "Use normal WhatsApp for now", "Many sellers do. You can still sell.", True),
           ("sim", "Use a second number", "A second SIM just for your shop.", False),
           ("shop", "Move my number to WhatsApp Business", "Read the box above first.", False)]
crow = ""
for icn, t, d, sel in choices:
    crow += (f'<button style="display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 20px; border: none; text-align: left; background: {"#FFF4F0" if sel else "#FFFFFF"}; color: {INK}; '
             f'{"outline: 3px solid " + ACCENT + ";" if sel else ""} {SHADOW}">{dot(icn, "#E7DDF4", PLUM, 40, 20)}'
             f'<span style="flex: 1; display: flex; flex-direction: column; gap: 1px"><span style="font-size: 15px; line-height: 20px; font-weight: 900">{t}</span><span style="font-size: 13px; font-weight: 700; color: {MUTED}">{d}</span></span></button>')
add("L22OneNumber.dc.html", "Lesson 2.2: one phone, one number", f'''
{topbar("M2Lessons.dc.html", "Lesson 2.2", 1)}
{title("One phone, one number", "WhatsApp Business is a different app. Think first.", 24)}
{card(f'<span style="font-size: 16px; font-weight: 900; color: #7A5600">If you move your number to WhatsApp Business:</span>' + seerow, "background: #FFFBEB")}
<div style="display: flex; flex-direction: column; gap: 8px">{crow}</div>
<a href="#" style="align-self: center; height: 44px; display: flex; align-items: center; gap: 6px; color: {PLUM}; font-size: 15px; font-weight: 800">{ic("help", 18)}Not sure yet? Ask CSB.</a>''',
    bottom([primary("L22Practice.dc.html", "Next", "arrow")]))

# 9. 2.2 Practise here: shop profile ----------------------------------------------------------------
cats = [("pot", "Food", True), ("scissors", "Sewing", False), ("flower", "Crafts", False), ("star", "Other", False)]
cat = "".join(
    f'<button style="height: 64px; border-radius: 18px; border: none; background: {"#FFF4F0" if s else "#FFFFFF"}; color: {INK}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; '
    f'font-size: 13px; font-weight: 800; {"outline: 3px solid " + ACCENT + ";" if s else ""} {SHADOW}"><span style="color: {PLUM}">{ic(i, 22)}</span>{n}</button>' for i, n, s in cats)
add("L22Practice.dc.html", "Lesson 2.2: practise your shop", f'''
{topbar("L22OneNumber.dc.html", "Lesson 2.2", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{label("PRACTISE HERE")}<span style="font-size: 14px; font-weight: 800; color: {MUTED}">No data needed</span></div>
{title("Make your shop", None, 24)}
{field("Shop name", "Mariam's Sambal", "shop")}
<div style="display: flex; flex-direction: column; gap: 6px"><span style="font-size: 14px; font-weight: 800">What do you sell?</span><div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px">{cat}</div></div>
<div style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 14px; font-weight: 800">About my shop</span>
<p style="margin: 0; padding: 10px 14px; border-radius: 16px; background: #FFFFFF; border: 2px solid #E3CDE9; font-size: 16px; line-height: 30px; font-weight: 800">Fresh {blank("sambal")} made at home. Order on WhatsApp.</p></div>
{field("Pickup area (not your home)", "Near the market", "pin")}''',
    bottom([primary("L22Preview.dc.html", "See my shop", "eye")]))

# 10. 2.2 Preview ------------------------------------------------------------------------------------
add("L22Preview.dc.html", "Lesson 2.2: your shop preview", f'''
{topbar("L22Practice.dc.html", "Lesson 2.2", 2)}
{title("This is what customers see", None, 24)}
<div style="display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 16px; border-radius: 28px; background: #FFFFFF; {SHADOW}">
<span style="width: 84px; height: 84px; border-radius: 50%; background: {CORAL_BG}; display: flex; align-items: center; justify-content: center">{jar(54)}</span>
<span style="font-size: 22px; font-weight: 900; color: {PLUM}">Mariam's Sambal</span>
<span style="padding: 3px 10px; border-radius: 999px; background: #F3E6EE; font-size: 13px; font-weight: 800; color: {MUTED}">Food</span>
<span style="font-size: 15px; line-height: 21px; font-weight: 700; color: {INK}; text-align: center">Fresh sambal made at home. Order on WhatsApp.</span>
<div style="align-self: stretch; display: flex; flex-direction: column; gap: 8px; margin-top: 4px; padding-top: 12px; border-top: 2px solid #F3E6EE">
<span style="display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 800">{ic("pin", 18)}Pickup near the market</span>
<span style="display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 800">{ic("clock", 18)}Mon to Sat, 9am to 6pm</span></div>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<span style="font-size: 15px; font-weight: 900; color: {PLUM}">Your greeting message</span>
<div style="align-self: flex-end; max-width: 300px; padding: 12px 14px; border-radius: 20px 20px 6px 20px; background: {PLUM}; color: #FFFFFF; font-size: 15px; line-height: 21px; font-weight: 700">Hi! Thank you for messaging Mariam's Sambal. How can I help you?</div>
</div>
{private_note("Only you can see this practice shop.")}''',
    bottom([secondary("L22Real.dc.html", "Do it for real", "link"), primary("L23WhichPhoto.dc.html", "Save", "check")]))

# 11. Do it for real (pattern; shown for 2.2) ---------------------------------------------------------
def linkrow(icn, t, d, primary_row=False):
    return (f'<a href="#" style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 20px; background: {PLUM if primary_row else "#FFFFFF"}; '
            f'color: {"#FFFFFF" if primary_row else INK}; text-decoration: none; {"box-shadow: 0 8px 18px rgba(91,42,110,0.25)" if primary_row else SHADOW}">'
            f'{dot(icn, "#FFFFFF" if primary_row else "#E7DDF4", PLUM, 40, 20)}<span style="flex: 1; display: flex; flex-direction: column; gap: 1px">'
            f'<span style="font-size: 16px; font-weight: 900">{t}</span><span style="font-size: 13px; font-weight: 700; color: {"#EBD9F0" if primary_row else MUTED}">{d}</span></span>{ic("link", 18)}</a>')


steps = [("Day 1", "Shop profile and photo", True), ("Day 2", "Greeting and away messages", False), ("Day 3", "5 quick replies", False)]
strow = ""
for d, t, on in steps:
    mark, _ = tick(t, on)
    strow += (f'<div style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 18px; background: #FFFFFF; {SHADOW}">{mark}'
              f'<span style="font-size: 13px; font-weight: 900; color: {CORAL_TXT}; width: 44px">{d}</span><span style="flex: 1; font-size: 15px; font-weight: 800">{t}</span>'
              f'<span style="color: {MUTED}">{ic("arrow", 18)}</span></div>')
add("L22Real.dc.html", "Lesson 2.2: do it for real", f'''
{topbar("L22Preview.dc.html", "Lesson 2.2", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{label("DO IT FOR REAL")}<span style="font-size: 14px; font-weight: 800; color: {MUTED}">Optional · Uses data</span></div>
{title("Set up WhatsApp Business", None, 24)}
{linkrow("phone", "Get the app", "Opens Google Play", True)}
{linkrow("book", "Official guide", "WhatsApp's own steps")}
<span style="font-size: 15px; font-weight: 900; color: {PLUM}">Our steps</span>
<div style="display: flex; flex-direction: column; gap: 8px">{strow}</div>
{note("screen", "When you finish, take a screenshot of your shop.", "#F3E6EE", PLUM)}''',
    bottom([primary("L23WhichPhoto.dc.html", "Add my screenshot", "image")]))

# 12. 2.3 Which photo is better? ------------------------------------------------------------------------
good = (f'<div style="position: relative; height: 200px; border-radius: 20px; background: #FBF7F2; display: flex; align-items: center; justify-content: center; overflow: hidden">'
        f'<div style="position: absolute; left: 0; top: 0; bottom: 0; width: 50px; background: linear-gradient(90deg, rgba(255,255,255,0.9), rgba(255,255,255,0))"></div>{jar(96)}</div>')
bad = (f'<div style="position: relative; height: 200px; border-radius: 20px; background: #3B2E22; display: flex; align-items: center; justify-content: center; overflow: hidden">'
       f'<div style="position: absolute; left: 14px; top: 20px; width: 40px; height: 60px; border-radius: 6px; background: #5A4632"></div>'
       f'<div style="position: absolute; right: 12px; bottom: 16px; width: 54px; height: 30px; border-radius: 6px; background: #6B4E7A"></div>{jar(96, False)}'
       f'<div style="position: absolute; left: 50%; top: 92px; margin-left: -4px; width: 26px; height: 26px; border-radius: 50%; background: radial-gradient(circle, #FFFFFF 0, rgba(255,255,255,0.6) 40%, rgba(255,255,255,0) 70%)"></div></div>')
add("L23WhichPhoto.dc.html", "Lesson 2.3: which photo is better?", f'''
{topbar("M2Lessons.dc.html", "Lesson 2.3", 1)}
{watched("Good photos with a phone · 2 min")}
<div style="display: flex; justify-content: space-between; align-items: center">{label("WHICH IS BETTER?")}<span style="font-size: 15px; font-weight: 800; color: {MUTED}">1 of 4</span></div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
<button aria-label="Photo A" style="display: flex; flex-direction: column; gap: 8px; padding: 8px; border-radius: 26px; border: none; background: #FFFFFF; outline: 3px solid {GREEN}; {SHADOW}">{good}<span style="font-size: 16px; font-weight: 900; color: {GREEN_TXT}; display: flex; align-items: center; justify-content: center; gap: 4px">{ic("check", 18, 3)}A</span></button>
<button aria-label="Photo B" style="display: flex; flex-direction: column; gap: 8px; padding: 8px; border-radius: 26px; border: none; background: #FFFFFF; {SHADOW}">{bad}<span style="font-size: 16px; font-weight: 900; color: {MUTED}; text-align: center">B</span></button>
</div>
<div style="display: flex; flex-direction: column; gap: 8px; padding: 16px; border-radius: 24px; background: #E3F3EA">
<span style="display: flex; align-items: center; gap: 8px; font-size: 18px; font-weight: 900; color: #23603F">{ic("check", 20, 3)}Yes, A is better!</span>
<span style="display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 800">{ic("window", 18)}Light from a window</span>
<span style="display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 800">{ic("image", 18)}A plain background</span>
<span style="display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 800">{ic("flash", 18)}B used the flash: it shines and looks dark</span>
</div>''', bottom([primary("L23SafePhotos.dc.html", "Next pair", "arrow")]))

# 13. 2.3 Safe photos --------------------------------------------------------------------------------------
safe = [("child", "No children's faces", "Show your hands and your product."), ("pin", "Nothing that shows where you live", "No house number, street sign or window view."),
        ("globe", "Turn off location for your camera", "Then photos don't save where you are.")]
sfrow = "".join(
    f'<div style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 22px; background: #FFFFFF; {SHADOW}">{dot(i, CORAL_BG, CORAL_TXT, 48, 24)}'
    f'<span style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 17px; line-height: 22px; font-weight: 900">{t}</span><span style="font-size: 14px; line-height: 19px; font-weight: 700; color: {MUTED}">{d}</span></span></div>'
    for i, t, d in safe)
add("L23SafePhotos.dc.html", "Lesson 2.3: safe photos", f'''
{topbar("L23WhichPhoto.dc.html", "Lesson 2.3", 1)}
{title("Keep your photos safe", "Before you share a photo, check these.", 24)}
<div style="display: flex; flex-direction: column; gap: 10px">{sfrow}</div>
<a href="#" style="align-self: flex-start; height: 44px; padding: 0 16px; border-radius: 999px; background: {CORAL_BG}; color: {CORAL_TXT}; display: flex; align-items: center; gap: 6px; text-decoration: none; font-size: 15px; font-weight: 800">{ic("play", 14)}Show me how to turn off location</a>''',
    bottom([primary("L23Take3.dc.html", "Next", "arrow")]))

# 14. 2.3 Take 3 photos ------------------------------------------------------------------------------------
def slot(n, t, done):
    inner = (f'<div style="height: 110px; border-radius: 16px; background: #FBF7F2; display: flex; align-items: center; justify-content: center">{jar(64)}</div>' if done else
             f'<button aria-label="Take {t} photo" style="height: 110px; border-radius: 16px; border: 2.5px dashed #C9A9D6; background: transparent; color: {PLUM}; display: flex; align-items: center; justify-content: center">{ic("camera", 30)}</button>')
    return (f'<div style="display: flex; flex-direction: column; gap: 6px; padding: 8px; border-radius: 22px; background: #FFFFFF; {SHADOW}">{inner}'
            f'<span style="display: flex; align-items: center; justify-content: center; gap: 4px; font-size: 13px; font-weight: 900; color: {GREEN_TXT if done else INK}">{ic("check", 14, 3) if done else ""}{n}. {t}</span></div>')


add("L23Take3.dc.html", "Lesson 2.3: take 3 photos", f'''
{topbar("L23SafePhotos.dc.html", "Lesson 2.3", 1)}
{title("Take 3 photos", "Tap a box to use your camera or gallery.", 24)}
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">{slot(1, "Whole", True)}{slot(2, "Close-up", False)}{slot(3, "In use", False)}</div>
{card(f"""<span style="font-size: 16px; font-weight: 900; color: {PLUM}">Check your photo</span>
<div style="display: flex; flex-wrap: wrap; gap: 8px">
<span style="height: 36px; padding: 0 12px; border-radius: 999px; background: {GREEN_BG}; color: {GREEN_TXT}; display: inline-flex; align-items: center; gap: 4px; font-size: 14px; font-weight: 800">{ic("check", 14, 3)}Window light</span>
<span style="height: 36px; padding: 0 12px; border-radius: 999px; background: {GREEN_BG}; color: {GREEN_TXT}; display: inline-flex; align-items: center; gap: 4px; font-size: 14px; font-weight: 800">{ic("check", 14, 3)}Plain background</span>
<span style="height: 36px; padding: 0 12px; border-radius: 999px; background: #F3E6EE; color: {MUTED}; display: inline-flex; align-items: center; gap: 4px; font-size: 14px; font-weight: 800">No flash?</span>
<span style="height: 36px; padding: 0 12px; border-radius: 999px; background: #F3E6EE; color: {MUTED}; display: inline-flex; align-items: center; gap: 4px; font-size: 14px; font-weight: 800">Safe to share?</span>
</div>""")}
{note("help", "No product yet? Take a photo of anything you made.", "#F3E6EE", PLUM)}''',
    bottom([primary("L23Poster.dc.html", "Next: my poster", "arrow")]))

# 15. 2.3 Poster maker ------------------------------------------------------------------------------------
layouts = "".join(
    f'<button aria-label="Layout {n}" style="width: 56px; height: 56px; border-radius: 14px; border: none; background: {bg}; {"outline: 3px solid " + PLUM + ";" if n == 1 else ""} {SHADOW}"></button>'
    for n, bg in [(1, "#FFE1D9"), (2, "#E7DDF4"), (3, "#DDF0E5"), (4, "#FFF1C2")])
add("L23Poster.dc.html", "Lesson 2.3: make a poster", f'''
{topbar("L23Take3.dc.html", "Lesson 2.3", 2)}
<div style="align-self: center; width: 250px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 14px 14px 16px; border-radius: 20px; background: #FFE1D9; box-shadow: 0 8px 20px rgba(91,42,110,0.18)">
<span style="font-size: 14px; font-weight: 900; letter-spacing: 0.08em; color: {CORAL_TXT}">MARIAM'S SAMBAL</span>
<div style="width: 150px; height: 120px; border-radius: 14px; background: #FBF7F2; display: flex; align-items: center; justify-content: center">{jar(70)}</div>
<span style="font-size: 22px; line-height: 26px; font-weight: 900; color: {PLUM}">Fresh sambal</span>
<span style="font-size: 30px; line-height: 34px; font-weight: 900; color: {CORAL}">RM12 a jar</span>
<span style="margin-top: 4px; padding: 6px 14px; border-radius: 999px; background: {PLUM}; color: #FFFFFF; font-size: 14px; font-weight: 900">Order on WhatsApp</span>
</div>
<div style="display: flex; align-items: center; gap: 8px"><span style="font-size: 14px; font-weight: 800; width: 60px">Style</span>{layouts}</div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">{field("Product", "Fresh sambal")}{field("Price", "RM12 a jar")}</div>
{field("How to order", "Order on WhatsApp", "chat")}''',
    bottom([secondary("L23AI.dc.html", "Ask AI", "sparkle"), primary("L24WhereSell.dc.html", "Save poster", "check")]))

# 16. 2.3 Ask AI (optional) ---------------------------------------------------------------------------------
rules = [("warn", "AI can make mistakes. Check every word and the price."), ("type", "AI often spells words wrong on pictures."),
         ("lock", "Don't type your phone number, address or real name."), ("globe", "Uses data. You may need to sign in.")]
rrow = "".join(f'<div style="display: flex; align-items: center; gap: 10px">{dot(i, YEL_BG, "#7A5600", 32, 16)}<span style="font-size: 14px; line-height: 19px; font-weight: 800">{t}</span></div>' for i, t in rules)
add("L23AI.dc.html", "Lesson 2.3: ask AI for a picture", f'''
{topbar("L23Poster.dc.html", "Lesson 2.3", 2)}
<div style="display: flex; justify-content: space-between; align-items: center">{label("OPTIONAL")}<span style="font-size: 14px; font-weight: 800; color: {MUTED}">Uses data</span></div>
{title("Ask AI to make a poster", "Fill in the gaps. Copy. Paste it into the AI app.", 22)}
<div style="display: flex; flex-direction: column; gap: 8px; padding: 14px; border-radius: 22px; background: #FFFFFF; {SHADOW}">
<p style="margin: 0; font-size: 15px; line-height: 27px; font-weight: 800; color: {INK}">Make a simple, bright poster for a small home business. Business name: {blank("Mariam's Sambal")}. I sell: {blank("fresh sambal")}. Price: {blank("RM12 a jar")}. Add the words “Order on WhatsApp”. Use big letters that are easy to read on a phone.</p>
<button style="align-self: flex-start; height: 44px; padding: 0 16px; border-radius: 999px; border: none; background: {CORAL_BG}; color: {CORAL_TXT}; display: flex; align-items: center; gap: 6px; font-size: 15px; font-weight: 800">{ic("copy", 18)}Copy</button>
</div>
{card(rrow, "background: #FFFBEB; gap: 8px")}''',
    bottom([secondary("#", "ChatGPT", "link", grow=True), secondary("#", "Gemini", "link", grow=True)]))

# 17. 2.4 Where to sell ---------------------------------------------------------------------------------------
places = [("chat", "WhatsApp Status", "Your contacts see it for 1 day.", True), ("users", "WhatsApp groups", "Community and neighbour groups.", True),
          ("book", "A Facebook page", "A page just for your shop.", False), ("users", "Local Facebook groups", "Groups for your area.", False),
          ("shop", "Facebook Marketplace", "For things. Check the rules for food.", False)]
plrow = ""
for icn, t, d, best in places:
    plrow += (f'<div style="display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 20px; background: #FFFFFF; {SHADOW}">{dot(icn, "#E7DDF4", PLUM, 40, 20)}'
              f'<span style="flex: 1; display: flex; flex-direction: column; align-items: flex-start; gap: 2px"><span style="font-size: 16px; font-weight: 900">{t}</span><span style="font-size: 13px; font-weight: 700; color: {MUTED}">{d}</span>'
              + (f'<span style="margin-top: 2px; padding: 2px 10px; border-radius: 999px; background: {GREEN_BG}; color: {GREEN_TXT}; font-size: 12px; font-weight: 900">Best for food</span>' if best else "")
              + f'</span><span style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 50%; background: {CORAL_BG}; color: {CORAL_TXT}; display: flex; align-items: center; justify-content: center">{ic("speaker", 18)}</span></div>')
add("L24WhereSell.dc.html", "Lesson 2.4: where to sell", f'''
{topbar("M2Lessons.dc.html", "Lesson 2.4", 1)}
{watched("Where to post, and selling safely · 2 min")}
{title("Where can you sell?", "Tap to hear about each one.", 24)}
<div style="display: flex; flex-direction: column; gap: 8px">{plrow}</div>''', bottom([primary("L24Caption.dc.html", "Next", "arrow")]))

# 18. 2.4 Write a caption --------------------------------------------------------------------------------------
checks = [("Price shown", True), ("How to order", True), ("No home address", True)]
ckrow = "".join(
    f'<span style="height: 36px; padding: 0 12px; border-radius: 999px; background: {GREEN_BG}; color: {GREEN_TXT}; display: inline-flex; align-items: center; gap: 4px; font-size: 14px; font-weight: 800">{ic("check", 14, 3)}{t}</span>'
    for t, _ in checks)
add("L24Caption.dc.html", "Lesson 2.4: write a caption", f'''
{topbar("L24WhereSell.dc.html", "Lesson 2.4", 1)}
{title("Write a caption", "Fill in the gaps. Tap a gap to type or speak.", 24)}
<div style="display: flex; gap: 12px; padding: 14px; border-radius: 24px; background: #FFFFFF; {SHADOW}">
<div style="width: 72px; height: 88px; flex-shrink: 0; border-radius: 14px; background: #FFE1D9; display: flex; align-items: center; justify-content: center">{jar(46)}</div>
<p style="margin: 0; font-size: 17px; line-height: 31px; font-weight: 800; color: {INK}">Fresh {blank("sambal")}. Only RM{blank("12")} a jar. Order by {blank("Thursday")}. Collect at {blank("the market")}.</p>
</div>
{card(f'<span style="font-size: 16px; font-weight: 900; color: {PLUM}">Check it</span><div style="display: flex; flex-wrap: wrap; gap: 8px">{ckrow}</div>')}
<div style="display: flex; gap: 10px">
<button style="flex: 1; height: 52px; border-radius: 18px; border: none; background: {CORAL_BG}; color: {CORAL_TXT}; display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 15px; font-weight: 800">{ic("copy", 18)}Copy caption</button>
<button style="flex: 1; height: 52px; border-radius: 18px; border: 2.5px dashed #C9A9D6; background: transparent; color: {PLUM}; display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 15px; font-weight: 800">{ic("link", 18)}Post for real</button>
</div>''', bottom([primary("L24Comments.dc.html", "Next: answer comments", "arrow")]))

# 19. 2.4 Answer comments ------------------------------------------------------------------------------------
def reply(text, sel=False):
    return (f'<button style="display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 20px; border: none; text-align: left; background: {"#FFF4F0" if sel else "#FFFFFF"}; color: {INK}; '
            f'{"outline: 3px solid " + ACCENT + ";" if sel else ""} {SHADOW}"><span style="flex: 1; font-size: 16px; line-height: 21px; font-weight: 800">{text}</span>'
            f'<span style="color: {CORAL_TXT}">{ic("speaker", 18)}</span></button>')


add("L24Comments.dc.html", "Lesson 2.4: answer comments", f'''
{topbar("L24Caption.dc.html", "Lesson 2.4", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{label("ANSWER COMMENTS")}<span style="font-size: 15px; font-weight: 800; color: {MUTED}">3 of 3</span></div>
<div style="display: flex; gap: 10px; align-items: flex-start">{dot("users", "#E7DDF4", PLUM, 40, 20)}
<div style="flex: 1; display: flex; flex-direction: column; gap: 2px; padding: 12px 14px; border-radius: 6px 22px 22px 22px; background: #FFFFFF; {SHADOW}">
<span style="font-size: 13px; font-weight: 800; color: {MUTED}">A buyer comments</span><span style="font-size: 19px; line-height: 25px; font-weight: 900">Can you deliver to my house?</span></div></div>
<span style="font-size: 16px; font-weight: 900; color: {PLUM}">Pick your reply</span>
<div style="display: flex; flex-direction: column; gap: 8px">
{reply("Yes! Send me your address.")}
{reply("Thank you! You can collect at the market on Saturday morning.", True)}
{reply("No.")}
</div>
<div style="display: flex; flex-direction: column; gap: 8px; padding: 14px 16px; border-radius: 22px; background: #E3F3EA">
<span style="display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 900; color: #23603F">{ic("check", 18, 3)}One thing you did well</span>
<span style="font-size: 15px; line-height: 21px; font-weight: 700">You said thank you and gave a safe pickup place.</span>
<span style="display: flex; align-items: center; gap: 8px; margin-top: 2px; font-size: 16px; font-weight: 900; color: {CORAL_TXT}">{ic("bulb", 18)}One thing to try</span>
<span style="font-size: 15px; line-height: 21px; font-weight: 700">Say the time too, so they know when to come.</span>
</div>''', bottom([primary("L24SafeQuiz.dc.html", "Next: safe selling", "arrow")]))

# 20. 2.4 Safe selling quiz ------------------------------------------------------------------------------------
add("L24SafeQuiz.dc.html", "Lesson 2.4: safe selling", f'''
{topbar("L24Comments.dc.html", "Lesson 2.4", 1)}
<div style="display: flex; justify-content: space-between; align-items: center">{label("SAFE SELLING")}<span style="font-size: 15px; font-weight: 800; color: {MUTED}">2 of 4</span></div>
{title("A buyer wants to meet. Where?", None, 24)}
<div style="display: flex; flex-direction: column; gap: 10px">
<button style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 22px; border: none; text-align: left; background: #FFFFFF; color: {INK}; {SHADOW}">{dot("home", "#F3E6EE", PLUM, 44, 22)}<span style="flex: 1; font-size: 17px; font-weight: 900">At my home</span></button>
<button style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 22px; border: none; text-align: left; background: #F2FAF5; color: {INK}; outline: 3px solid {GREEN}; {SHADOW}">{dot("shop", GREEN_BG, GREEN_TXT, 44, 22)}<span style="flex: 1; font-size: 17px; font-weight: 900">At the market, in the daytime</span>{ic("check", 22, 3)}</button>
<button style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 22px; border: none; text-align: left; background: #FFFFFF; color: {INK}; {SHADOW}">{dot("moon", "#F3E6EE", PLUM, 44, 22)}<span style="flex: 1; font-size: 17px; font-weight: 900">At night, wherever they say</span></button>
</div>
<div style="display: flex; flex-direction: column; gap: 8px; padding: 16px; border-radius: 24px; background: #E3F3EA">
<span style="display: flex; align-items: center; gap: 8px; font-size: 18px; font-weight: 900; color: #23603F">{ic("check", 20, 3)}Yes! A public place is safer.</span>
<span style="font-size: 16px; line-height: 23px; font-weight: 700">Go in the daytime, and bring someone with you.</span>
</div>''', bottom([primary("L24SafeQuiz.dc.html", "Next question", "arrow")]))

os.makedirs(OUT, exist_ok=True)
for f, src in S.items():
    open(os.path.join(OUT, f), "w").write(src)
print("\n".join(f"{f} {len(s)}" for f, s in S.items()))
