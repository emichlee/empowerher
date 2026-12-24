# EmpowerHER data service

A small Cloudflare Worker with a D1 database. It collects the school project data and shows it on a private results page.

**It keeps:** how many people start and finish; face answers from people who said yes (under a random code); feedback forms; and, for the web test version, a username, a scrambled password and her place in the course.

**It never keeps:** names, nicknames, IP addresses, recordings, photos, ideas, or money and business details.

## Switch it on (about 15 minutes)

You need Node.js 22.19 or later (check with `node --version`) and your Cloudflare account, with its email address confirmed. Run everything in the Terminal, inside this `server` folder.

1. Install the tools:
   ```bash
   npm install
   ```
2. Connect to Cloudflare. A browser page opens. Press **Allow**:
   ```bash
   npx wrangler login
   ```
3. Make the database. If it asks to add it to your configuration file for you, answer **no**:
   ```bash
   npx wrangler d1 create empowerher
   ```
4. It prints a `database_id`, a long code with dashes. Open `wrangler.jsonc`, put it in place of `PASTE-YOUR-DATABASE-ID-HERE`, and save.
5. Put the service online. The first time, it may ask you to choose a `workers.dev` name (use something without your own name in it):
   ```bash
   npx wrangler deploy
   ```
   It prints an address like `https://empowerher-data.YOUR-NAME.workers.dev`. Keep it.
6. Set your admin password: at least 16 characters, used nowhere else, kept in a password manager. Nothing shows while you type:
   ```bash
   npx wrangler secret put ADMIN_PASSWORD
   ```
7. Open the address with `/admin` on the end and sign in. You should see zeros. The tables are made by themselves.
8. Tell the app: in `EmpowerHER/.env`, put the address (without `/admin`) after `EXPO_PUBLIC_API_URL=`.

## Publish the web test version

In the `EmpowerHER` folder:

```bash
npx expo export --platform web --clear
```
```bash
npx eas-cli@latest deploy --prod
```

Do both again after every change to the app or to `.env`.

## Someone forgot her password

- **Still signed in:** Settings, then "Make a new password".
- **Signed out:** she tells you her username. On the `/admin` page, type it under "Forgotten password" and send her the new one. Her saved place stays.

Anyone could claim to be her, so only do this for people you or CSB know.

## Before real learners start

1. On `/admin`, download anything you want to keep, then press "Delete all test data".
2. In `wrangler.jsonc`, change `"ROUND": "test"` to `"ROUND": "real"`, then run `npx wrangler deploy`.

## Checks

```bash
npm test
```

This runs the whole service on your computer with an empty database. It never touches the real one.
