import sys, os
from proto_lib import *

OUT = sys.argv[1]
S = {}  # file -> (title, html)


def add(file, name, body, extra="", after=""):
    S[file] = (name, page(name, body, extra, after))


BLOB = '<div style="position: absolute; left: -70px; top: -90px; width: 260px; height: 260px; border-radius: 50%; background: #F6DDE5"></div>'
BLOB2 = '<div style="position: absolute; right: -90px; bottom: 120px; width: 240px; height: 240px; border-radius: 50%; background: #F6DDE5"></div>'

# 1 Splash -----------------------------------------------------------------
add("Main.dc.html", "Opening screen", f'''
<div style="height: 640px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; text-align: center">
{logo(150)}
<div style="display: flex; flex-direction: column; align-items: center; gap: 6px">
<div style="font-size: 46px; line-height: 50px; font-weight: 900; letter-spacing: -0.02em; color: {PLUM}">Empower<span style="color: {CORAL}">HER</span></div>
<div style="font-size: 15px; font-weight: 800; letter-spacing: 0.32em; color: {MUTED}">ONLINE</div>
</div>
<p style="margin: 8px 0 0; max-width: 280px; font-size: 18px; line-height: 26px; font-weight: 700; color: {MUTED}">Learn at home, one small step at a time.</p>
</div>''', BLOB + BLOB2, bottom([primary("Welcome.dc.html", "Start", "arrow")],
                                 [f'<button style="flex: 1; height: 44px; border: none; background: transparent; color: {PLUM}; display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 15px; font-weight: 800">{ic("globe", 18)}Language: English</button>']))

# 2 Welcome ----------------------------------------------------------------
add("Welcome.dc.html", "Welcome", f'''
<div style="display: flex; align-items: center; gap: 8px">{logo(30)}<span style="font-size: 18px; font-weight: 900; color: {PLUM}">Empower<span style="color: {CORAL}">HER</span></span></div>
{title("Welcome!", "Learn how to start a small business from home. You don't need to be perfect.", 40)}
<a href="#" aria-label="Play the welcome video" style="position: relative; height: 330px; border-radius: 28px; background: {PLUM}; overflow: hidden; display: flex; align-items: center; justify-content: center; text-decoration: none; box-shadow: 0 10px 24px rgba(91,42,110,0.25)">
<div style="position: absolute; left: -40px; bottom: -60px; width: 220px; height: 220px; border-radius: 50%; background: #6E3A82"></div>
<div style="position: absolute; right: 24px; top: 28px; opacity: 0.9">{logo(110, "dark")}</div>
<span style="position: relative; width: 92px; height: 92px; border-radius: 50%; background: #FFFFFF; color: {CORAL}; display: flex; align-items: center; justify-content: center">{ic("play", 42)}</span>
<span style="position: absolute; left: 16px; bottom: 16px; padding: 6px 12px; border-radius: 999px; background: rgba(255,255,255,0.18); color: #FFFFFF; font-size: 14px; font-weight: 800">What is EmpowerHER? · 1 min</span>
</a>''', BLOB, f'''<div style="position: absolute; left: 20px; right: 20px; bottom: 28px; display: flex; align-items: center; justify-content: space-between">
<a href="Home.dc.html" style="height: 48px; display: flex; align-items: center; color: {PLUM}; font-size: 16px; font-weight: 800; text-decoration: underline">I have been here before</a>
<a href="Setup.dc.html" aria-label="Next" style="width: 72px; height: 72px; border-radius: 50%; background: {CORAL}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 18px rgba(208,69,48,0.35)">{ic("arrow", 32, 2.8)}</a>
</div>''')

# 3 Setup ------------------------------------------------------------------
av = [("flower", "#FFE1D9", CORAL_TXT, True), ("star", "#FDE7C8", "#9A5200", False), ("moon", "#E7DDF4", PLUM, False),
      ("leaf", "#DDF0E5", "#2F7A55", False), ("sun", "#FFF1C2", "#8A6100", False), ("heart", "#F6DDE5", "#9C2F55", False)]
avs = "".join(
    f'<button aria-label="{n} picture" style="height: 96px; border-radius: 24px; border: none; background: {bg}; color: {c}; display: flex; align-items: center; justify-content: center; '
    f'{"outline: 3px solid " + PLUM + "; outline-offset: 2px;" if sel else ""} {SHADOW}">{ic(n, 40, 2)}</button>' for n, bg, c, sel in av)
add("Setup.dc.html", "Set-up: your name", f'''
{topbar("Welcome.dc.html", "Getting started", steps=(0, 2))}
{title("What should we call you?", "A nickname is fine. You don't need your real name.")}
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="nick" style="font-size: 15px; font-weight: 800; color: {INK}">Your nickname</label>
<div style="display: flex; gap: 10px">
<input id="nick" value="Mariam" style="flex: 1; min-width: 0; height: 56px; box-sizing: border-box; padding: 0 18px; border-radius: 18px; border: 2px solid #E3CDE9; background: #FFFFFF; font-size: 20px; font-weight: 800; color: {INK}">
{round_btn("mic", "Say it instead", None, CORAL_BG, CORAL_TXT, 56)}
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 15px; font-weight: 800; color: {INK}">Pick a picture</span>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px">{avs}</div>
</div>
{private_note("No photo of you is needed.")}''', BLOB, bottom([primary("Privacy.dc.html", "Next", "arrow")]))

# 4 Privacy ----------------------------------------------------------------
keys = "".join(
    f'<button style="height: 60px; border-radius: 20px; border: none; background: #FFFFFF; color: {INK}; font-size: 24px; font-weight: 900; {SHADOW}">{k}</button>'
    for k in "123456789")
keys += f'<span></span><button style="height: 60px; border-radius: 20px; border: none; background: #FFFFFF; color: {INK}; font-size: 24px; font-weight: 900; {SHADOW}">0</button>'
keys += f'<button aria-label="Delete" style="height: 60px; border-radius: 20px; border: none; background: transparent; color: {PLUM}; display: flex; align-items: center; justify-content: center">{ic("back", 26)}</button>'
dots = "".join(f'<span style="width: 18px; height: 18px; border-radius: 50%; background: {PLUM if i < 2 else "#E8D3DE"}"></span>' for i in range(4))
add("Privacy.dc.html", "Set-up: privacy lock", f'''
{topbar("Setup.dc.html", "Getting started", steps=(1, 2))}
<div style="display: flex; align-items: center; gap: 14px">
<span style="width: 64px; height: 64px; flex-shrink: 0; border-radius: 50%; background: {PLUM}; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic("lock", 30)}</span>
{title("Keep your lessons private", None, 24)}
</div>
<p style="margin: 0; font-size: 16px; line-height: 23px; font-weight: 700; color: {MUTED}">Does someone else use this phone? Add a 4-number lock. You can change it later.</p>
<div style="display: flex; justify-content: center; gap: 16px; padding: 4px 0">{dots}</div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">{keys}</div>''', BLOB,
    bottom([secondary("Module1.dc.html", "Not now", grow=True), primary("Module1.dc.html", "Set lock")]))

# 5 Module 1 activity page ---------------------------------------------------
lessons = [("star", "1.1 Welcome video"), ("hand", "1.2 My skills"), ("bulb", "1.3 Mix into ideas"), ("image", "1.4 Vision board"),
           ("heart", "1.5 My two goals"), ("sun", "1.6 Confidence meter"), ("mic", "1.7 Say it out loud"), ("chat", "1.8 Practice talking")]
bub = ""
for i, (icn, name) in enumerate(lessons):
    align = "flex-start" if i % 2 == 0 else "flex-end"
    if i == 0:
        bub += (f'<a href="L11Watch.dc.html" style="align-self: {align}; width: 268px; height: 58px; box-sizing: border-box; padding: 0 8px 0 10px; border-radius: 999px; background: {PLUM}; color: #FFFFFF; '
                f'display: flex; align-items: center; gap: 10px; text-decoration: none; box-shadow: 0 8px 18px rgba(91,42,110,0.25)">'
                f'<span style="width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,0.18); display: flex; align-items: center; justify-content: center">{ic(icn, 20)}</span>'
                f'<span style="flex: 1; font-size: 16px; font-weight: 900">{name}</span>'
                f'<span style="height: 40px; padding: 0 14px; border-radius: 999px; background: #FFFFFF; color: {CORAL}; display: flex; align-items: center; gap: 4px; font-size: 15px; font-weight: 900">{ic("play", 16)}Start</span></a>')
    else:
        bub += (f'<div style="align-self: {align}; width: 268px; height: 52px; box-sizing: border-box; padding: 0 16px 0 8px; border-radius: 999px; background: #FFFFFF; color: {MUTED}; display: flex; align-items: center; gap: 10px; {SHADOW}">'
                f'<span style="width: 36px; height: 36px; border-radius: 50%; background: #F3E6EE; display: flex; align-items: center; justify-content: center">{ic(icn, 18)}</span>'
                f'<span style="flex: 1; font-size: 15px; font-weight: 800">{name}</span>{ic("lock", 18)}</div>')
add("Module1.dc.html", "Module 1 lessons", f'''
{topbar(None, "Module 1")}
<div style="display: flex; flex-direction: column; gap: 6px">
<h1 style="margin: 0; font-size: 30px; line-height: 36px; font-weight: 900; color: {PLUM}">My strengths</h1>
<p style="margin: 0; font-size: 16px; line-height: 22px; font-weight: 700; color: {MUTED}">8 short lessons. About 10 minutes each.</p>
<div style="display: flex; align-items: center; gap: 10px; margin-top: 4px"><div style="flex: 1; height: 10px; border-radius: 999px; background: #E8D3DE"></div><span style="font-size: 14px; font-weight: 800; color: {MUTED}">0 of 8</span></div>
</div>
<div style="display: flex; flex-direction: column; gap: 10px">{bub}</div>''', BLOB)

# 6 Lesson 1.1 watch ---------------------------------------------------------
add("L11Watch.dc.html", "Lesson 1.1: watch", f'''
{topbar("Module1.dc.html", "Lesson 1.1", 0)}
{title("A welcome from your mentor")}
<div style="position: relative; height: 380px; border-radius: 28px; background: {PLUM}; overflow: hidden; box-shadow: 0 10px 24px rgba(91,42,110,0.25)">
<div style="position: absolute; right: -50px; top: -40px; width: 220px; height: 220px; border-radius: 50%; background: #6E3A82"></div>
<div style="position: absolute; left: 0; right: 0; top: 70px; display: flex; justify-content: center">{logo(150, "dark")}</div>
<a href="#" aria-label="Play" style="position: absolute; left: 50%; top: 140px; margin-left: -40px; width: 80px; height: 80px; border-radius: 50%; background: #FFFFFF; color: {CORAL}; display: flex; align-items: center; justify-content: center">{ic("play", 36)}</a>
<div style="position: absolute; left: 14px; right: 14px; bottom: 14px; padding: 10px 14px; border-radius: 16px; background: rgba(30,12,38,0.72); color: #FFFFFF; font-size: 16px; line-height: 22px; font-weight: 800; text-align: center">“You don’t need to be perfect. Today you do one small thing.”</div>
</div>
<div style="display: flex; align-items: center; justify-content: center; gap: 14px; font-size: 14px; font-weight: 800; color: {MUTED}"><span>2 min</span><span>·</span><span>Captions on</span></div>''',
    BLOB, bottom([secondary("L11Watch.dc.html", "Again", "refresh"), primary("L11Record.dc.html", "Next", "arrow")]))

# 7 Lesson 1.1 record ----------------------------------------------------------
wave = "".join(f'<span style="width: 5px; height: {h}px; border-radius: 3px; background: {CORAL if i < 14 else "#E8C3CF"}"></span>'
               for i, h in enumerate([10, 18, 28, 16, 34, 22, 12, 26, 38, 20, 14, 30, 24, 12, 18, 30, 16, 26, 12, 20, 10, 16]))
add("L11Record.dc.html", "Lesson 1.1: voice note", f'''
{topbar("L11Watch.dc.html", "Lesson 1.1", 1)}
{title("Say your name and one thing you are good at", None, 24)}
<div style="padding: 14px 16px; border-radius: 20px; background: #FFFFFF; {SHADOW}; font-size: 16px; line-height: 23px; font-weight: 700; color: {MUTED}">For example: <b style="color: {INK}">“My name is Mariam. I am good at cooking.”</b></div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 16px; padding-top: 6px">
<div style="display: flex; align-items: center; gap: 3px; height: 40px">{wave}</div>
<span style="font-size: 22px; font-weight: 900; color: {INK}">0:12 <span style="color: {MUTED}; font-size: 16px">/ 0:20</span></span>
<button aria-label="Stop recording" style="width: 120px; height: 120px; border-radius: 50%; border: 10px solid #FFD3C9; background: {CORAL}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; box-shadow: 0 10px 24px rgba(208,69,48,0.35)"><span style="width: 32px; height: 32px; border-radius: 8px; background: #FFFFFF"></span></button>
<span style="font-size: 15px; font-weight: 800; color: {MUTED}">Tap to stop</span>
</div>
{private_note("Private. Only you can hear this.")}''', BLOB,
    bottom([secondary("L11Record.dc.html", "Again", "refresh"), primary("Feel.dc.html", "Keep it", "check")],
           [f'<a href="Feel.dc.html" style="flex: 1; height: 40px; display: flex; align-items: center; justify-content: center; color: {MUTED}; font-size: 15px; font-weight: 800">Skip for now</a>']))

# 8 Feel -----------------------------------------------------------------------
faces = ""
for i in range(5):
    sel = i == 3
    faces += (f'<button style="display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 0; border-radius: 20px; border: none; '
              f'background: {"#FFFFFF" if sel else "transparent"}; {"outline: 3px solid " + PLUM + ";" if sel else ""} color: {INK}; font-size: 13px; font-weight: 800">'
              f'{face(i, 54)}{FACE_NAMES[i]}</button>')
add("Feel.dc.html", "Lesson 1.1: feel", f'''
{topbar("L11Record.dc.html", "Lesson 1.1", 3)}
<div style="height: 120px"></div>
{title("How confident do you feel today?", "Tap one face. There is no wrong answer.", 28)}
<div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 4px">{faces}</div>''', BLOB + BLOB2,
    bottom([primary("LessonDone.dc.html", "Done", "check")]))

# 9 Lesson done ----------------------------------------------------------------
mini = "".join(f'<span style="width: 26px; height: 10px; border-radius: 999px; background: {PLUM if i == 0 else "#E8D3DE"}"></span>' for i in range(8))
conf = ""
for x, y, c, r, sh in [(40, 90, ACCENT, 20, "r"), (320, 120, "#FFC65C", -15, "c"), (80, 260, PLUM, 35, "r"), (300, 300, "#3E9B6E", 10, "r"),
                       (190, 70, "#3E9B6E", 0, "c"), (350, 220, ACCENT, -30, "r"), (30, 360, "#FFC65C", 45, "r"), (260, 60, PLUM, 60, "c")]:
    rad = "50%" if sh == "c" else "3px"
    w, h = (12, 12) if sh == "c" else (10, 22)
    conf += f'<span style="position: absolute; left: {x}px; top: {y}px; width: {w}px; height: {h}px; border-radius: {rad}; background: {c}; transform: rotate({r}deg)"></span>'
add("LessonDone.dc.html", "Lesson 1.1 done", f'''
<div style="height: 600px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; text-align: center">
<span style="width: 128px; height: 128px; border-radius: 50%; background: #3E9B6E; color: #FFFFFF; display: flex; align-items: center; justify-content: center; border: 10px solid #D3EDDF">{ic("check", 60, 3)}</span>
<h1 style="margin: 0; font-size: 32px; line-height: 38px; font-weight: 900; color: {PLUM}">Lesson 1.1 done!</h1>
<p style="margin: 0; max-width: 290px; font-size: 17px; line-height: 24px; font-weight: 700; color: {MUTED}">Your voice note is saved. Only you can hear it.</p>
<div style="display: flex; flex-direction: column; align-items: center; gap: 8px; margin-top: 10px"><div style="display: flex; gap: 6px">{mini}</div><span style="font-size: 14px; font-weight: 800; color: {MUTED}">1 of 8 lessons</span></div>
</div>''', conf, bottom([primary("L12.dc.html", "Next lesson", "arrow")], [secondary("Module1.dc.html", "Back to lessons", grow=True)]))

# 10 Lesson 1.2 skills -----------------------------------------------------------
skills = [("pot", "Cooking", True), ("scissors", "Sewing", False), ("child", "Caring for children", True), ("pencil", "Drawing", False),
          ("list", "Organising", False), ("wrench", "Fixing things", False), ("chat", "Talking to people", True), ("phone", "Using a phone", True)]
cards = ""
for icn, name, sel in skills:
    badge = (f'<span style="position: absolute; right: 8px; top: 8px; width: 22px; height: 22px; border-radius: 50%; background: {CORAL}; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic("check", 14, 3.4)}</span>' if sel else "")
    cards += (f'<button style="position: relative; height: 96px; padding: 8px 6px; border-radius: 22px; border: none; background: {"#FFF4F0" if sel else "#FFFFFF"}; color: {INK}; '
              f'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; font-size: 13px; line-height: 16px; font-weight: 800; '
              f'{"outline: 3px solid " + ACCENT + ";" if sel else ""} {SHADOW}">{badge}<span style="color: {PLUM if sel else MUTED}">{ic(icn, 28)}</span>{name}</button>')
cards += (f'<button style="height: 96px; border-radius: 22px; border: 2.5px dashed #C9A9D6; background: transparent; color: {PLUM}; display: flex; flex-direction: column; '
          f'align-items: center; justify-content: center; gap: 6px; font-size: 13px; font-weight: 800">{ic("plus", 28)}Add my own</button>')
add("L12.dc.html", "Lesson 1.2: skills and interests", f'''
{topbar("Module1.dc.html", "Lesson 1.2", 1)}
{watched()}
{title("What do you do well? What do you enjoy?", "Tap all that fit you.", 24)}
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">{cards}</div>
<div style="display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 20px; background: #FFFFFF; {SHADOW}">
<span style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 50%; background: {CORAL_BG}; color: {CORAL_TXT}; display: flex; align-items: center; justify-content: center">{ic("mic", 20)}</span>
<span style="flex: 1; font-size: 14px; line-height: 19px; font-weight: 800">Ask someone who knows you: “What am I good at?”</span>
<span style="font-size: 13px; font-weight: 800; color: {MUTED}">Optional</span>
</div>''', BLOB, bottom([primary("L13Mix.dc.html", "Next", "arrow")]))


# 11 Lesson 1.3 mix ---------------------------------------------------------------
def chip(icn, name, dim=False, big=False):
    return (f'<span style="height: {44 if big else 40}px; padding: 0 14px 0 10px; border-radius: 999px; background: {"#F3E6EE" if dim else "#FFFFFF"}; '
            f'color: {"#9A84A3" if dim else INK}; display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 800; {"" if dim else SHADOW}">'
            f'<span style="color: {"#B9A6C1" if dim else PLUM}">{ic(icn, 18)}</span>{name}</span>')


def tick(name, on):
    mark = (f'<span style="width: 22px; height: 22px; border-radius: 7px; background: {"#3E9B6E" if on else "#FFFFFF"}; border: 2px solid {"#3E9B6E" if on else "#C9A9D6"}; '
            f'color: #FFFFFF; display: flex; align-items: center; justify-content: center; box-sizing: border-box">{ic("check", 14, 3.4) if on else ""}</span>')
    return (f'<button style="height: 44px; padding: 0 14px 0 10px; border-radius: 999px; border: none; background: #FFFFFF; color: {INK}; display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 800; {SHADOW}">{mark}{name}</button>')


add("L13Mix.dc.html", "Lesson 1.3: mix into ideas", f'''
{topbar("L12.dc.html", "Lesson 1.3", 1)}
{title("Mix your cards", "Drag 2 or 3 cards into the circle.", 24)}
<div style="display: flex; flex-wrap: wrap; gap: 8px">{chip("pot", "Cooking", True)}{chip("child", "Caring for children")}{chip("chat", "Talking to people")}{chip("phone", "Using a phone", True)}</div>
<div style="align-self: center; width: 230px; height: 150px; box-sizing: border-box; border-radius: 999px; border: 3px dashed {ACCENT}; background: #FFF4F0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px">
{chip("pot", "Cooking", big=True)}<span style="color: {CORAL}">{ic("plus", 20, 3)}</span>{chip("phone", "Using a phone", big=True)}
</div>
<div style="display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 24px; background: #FFFFFF; outline: 3px solid {ACCENT}; {SHADOW}">
<span style="width: 48px; height: 48px; flex-shrink: 0; border-radius: 50%; background: #FFF1C2; color: #8A6100; display: flex; align-items: center; justify-content: center">{ic("bulb", 26)}</span>
<div style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 13px; font-weight: 900; letter-spacing: 0.06em; color: {CORAL_TXT}">NEW IDEA</span><span style="font-size: 17px; line-height: 22px; font-weight: 900">Weekly home-cooked meals, ordered on WhatsApp</span></div>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<span style="font-size: 15px; font-weight: 900; color: {INK}">What do I already have?</span>
<div style="display: flex; flex-wrap: wrap; gap: 8px">{tick("A kitchen", True)}{tick("A phone", True)}{tick("Free hours", False)}{tick("People who help", True)}</div>
</div>''', BLOB, bottom([primary("L13Ideas.dc.html", "Save idea", "check")]))

# 12 Lesson 1.3 ideas ---------------------------------------------------------------
ideas = [("Weekly home meals", "Cooking + Using a phone", True), ("Kuih for parties", "Cooking + Talking to people", False),
         ("Phone help for neighbours", "Using a phone + Talking to people", False)]
icards = ""
for t, mix, fav in ideas:
    icards += (f'<button style="display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 24px; border: none; text-align: left; background: #FFFFFF; color: {INK}; '
               f'{"outline: 3px solid " + PLUM + ";" if fav else ""} {SHADOW}">'
               f'<span style="width: 46px; height: 46px; flex-shrink: 0; border-radius: 50%; background: {PLUM if fav else "#F3E6EE"}; color: {"#FFFFFF" if fav else MUTED}; display: flex; align-items: center; justify-content: center">{ic("heart", 22)}</span>'
               f'<span style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 17px; font-weight: 900">{t}</span><span style="font-size: 14px; font-weight: 700; color: {MUTED}">{mix}</span></span>'
               f'<span aria-label="Rename" style="color: {MUTED}">{ic("pencil", 20)}</span></button>')
add("L13Ideas.dc.html", "Lesson 1.3: pick a favourite", f'''
{topbar("L13Mix.dc.html", "Lesson 1.3", 2)}
{title("Your 3 ideas", "Which one feels most doable this month? Tap the heart.", 24)}
<div style="display: flex; flex-direction: column; gap: 12px">{icards}</div>
<div style="display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 20px; background: {CORAL_BG}; color: {CORAL_TXT}; font-size: 14px; line-height: 20px; font-weight: 800">{ic("pencil", 18)}Tap the pencil to give your idea a business name.</div>''',
    BLOB, bottom([primary("L14Vision.dc.html", "This is my favourite", "heart")]))

# 13 Lesson 1.4 vision board -----------------------------------------------------------
def tile(x, y, icn, bg, c, rot, label):
    return (f'<div style="position: absolute; left: {x}px; top: {y}px; width: 96px; height: 96px; border-radius: 18px; background: {bg}; color: {c}; transform: rotate({rot}deg); '
            f'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 12px; font-weight: 800; box-shadow: 0 4px 10px rgba(91,42,110,0.12)">{ic(icn, 34, 2)}{label}</div>')


def note(x, y, w, text, bg, rot):
    return (f'<div style="position: absolute; left: {x}px; top: {y}px; width: {w}px; padding: 10px 12px; box-sizing: border-box; border-radius: 12px; background: {bg}; transform: rotate({rot}deg); '
            f'font-size: 15px; line-height: 20px; font-weight: 900; color: {INK}; box-shadow: 0 4px 10px rgba(91,42,110,0.12)">{text}</div>')


tools = "".join(
    f'<button style="height: 64px; border-radius: 20px; border: none; background: #FFFFFF; color: {PLUM}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; font-size: 13px; font-weight: 800; {SHADOW}">{ic(i, 22)}{n}</button>'
    for i, n in [("image", "Picture"), ("type", "Words"), ("pencil", "Draw"), ("camera", "Photo")])
board = (tile(18, 18, "home", "#E7DDF4", PLUM, -4, "Home") + tile(128, 30, "pot", "#FFE1D9", CORAL_TXT, 3, "Kitchen") + tile(236, 16, "users", "#DDF0E5", "#2F7A55", -2, "Family")
         + note(16, 140, 170, "My own small food business", "#FFF1C2", -2) + note(196, 150, 140, "My children happy at school", "#F6DDE5", 3)
         + tile(36, 236, "school", "#FDE7C8", "#9A5200", 2, "Learning") + tile(150, 244, "coins", "#E7DDF4", PLUM, -3, "Savings")
         + note(252, 250, 90, "Peace", "#DDF0E5", -4))
add("L14Vision.dc.html", "Lesson 1.4: vision board", f'''
{topbar("L13Ideas.dc.html", "Lesson 1.4", 1)}
{title("Your life in 3 years", "If nothing stopped you, what would it look like?", 24)}
<div style="position: relative; height: 350px; border-radius: 24px; background: #FFFFFF; overflow: hidden; {SHADOW}">{board}</div>
<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px">{tools}</div>''', BLOB,
    bottom([secondary("L15Goals.dc.html", "Skip"), primary("L15Goals.dc.html", "Save my board", "check")]))


# 14 Lesson 1.5 goals --------------------------------------------------------------------
def blank(text):
    return (f'<span style="display: inline-block; margin: 3px 0; padding: 2px 10px; border-radius: 10px; background: {CORAL_BG}; color: {CORAL_TXT}; '
            f'border-bottom: 2.5px solid {ACCENT}">{text}</span>')


def goal(icn, head, body, bg, c):
    return (f'<div style="display: flex; flex-direction: column; gap: 10px; padding: 16px; border-radius: 24px; background: #FFFFFF; {SHADOW}">'
            f'<div style="display: flex; align-items: center; gap: 10px"><span style="width: 40px; height: 40px; border-radius: 50%; background: {bg}; color: {c}; display: flex; align-items: center; justify-content: center">{ic(icn, 20)}</span>'
            f'<span style="flex: 1; font-size: 17px; font-weight: 900; color: {PLUM}">{head}</span>{round_btn("mic", "Say it", None, CORAL_BG, CORAL_TXT, 44)}</div>'
            f'<p style="margin: 0; font-size: 18px; line-height: 32px; font-weight: 800; color: {INK}">{body}</p></div>')


add("L15Goals.dc.html", "Lesson 1.5: my two goals", f'''
{topbar("L14Vision.dc.html", "Lesson 1.5", 1)}
{title("My two goals", "Fill in the gaps. Tap the microphone to speak instead.", 24)}
{goal("star", "My personal goal", "In 3 months I want to " + blank("talk to customers with confidence") + ". This week I will " + blank("practise my pitch 3 times") + ".", "#FDE7C8", "#9A5200")}
{goal("coins", "My income goal", "I want to earn RM " + blank("300") + " a month by selling " + blank("home meals") + " to " + blank("busy neighbours") + ".", "#DDF0E5", "#2F7A55")}
<a href="#" style="align-self: center; height: 44px; display: flex; align-items: center; gap: 6px; color: {PLUM}; font-size: 15px; font-weight: 800; text-decoration: none">{ic("pencil", 18)}Write it my own way</a>''',
    BLOB, bottom([primary("L16Meter.dc.html", "Save my goals", "check")]))

# 15 Lesson 1.6 confidence meter -------------------------------------------------------------
mfaces = "".join(
    f'<span style="display: flex; justify-content: center; {"transform: scale(1.25);" if i == 3 else "opacity: 0.55;"}">{face(i, 48)}</span>' for i in range(5))
add("L16Meter.dc.html", "Lesson 1.6: confidence meter", f'''
{topbar("L15Goals.dc.html", "Lesson 1.6", 1)}
<div style="display: flex; justify-content: space-between; align-items: center"><span style="font-size: 15px; font-weight: 900; letter-spacing: 0.06em; color: {CORAL_TXT}">CONFIDENCE METER</span><span style="font-size: 15px; font-weight: 800; color: {MUTED}">2 of 8</span></div>
<div style="display: flex; flex-direction: column; gap: 14px; padding: 24px 20px; border-radius: 28px; background: #FFFFFF; {SHADOW}">
<span style="font-size: 15px; font-weight: 800; color: {MUTED}">How true is this for you?</span>
<p style="margin: 0; font-size: 27px; line-height: 34px; font-weight: 900; color: {PLUM}">“I have skills I can use to earn money.”</p>
</div>
<div style="display: flex; flex-direction: column; gap: 14px; padding-top: 12px">
<div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); align-items: center">{mfaces}</div>
<div style="position: relative; height: 40px">
<div style="position: absolute; left: 0; right: 0; top: 14px; height: 12px; border-radius: 999px; background: #EBD3E0"></div>
<div style="position: absolute; left: 0; width: 75%; top: 14px; height: 12px; border-radius: 999px; background: {ACCENT}"></div>
<div aria-label="Slider, Good" style="position: absolute; left: 75%; top: 2px; margin-left: -18px; width: 36px; height: 36px; box-sizing: border-box; border-radius: 50%; background: #FFFFFF; border: 4px solid {PLUM}; box-shadow: 0 4px 10px rgba(91,42,110,0.2)"></div>
</div>
<div style="display: flex; justify-content: space-between; font-size: 15px; font-weight: 900; color: {MUTED}"><span>Not yet</span><span>Yes!</span></div>
</div>''', BLOB, bottom([primary("L17Say.dc.html", "Next", "arrow")]))

# 16 Lesson 1.7 say it out loud ---------------------------------------------------------------
wave2 = "".join(f'<span style="width: 4px; height: {h}px; border-radius: 2px; background: {PLUM if i < 9 else "#D9C3E0"}"></span>'
                for i, h in enumerate([8, 16, 24, 12, 28, 18, 10, 22, 30, 16, 12, 24, 20, 10, 14, 24, 12, 20]))
hl = lambda t: f'<span style="color: {CORAL_TXT}">{t}</span>'
add("L17Say.dc.html", "Lesson 1.7: say it out loud", f'''
{topbar("L16Meter.dc.html", "Lesson 1.7", 2)}
{title("Say it out loud", "Read this aloud for 30 seconds. Then listen back.", 24)}
<div style="padding: 18px; border-radius: 24px; background: #FFFFFF; {SHADOW}">
<p style="margin: 0; font-size: 21px; line-height: 31px; font-weight: 900; color: {INK}">“Hello, my name is {hl("Mariam")}. I make {hl("home-cooked meals")}. The price is {hl("RM12")}.”</p>
</div>
<div style="display: flex; align-items: center; gap: 12px; padding: 10px 12px 10px 10px; border-radius: 999px; background: #FFFFFF; {SHADOW}">
<button aria-label="Play my recording" style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 50%; border: none; background: {PLUM}; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic("play", 20)}</button>
<div style="flex: 1; display: flex; align-items: center; gap: 3px; height: 32px">{wave2}</div>
<span style="font-size: 14px; font-weight: 800; color: {MUTED}">0:24</span>
<button aria-label="Delete" style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 50%; border: none; background: transparent; color: {MUTED}; display: flex; align-items: center; justify-content: center">{ic("trash", 20)}</button>
</div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 8px">
<button aria-label="Record again" style="width: 96px; height: 96px; border-radius: 50%; border: 8px solid #FFD3C9; background: {CORAL}; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic("mic", 36)}</button>
<span style="font-size: 14px; font-weight: 800; color: {MUTED}">Tap to record again</span>
</div>
{private_note("Private. Keep it or delete it.")}''', BLOB,
    bottom([secondary("L17Say.dc.html", "Delete", "trash"), primary("L18Choose.dc.html", "Keep it", "check")]))

# 17 Lesson 1.8 choose -----------------------------------------------------------------------
sits = ["A customer is not sure", "A customer wants a lower price", "A customer is not happy", "Many orders at once", "Asking a seller for a price"]
srows = ""
for i, s in enumerate(sits):
    sel = i == 0
    srows += (f'<button style="height: 48px; padding: 0 14px; border-radius: 16px; border: none; text-align: left; background: #FFFFFF; color: {INK}; display: flex; align-items: center; gap: 10px; '
              f'font-size: 15px; font-weight: 800; {"outline: 3px solid " + PLUM + ";" if sel else ""} {SHADOW}">'
              f'<span style="width: 26px; height: 26px; flex-shrink: 0; border-radius: 50%; background: {PLUM if sel else "#F3E6EE"}; color: {"#FFFFFF" if sel else MUTED}; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 900">{i + 1}</span>{s}</button>')
lv = "".join(f'<button style="flex: 1; height: 44px; border-radius: 999px; border: none; background: {PLUM if n == "Friendly" else "#FFFFFF"}; color: {"#FFFFFF" if n == "Friendly" else PLUM}; font-size: 15px; font-weight: 800; {SHADOW}">{n}</button>'
             for n in ["Friendly", "Unsure", "Tough"])
modes = [("hand", "Pick a reply", "No internet", True), ("bot", "AI partner", "Needs data", False), ("mic", "Say it", "Record", False)]
mtiles = "".join(
    f'<button style="height: 92px; border-radius: 20px; border: none; background: {"#FFF4F0" if sel else "#FFFFFF"}; color: {INK}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; '
    f'{"outline: 3px solid " + ACCENT + ";" if sel else ""} {SHADOW}"><span style="color: {PLUM}">{ic(i, 24)}</span><span style="font-size: 14px; font-weight: 900">{n}</span><span style="font-size: 12px; font-weight: 700; color: {MUTED}">{d}</span></button>'
    for i, n, d, sel in modes)
add("L18Choose.dc.html", "Lesson 1.8: choose a practice", f'''
{topbar("L17Say.dc.html", "Lesson 1.8", 1)}
{title("Practice talking", None, 24)}
<div style="display: flex; flex-direction: column; gap: 8px">{srows}</div>
<div style="display: flex; gap: 8px">{lv}</div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">{mtiles}</div>''', BLOB,
    bottom([primary("L18Chat.dc.html", "Start", "play")]))


# 18 Lesson 1.8 chat ---------------------------------------------------------------------
def them(t):
    return (f'<div style="display: flex; align-items: flex-end; gap: 8px"><span style="width: 36px; height: 36px; flex-shrink: 0; border-radius: 50%; background: #DDF0E5; color: #2F7A55; display: flex; align-items: center; justify-content: center">{ic("leaf", 18)}</span>'
            f'<div style="max-width: 250px; padding: 12px 14px; border-radius: 20px 20px 20px 6px; background: #FFFFFF; font-size: 16px; line-height: 22px; font-weight: 700; {SHADOW}">{t}</div></div>')


def me(t):
    return f'<div style="align-self: flex-end; max-width: 260px; padding: 12px 14px; border-radius: 20px 20px 6px 20px; background: {PLUM}; color: #FFFFFF; font-size: 16px; line-height: 22px; font-weight: 700">{t}</div>'


def reply(letter, t):
    return (f'<a href="L18Feedback.dc.html" style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 18px; background: #FFFFFF; color: {INK}; text-decoration: none; font-size: 15px; line-height: 20px; font-weight: 800; {SHADOW}">'
            f'<span style="width: 30px; height: 30px; flex-shrink: 0; border-radius: 50%; background: {CORAL_BG}; color: {CORAL_TXT}; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 900">{letter}</span>'
            f'<span style="flex: 1">{t}</span><span style="color: {MUTED}">{ic("speaker", 18)}</span></a>')


add("L18Chat.dc.html", "Lesson 1.8: practice chat", f'''
{topbar("L18Choose.dc.html", "Lesson 1.8", 2)}
<div style="display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 14px; font-weight: 800; color: {MUTED}"><span>A customer is not sure</span><span style="padding: 2px 10px; border-radius: 999px; background: #DDF0E5; color: #2F7A55">Friendly</span></div>
<div style="display: flex; flex-direction: column; gap: 10px">
{them("Hello! What are you selling?")}
{me("Hello, welcome! These are home-cooked meals, made fresh today.")}
{them("Hmm, I’m not sure. Is it good?")}
</div>
<div style="display: flex; flex-direction: column; gap: 8px; margin-top: 4px">
<span style="font-size: 15px; font-weight: 900; color: {PLUM}">Choose your reply</span>
{reply("A", "Yes! It’s halal and not too spicy. Would you like to try a small one?")}
{reply("B", "Just buy it.")}
{reply("C", "I don’t know.")}
</div>''', BLOB)

# 19 Lesson 1.8 feedback ---------------------------------------------------------------------
add("L18Feedback.dc.html", "Lesson 1.8: feedback", f'''
{topbar("L18Chat.dc.html", "Lesson 1.8", 3)}
{title("Nice work, Mariam!", None, 28)}
<div style="display: flex; flex-direction: column; gap: 10px; padding: 18px; border-radius: 24px; background: #E3F3EA">
<div style="display: flex; align-items: center; gap: 10px"><span style="width: 36px; height: 36px; border-radius: 50%; background: #3E9B6E; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic("check", 20, 3)}</span><span style="font-size: 17px; font-weight: 900; color: #23603F">One thing you did well</span></div>
<p style="margin: 0; font-size: 17px; line-height: 25px; font-weight: 700; color: {INK}">You said your food is halal and not too spicy. Customers like to know that.</p>
</div>
<div style="display: flex; flex-direction: column; gap: 10px; padding: 18px; border-radius: 24px; background: {CORAL_BG}">
<div style="display: flex; align-items: center; gap: 10px"><span style="width: 36px; height: 36px; border-radius: 50%; background: {CORAL}; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic("bulb", 20)}</span><span style="font-size: 17px; font-weight: 900; color: {CORAL_TXT}">One thing to try next time</span></div>
<p style="margin: 0; font-size: 17px; line-height: 25px; font-weight: 700; color: {INK}">Tell her the price, and offer a deal for two.</p>
</div>
<div style="display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: 999px; background: #FFFFFF; {SHADOW}">
<span style="width: 44px; height: 44px; border-radius: 50%; background: #FFF1C2; color: #8A6100; display: flex; align-items: center; justify-content: center">{ic("medal", 24)}</span>
<span style="flex: 1; font-size: 16px; font-weight: 900">Practice badge earned!</span></div>''', BLOB,
    bottom([primary("Badge.dc.html", "Finish Module 1", "arrow")], [secondary("L18Choose.dc.html", "Practise again", "refresh", grow=True)]))

# 20 Module badge -----------------------------------------------------------------------------
conf2 = ""
for x, y, c, r, sh in [(30, 60, ACCENT, 20, "r"), (340, 80, "#FFC65C", -15, "c"), (70, 200, PLUM, 35, "r"), (320, 250, "#3E9B6E", 10, "r"),
                       (180, 40, "#3E9B6E", 0, "c"), (360, 170, ACCENT, -30, "r"), (24, 310, "#FFC65C", 45, "r"), (260, 30, PLUM, 60, "c"),
                       (110, 110, "#FFC65C", -20, "r"), (280, 140, PLUM, 25, "r"), (50, 420, ACCENT, 0, "c"), (340, 400, PLUM, -40, "r")]:
    rad = "50%" if sh == "c" else "3px"
    w, h = (14, 14) if sh == "c" else (10, 24)
    conf2 += f'<span style="position: absolute; left: {x}px; top: {y}px; width: {w}px; height: {h}px; border-radius: {rad}; background: {c}; transform: rotate({r}deg)"></span>'
kit = "".join(f'<span style="height: 36px; padding: 0 12px; border-radius: 999px; background: #FFFFFF; color: {INK}; display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 800; {SHADOW}"><span style="color: {PLUM}">{ic(i, 16)}</span>{n}</span>'
              for i, n in [("hand", "Skills map"), ("image", "Vision board"), ("heart", "My two goals")])
add("Badge.dc.html", "Module 1 complete", f'''
<div style="display: flex; flex-direction: column; align-items: center; gap: 16px; padding-top: 70px; text-align: center">
<div style="position: relative; width: 170px; height: 200px">
<div style="position: absolute; left: 44px; top: 120px; width: 34px; height: 76px; background: {ACCENT}; transform: rotate(14deg); border-radius: 4px"></div>
<div style="position: absolute; left: 92px; top: 120px; width: 34px; height: 76px; background: {ACCENT}; transform: rotate(-14deg); border-radius: 4px"></div>
<div style="position: absolute; left: 0; top: 0; width: 170px; height: 170px; box-sizing: border-box; border-radius: 50%; background: {PLUM}; border: 10px solid #FFC65C; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic("star", 76, 2)}</div>
</div>
<h1 style="margin: 0; font-size: 34px; line-height: 40px; font-weight: 900; color: {PLUM}">Module 1 done!</h1>
<p style="margin: 0; max-width: 310px; font-size: 17px; line-height: 25px; font-weight: 700; color: {MUTED}">You know your strengths. You have a business idea. You know your first step.</p>
<div style="display: flex; flex-direction: column; align-items: center; gap: 10px; margin-top: 6px">
<span style="font-size: 14px; font-weight: 900; letter-spacing: 0.06em; color: {CORAL_TXT}">ADDED TO YOUR BUSINESS KIT</span>
<div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 8px">{kit}</div>
</div>
</div>''', conf2, bottom([primary("Home.dc.html", "Go to Home", "home")]))

# 21 Home -----------------------------------------------------------------------------------
def mod(href, icn, bg, c, name, status, scol, done=False, hl=False):
    chk = (f'<div style="width: 26px; height: 26px; border-radius: 50%; background: #3E9B6E; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic("check", 16, 3)}</div>' if done else "")
    return (f'<a href="{href}" style="display: flex; flex-direction: column; gap: 6px; padding: 14px; border-radius: 24px; background: #FFFFFF; text-decoration: none; color: {INK}; {SHADOW}{"; outline: 2.5px solid " + ACCENT if hl else ""}">'
            f'<div style="display: flex; justify-content: space-between; align-items: center"><div style="width: 42px; height: 42px; border-radius: 50%; background: {bg}; color: {c}; display: flex; align-items: center; justify-content: center">{ic(icn, 22)}</div>{chk}</div>'
            f'<span style="font-size: 16px; font-weight: 900">{name}</span><span style="font-size: 13px; font-weight: 700; color: {scol}">{status}</span></a>')


def quick(icn, n):
    return (f'<a href="#" style="display: flex; flex-direction: column; align-items: center; gap: 6px; text-decoration: none; color: {PLUM}; font-size: 13px; font-weight: 800">'
            f'<span style="width: 52px; height: 52px; border-radius: 50%; background: #FFFFFF; display: flex; align-items: center; justify-content: center; {SHADOW}">{ic(icn, 24)}</span>{n}</a>')


def navi(icn, n):
    return (f'<a href="#" style="width: 56px; height: 48px; color: {MUTED}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; text-decoration: none; font-size: 12px; font-weight: 800">{ic(icn, 22)}{n}</a>')


home_body = f'''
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
<span style="font-size: 21px; line-height: 26px; font-weight: 900">Skill check and privacy</span>
<span style="font-size: 14px; font-weight: 700; color: #EBD9F0">Phone and online · Lesson 1 of 8</span>
</div>
<div style="width: 64px; height: 64px; flex-shrink: 0; border-radius: 50%; background: #FFFFFF; color: {CORAL}; display: flex; align-items: center; justify-content: center">{ic("play", 30)}</div>
</a>
<div style="display: flex; flex-direction: column; gap: 10px">
<h2 style="margin: 0; font-size: 19px; font-weight: 900; color: {PLUM}">My modules</h2>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
{mod("Module1.dc.html", "star", "#FDE7C8", "#B35C00", "My strengths", "Done", "#2F7A55", done=True)}
{mod("#", "phone", CORAL_BG, "#C2452D", "Phone and online", "Start here", CORAL_TXT, hl=True)}
{mod("#", "coins", "#DDF0E5", "#2F7A55", "Money", "Open now", MUTED)}
{mod("#", "shop", "#E7DDF4", PLUM, "My business", "Open now", MUTED)}
</div>
</div>
<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px">{quick("bag", "My Kit")}{quick("book", "Library")}{quick("bulb", "Examples")}{quick("heart", "About CSB")}</div>'''
home_nav = f'''<nav style="position: absolute; left: 0; right: 0; bottom: 0; height: 76px; box-sizing: border-box; padding: 0 16px; background: #FFFFFF; border-radius: 28px 28px 0 0; box-shadow: 0 -6px 20px rgba(91,42,110,0.08); display: flex; align-items: center; justify-content: space-around">
<a href="Home.dc.html" aria-current="page" style="height: 48px; padding: 0 16px; border-radius: 999px; background: {PLUM}; color: #FFFFFF; display: flex; align-items: center; gap: 8px; text-decoration: none; font-size: 15px; font-weight: 800">{ic("home", 22)}Home</a>
{navi("grid", "Modules")}{navi("bag", "My Kit")}{navi("book", "Library")}</nav>'''
add("Home.dc.html", "Home after Module 1", home_body, BLOB, home_nav)

for f, (_, src) in S.items():
    open(os.path.join(OUT, f), "w").write(src)
print("\n".join(f"{f} {len(s)}" for f, (_, s) in S.items()))
