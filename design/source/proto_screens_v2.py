"""New Module 1 screens for the 4-lesson restructure (21 December 2026).

Same building blocks as proto_screens.py. Usage: python3 proto_screens_v2.py <out dir>
Content comes from curriculum.md section 3.
"""
import sys, os
from proto_lib import *

# A few extra stroke icons, same style as P.
P.update({
    "help": '<circle cx="12" cy="12" r="9"></circle><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7"></path><path d="M12 17h.01"></path>',
    "sunset": '<path d="M3 18h18"></path><path d="M7 18a5 5 0 0 1 10 0"></path><path d="M12 7v3M5.6 10.6l1.4 1.4M18.4 10.6L17 12"></path>',
    "clock": '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
    "eye": '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"></path><circle cx="12" cy="12" r="2.5"></circle>',
    "smile": '<circle cx="12" cy="12" r="9"></circle><path d="M8.5 14a4 4 0 0 0 7 0"></path><path d="M9 9.5h.01M15 9.5h.01"></path>',
    "person": '<circle cx="12" cy="4.5" r="2.5"></circle><path d="M12 8v7M7 10.5l5-1.5 5 1.5M9 21l3-6 3 6"></path>',
    "shield": '<path d="M12 3l8 3v6c0 4.5-3.5 8-8 9-4.5-1-8-4.5-8-9V6z"></path>',
    "pausec": '<circle cx="12" cy="12" r="9"></circle><path d="M10 9v6M14 9v6"></path>',
    "skip": '<path d="M5 6l8 6-8 6z"></path><path d="M17 6v12"></path>',
})

OUT = sys.argv[1]
S = {}

BLOB = '<div style="position: absolute; left: -70px; top: -90px; width: 260px; height: 260px; border-radius: 50%; background: #F6DDE5"></div>'
GREEN, GREEN_BG, GREEN_TXT = "#3E9B6E", "#DDF0E5", "#2F7A55"


def add(file, name, body, extra=BLOB, after="", h=844):
    S[file] = page(name, body, extra, after, 390, h)


def label(text):
    return f'<span style="font-size: 15px; font-weight: 900; letter-spacing: 0.06em; color: {CORAL_TXT}">{esc(text)}</span>'


def icon_dot(icn, bg, c, size=40, isz=20):
    return (f'<span style="width: {size}px; height: {size}px; flex-shrink: 0; border-radius: 50%; background: {bg}; color: {c}; '
            f'display: flex; align-items: center; justify-content: center">{ic(icn, isz)}</span>')


def tick(name, on):
    mark = (f'<span style="width: 22px; height: 22px; flex-shrink: 0; border-radius: 7px; background: {GREEN if on else "#FFFFFF"}; border: 2px solid {GREEN if on else "#C9A9D6"}; '
            f'color: #FFFFFF; display: flex; align-items: center; justify-content: center; box-sizing: border-box">{ic("check", 14, 3.4) if on else ""}</span>')
    return (f'<button style="height: 44px; padding: 0 14px 0 10px; border-radius: 999px; border: none; background: {"#FFF4F0" if on else "#FFFFFF"}; color: {INK}; '
            f'display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 800; {"outline: 2.5px solid " + ACCENT + ";" if on else ""} {SHADOW}">{mark}{esc(name)}</button>')


def chip(icn, name):
    return (f'<span style="height: 34px; padding: 0 10px 0 8px; border-radius: 999px; background: #F3E6EE; color: {INK}; display: inline-flex; align-items: center; gap: 5px; '
            f'font-size: 13px; font-weight: 800"><span style="color: {PLUM}">{ic(icn, 16)}</span>{esc(name)}</span>')


def card_grid(items, cols=3, h=96):
    out = ""
    for icn, name, sel in items:
        badge = (f'<span style="position: absolute; right: 8px; top: 8px; width: 22px; height: 22px; border-radius: 50%; background: {CORAL}; color: #FFFFFF; '
                 f'display: flex; align-items: center; justify-content: center">{ic("check", 14, 3.4)}</span>' if sel else "")
        out += (f'<button style="position: relative; height: {h}px; padding: 8px 6px; border-radius: 22px; border: none; background: {"#FFF4F0" if sel else "#FFFFFF"}; color: {INK}; '
                f'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; font-size: 13px; line-height: 16px; font-weight: 800; '
                f'{"outline: 3px solid " + ACCENT + ";" if sel else ""} {SHADOW}">{badge}<span style="color: {PLUM if sel else MUTED}">{ic(icn, 28)}</span>{esc(name)}</button>')
    return f'<div style="display: grid; grid-template-columns: repeat({cols}, minmax(0, 1fr)); gap: 10px">{out}</div>'


def skip_link(href):
    return f'<a href="{href}" style="flex: 1; height: 40px; display: flex; align-items: center; justify-content: center; color: {MUTED}; font-size: 15px; font-weight: 800">Skip for now</a>'


# A. Module 1 page with 4 lessons -----------------------------------------------------------
lessons = [("star", "1.1", "Welcome and my strengths", "About 13 min"),
           ("bulb", "1.2", "From strengths to ideas", "About 12 min"),
           ("image", "1.3", "My dream and my goals", "About 13 min"),
           ("chat", "1.4", "Speak up", "About 14 min")]
bub = ""
for i, (icn, n, name, mins) in enumerate(lessons):
    if i == 0:
        bub += (f'<a href="L11Watch.dc.html" style="display: flex; align-items: center; gap: 12px; padding: 14px 12px 14px 14px; border-radius: 28px; background: {PLUM}; color: #FFFFFF; '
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
add("M1Lessons4.dc.html", "Module 1 lessons (4 lessons)", f'''
{topbar(None, "Module 1")}
<div style="display: flex; flex-direction: column; gap: 6px">
<h1 style="margin: 0; font-size: 30px; line-height: 36px; font-weight: 900; color: {PLUM}">My strengths</h1>
<p style="margin: 0; font-size: 16px; line-height: 22px; font-weight: 700; color: {MUTED}">4 lessons. About 10 to 15 minutes each. You can stop and come back.</p>
<div style="display: flex; align-items: center; gap: 10px; margin-top: 4px"><div style="flex: 1; height: 10px; border-radius: 999px; background: #E8D3DE"></div><span style="font-size: 14px; font-weight: 800; color: {MUTED}">0 of 4</span></div>
</div>
<div style="display: flex; flex-direction: column; gap: 12px">{bub}</div>''')

# B. 1.1 My safe space ------------------------------------------------------------------------
promises = [("lock", "What you make stays on your phone."), ("skip", "You can skip any step."),
            ("check", "There are no wrong answers."), ("pausec", "You can stop and come back.")]
prow = "".join(
    f'<div style="display: flex; align-items: center; gap: 12px">{icon_dot(icn, GREEN_BG, GREEN_TXT, 36, 18)}'
    f'<span style="font-size: 16px; line-height: 21px; font-weight: 800; color: {INK}">{t}</span></div>' for icn, t in promises)
mine = [("I will be kind to myself", True), ("I will try one small thing", True), ("I can go slowly", False),
        ("I can ask for help", False), ("Mistakes help me learn", False)]
add("L11SafeSpace.dc.html", "Lesson 1.1: my safe space", f'''
{topbar("L11Watch.dc.html", "Lesson 1.1", 1)}
{title("This is your safe space", None, 24)}
<div style="display: flex; flex-direction: column; gap: 12px; padding: 16px; border-radius: 24px; background: #FFFFFF; {SHADOW}">
<div style="display: flex; align-items: center; gap: 8px; color: {GREEN_TXT}">{ic("shield", 20)}<span style="font-size: 16px; font-weight: 900">Our promises to you</span></div>
{prow}
</div>
<div style="display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 17px; font-weight: 900; color: {PLUM}">Your promises to yourself</span>
<span style="margin-top: -6px; font-size: 15px; font-weight: 700; color: {MUTED}">Tap any that feel right.</span>
<div style="display: flex; flex-wrap: wrap; gap: 8px">{"".join(tick(t, on) for t, on in mine)}</div>
</div>''', after=bottom([secondary("L16Meter.dc.html", "Skip"), primary("L16Meter.dc.html", "Next", "arrow")]))

# C. 1.1 Strengths people see in me (second page of the skills map) -----------------------------
tabs = (f'<div style="display: flex; padding: 4px; border-radius: 999px; background: #F3E6EE">'
        f'<span style="flex: 1; height: 40px; border-radius: 999px; color: {MUTED}; display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 15px; font-weight: 800">{ic("hand", 18)}My skills</span>'
        f'<span style="flex: 1; height: 40px; border-radius: 999px; background: #FFFFFF; color: {PLUM}; display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 15px; font-weight: 900; {SHADOW}">{ic("heart", 18)}My strengths</span></div>')
strengths = [("moon", "Patience", True), ("star", "Courage", False), ("sun", "Faith", True), ("heart", "Kindness", True),
             ("hand", "Hard work", False), ("leaf", "Staying calm", False)]
add("L11Strengths.dc.html", "Lesson 1.1: strengths people see in me", f'''
{topbar("L12.dc.html", "Lesson 1.1", 1)}
{tabs}
{title("What strengths do people see in you?", "Tap all that fit you.", 24)}
{card_grid(strengths)}
<div style="display: flex; gap: 10px">
<button style="flex: 1; height: 56px; border-radius: 20px; border: 2.5px dashed #C9A9D6; background: transparent; color: {PLUM}; display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 15px; font-weight: 800">{ic("type", 20)}Write my own</button>
<button style="flex: 1; height: 56px; border-radius: 20px; border: 2.5px dashed #C9A9D6; background: transparent; color: {PLUM}; display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 15px; font-weight: 800">{ic("mic", 20)}Say my own</button>
</div>
{private_note()}''', after=bottom([primary("L11Record.dc.html", "Next", "arrow")]))

# D. Recap (pattern for 1.2, 1.3 and 1.4; shown for 1.2) -----------------------------------------
mapcards = [("pot", "Cooking", True), ("child", "Caring for children", False), ("chat", "Talking to people", False),
            ("phone", "Using a phone", False), ("moon", "Patience", False), ("heart", "Kindness", False)]
add("L12Recap.dc.html", "Lesson 1.2: recap", f'''
{topbar("M1Lessons4.dc.html", "Lesson 1.2", 0)}
{label("QUICK RECAP")}
{title("Last time, you made your map", "Tap the card you are most proud of.", 24)}
{card_grid(mapcards)}
<div style="display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 24px; background: #E3F3EA">
{icon_dot("star", GREEN, "#FFFFFF", 40, 20)}
<span style="flex: 1; font-size: 16px; line-height: 22px; font-weight: 800; color: {INK}">Cooking! That is a real strength. Today we turn it into ideas.</span>
</div>''', after=bottom([primary("L12Examples.dc.html", "Next", "arrow")]))

# E. 1.2 Overlap examples -----------------------------------------------------------------------
examples = [
    ([("pot", "Cooking"), ("phone", "Phone"), ("users", "Neighbours")], "pot", "#FFE1D9", CORAL_TXT, "Weekly meal orders on WhatsApp"),
    ([("scissors", "Sewing"), ("globe", "Two languages")], "scissors", "#E7DDF4", PLUM, "Repairs for families who speak your language"),
    ([("pencil", "Drawing"), ("image", "Canva")], "pencil", "#FDE7C8", "#9A5200", "Name labels and greeting cards"),
]
ex = ""
for parts, icn, bg, c, result in examples:
    plus = f'<span style="color: {CORAL}">{ic("plus", 12, 3)}</span>'
    chips = plus.join(chip(i, n) for i, n in parts)
    ex += (f'<button style="display: flex; flex-direction: column; gap: 10px; padding: 14px; border-radius: 24px; border: none; background: #FFFFFF; text-align: left; color: {INK}; {SHADOW}">'
           f'<span style="display: flex; flex-wrap: wrap; align-items: center; gap: 2px">{chips}</span>'
           f'<span style="display: flex; align-items: center; gap: 10px">{icon_dot(icn, bg, c, 40, 20)}'
           f'<span style="flex: 1; font-size: 17px; line-height: 22px; font-weight: 900">{result}</span>'
           f'<span style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 50%; background: {CORAL_BG}; color: {CORAL_TXT}; display: flex; align-items: center; justify-content: center">{ic("speaker", 20)}</span></span></button>')
add("L12Examples.dc.html", "Lesson 1.2: ideas from other women", f'''
{topbar("L12Recap.dc.html", "Lesson 1.2", 1)}
{watched("Mariam's story · 3 min")}
{title("Mix what you have", "Other women mixed their cards like this. Tap to hear.", 24)}
<div style="display: flex; flex-direction: column; gap: 12px">{ex}</div>''', after=bottom([primary("L13Mix.dc.html", "Now mix my cards", "arrow")]))

# F. 1.2 Idea check ------------------------------------------------------------------------------
def answer(icn, text, sel, bg, c):
    return (f'<button style="flex: 1; height: 44px; border-radius: 999px; border: none; background: {bg if sel else "#FFFFFF"}; color: {c if sel else MUTED}; '
            f'display: flex; align-items: center; justify-content: center; gap: 4px; font-size: 14px; font-weight: 800; '
            f'{"outline: 2.5px solid " + c + ";" if sel else ""} {SHADOW}">{ic(icn, 16, 2.6)}{text}</button>')


def question(q, pick):
    opts = [("check", "Yes", GREEN_BG, GREEN_TXT), ("help", "Not sure", "#FFF1C2", "#7A5600"), ("x", "No", "#F3E6EE", PLUM)]
    btns = "".join(answer(i, t, t == pick, bg, c) for i, t, bg, c in opts)
    return (f'<div style="display: flex; flex-direction: column; gap: 10px; padding: 14px; border-radius: 22px; background: #FFFFFF; {SHADOW}">'
            f'<span style="font-size: 17px; line-height: 22px; font-weight: 900; color: {INK}">{q}</span>'
            f'<div style="display: flex; gap: 8px">{btns}</div></div>')


add("L12IdeaCheck.dc.html", "Lesson 1.2: idea check", f'''
{topbar("L13Mix.dc.html", "Lesson 1.2", 1)}
<div style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 24px; background: #FFFFFF; outline: 3px solid {ACCENT}; {SHADOW}">
{icon_dot("bulb", "#FFF1C2", "#8A6100", 44, 24)}
<div style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 13px; font-weight: 900; letter-spacing: 0.06em; color: {CORAL_TXT}">CHECK IDEA 1 OF 3</span><span style="font-size: 17px; font-weight: 900">Weekly home meals</span></div>
</div>
{question("I can start this month with what I have.", "Yes")}
{question("People near me would buy it.", "Yes")}
{question("It is safe and legal for me to do.", "Not sure")}
<div style="display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 20px; background: #FFF1C2; color: #5C4100; font-size: 15px; line-height: 20px; font-weight: 800">{ic("users", 20)}That is okay. Ask CSB. They can help you check.</div>''',
    after=bottom([primary("L13Ideas.dc.html", "Next idea", "arrow")]))

# G. 1.3 First-step plan: what and when ------------------------------------------------------------
def blank(text):
    return (f'<span style="display: inline-block; margin: 3px 0; padding: 2px 10px; border-radius: 10px; background: {CORAL_BG}; color: {CORAL_TXT}; '
            f'border-bottom: 2.5px solid {ACCENT}">{text}</span>')


days = "".join(
    f'<button style="height: 44px; border-radius: 14px; border: none; background: {PLUM if d == "Tue" else "#FFFFFF"}; color: {"#FFFFFF" if d == "Tue" else INK}; '
    f'font-size: 13px; font-weight: 900; {SHADOW}">{d}</button>' for d in ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])
times = "".join(
    f'<button style="height: 76px; border-radius: 20px; border: none; background: {"#FFF4F0" if sel else "#FFFFFF"}; color: {INK}; display: flex; flex-direction: column; '
    f'align-items: center; justify-content: center; gap: 4px; font-size: 13px; font-weight: 800; {"outline: 3px solid " + ACCENT + ";" if sel else ""} {SHADOW}">'
    f'<span style="color: {PLUM}">{ic(i, 24)}</span>{n}</button>'
    for i, n, sel in [("sun", "Morning", False), ("sunset", "Afternoon", False), ("moon", "Evening", False), ("child", "Nap time", True)])
add("L13FirstStep.dc.html", "Lesson 1.3: my first step", f'''
{topbar("L15Goals.dc.html", "Lesson 1.3", 1)}
{title("My first step", "A small step with a set time is easier to do.", 24)}
<div style="display: flex; flex-direction: column; gap: 10px; padding: 16px; border-radius: 24px; background: #FFFFFF; {SHADOW}">
<div style="display: flex; align-items: center; gap: 10px">{icon_dot("arrow", "#FDE7C8", "#9A5200")}<span style="flex: 1; font-size: 17px; font-weight: 900; color: {PLUM}">What will I do?</span>{round_btn("mic", "Say it", None, CORAL_BG, CORAL_TXT, 44)}</div>
<p style="margin: 0; font-size: 18px; line-height: 32px; font-weight: 800; color: {INK}">My first step is to {blank("take 3 photos of my food")}.</p>
</div>
<div style="display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 17px; font-weight: 900; color: {PLUM}">When?</span>
<div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 5px">{days}</div>
<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px">{times}</div>
</div>''', after=bottom([primary("L13IfThen.dc.html", "Next", "arrow")]))

# H. 1.3 First-step plan: if something stops me ------------------------------------------------------
barriers = [("clock", "No time", True), ("child", "The children need me", False), ("coins", "No money to start", False),
            ("smile", "I feel shy", False), ("phone", "My phone or data", False), ("pencil", "Something else", False)]
add("L13IfThen.dc.html", "Lesson 1.3: if something stops me", f'''
{topbar("L13FirstStep.dc.html", "Lesson 1.3", 1)}
{title("What could stop you?", "Pick one. Then make a small plan.", 24)}
{card_grid(barriers, 3, 88)}
<div style="display: flex; flex-direction: column; gap: 10px; padding: 16px; border-radius: 24px; background: #FFFFFF; outline: 3px solid {ACCENT}; {SHADOW}">
<div style="display: flex; align-items: center; gap: 10px">{icon_dot("bulb", "#FFF1C2", "#8A6100")}<span style="flex: 1; font-size: 17px; font-weight: 900; color: {PLUM}">My plan</span>{round_btn("pencil", "Change it", None, "#F3E6EE", PLUM, 44)}</div>
<p style="margin: 0; font-size: 18px; line-height: 32px; font-weight: 800; color: {INK}">If I have no time, I will {blank("do it at nap time")}.</p>
</div>''', after=bottom([secondary("L13Ideas.dc.html", "Skip"), primary("LessonDone.dc.html", "Save my plan", "check")]))

# I. 1.4 Hear an example -----------------------------------------------------------------------------
def line(t):
    return (f'<button style="display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 20px; border: none; background: #FFFFFF; text-align: left; color: {INK}; '
            f'font-size: 16px; line-height: 22px; font-weight: 800; {SHADOW}"><span style="flex: 1">{t}</span>'
            f'<span style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 50%; background: {CORAL_BG}; color: {CORAL_TXT}; display: flex; align-items: center; justify-content: center">{ic("speaker", 18)}</span></button>')


add("L14Example.dc.html", "Lesson 1.4: hear an example", f'''
{topbar("L11Watch.dc.html", "Lesson 1.4", 1)}
{title("Hear Mariam say it", "Listen. Then you will try.", 24)}
<div style="display: flex; flex-direction: column; gap: 14px; padding: 18px; border-radius: 28px; background: {PLUM}; color: #FFFFFF; box-shadow: 0 10px 24px rgba(91,42,110,0.25)">
<div style="display: flex; align-items: center; gap: 10px">{icon_dot("flower", "#FFE1D9", CORAL_TXT, 44, 22)}<span style="flex: 1; font-size: 17px; font-weight: 900">Mariam</span>
<span style="width: 52px; height: 52px; border-radius: 50%; background: #FFFFFF; color: {CORAL}; display: flex; align-items: center; justify-content: center">{ic("play", 24)}</span></div>
<p style="margin: 0; font-size: 21px; line-height: 30px; font-weight: 900">“Hello, my name is Mariam. I make fresh sambal. The price is RM12 a jar.”</p>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<span style="font-size: 17px; font-weight: 900; color: {PLUM}">More ways to say it</span>
{line("“Hello, I sell homemade traditional cakes. They are freshly made every morning.”")}
{line("“All the ingredients are halal, and I prepare everything myself at home.”")}
</div>''', after=bottom([primary("L14Body.dc.html", "Next", "arrow")]))

# J. 1.4 Body language --------------------------------------------------------------------------------
tips = [("person", "Stand tall", "Shoulders back."), ("eye", "Look up", "Look at the person."),
        ("smile", "Smile", "It helps you feel ready."), ("leaf", "Breathe", "One slow breath in and out.")]
trows = "".join(
    f'<div style="display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 20px; background: #FFFFFF; {SHADOW}">'
    f'{icon_dot(i, "#E7DDF4", PLUM, 48, 24)}<span style="flex: 1; display: flex; flex-direction: column; gap: 1px">'
    f'<span style="font-size: 17px; font-weight: 900; color: {INK}">{t}</span><span style="font-size: 14px; font-weight: 700; color: {MUTED}">{d}</span></span></div>'
    for i, t, d in tips)
add("L14Body.dc.html", "Lesson 1.4: body language", f'''
{topbar("L14Example.dc.html", "Lesson 1.4", 1)}
{title("Get ready to speak", "Try each one now.", 24)}
<div style="display: flex; flex-direction: column; gap: 10px">{trows}</div>
<button style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 20px; border: 2.5px dashed #C9A9D6; background: transparent; text-align: left; color: {PLUM}">
{ic("camera", 24)}<span style="flex: 1; display: flex; flex-direction: column; gap: 1px"><span style="font-size: 16px; font-weight: 900">Use my camera as a mirror</span>
<span style="font-size: 14px; font-weight: 700; color: {MUTED}">Optional. Nothing is recorded.</span></span></button>''',
    after=bottom([primary("L14Phrases.dc.html", "I'm ready", "arrow")]))

# K. 1.4 Phrasebank ------------------------------------------------------------------------------------
phrases = [("Hello, welcome.", "Selamat datang.", False), ("This is made fresh.", "Ini dibuat segar.", False),
           ("The price is RM12.", "Harganya RM12.", True), ("Thank you for your order.", "Terima kasih atas pesanan anda.", False)]
prs = ""
for en, ms, now in phrases:
    prs += (f'<div style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 20px; background: {"#FFF4F0" if now else "#FFFFFF"}; '
            f'{"outline: 3px solid " + ACCENT + ";" if now else ""} {SHADOW}">'
            f'<button aria-label="Listen" style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 50%; border: none; background: {PLUM}; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic("play", 18)}</button>'
            f'<span style="flex: 1; display: flex; flex-direction: column; gap: 1px"><span style="font-size: 17px; line-height: 22px; font-weight: 900; color: {INK}">{en}</span>'
            f'<span style="font-size: 14px; font-weight: 700; color: {MUTED}">{ms}</span></span>'
            + (f'<span style="padding: 4px 10px; border-radius: 999px; background: {CORAL}; color: #FFFFFF; font-size: 12px; font-weight: 900">Say it</span>' if now else "")
            + '</div>')
add("L14Phrases.dc.html", "Lesson 1.4: phrases", f'''
{topbar("L14Body.dc.html", "Lesson 1.4", 1)}
{title("Useful phrases", "Listen. Then say it out loud.", 24)}
<div style="display: flex; flex-direction: column; gap: 10px">{prs}</div>
{private_note("Just practise. Nothing is recorded.")}''', after=bottom([primary("L17Say.dc.html", "Next", "arrow")]))

# L. Home with This week challenges (scrolls) --------------------------------------------------------------
def challenge(icn, bg, c, t, sub, done):
    box = (f'<span style="width: 32px; height: 32px; flex-shrink: 0; box-sizing: border-box; border-radius: 10px; background: {GREEN if done else "#FFFFFF"}; '
           f'border: 2.5px solid {GREEN if done else "#C9A9D6"}; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic("check", 18, 3.2) if done else ""}</span>')
    return (f'<button style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 22px; border: none; background: #FFFFFF; text-align: left; color: {INK}; {SHADOW}">'
            f'{icon_dot(icn, bg, c, 40, 20)}<span style="flex: 1; display: flex; flex-direction: column; gap: 1px">'
            f'<span style="font-size: 16px; line-height: 21px; font-weight: 900; {"color: " + MUTED + ";" if done else ""}">{t}</span>'
            f'<span style="font-size: 13px; font-weight: 700; color: {MUTED}">{sub}</span></span>{box}</button>')


def mod(icn, bg, c, name, status, scol, done=False, hl=False):
    chk = (f'<div style="width: 26px; height: 26px; border-radius: 50%; background: {GREEN}; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic("check", 16, 3)}</div>' if done else "")
    return (f'<a href="#" style="display: flex; flex-direction: column; gap: 6px; padding: 14px; border-radius: 24px; background: #FFFFFF; text-decoration: none; color: {INK}; {SHADOW}{"; outline: 2.5px solid " + ACCENT if hl else ""}">'
            f'<div style="display: flex; justify-content: space-between; align-items: center"><div style="width: 42px; height: 42px; border-radius: 50%; background: {bg}; color: {c}; display: flex; align-items: center; justify-content: center">{ic(icn, 22)}</div>{chk}</div>'
            f'<span style="font-size: 16px; font-weight: 900">{name}</span><span style="font-size: 13px; font-weight: 700; color: {scol}">{status}</span></a>')


def navi(icn, n):
    return (f'<a href="#" style="width: 56px; height: 48px; color: {MUTED}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; '
            f'text-decoration: none; font-size: 12px; font-weight: 800">{ic(icn, 22)}{n}</a>')


home_nav = f'''<nav style="position: absolute; left: 0; right: 0; bottom: 0; height: 76px; box-sizing: border-box; padding: 0 16px; background: #FFFFFF; border-radius: 28px 28px 0 0; box-shadow: 0 -6px 20px rgba(91,42,110,0.08); display: flex; align-items: center; justify-content: space-around">
<a href="#" aria-current="page" style="height: 48px; padding: 0 16px; border-radius: 999px; background: {PLUM}; color: #FFFFFF; display: flex; align-items: center; gap: 8px; text-decoration: none; font-size: 15px; font-weight: 800">{ic("home", 22)}Home</a>
{navi("grid", "Modules")}{navi("bag", "My Kit")}{navi("book", "Library")}</nav>'''
add("HomeThisWeek.dc.html", "Home with This week", f'''
<div style="display: flex; align-items: center; justify-content: space-between">
<div style="display: flex; align-items: center; gap: 8px">{logo(34)}<span style="font-size: 20px; font-weight: 900; letter-spacing: -0.01em; color: {PLUM}">Empower<span style="color: {CORAL}">HER</span></span></div>
{round_btn("gear", "Settings")}
</div>
<div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 12px">
<div style="display: flex; flex-direction: column; gap: 2px">
<h1 style="margin: 0; font-size: 30px; line-height: 36px; font-weight: 900; color: {PLUM}">Hi, Mariam</h1>
<p style="margin: 0; font-size: 16px; line-height: 22px; font-weight: 700; color: {MUTED}">Module 1 done. Well done!</p>
</div>
<button style="height: 44px; padding: 0 16px; border-radius: 999px; border: none; background: {CORAL_BG}; color: {CORAL_TXT}; font-size: 15px; font-weight: 800; display: flex; align-items: center; gap: 6px">{ic("speaker", 20)}Listen</button>
</div>
<a href="#" style="display: flex; align-items: center; gap: 14px; padding: 20px; border-radius: 28px; background: {PLUM}; color: #FFFFFF; text-decoration: none; box-shadow: 0 10px 24px rgba(91,42,110,0.25)">
<div style="flex: 1; display: flex; flex-direction: column; gap: 6px; min-width: 0">
<span style="font-size: 13px; font-weight: 800; letter-spacing: 0.08em; color: #FFC9BC">START NEXT</span>
<span style="font-size: 21px; line-height: 26px; font-weight: 900">Phone basics and safety</span>
<span style="font-size: 14px; font-weight: 700; color: #EBD9F0">Phone and online · Lesson 1 of 4</span>
</div>
<div style="width: 64px; height: 64px; flex-shrink: 0; border-radius: 50%; background: #FFFFFF; color: {CORAL}; display: flex; align-items: center; justify-content: center">{ic("play", 30)}</div>
</a>
<div style="display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; align-items: baseline; justify-content: space-between"><h2 style="margin: 0; font-size: 19px; font-weight: 900; color: {PLUM}">This week</h2><span style="font-size: 13px; font-weight: 800; color: {MUTED}">Optional</span></div>
{challenge("mic", CORAL_BG, CORAL_TXT, "Ask someone: “What am I good at?”", "From lesson 1.1", True)}
{challenge("arrow", "#FDE7C8", "#9A5200", "Do my first step: take 3 photos", "Tuesday, nap time", False)}
</div>
<div style="display: flex; flex-direction: column; gap: 10px">
<h2 style="margin: 0; font-size: 19px; font-weight: 900; color: {PLUM}">My modules</h2>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
{mod("star", "#FDE7C8", "#B35C00", "My strengths", "Done", GREEN_TXT, done=True)}
{mod("phone", CORAL_BG, "#C2452D", "Phone and online", "Start here", CORAL_TXT, hl=True)}
{mod("coins", GREEN_BG, GREEN_TXT, "Money", "Open now", MUTED)}
{mod("shop", "#E7DDF4", PLUM, "My business", "Open now", MUTED)}
</div>
</div>''', after=home_nav, h=960)

os.makedirs(OUT, exist_ok=True)
for f, src in S.items():
    open(os.path.join(OUT, f), "w").write(src)
print("\n".join(f"{f} {len(s)}" for f, s in S.items()))
