# Trading Game (Netlify + Functions)

This repo contains a **single-page responsive frontend** and a **Netlify Function** to forward user notifications (profile save, login, withdraw) to a Telegram chat securely.

## Files
- `index.html` — frontend (drop in repository root)
- `netlify/functions/notify.js` — Netlify serverless function to send Telegram messages

## How to deploy (quick)
1. Create a GitHub repository and push these files (root: `index.html`, create folder `netlify/functions/notify.js`).
2. Sign in to Netlify and create a new site from Git.
3. Connect the GitHub repo and deploy.
4. In your Netlify site dashboard -> **Site settings -> Build & deploy -> Environment -> Environment variables** add:
   - `TELEGRAM_BOT_TOKEN` = `8296226348:AAGcS0Pgh54NaOfEihKvORJF1CI_MyFs2yE`
   - `TELEGRAM_CHAT_ID` = `7789396104`
5. Re-deploy the site (or trigger a manual deploy).

## Notes & Security
- **Do NOT** put the bot token directly inside `index.html`. The Netlify Function reads the token from environment variables, so it never appears in browser code.
- The frontend stores user profile & balance in `localStorage`. If you want persistent DB storage, add a proper backend + database.
- Withdraw requests are sent to the Netlify Function which then forwards to Telegram. Payment processing is manual — this project only sends notifications.

## Troubleshooting
- If Telegram messages fail, check Netlify function logs and ensure `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` are correct.
- Ensure Netlify build detected functions — the functions should be in `netlify/functions` path.
