# EmpowerHER Online

This is an app version of the EmpowerHER Futures course by Cahaya Surya Bakti (CSB). It is for **refugee women in Malaysia** in the CSB community who are learning from home on their phones. Many have limited reading skills or limited English. The app must feel easy, kind and encouraging.

## Where things are
- `PLAN.md`: the build plan. Work phase by phase and stop after each phase to show the user.
- `curriculum.md`: **the source of truth for lesson content.** Use its wording, examples, sentence starters, statements and scenarios. Do not invent course content when the curriculum has it.
- `research.md`: background research. It separates what comes from the curriculum, what comes from the CSB manual, and what was guessed.
- `design/flowchart.md`: the app flow as text. The pictures are in `design/flowchart/`.
- `design/prototype/`: the 21 approved Module 1 screens. Match them closely.
- `design/style-a.md`: colours, fonts, shapes, logo, faces and icons.
- `brand/`: logo files.
- `EmpowerHER/`: the Expo app (React Native, TypeScript, expo-router).
- `server/`: the small Cloudflare service that collects the school project data. `server/README.md` has the set-up steps. Check it with `npm test`.

## Build rules
- Use Expo, with the SDK version the current Expo Go app supports. Only use libraries that are already inside Expo Go: no custom native code, no development builds. Install libraries with `npx expo install`.
- The app must run in Expo Go on iPhone and Android, and as a web app (`npx expo start --web`). Keep it ready to wrap as an Android app later.
- **Offline first.** Everything is saved on the phone, using AsyncStorage for data and expo-file-system for recordings and photos. Save after every step, so closing the app never loses progress.
- **No money.** Nothing may charge money. Any payment screen is a mockup inside the app only.
- **Data for the school project** (user decision, 23 December 2026; this replaces "no accounts, no servers"). Only `EmpowerHER/src/online/` may send anything, only to our own service in `server/`, and only this:
  - one count when someone starts lesson 1.1 and one when she finishes 4.4, with no code, after she has seen the note on the sharing screen;
  - her first confidence answers and faces, under a random code, only if she tapped "Start and share";
  - the feedback form, only when she taps Send;
  - web test version only: a username, a password the app makes, and her place in the course.
  - Never her nickname, recordings, photos, ideas, or money or business details. Never save IP addresses. Turning sharing off, or "Delete my data", also deletes the online copy.
- **Accounts are temporary and web only**, for CSB's test round. The phone app never needs a sign-in. `WEB_ACCOUNTS` in `src/online/config.ts` switches them off.
- With no address in `EmpowerHER/.env`, all of this is off and nothing is sent. Lessons must always work with no internet.
- Before saying a phase is done, run `npx tsc --noEmit` and check the screens on web at 390×844.
- Never use `sudo` or global npm installs. If something needs the user's password, stop and give them exact step-by-step instructions, then wait for them to say "done".
- Do not create pull requests unless the user asks.

## Design rules (from the curriculum and the chosen design)
- **Style A only:** use the tokens in `design/style-a.md`. Font Nunito. No emoji anywhere; use the stroke icons.
- **Low literacy:** short, simple sentences (aim for primary-school English). Use an icon or picture with every choice. No task should depend on reading a paragraph. Every screen has a Listen button.
- Touch targets are at least 44px. Big, clear buttons, with one main action per screen.
- **Trauma-informed:**
  - Every reflective task has a Skip button and a non-writing option (tap, draw, record).
  - Never ask about her past, her journey or why she left her country.
  - Never make her type or say her story to continue.
- **Kind feedback:** praise first ("one thing you did well"), then one thing to try. Never "wrong" or "failed".
- **Text that is easy to translate:** keep all words a learner sees in one strings file (`EmpowerHER/src/strings/en.ts`), so Malay and other languages can be added later.
- Use the learner-facing module names: 1 My strengths, 2 Phone and online, 3 Money, 4 My business.

## Privacy and safety rules
- **Privacy by default:** everything she makes is private and stays on her phone unless she chooses to share it, through the phone's own share button.
- Phones may be shared with family, so the app has "Delete my data", with a confirmation.
- **No PIN or app lock of any kind.** The user decided this on 21 December 2026; do not add one back.
- **Never ask for or store:**
  - real names (a nickname is enough);
  - UNHCR card numbers, passport or other ID numbers;
  - home addresses, phone numbers or bank details;
  - her personal story.
- **AI:** the AI partner is hidden in v1. If AI is ever added:
  - say plainly that AI can be wrong about prices, laws and money;
  - never send personal details;
  - always keep a no-AI version.
- **AI image apps (lesson 2.3 and the Library):** the user decided on 21 December 2026 that the poster step may link out to ChatGPT or Gemini with a fill-in-the-blank prompt she copies, and on 23 December 2026 that the Library's "AI helpers" guide may too. Both open the apps only through `BeforeYouGo` in `src/lessons/m2/ai.tsx`, so the warnings always come first. The app itself never sends anything to AI. Before she leaves the app, say that AI can make mistakes (check every word and the price) and that she must not type her phone number, address or real name. The in-app poster maker is the no-AI version.
- **Money (Module 3):**
  - The digital-payments lesson uses a **practice wallet inside the app with pretend money only**.
  - The app never connects to a real e-wallet or bank account, never moves real money, and never asks for a real PIN, TAC or OTP.
  - Real Touch 'n Go set-up is optional. It points to the official UNHCR Malaysia and Touch 'n Go guides listed in `curriculum.md`. The user decided on 21 December 2026 that it may also show the Touch 'n Go eWallet download links (Google Play page only), with the warnings in lesson 3.4 shown first.
  - Her own budget, costs and saving amounts are always optional and private, and stay on her phone. Every money task works first with pretend numbers.
- **Scam safety (Modules 2 and 3):**
  - Teach her never to share a TAC, OTP or PIN.
  - **No police websites or hotlines anywhere in the app** (user decision, 22 December 2026): not 999, not 997 (the police run it, and a call can count as a police report), not Semak Mule, and no government licence checks. Most learners are Rohingya, whom Malaysian law treats as undocumented, so contact with the police is a risk. Point her to CSB, someone she trusts, her own bank or e-wallet app, and UNHCR Malaysia's own pages.
  - The app has no emergency number until CSB gives one (`TODO: check with CSB`).
  - Confirm phone numbers and opening hours against official sources before showing them.
- **Customers (Module 4):** the order board and first-customers list use nicknames only. Never ask for or store a customer's phone number or address; chats stay in her own WhatsApp.
- **Links are Android only** (user decision, 23 December 2026): no Apple or App Store links anywhere, because most learners have Android phones. Links always open the Android page, whatever phone she uses. The iPhone steps written in the app can stay.
- **Selling safety:** never show or suggest publishing a home address; suggest a pickup point instead. Meet buyers in public, in daytime, and bring someone.
- Lesson content about laws, rights or money must come from `curriculum.md` or an official source. If unsure, leave a clear `TODO: check with CSB` note rather than guessing.
