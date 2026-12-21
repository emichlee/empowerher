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
- **Lesson 1.8:** hide the AI partner. Offer only "Pick a reply" and "Say it" (voice recording).

## Phase 0: hand-off (DONE in the cloud session)
- `PLAN.md`: this file.
- `design/prototype/*.dc.html`: the 21 reference screens, with `canvas.json` for their order.
- `design/style-a.md`: colours, type, shapes, logo, faces and icon paths.
- `design/source/proto_lib.py` and `design/source/proto_screens.py`: the scripts that generated the screens. They are the exact source for every size, colour and piece of wording.
- `design/flowchart.md`: the approved flow chart as text, with pictures in `design/flowchart/`.
- `CLAUDE.md`: project, design, privacy and safety rules. Follow them in every phase.
- `brand/`: logo SVGs.

The Mac session starts at Phase 1. Read `curriculum.md` for lesson content (overlap examples, goal sentence starters, the 8 confidence statements, 1.8 scenarios). Read `design/` for the look.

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
  - `react-native-reanimated` and `react-native-gesture-handler` (drag into the circle in 1.3, confetti)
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
  - `lock`
  - `module/1`
  - `lesson/[id]/[beat]`
  - `badge/1`
  - `home`
  - `settings`
  - `kit`
- Saving with `src/store.ts`, a zustand store kept on the phone with AsyncStorage. It holds:
  - nickname and avatar
  - PIN, stored as a hash
  - per-lesson beat progress and answers (skills, ideas and favourite, vision board items, goals, the 8 meter answers, recording file paths, Feel scores)
  - badges
  - "last screen", so a half-finished lesson resumes where she left off
- It saves on every change. Recordings and photos are copied into the app's own folder with expo-file-system, so they survive restarts.
- **Check:** a test route shows every component. Screenshot it on web at 390×844 next to the prototype.

## Phase 3: onboarding (prototype screens 1–4)
- **Opening:** the logo screen, then automatically to Welcome. Returning users go to the PIN screen or Home.
- **Welcome:** a video card (placeholder), and "I have been here before" goes to Home.
- **Quick set-up:** nickname and 6 shape avatars.
- **Phone lock:** PIN keypad, with "Not now" and "Set lock".
- **Added screen** (left out of the prototype): a PIN entry screen when the app reopens. It has a "Forgot" option that clears the PIN after a warning.
- **Check:** web screenshots match prototype screens 1–4. Reload the page and the nickname is kept.

## Phase 4: Module 1 lessons (prototype screens 5–19)
- **Module 1 page:** 8 bubbles. Each lesson unlocks after the one before it, and progress shows on the page.
- **Every lesson runs Watch → Do → Show → Feel.**
  - Use the 1.1 pattern for every lesson's Watch, Feel and Lesson-done screens. That fills in the screens the prototype left out.
  - Watch is a placeholder card with a "Watched" button.
- **Lesson by lesson:**
  - **1.1:** record a voice note. The phone asks for the microphone; she can play it back, delete it or keep it.
  - **1.2:** skill picture cards, plus:
    - "Add my own" (typing).
    - "Ask someone" (a recording she can skip).
  - **1.3:**
    - Drag 2–3 cards into the circle and an idea card appears. The idea list comes from the curriculum's overlap examples.
    - Tick what you already have.
    - Name the idea.
    - 3 ideas with a favourite heart.
  - **1.4:** vision board with Picture, Words, Draw and Photo.
    - Photo uses the camera or gallery.
    - Words is a text box.
    - Draw is a simplified version: colour stickers or shapes, not free drawing. **Will differ from the design.**
    - Skip is allowed.
  - **1.5:** sentence-starter blanks, mic or "Write my own". Saves to the goal card.
  - **1.6:** all 8 statements, each with faces and a slider. Saves the "before" result.
  - **1.7:** script plus a 30-second recording, listen back, keep or delete.
  - **1.8:**
    - 5 situations.
    - Friendly, Unsure and Tough levels.
    - "Pick a reply" as a scripted branching chat, with feedback and "Practise again".
    - "Say it" records her answer.
    - The AI partner is hidden.
- Every reflective step has Skip, following the trauma-informed rule.
- **Check:** after each lesson, take web screenshots against the matching prototype screen. Leave halfway, reload, and confirm it resumes at the same step.

## Phase 5: badge, Home and extras (prototype screens 20–21)
- **Module 1 badge:** confetti, and the Business Kit chips added.
- **Home after Module 1:**
  - "Start next" card.
  - Module cards:
    - Module 1 shows "Done" and reopens.
    - Modules 2–4 show "Coming soon" until they are designed and built.
  - My Kit, Library, Examples and About CSB icons.
  - Bottom menu.
- **My Kit:** a simple list of what she has made, which opens the saved items. **New screen, not in the prototype.**
- **Library, Examples and About CSB:** simple "coming soon" screens.
- **Settings:** change the PIN, "lock now", and "delete my data" with a confirmation.
- No sign-in or payment exists anywhere. If one is ever needed, it is a mockup screen only.

## Phase 6: run on the iPhone (Mac session)
1. Give the user one line to paste into Terminal: `cd "<repo path>/EmpowerHER" && npx expo login`. They type their own Expo password.
2. Start `npx expo start --go` in the terminal panel beside the chat. That shows the QR code. Give the user the `exp://<mac-ip>:8081` link.
3. Steps for the user:
   - Put the phone on the same Wi-Fi as the Mac.
   - Open the iPhone Camera, scan the QR code, then tap "Open in Expo Go". If that fails, open the `exp://` link in Safari.
   - Allow local network access if iOS asks.
4. If the phone can't connect: `npx expo install @expo/ngrok` (a local install, so no password is needed). Then restart with `npx expo start --go --tunnel` and give the new QR code and `exp://` link.

## Verification (every phase)
- `npx tsc --noEmit` passes, with no errors.
- `npx expo export --platform web`, then Playwright screenshots of each screen at 390×844, compared by eye with `design/prototype/` rendered the same way.
- Saving test: fill in a step, reload, and the data is still there. Close and reopen Expo Go on the phone in Phase 6.
- The full Module 1 tap-through works on the phone at the end.
- After each phase, stop. Show the user the screenshots and list anything that looks different from the design, then continue.

## Known differences to report
- The video and Listen buttons do nothing yet.
- The AI partner is hidden.
- Drawing in 1.4 is simplified.
- My Kit, Settings and PIN re-entry are new screens, not in the prototype.
- Font rendering and shadows on iOS differ slightly from the browser prototype.
- Modules 2–4 are "Coming soon".
