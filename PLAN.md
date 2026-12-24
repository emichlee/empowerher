# Plan: build EmpowerHER (Expo + TypeScript), Module 1 first

## Context
The design work is finished:
- Logo: "Rising woman" (`brand/`).
- Flow chart.
- Style A.
- A 21-screen clickable Module 1 prototype (canvas https://claude.ai/artifact/TvT63F5ZZP3yK244ze49Rs).

Now we turn that into a real app. It must:
- Open in Expo Go on the user's iPhone.
- Also run as a web app.
- Later wrap into Android with no rewrite.
- Save all progress on the phone.
- Never charge money or need an account.

Decisions from the user:
- **Where:** this cloud session only prepares the hand-off. All building, installing and running happens in a **Claude Code session on the user's Mac**. That way the Expo server and QR code show in the panel beside the chat.
- **Scope:** build **Module 1** (plus onboarding, badge and Home) now. Before building each of Modules 2–4, design its screens on a canvas for approval, then build it. That is a separate later cycle.
- **Video and Listen:** placeholders only. They look right and respond to taps, but play nothing.
- **Practice conversations (lesson 1.4):** hide the AI partner. Offer only "Pick a reply" and "Say it" (voice recording).
- **4 lessons per module (21 December 2026):** `curriculum.md` was restructured from 8 short lessons per module to 4 lessons of 10 to 15 minutes, matching the manual's 4 sessions. Module 1 is now 1.1 Welcome and my strengths, 1.2 From strengths to ideas, 1.3 My dream and my goals, 1.4 Speak up. The 21 prototype screens were drawn for the old 8 lessons; they are reused as steps inside the new lessons (see Phase 4).

## Phase 0: hand-off (DONE in the cloud session)
- `PLAN.md`: this file.
- `design/prototype/*.dc.html`: the 21 reference screens, with `canvas.json` for their order.
- `design/style-a.md`: colours, type, shapes, logo, faces and icon paths.
- `design/source/proto_lib.py` and `design/source/proto_screens.py`: the scripts that generated the screens. They are the exact source for every size, colour and piece of wording.
- `design/flowchart.md`: the approved flow chart as text, with pictures in `design/flowchart/`.
- `CLAUDE.md`: project, design, privacy and safety rules. Follow them in every phase.
- `brand/`: logo SVGs.

The Mac session starts at Phase 1. Read `curriculum.md` for lesson content: the step-by-step Module 1 lessons in section 3, plus the overlap examples, goal sentence starters, the 8 confidence statements, the practice scenarios and the phrasebank. Read `design/` for the look.

## Phase 1: Mac set-up (Mac session)
- Check for `node` (version 20 or later), `npm` and `git`.
  - If Node is missing, the user needs the nodejs.org LTS installer, which asks for their password. **Stop** and give step-by-step clicks, then wait for "done".
  - Never use `sudo npm -g`. Use `npx` and local dev dependencies.
- Get the branch: `git fetch` and `git checkout claude/sharp-bell-sdrcn4` in the user's clone. If they have no clone yet, `git clone` it first.
- Choose the Expo SDK that Expo Go supports:
  - npm shows SDK 58 as the latest stable release (58.1.4) today.
  - Ask the user to check Expo Go → Settings → "Supported SDK", and use that number.
  - Create the app with `npx create-expo-app@latest EmpowerHER --template default@sdk-<N>`. Then strip the demo screens and keep TypeScript and expo-router.
- The app folder is `EmpowerHER/` at the repo root.
- Every library must be in Expo Go already, so there is no custom build. Install each with `npx expo install` so versions match the SDK:
  - `react-native-svg`
  - `@expo-google-fonts/nunito`, `expo-font`
  - `@react-native-async-storage/async-storage`
  - `zustand`
  - `expo-audio` (voice notes)
  - `expo-image-picker` (vision board photos)
  - `expo-file-system` (keep recordings and photos on the phone)
  - `expo-haptics`
  - `react-native-reanimated` and `react-native-gesture-handler` (drag into the circle in 1.2, confetti)
- **Check:** `npx tsc --noEmit` passes, and `npx expo start --web` shows a blank screen.

## Phase 2: foundation
These are the building blocks every screen uses. They come from `design/style-a.md` and the prototype markup.
- `EmpowerHER/src/theme.ts`:
  - Colours: bg `#FBF0F3`, plum `#5B2A6E`, coral `#D04530`, coral text `#A33A22`, coral bg `#FFE1D9`, accent `#FF8A70`, ink `#3A1F47`, muted `#6E4A7A`, blob `#F6DDE5`.
  - Nunito 600–900, radius 24–28, the card shadow, and spacing.
- `src/components/`:
  - `Logo` (SVG from `brand/logo-mark.svg` plus the wordmark).
  - `Icon` (the stroke icons from `P`).
  - `Face` (5 faces).
  - `TopBar` (back, lesson label, Watch/Do/Show/Feel bars, Listen placeholder).
  - `Title`, `PrimaryButton`, `SecondaryButton`, `BottomBar`, `Card`, `Chip`, `Blobs`, `WatchedStrip`, `PrivateNote`, `RecordButton`.
- Navigation with expo-router (`EmpowerHER/app/`). There is one route per screen, so the flow matches the prototype links:
  - `index` (opening)
  - `welcome`
  - `setup`
  - `module/1`
  - `lesson/[id]/[beat]`
  - `badge/1`
  - `home`
  - `settings`
  - `kit`
- Saving with `src/store.ts`, a zustand store kept on the phone with AsyncStorage. It holds:
  - nickname and avatar
  - per-lesson beat and step progress and answers (safe-space promises, the 8 meter answers, skills, ideas with their idea checks and favourite, vision board items, goals, first-step plan, recording file paths, practice conversations, Feel scores)
  - "This week" challenges and whether each is ticked off
  - badges
  - "last screen", so a half-finished lesson resumes where she left off
- It saves on every change. Recordings and photos are copied into the app's own folder with expo-file-system, so they survive restarts.
- **Check:** a test route shows every component. Screenshot it on web at 390×844 next to the prototype.

## Phase 3: onboarding (prototype screens 1–3)
- **Opening:** the logo screen, then automatically to Welcome. Returning users go to Home.
- **Welcome:** a video card (placeholder), and "I have been here before" goes to Home.
- **Quick set-up:** nickname and 6 shape avatars.
- **No PIN or phone lock.** The user decided on 21 December 2026 to drop prototype screen 4 (Phone lock) and any PIN entry screen. Set-up goes straight to the Module 1 page.
- **Check:** web screenshots match prototype screens 1–3. Reload the page and the nickname is kept.

## Phase 4: Module 1 lessons (prototype screens 5–19)
`curriculum.md` section 3 is the source for every step, its order, its wording and its timing. Each lesson is 10 to 15 minutes, so most beats have several steps (use the `step` field in the store).

- **Module 1 page:** 4 bubbles (the prototype shows 8; **will differ from the design**). Each lesson unlocks after the one before it, and progress shows on the page.
- **Every lesson runs Watch → Do → Show → Feel.**
  - **Recap** (lessons 1.2 to 1.4) is the first step of the Watch beat: 1 or 2 taps that show what she made last time.
  - Watch is a placeholder card with a "Watched" button. CSB will record the videos later; the curriculum lists what each should cover.
  - Use the 1.1 pattern (prototype screens 6, 8 and 9) for every lesson's Watch, Feel and Lesson-done screens.
- **Where the prototype screens go:**

  | New lesson | Prototype screens reused | New screens (not in the prototype) |
  |---|---|---|
  | 1.1 Welcome and my strengths | 6 Watch, 15 Confidence meter, 10 Skills, 7 Voice note, 8 Feel, 9 Done | My safe space; "Strengths people see in me" cards on the skills screen |
  | 1.2 From strengths to ideas | 11 Mix, 12 Pick idea | Recap; overlap example cards; idea check |
  | 1.3 My dream and my goals | 13 Vision board, 14 Goals | Recap; first-step plan |
  | 1.4 Speak up | 16 Say it out loud, 17 Choose, 18 Chat, 19 Feedback | Recap; example intro; body language; phrasebank |

  Build the new screens from the existing components and the closest prototype screen, and list them under "Known differences".
- **Lesson by lesson** (steps in curriculum order):
  - **1.1 Welcome and my strengths:**
    - Watch (placeholder).
    - My safe space: the app's 4 promises, read aloud, then promise cards she can tap. Skippable.
    - Confidence meter: all 8 statements, each with faces and a slider. Saves the "before" result. Any statement can be skipped.
    - Skill picture cards, including the "Strengths people see in me" group, plus "Add my own" (typing or voice).
    - Show: a 20-second voice note. The phone asks for the microphone; she can play it back, delete it or keep it. "Tap a card instead" if she prefers not to record.
    - Feel. Adds the "Ask someone" This week challenge (a recording she can skip).
  - **1.2 From strengths to ideas:**
    - Recap: her skills map; tap the card she is most proud of.
    - Watch (placeholder: Mariam's story).
    - The 3 overlap examples as picture cards with Listen.
    - Drag 2–3 cards into the circle and an idea card appears (idea list from the curriculum's overlap examples). Up to 3 ideas. Tick what you already have.
    - Idea check: 3 questions per idea, answered yes, not sure or no. "Not sure" shows "Ask CSB". Never "wrong".
    - Show: heart a favourite and name it.
    - Feel.
  - **1.3 My dream and my goals:**
    - Recap: her favourite idea; keep it or choose another.
    - Watch (placeholder).
    - Vision board with Picture, Words, Draw and Photo. Photo uses the camera or gallery; Words is a text box; Draw is a finger drawing pad. Everything on the board can be dragged. Skip is allowed.
    - Goals: sentence-starter blanks, mic or "Write my own". Saves to the goal card.
    - First-step plan: "My first step is to ___", when (a day and a time-of-day picture), and "If something stops me" picture cards with a suggested answer she can keep or change. Skippable.
    - Show: the goal card with the vision board and the plan.
    - Feel. Adds the "Do your first step" This week challenge.
  - **1.4 Speak up:**
    - Recap: her goal card, read aloud.
    - Watch (placeholder).
    - Example intro: Mariam's line and the manual's sample lines, each with Listen.
    - Body language: 5 picture tips. Optional front-camera mirror; nothing is recorded. If the camera library is not already in the app, show pictures only and note it.
    - Phrasebank: each phrase with Listen and a "say it back" prompt. Nothing is recorded.
    - Say it out loud: script plus a 30-second recording, listen back, keep or delete.
    - Practice conversations: 5 situations; Friendly, Unsure and Tough levels; "Pick a reply" as a scripted branching chat, with the feedback card and "Practise again"; "Say it" records her answer. The AI partner is hidden. She must finish one conversation to complete the lesson; "Try another" stays open, and all 15 stay open when she reopens the lesson.
    - Feel, then the Module 1 badge.
- Every reflective step has Skip, following the trauma-informed rule.
- **Check:** after each lesson, take web screenshots against the matching prototype screens. Leave halfway, reload, and confirm it resumes at the same step.

## Phase 5: badge, Home and extras (prototype screens 20–21)
- **Module 1 badge:** confetti, and the Business Kit chips added.
- **Home after Module 1:**
  - "Start next" card.
  - **This week** cards for the challenges she has unlocked, which she can tick off. They are optional and never lock a lesson. **New, not in the prototype.**
  - Module cards:
    - Module 1 shows "Done" and reopens.
    - Modules 2–4 show "Coming soon" until they are designed and built.
  - My Kit, Library, Examples and About CSB icons.
  - Bottom menu.
- **My Kit:** a simple list of what she has made, which opens the saved items. **New screen, not in the prototype.**
- **Library, Examples and About CSB:** simple "coming soon" screens. (Built in Phase 10.)
- **Settings:** "delete my data" with a confirmation. No PIN or lock.
- No sign-in or payment exists anywhere. If one is ever needed, it is a mockup screen only.

## Phase 6: run on the iPhone (Mac session)
1. Give the user one line to paste into Terminal: `cd "<repo path>/EmpowerHER" && npx expo login`. They type their own Expo password.
2. Start `npx expo start --go` in the terminal panel beside the chat. That shows the QR code. Give the user the `exp://<mac-ip>:8081` link.
3. Steps for the user:
   - Put the phone on the same Wi-Fi as the Mac.
   - Open the iPhone Camera, scan the QR code, then tap "Open in Expo Go". If that fails, open the `exp://` link in Safari.
   - Allow local network access if iOS asks.
4. If the phone can't connect: `npx expo install @expo/ngrok` (a local install, so no password is needed). Then restart with `npx expo start --go --tunnel` and give the new QR code and `exp://` link.

## Phase 7: Module 2 (Phone and online)
`curriculum.md` section 4 is the source for every step. Same cycle as Module 1: the new screens are designed on the prototype canvas first; build only after the user approves them.
- 4 lessons: 2.1 Phone basics and staying safe, 2.2 Set up my shop on WhatsApp, 2.3 Photos and poster, 2.4 Post and sell safely. Same Watch → Do → Show → Feel beats, recaps from 2.2, placeholder videos.
- **Practise here / Do it for real.** Every task in another app has a pretend version inside the app, plus optional buttons that open the real app's store page and the official instructions (links in the curriculum). Open links with expo-linking or `Linking.openURL`. Nothing inside the app connects to WhatsApp, Facebook or any AI.
- Likely libraries (check each is in Expo Go before `npx expo install`): `expo-clipboard` (copy the caption and the AI prompt), `react-native-view-shot` and `expo-media-library` (save the poster to the phone), `expo-image-picker` (camera and gallery, already installed).
- The AI image option (2.3) follows the AI image rule in `CLAUDE.md`.
- **Check:** as for Module 1: `npx tsc --noEmit`, web screenshots at 390×844 against the approved screens, and resume-after-reload.

## Phase 8: Module 3 (Money)
`curriculum.md` section 5 is the source for every step and every teaching card. Same cycle as Modules 1 and 2: the new screens are designed on the prototype canvas first; build only after the user approves them.
- 4 lessons: 3.1 Needs, wants and my money plan, 3.2 Price my product, 3.3 Saving for good and bad weeks, 3.4 Safe money. Same beats, recaps from 3.2, placeholder videos.
- **Pretend numbers first.** Every task works with the practice family or Mariam's Sambal. Her own numbers are optional, rough amounts are fine, and they stay on the phone. The app does all the maths.
- **Price sheet** (3.2): cost per item, price, profit per item, strategy, bundle price. Save it in the store, and use her price in the Module 2 poster and practice shop (she can still change it there).
- **Small jar** (3.3): a This week card on Home for 4 weeks. Ticks are enough; amounts are optional and shown only as a private total. Never show missed days as failures.
- **Practice wallet** (3.4): pretend money only, with a "Practice" label on every screen. The practice PIN is any 6 digits and is never stored. Pretend QR codes are pictures, not the camera.
- **Do it for real** (3.4): Touch 'n Go download links and official guides, shown after the warnings (see the money rule in `CLAUDE.md`).
- **Word help:** a reusable `<Word>` component: dotted underline; tap or long-press opens a small card (word, Listen, meaning, example, icon); one tap closes it. Words and meanings in a glossary inside `src/strings/en.ts` (list in `curriculum.md`, Module 3 reference). Show the first-time tip once. Usable in later modules too.
- **Check:** `npx tsc --noEmit`, web screenshots at 390×844 against the approved screens, resume-after-reload, and test that the maths is right (cost per item, profit, bundle profit, budget totals).

## Phase 9: Module 4 (My first sales)
`curriculum.md` section 6 is the source for every step. Same cycle: design the new screens on the prototype canvas first; build only after the user approves them.
- 4 lessons (4.1 Plan a small test, 4.2 Take orders without stress, 4.3 Look back and improve, 4.4 What's next for me?) plus the **launch** between 4.2 and 4.3.
- **Launch length:** a week slider (1 to 6, then "My own" for 3 days to 12 weeks), default 2 weeks. Spread the core tasks over the chosen time as the curriculum describes. Show today's task and goal progress on Home. Pause, change length, end early. Never show missed days as failures.
- **Order board:** New, Ready, Done, with Paid yes or not yet. Customer **nicknames only**: no phone numbers or addresses, ever.
- **Results (4.3):** add up the order board with pure functions (sold, money in from paid orders, cost from the 3.2 price sheet, profit). Test them.
- **Advert:** video or voice note or skip. Check that video recording works in Expo Go (for example `expo-image-picker` with videos, or `expo-camera` if it is available); if not, tell the user and offer voice only. Voice notes use the existing recorder.
- **Product card "special" words:** practice path shows Mariam's 3 as an example; real paths (selling or service) start empty, with "+ Add" to type each one; at least 2 to continue, up to 5. Never pre-fill food words for her own product.
- **Product card, results card, certificate:** saved as images with `react-native-view-shot` and shared with the phone's share sheet. The certificate's name switch hides her nickname.
- **Proud wall:** photos in expo-file-system, reachable from Home and the Business Kit.
- **Business Kit page:** every piece from Modules 1 to 4.
- **Start choice in 4.1:** "I want to start selling", "I'm learning for now" (practice with Mariam's Sambal; no launch since 22 December 2026, and its own 4.3 and 4.4) or "I want to offer a service". Changeable from the Module 4 page.
- **Redo any lesson or module:** finished lessons stay open; redoing shows her saved work to update, and never removes a badge. Say so on the "learning for now" path and in 4.4.
- **Check:** `npx tsc --noEmit`, web screenshots at 390×844 against the approved screens, resume-after-reload (including mid-launch), and the results maths.

## Phase 10: Library, Examples and About CSB (built 23 December 2026)
Screens approved first (`design/source/proto_screens_library.py`), then built. Everything works without internet except the links.
- **Library** (`/library`, `/library/[topic]`): 9 guides. The list is in `src/data/library.ts` (with a place for CSB's own videos later) and what each shows is in `src/library/guides.tsx`. They reuse the lessons' words and parts. "Do lesson 2.1 again" shows only when that lesson is open for her.
- **AI helpers:** ChatGPT and Gemini, with the warnings on the page and again before the app opens (`src/lessons/m2/ai.tsx`, shared with lesson 2.3).
- **Examples** (`/examples`, `/examples/[id]`, `/examples/plans`): Mariam (food), Salma (a service), Hana (things she makes). Numbers are in `src/data/examples.ts`, and `npm run check-money` tests them. "Make my own plan" opens lesson 4.1, or the Modules page while 4.1 is still locked.
- **About CSB** (`/about`): who they are and the JOCC. Contact details go in `src/data/csb.ts` when CSB confirms them; the page then shows them by itself.
- **Waiting for CSB:** contact details, their OK on the description, a safe number, and prices for Salma and Hana. The group chat is left out (user decision, 23 December 2026).

## Phase 11: school project data (built 23 December 2026)
- **Service** (`server/`): a Cloudflare Worker with a D1 database. Results page at `/admin` (totals, spreadsheets, password resets, clear the test round). `ROUND` in `server/wrangler.jsonc` marks everything as "test" until it is changed to "real".
- **App** (`src/online/`): the sharing question (`/share`), sending with a wait-for-internet list, the feedback form (`/feedback`, from "Course complete" and Settings), and web-only test accounts (`/account`).
- Her first answers are copied when she finishes a lesson, so doing 1.1 again does not change her "before" score.
- **Before real learners start:** the teacher and CSB agree to the wording and the automatic counts; CSB's test data is cleared; `ROUND` is "real"; decide whether accounts are still needed.

## Verification (every phase)
- `npx tsc --noEmit` passes, with no errors.
- `npx expo export --platform web`, then Playwright screenshots of each screen at 390×844, compared by eye with `design/prototype/` rendered the same way.
- Saving test: fill in a step, reload, and the data is still there. Close and reopen Expo Go on the phone in Phase 6.
- The full Module 1 tap-through works on the phone at the end.
- After each phase, stop. Show the user the screenshots and list anything that looks different from the design, then continue.

## Known differences to report
- The video and Listen buttons do nothing yet.
- The AI partner is hidden.
- Vision board (1.3): Draw opens a finger drawing pad (6 colours, 3 pen sizes, undo, clear), and everything on the board can be dragged anywhere. The prototype's colour shape stickers are gone; shapes already on a board still show.
- Mixing ideas (1.2): one idea per round with an "Idea N saved!" screen in between. She is asked for 3 ideas and can make as many as she likes; she can also stop earlier.
- The Module 1 page has 4 bubbles, not the prototype's 8.
- New lesson steps not in the prototype: My safe space, recap steps, overlap examples, idea check, first-step plan, example intro, body language, phrasebank, and the This week cards on Home.
- My Kit and Settings are new screens, not in the prototype.
- Home and Modules (user request, 22 December 2026): every lesson and inside page has a round Home button next to Back (not in the prototype). The Modules tab opens a new page with all 4 modules; tapping one opens its lessons.
- The Phone lock screen (prototype screen 4) is left out: no PIN anywhere.
- Font rendering and shadows on iOS differ slightly from the browser prototype.
- Module 1 build (4 lessons):
  - Body language (1.4) shows pictures only. The camera mirror needs expo-camera, which is not in the app.
  - The skills map is two pages with tabs ("My skills", "My strengths"). "Say my own" keeps a short recording as a card, because Expo Go cannot turn speech into text.
  - The voice-note screen (1.1) has a "Tap a card instead" link, and the first-step screen (1.3) has a Skip button. Neither is in the prototype.
  - The phrasebank shows all 7 curriculum phrases, English first and Malay below, as in the prototype. The curriculum says Malay first.
  - The goal card (1.3 Show) and the recaps for 1.3 and 1.4 are new screens built from existing parts.
  - The This week cards show on the lesson-done screens for now. Home (Phase 5) will show them too.
  - Blanks in sentences are underlined text, not the prototype's boxed pills.
- Module 2 build (4 lessons):
  - Saving the poster to the gallery works on a phone, not on web. In Expo Go on Android the gallery may be blocked, so the phone's share button opens instead.
  - The caption template uses the curriculum wording ("Fresh [product]! RM[price] each. Order by [day]. Collect at [pickup].") instead of the prototype's "Only RM… a jar".
  - The "Post it for real" sheet (2.4), the Show screens for 2.1 and 2.4, and the recaps for 2.2–2.4 are new screens built from existing parts.
  - Poster (2.3): "Ask AI" is now a "Try with AI" card that is always on screen above "Save poster". Her poster is saved first. A new "What is AI?" screen (with "No thanks") comes before the prompt.
  - My Kit has 5 new items: phone safety card, practice shop, photos, poster and caption card.
  - Still to check with CSB (TODOs in the code): the camera-location steps, the Facebook Help link, the one-number advice, whether free AI images can be used for selling, the halal reply, and the away and payment message wording.
- Library, Examples and About CSB:
  - The bottom menu's last tab is More (`/more`), which opens Library, Examples and About CSB (user request, 23 December 2026). The mockups and prototype still show Library there. Those three pages show the bottom menu too, so they have no Home button at the top.
  - Links open Android pages only, on every phone (user decision, 23 December 2026).
  - Five guides were not drawn first (My shop on WhatsApp, Photos and posters, Sell safely, Price and saving, Touch 'n Go). They use the same parts as the drawn ones.
  - One example also shows the price for a few together ("3 jobs together: RM36. Profit RM12."), and Mariam's page ends with the practice family's money plan.
  - On web, each page's code loads the first time it is opened, so a page she has not opened yet needs internet there. The phone app has everything inside it.
- Module 3 build (4 lessons):
  - 3.2 order follows the curriculum: My price, then Hold your price, then the price sheet as the Show. On the canvas the price sheet comes before Hold your price. "My price" is a new screen (set price, pick ways, optional bundle).
  - Hold your price (3.2): the good reply uses the full curriculum wording; the prototype shortened it.
  - Word help: on Android the underline is solid, because Android cannot draw a dotted underline. A dotted word inside a card she can tap opens the word card; the rest of the card works as normal. Main buttons have no dotted words.
  - New screens not on the canvas: the meaning cards and the 4 parts of a plan (3.1), the budget card (3.1 Show), the recaps for 3.2–3.4, Mariam's cost sheet, the hold tips, the story, the purse quiz, the saving plan (3.3 Show), "What is an e-wallet?", the wallet's scan, PIN, receipt, get-paid and history steps, the money real-or-scam game, and the safe money card (3.4 Show).
  - Profit game (3.2): "My product" tab appears only when she has her own costs. Thresholds for "almost no profit" (less than 15% of the cost, at least 50 sen) and "very high" (over RM15 for Mariam, over 2.5 × cost for her own) were chosen by us.
  - My Kit has 4 new items: money plan, price sheet, saving plan and safe money card.
  - Sort game (3.1): each card has a "usual" box chosen by us (Data is "It depends"; Uniform counts as a need). If she picks another box, the yellow note says "Maybe. But it's a need for most families." This replaces the curriculum's one line for every answer (changed at the user's request).
  - My own plan (3.1): she types each amount. The curriculum's quick RM50 / RM100 / RM200 buttons were removed at the user's request.
  - My costs (3.2): starts empty (not Mariam's numbers). Every cost line can be removed and added back. "Add a cost" lets her name a cost, give an amount and pick a picture (optional). This replaces the curriculum's single "Other" line.
  - Hold your price (3.2): the customer's numbers follow her own price. The customer asks for about 30% off (rounded to 50 sen). The bundle reply uses her own bundle if she set one, or else 3 for 10% off. With no price of her own (or Mariam's), it uses the curriculum's RM10 / RM7 / 3 for RM27.
  - Still to check with CSB (TODOs in the code): local prices, the RM5 an hour for her time, what "Ask CSB" offers, whether the Touch 'n Go rules are still current, and a Malay speaker to check the Malay words.
  - Changed 22 December 2026 (user decisions, curriculum section 2):
    - No police websites or hotlines (999, 997, Semak Mule, licence checks). The scam and loan shark screens point to CSB, someone she trusts, her own bank or e-wallet app, and UNHCR Malaysia's pages.
    - My own plan (3.1): each line has "I don't know" and "Another person looks after this". With no money in, the card shows no "Left" or "More out than in".
    - My costs (3.2): "I don't know" offers a small number to start with. Costs with no number are listed as "Not counted yet".
    - Two purses, the small jar and Home: her saved total is hidden until she taps it.
    - My own plan (3.1): each part has its own note when she leaves it out, and "Skip this activity" is separate from leaving out one part. The practice family's numbers are no longer offered.
    - Profit game (3.2): the price on her own slider always becomes "My price", also when she comes back and changes it. The slider grows to fit a high price.
    - Main buttons are never dotted, so a tap in the middle always does the button's action ("Set my price" used to open the word card).
- Words that fit her work (all modules, 22 December 2026): `EmpowerHER/src/lessons/work.ts` works out food, things, a service, or not known. Strings that depend on it have an `any` version and versions for each kind. Mariam's own example stays food.
- Module 4 build (4 lessons and the launch):
  - Order board: tap a card to move it on (New, Ready, Done) instead of dragging. Tap again to change paid, the number or the total.
  - 4.2 order: the deposit teaching cards are their own screen before the quiz, and a new "Ready to launch" Show screen ("Start my launch") comes before Feel.
  - 4.3 has no Watch: it starts with the celebration and results. If she sold little (none, or under a third of her goal), "What did I learn?" goes straight to Keep, stop, try.
  - Practice orders in 4.2 are cleared when the real launch starts.
  - Her own advert starts "Hello! Are you looking for …?" (a template we chose). "How they hear" in the plan says "WhatsApp Status and groups", because 2.4 does not save a choice. She can change it.
  - If she has no price yet, copyable messages show "RM ___" instead of a number.
  - Service path: the unit is "job", there is no batch, and "Make your first batch" becomes "Get your tools ready".
  - Video advert: filmed with expo-image-picker and played with expo-video. On the web the video is kept only until the page closes. Not yet tested in Expo Go on a phone.
  - Video advert (4.1): once she has filmed, a Delete button sits next to "Film again". It asks first ("Delete your video?"), then removes the file. "Not now" and "Film again" also remove a video she did not save.
  - Keep, stop, try (4.3): "Say my own" asks her to tap Keep, Stop or Try, then record. Each recording is its own voice note, listed under the columns with play and delete, and shown again in 4.4. A new recording never replaces an old one.
  - The certificate shows the EmpowerHER logo and CSB's name only (no CSB logo yet).
  - Certificate (4.4): with no nickname (it is optional at set-up), turning on "Show my nickname" asks for one. A pencil changes it. The new nickname is used in the whole app.
  - Module page: a "My launch" row sits between 4.2 and 4.3, and a "Change my choice" link sits under the title. Every module page says "Tap a done lesson to do it again."
  - My Kit is grouped by module and has 6 new items: product card, plan card, advert, results, proud wall and certificate.
  - Changed 22 December 2026 (user decisions, curriculum section 6):
    - Learning for now: no launch and no lock. The pretend launch is gone. "How a launch works" (`app/launch-steps.tsx`) is optional reading, 4.3 and 4.4 have their own screens (`lessons/m4/learn.tsx`), and the kit gets a "What I learned" card. `lessonScreens()` picks the version. An old saved pretend launch is ignored, so her first real launch is round 1.
    - Changing between learning and selling keeps both sets of work (`choosePath` in `store.ts`).
    - Next rounds (`app/round.tsx`, `lessons/m4/round.tsx`): she writes her own goal and steps, by day, by week or both. The Home card shows only her steps. Changes to a running plan are saved at once.
    - Then and now (4.4): everyone answers the 8 questions from 1.1 again, then sees both sets side by side. Older saves with one face for today still open.
    - The new wording (learner reflection, step ideas, goal replies) is marked TODO: check with CSB.
  - Still to check with CSB (TODOs in the code): food hygiene for home sellers ("Clean and safe" card), whether the CSB logo may go on the certificate, and what learners may legally do (selling, services, growing).
