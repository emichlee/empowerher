"""Library, Examples and About CSB screens for approval, 23 December 2026.

Same building blocks as proto_screens_m4.py. Usage: python3 proto_screens_library.py <out dir>
Words come from the lessons (EmpowerHER/src/strings/en.ts) and curriculum.md where they exist.
Salma's and Hana's examples are new drafts. TODO: check names, words and prices with CSB.
About CSB shows no contact details until CSB confirms them. The JOCC words are the user's sentence in simple words (23 December 2026).
"""
import sys, os
from proto_lib import *

P.update({
    "help": '<circle cx="12" cy="12" r="9"></circle><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7"></path><path d="M12 17h.01"></path>',
    "shield": '<path d="M12 3l8 3v6c0 4.5-3.5 8-8 9-4.5-1-8-4.5-8-9V6z"></path>',
    "link": '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"></path><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"></path>',
    "copy": '<rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15V5a1 1 0 0 1 1-1h10"></path>',
    "clock": '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
    "sparkle": '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"></path><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"></path>',
    "flash": '<path d="M13 2L4 14h7l-1 8 9-12h-7z"></path>',
    "warn": '<path d="M12 3l10 18H2z"></path><path d="M12 10v5M12 18h.01"></path>',
    "screen": '<rect x="6" y="2" width="12" height="20" rx="2"></rect><path d="M9 7h6v6H9z"></path>',
    "logout": '<path d="M10 4H5v16h5"></path><path d="M14 8l4 4-4 4M18 12H9"></path>',
    "wallet": '<path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1z"></path><path d="M4 7l11-3v3"></path><circle cx="16" cy="13.5" r="1.2"></circle>',
    "calendar": '<rect x="4" y="5" width="16" height="16" rx="2"></rect><path d="M4 10h16M9 3v4M15 3v4"></path>',
    "tag": '<path d="M3 12V4h8l10 10-8 8z"></path><circle cx="7.5" cy="8.5" r="1.5"></circle>',
    "bus": '<rect x="4" y="4" width="16" height="13" rx="2"></rect><path d="M4 11h16"></path><circle cx="8" cy="20" r="1.5"></circle><circle cx="16" cy="20" r="1.5"></circle>',
    "flag": '<path d="M5 21V4M5 4h11l-2 4 2 4H5"></path>',
    "jarS": '<path d="M8 3h8v3H8z"></path><path d="M7 6h10a1 1 0 0 1 1 1v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a1 1 0 0 1 1-1z"></path><path d="M9 12h6"></path>',
})

OUT = sys.argv[1]
S = {}
BLOB = '<div style="position: absolute; left: -70px; top: -90px; width: 260px; height: 260px; border-radius: 50%; background: #F6DDE5"></div>'
GREEN, GREEN_BG, GREEN_TXT = "#3E9B6E", "#DDF0E5", "#2F7A55"
YEL_BG, YEL_CARD, YEL_IC = "#FFF1C2", "#FFFBEB", "#7A5600"
LILAC, ROSE = "#E7DDF4", "#F3E6EE"
TINT = {"coral": (CORAL_BG, CORAL_TXT), "amber": ("#FDE7C8", "#9A5200"), "lilac": (LILAC, PLUM),
        "mint": (GREEN_BG, GREEN_TXT), "yellow": (YEL_BG, YEL_IC), "pink": ("#F6DDE5", "#9C2F55")}


def add(file, name, body, after="", h=844, extra=BLOB):
    S[file] = page(name, body, extra, after, 390, h)


def bar(back, lbl, home=True):
    """The app's top bar: Back, Home, label, Listen (src/components/TopBar.tsx)."""
    h = round_btn("home", "Home", "#") if home else ""
    return (f'<div style="display: flex; align-items: center; gap: 10px">{round_btn("back", "Back", back)}{h}'
            f'<span style="flex: 1; text-align: center; font-size: 14px; font-weight: 800; color: {MUTED}">{esc(lbl)}</span>'
            f'{round_btn("speaker", "Listen", None, CORAL_BG, CORAL_TXT)}</div>')


def label(text, c=CORAL_TXT):
    return f'<span style="font-size: 14px; line-height: 20px; font-weight: 900; letter-spacing: 0.06em; color: {c}">{esc(text)}</span>'


def head(text):
    return f'<h2 style="margin: 0; font-size: 18px; line-height: 24px; font-weight: 900; color: {PLUM}">{esc(text)}</h2>'


def dot(icn, tint="lilac", size=40, isz=20):
    bg, c = TINT[tint] if isinstance(tint, str) else tint
    return (f'<span style="width: {size}px; height: {size}px; flex-shrink: 0; border-radius: 50%; background: {bg}; color: {c}; '
            f'display: flex; align-items: center; justify-content: center">{ic(icn, isz)}</span>')


def stack(*items, gap=8):
    return f'<div style="display: flex; flex-direction: column; gap: {gap}px">{"".join(items)}</div>'


def card(inner, bg="#FFFFFF", gap=10, pad="14px 16px"):
    return f'<div style="display: flex; flex-direction: column; gap: {gap}px; padding: {pad}; border-radius: 24px; background: {bg}; {SHADOW}">{inner}</div>'


def note(icn, text, bg=ROSE, c=PLUM):
    return (f'<div style="display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 20px; background: {bg}; color: {c}; '
            f'font-size: 15px; line-height: 20px; font-weight: 800">{ic(icn, 20)}<span style="flex: 1">{text}</span></div>')


def line(icn, text, sub=None, tint="lilac", size=36):
    """One icon with one short sentence. Not a button."""
    b = f'<span style="font-size: 14px; line-height: 19px; font-weight: 700; color: {MUTED}">{sub}</span>' if sub else ""
    return (f'<div style="display: flex; align-items: center; gap: 12px">{dot(icn, tint, size, round(size / 2))}'
            f'<span style="flex: 1; display: flex; flex-direction: column; gap: 1px"><span style="font-size: 16px; line-height: 21px; font-weight: 800">{text}</span>{b}</span></div>')


def gorow(icn, text, href="#", sub=None, tint="lilac", end="arrow", pad=8):
    """A white row that opens something: arrow = in the app, link = leaves the app."""
    b = f'<span style="font-size: 13px; line-height: 18px; font-weight: 700; color: {MUTED}">{sub}</span>' if sub else ""
    return (f'<a href="{href}" style="min-height: 56px; box-sizing: border-box; display: flex; align-items: center; gap: 12px; padding: {pad}px 16px {pad}px 10px; border-radius: 20px; '
            f'background: #FFFFFF; color: {INK}; text-decoration: none; {SHADOW}">{dot(icn, tint)}'
            f'<span style="flex: 1; display: flex; flex-direction: column; gap: 1px"><span style="font-size: 16px; line-height: 21px; font-weight: 900">{text}</span>{b}</span>'
            f'<span style="color: {CORAL if end == "arrow" else MUTED}; display: flex">{ic(end, 20)}</span></a>')


def listen(what):
    return (f'<button aria-label="Listen: {what}" style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 50%; border: none; background: {CORAL_BG}; color: {CORAL_TXT}; '
            f'display: flex; align-items: center; justify-content: center">{ic("speaker", 22)}</button>')


# Small pictures of what each woman sells ------------------------------------------------------------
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


def shirt_art(w=64):
    """A shirt with a zip and a stitch, for Salma's Repairs."""
    return (f'<svg width="{w}" height="{w}" viewBox="0 0 64 64" aria-hidden="true">'
            f'<path d="M22 10l-14 8 6 12 6-3v27h24V27l6 3 6-12-14-8c-2 5-18 5-20 0z" fill="#8C6BB1"></path>'
            f'<path d="M22 10c2 5 18 5 20 0l-3-1c-3 3-11 3-14 0z" fill="{PLUM}"></path>'
            f'<path d="M32 15v39" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="3 2.5"></path>'
            f'<rect x="29.5" y="28" width="5" height="8" rx="2" fill="#FFC65C"></rect>'
            f'<path d="M23 48h6M36 48h5" stroke="#FFC65C" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2.5 2.5"></path></svg>')


def card_art(w=64):
    """A handmade card with a flower, for Hana's Cards."""
    pet = "".join(f'<circle cx="{x}" cy="{y}" r="6" fill="#E4738F"></circle>' for x, y in [(36, 18), (44, 24), (41, 33), (31, 33), (28, 24)])
    return (f'<svg width="{w}" height="{w}" viewBox="0 0 64 64" aria-hidden="true">'
            f'<rect x="8" y="12" width="34" height="44" rx="4" fill="#F0B24A" transform="rotate(-8 25 34)"></rect>'
            f'<rect x="17" y="8" width="38" height="48" rx="4" fill="#FFFFFF" stroke="#E3CDE9" stroke-width="2"></rect>{pet}'
            f'<circle cx="36" cy="26" r="5" fill="#FFC65C"></circle>'
            f'<path d="M26 45h20M30 50h12" stroke="{PLUM}" stroke-width="2.8" stroke-linecap="round"></path></svg>')


# 1. Library ----------------------------------------------------------------------------------------
def tile(icn, name, tint, href="#"):
    return (f'<a href="{href}" style="min-height: 106px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between; gap: 8px; padding: 12px 14px; border-radius: 24px; '
            f'background: #FFFFFF; color: {INK}; text-decoration: none; {SHADOW}">{dot(icn, tint, 44, 22)}'
            f'<span style="font-size: 16px; line-height: 20px; font-weight: 900">{name}</span></a>')


def navi(icn, n):
    return (f'<a href="#" style="width: 56px; height: 48px; color: {MUTED}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; text-decoration: none; '
            f'font-size: 12px; font-weight: 800">{ic(icn, 22)}{n}</a>')


NAV = (f'<nav style="position: absolute; left: 0; right: 0; bottom: 0; height: 76px; box-sizing: border-box; padding: 0 10px; background: #FFFFFF; border-radius: 28px 28px 0 0; '
       f'box-shadow: 0 -4px 16px rgba(91,42,110,0.08); display: flex; align-items: center; justify-content: space-around">{navi("home", "Home")}{navi("grid", "Modules")}{navi("bag", "My Kit")}'
       f'<a href="Main.dc.html" aria-current="page" style="height: 48px; padding: 0 16px; border-radius: 999px; background: {PLUM}; color: #FFFFFF; display: flex; align-items: center; gap: 6px; '
       f'text-decoration: none; font-size: 14px; font-weight: 800">{ic("book", 22)}Library</a></nav>')

tiles = "".join([
    tile("phone", "My phone", "lilac", "LibPhone.dc.html"), tile("chat", "My shop on WhatsApp", "mint"),
    tile("image", "Photos and posters", "pink"), tile("shield", "Sell safely", "coral"),
    tile("tag", "Price and saving", "amber"), tile("warn", "Scams and loan sharks", "yellow", "LibScams.dc.html"),
    tile("wallet", "Touch ’n Go", "lilac"), tile("sparkle", "AI helpers", "mint", "LibAI.dc.html")])
add("Main.dc.html", "Library", f'''
{bar("#", "Library", home=False)}
{title("Library", "Short guides. No internet needed.")}
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">{tiles}
<a href="LibWords.dc.html" style="grid-column: 1 / -1; min-height: 72px; box-sizing: border-box; display: flex; align-items: center; gap: 12px; padding: 12px 16px 12px 14px; border-radius: 24px; background: {CORAL_BG}; color: {INK}; text-decoration: none">
{dot("speaker", ("#FFFFFF", CORAL_TXT), 44, 22)}<span style="flex: 1; display: flex; flex-direction: column; gap: 1px"><span style="font-size: 17px; line-height: 22px; font-weight: 900">Words</span><span style="font-size: 14px; line-height: 19px; font-weight: 700; color: {MUTED}">Tap to hear them</span></span><span style="color: {CORAL}; display: flex">{ic("arrow", 22)}</span></a>
</div>''', NAV)

# 2. Library: My phone ----------------------------------------------------------------------------------
steps = [("camera", "Take a photo"), ("screen", "Take a screenshot"), ("mic", "Send a voice note"), ("lock", "Set a screen lock"),
         ("chat", "Lock a private chat in WhatsApp"), ("logout", "Log out of apps on a shared phone")]
add("LibPhone.dc.html", "Library: My phone", f'''
{bar("Main.dc.html", "Library")}
{title("My phone", "Tap one to see the steps.")}
{stack(*[gorow(i, t, pad=6) for i, t in steps])}
{stack(stack(label("OFFICIAL HELP"), f'<span style="font-size: 14px; line-height: 19px; font-weight: 700; color: {MUTED}">In English. Needs internet.</span>', gap=0),
       gorow("book", "Help with screenshots", sub="Google or Apple", tint="yellow", end="link", pad=6), gorow("book", "Lock a WhatsApp chat", sub="WhatsApp", tint="yellow", end="link", pad=6))}''',
    bottom([secondary("#", "Do lesson 2.1 again", "refresh", grow=True)]))

# 3. Library: Scams and loan sharks -------------------------------------------------------------------------
signs = [("lock", "They ask for your TAC, OTP or PIN."), ("clock", "They rush you to pay or send."), ("users", "They ask you to pay a personal account.")]
todo = [("x", "Don’t reply. Don’t pay.", None), ("lock", "Block the number", "Then they can’t reach you."),
        ("users", "Tell CSB or someone you trust", "It is not your fault. Many people get scams."),
        ("wallet", "Already paid?", "Tell your bank or e-wallet quickly, in their own app. CSB can help you.")]
add("LibScams.dc.html", "Library: Scams and loan sharks", f'''
{bar("Main.dc.html", "Library")}
{title("Scams and loan sharks")}
{card(head("Is it a scam? Look for these signs.") + "".join(line(i, t, tint="yellow") for i, t in signs), YEL_CARD)}
{card(head("What to do") + "".join(line(i, t, d, "mint") for i, t, d in todo))}
{stack(gorow("coins", "Is it a loan shark?", sub="See the signs", tint="coral"), gorow("globe", "Read about scams", sub="UNHCR Malaysia website. Needs internet.", tint="lilac", end="link"))}''')

# 4. Library: AI helpers -----------------------------------------------------------------------------------------
rules = [("warn", "AI can make mistakes. Check every word and the price."), ("type", "AI apps often spell words wrong on pictures."),
         ("lock", "Do not type your phone number, address or real name into AI. Add your number yourself after."), ("globe", "These apps need data and you may need to sign in.")]


def appbtn(name):
    return (f'<a href="#" style="flex: 1; min-height: 64px; box-sizing: border-box; padding: 8px 12px; border-radius: 22px; background: {PLUM}; color: #FFFFFF; text-decoration: none; display: flex; align-items: center; '
            f'justify-content: center; gap: 8px; font-size: 18px; font-weight: 900; box-shadow: 0 8px 18px rgba(91,42,110,0.25)">{name}{ic("link", 20)}</a>')


add("LibAI.dc.html", "Library: AI helpers", f'''
{bar("Main.dc.html", "Library")}
{title("AI helpers", "AI is a computer helper on your phone. It can make a poster picture.")}
{card(head("Read this first") + "".join(line(i, t, tint="yellow") for i, t in rules), YEL_CARD, 12)}
{stack(head("Open an AI app"), f'<div style="display: flex; gap: 10px">{appbtn("ChatGPT")}{appbtn("Gemini")}</div>', gap=10)}
{gorow("copy", "Get words to copy", sub="For a poster. From lesson 2.3.")}
{note("check", "You do not need AI. You can make a poster in this app.", GREEN_BG, "#23603F")}''')

# 5. Library: Words ---------------------------------------------------------------------------------------------------
words = [("home", "need"), ("star", "want"), ("list", "budget (money plan)"), ("calendar", "fixed cost"), ("refresh", "flexible cost"), ("jarS", "saving"),
         ("warn", "emergency"), ("coins", "cost"), ("pot", "batch"), ("plus", "profit"), ("tag", "price")]
add("LibWords.dc.html", "Library: Words", f'''
{bar("Main.dc.html", "Library")}
{title("Words", "Tap a word to see and hear what it means.")}
{stack(*[gorow(i, t, pad=6, tint="coral") for i, t in words])}''')


# 6. Examples -------------------------------------------------------------------------------------------------------------
def person(art, bg, kind, name, sells, href="#"):
    return (f'<a href="{href}" style="display: flex; align-items: center; gap: 14px; padding: 12px 16px 12px 12px; border-radius: 28px; background: #FFFFFF; color: {INK}; text-decoration: none; {SHADOW}">'
            f'<span style="width: 92px; height: 92px; flex-shrink: 0; border-radius: 22px; background: {bg}; display: flex; align-items: center; justify-content: center">{art}</span>'
            f'<span style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 13px; font-weight: 800; color: {CORAL_TXT}">{kind}</span>'
            f'<span style="font-size: 19px; line-height: 24px; font-weight: 900; color: {PLUM}">{name}</span><span style="font-size: 14px; line-height: 19px; font-weight: 700; color: {MUTED}">{sells}</span></span>'
            f'<span style="color: {CORAL}; display: flex">{ic("arrow", 22)}</span></a>')


add("Examples.dc.html", "Examples", f'''
{bar("#", "Examples")}
{title("Examples", "See how other women do it.")}
{stack(person(jar(58), CORAL_BG, "Food", "Mariam’s Sambal", "Sambal in small jars"),
       person(shirt_art(68), LILAC, "A service", "Salma’s Repairs", "Fixes clothes", "ExSalma.dc.html"),
       person(card_art(68), "#FDE7C8", "Things she makes", "Hana’s Cards", "Cards made by hand"), gap=12)}
{note("bulb", "These are pretend women and pretend numbers.")}
{stack(head("Check your own plan"), gorow("check", "Good plan or weak plan?", "ExPlans.dc.html", sub="What makes a plan strong", tint="mint"), gap=10)}''')


# 7. One example: Salma ------------------------------------------------------------------------------------------------------
def pline(icn, lbl, val, last=False):
    return (f'<div style="display: flex; align-items: center; gap: 10px; min-height: 46px; padding: 5px 0; {"" if last else "border-bottom: 1.5px solid " + ROSE}">{dot(icn, "lilac", 34, 17)}'
            f'<span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 13px; line-height: 17px; font-weight: 800; color: {MUTED}">{lbl}</span>'
            f'<span style="font-size: 15px; line-height: 20px; font-weight: 900">{val}</span></span></div>')


def money(icn, t, amt, total=False):
    i = f'<span style="color: {MUTED}; display: flex">{ic(icn, 18)}</span>' if icn else ""
    return (f'<div style="display: flex; align-items: center; gap: 8px; padding: 6px 0; {"" if total else "border-bottom: 1.5px solid " + ROSE + ";"} font-size: {16 if total else 15}px; line-height: 20px; font-weight: {900 if total else 700}">'
            f'{i}<span style="flex: 1">{t}</span><span style="font-weight: {900 if total else 800}">{amt}</span></div>')


PLUMBOX = (f'<div style="display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: 22px; background: {PLUM}; color: #FFFFFF">'
           f'<span style="flex: 1; display: flex; flex-direction: column; gap: 1px"><span style="font-size: 15px; line-height: 21px; font-weight: 800; color: #EBD9F0">One job costs her RM8</span>'
           f'<span style="font-size: 20px; line-height: 26px; font-weight: 900">Price RM13. Profit RM5.</span></span>{ic("coins", 28)}</div>')
MAKE = bottom([primary("#", "Make my own plan", "arrow")])
add("ExSalma.dc.html", "Example: Salma's Repairs", f'''
{bar("Examples.dc.html", "Examples")}
<div style="display: flex; align-items: center; gap: 14px"><span style="width: 64px; height: 64px; flex-shrink: 0; border-radius: 20px; background: {LILAC}; display: flex; align-items: center; justify-content: center">{shirt_art(50)}</span>
{title("Salma’s Repairs", "Example. The numbers are pretend.", 24)}</div>
{card(label("HER PLAN") + stack(pline("scissors", "What she sells", "Hems, zips and buttons"), pline("users", "Who buys", "Neighbours and families"),
      pline("star", "Her goal", "5 jobs a week for one month"), pline("flag", "Her first step", "Repair one thing for 3 neighbours", True), gap=0), gap=2, pad="12px 16px 8px")}
{card(label("HER COSTS FOR 5 JOBS") + stack(money("scissors", "Thread and zips", "RM10"), money("flash", "Electricity", "RM2"), money("bus", "Bus", "RM3"), money("clock", "Her time, 5 hours", "RM25"),
      money(None, "Total", "RM40", True), gap=0), gap=2, pad="12px 16px 8px")}
{PLUMBOX}''', MAKE)


# 8. The same example, lower down ------------------------------------------------------------------------------------------------
def says(icn, name, text, tint="lilac"):
    return card(f'<div style="display: flex; align-items: center; gap: 10px">{dot(icn, tint, 36, 18)}<span style="flex: 1; font-size: 16px; line-height: 21px; font-weight: 900; color: {PLUM}">{name}</span>{listen(name)}</div>'
                f'<div style="padding: 12px 14px; border-radius: 6px 20px 20px 20px; background: {ROSE}; font-size: 16px; line-height: 23px; font-weight: 700; text-wrap: pretty">{text}</div>', gap=8, pad="12px 14px 14px")


add("ExSalma2.dc.html", "Example: Salma's Repairs, lower down", f'''
<div style="margin-top: -52px">{PLUMBOX}</div>
{stack(label("HER ADVERT"), says("mic", "A voice note", "“Hello! Do you have clothes you can’t wear because of a broken zip? I repair clothes at home. My stitching is strong, and I finish on time. One repair is RM13, or 3 for RM36. Message me on WhatsApp to book. We can meet near the market.”", "coral"))}
{stack(label("HER MESSAGES"), says("calendar", "When someone books", "“Thank you! You are booked for Saturday at 10am. We meet at the market.”", "mint"),
       says("heart", "If there is a problem", "“I’m sorry about that. Can you send me a photo? If I made a mistake, I will fix it.”", "yellow"), gap=10)}''', MAKE, extra="")

# 9. Good plan or weak plan? -----------------------------------------------------------------------------------------------------------
good = [("bag", "You know what you sell"), ("users", "You know who buys"), ("tag", "The price is more than the cost"), ("chat", "It is easy to order from you"), ("flag", "The first step is small")]
more = [("users", "“I’ll sell to everyone”"), ("tag", "No price yet"), ("coins", "You don’t know the cost yet"), ("chat", "People can’t reach you yet")]
add("ExPlans.dc.html", "Good plan or weak plan?", f'''
{bar("Examples.dc.html", "Examples")}
{title("Good plan or weak plan?")}
<div style="display: flex; flex-direction: column; gap: 10px; padding: 16px; border-radius: 24px; background: #E3F3EA">
<span style="display: flex; align-items: center; gap: 8px; font-size: 18px; line-height: 24px; font-weight: 900; color: #23603F">{ic("check", 22, 3)}A good plan</span>
{"".join(line(i, t, tint=("#FFFFFF", GREEN_TXT)) for i, t in good)}</div>
<div style="display: flex; flex-direction: column; gap: 10px; padding: 16px; border-radius: 24px; background: {YEL_BG}">
<span style="display: flex; align-items: center; gap: 8px; font-size: 18px; line-height: 24px; font-weight: 900; color: {YEL_IC}">{ic("bulb", 22)}A plan that needs more</span>
{"".join(line(i, t, tint=("#FFFFFF", YEL_IC)) for i, t in more)}</div>
{note("heart", "Not ready yet? That is OK. Add one thing at a time.")}''')

# 10. About CSB ----------------------------------------------------------------------------------------------------------------------------
add("AboutCSB.dc.html", "About CSB", f'''
{bar("#", "About CSB")}
{title("Cahaya Surya Bakti (CSB)")}
{card(line("heart", "A group in Johor that helps refugees.", tint="coral", size=48) + line("school", "They run schools for refugee children.", tint="amber", size=48)
      + line("users", "They help families and keep children safe.", tint="mint", size=48), gap=16, pad="18px 16px")}
<div style="display: flex; align-items: center; gap: 14px; padding: 16px; border-radius: 24px; background: {PLUM}; color: #FFFFFF">{logo(44, "dark")}
<span style="flex: 1; font-size: 18px; line-height: 24px; font-weight: 900">This course comes from CSB.</span></div>
{card(f'<div style="display: flex; align-items: center; gap: 12px"><span style="flex: 1">{head("About the JOCC")}</span>{listen("About the JOCC")}</div>'
      + "".join(line(i, x, size=44) for i, x in [("home", "JOCC means Johor Outreach and Community Centre."), ("shield", "It is a safe place for refugees to meet."),
                                                 ("users", "People there work together to help the community in Johor.")]), gap=8, pad="12px 16px")}
{stack(head("How to reach them"), card(line("chat", "Ask your CSB trainer, or a friend who knows CSB.", size=44) + f'<span style="font-size: 15px; line-height: 21px; font-weight: 700; color: {MUTED}">More ways to reach them are coming soon.</span>', gap=12, pad="16px"), gap=10)}''')

os.makedirs(OUT, exist_ok=True)
for f, src in S.items():
    open(os.path.join(OUT, f), "w").write(src)
print("\n".join(f"{f} {len(s)}" for f, s in S.items()))
