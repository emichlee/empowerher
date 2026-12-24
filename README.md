# EmpowerHER Online

A phone-friendly app version of the EmpowerHER Futures course by Cahaya Surya Bakti (CSB). It helps refugee women in Malaysia learn to start a small business from home.

It is made with Expo (React Native) and runs on Android, iPhone and the web.

## Run it on your computer

You need [Git](https://git-scm.com/downloads) and [Node.js](https://nodejs.org) version 24 (24.3 or later; check with `node --version`).

1. On GitHub, press **Fork** to make your own copy. Then download it, with your GitHub username in place of `YOUR-USERNAME`:
   ```bash
   git clone https://github.com/YOUR-USERNAME/empowerher.git
   ```
2. Go to the app folder:
   ```bash
   cd empowerher/EmpowerHER
   ```
3. Install what it needs (this can take a few minutes):
   ```bash
   npm install
   ```
4. **Do not skip this one.** Turn off data sending on your computer, so your tests are not counted with real people's answers:
   ```bash
   node -e "require('fs').writeFileSync('.env.local', 'EXPO_PUBLIC_API_URL=')"
   ```
5. Start the app:
   ```bash
   npx expo start --web
   ```

It opens in your browser, usually at `http://localhost:8081`. To stop it, press `Ctrl + C` in the terminal.

**Check that step 4 worked:** open Settings in the app. It should say "Nothing is sent anywhere." If it doesn't, do step 4 again and restart the app.

To see it at phone size in Chrome, press `F12`, then the small phone icon, and choose 390 × 844.

### On your phone

1. Install **Expo Go** and put your phone on the same Wi-Fi as your computer.
2. In the app folder, run:
   ```bash
   npx expo start
   ```
3. Scan the QR code: with Expo Go on Android, or with the Camera app on iPhone.

## Make a change

1. On GitHub, press **Sync fork** on your copy. Then get the newest version and start a branch:
   ```bash
   git checkout main && git pull && git checkout -b my-change
   ```
2. Make one small change at a time. Read [`CLAUDE.md`](CLAUDE.md) first: it has the design, privacy and safety rules. **If you use an AI tool, tell it to read `CLAUDE.md` too.**
3. In the `EmpowerHER` folder, run these checks. Both should finish with no errors:
   ```bash
   npx tsc --noEmit
   ```
   ```bash
   npx expo lint
   ```
4. Try your change in the app, then save it and send it to your fork:
   ```bash
   git add -A && git commit -m "Say what you changed" && git push -u origin my-change
   ```
5. On GitHub, press **Compare & pull request**. Say what you changed and add a screenshot. The project owner checks it before it goes in.

### Please don't

- Put passwords, API keys or anyone's personal details in the code. This repository is public.
- Change `EmpowerHER/.env` or `server/wrangler.jsonc`. They connect the live app to its database.
- Change lesson content without checking [`curriculum.md`](curriculum.md).

## If something goes wrong

| Problem | Try |
|---|---|
| `command not found: node` or `npm` | Install Node.js, then open a new terminal |
| `package.json` not found | You are in the wrong folder. Go to `empowerher/EmpowerHER` |
| "Port 8081 is being used" | Answer yes to use another port |
| The app looks old or strange | Stop it, then run `npx expo start --web --clear` |
| The phone can't connect | Check both are on the same Wi-Fi. School Wi-Fi may block it, so try a phone hotspot |

## What is where

| Folder or file | What it is |
|---|---|
| `EmpowerHER/` | The app. Screens are in `src/app/`, and all the words are in `src/strings/en.ts` |
| `server/` | The data service for the school project. You don't need it to run the app |
| `curriculum.md` | The lesson content |
| `CLAUDE.md` | The rules for this project |
| `PLAN.md` | What was built, and why |
| `design/`, `brand/` | Approved screens, colours and logo |
