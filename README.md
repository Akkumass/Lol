# VILLUH — Dark Aesthetic Portfolio

A responsive, animated personal portfolio made with plain HTML, CSS and JavaScript. No framework or build step required.

## Run locally
Open `index.html` in your browser. For a local server, use VS Code's Live Server extension.

## Add your own music
1. Choose an audio file you own or have permission to use.
2. Rename it to `song.mp3`.
3. Put it in the `public` folder.
4. The player is already configured to load `/song.mp3`.

Browsers block autoplay in many situations, so visitors need to tap **PLAY MUSIC**.

## Personalize your links
Open `index.html` and replace the `#` values for Discord and Instagram with your profile URLs. Replace `hello@example.com` with your email address. Edit the about text and interests to suit you.

## Deploy to Vercel
1. Create a GitHub account if you don't have one.
2. Create a new GitHub repository, for example `villuh-portfolio`.
3. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the `public` folder (including `song.mp3` if you added it).
4. Sign in to https://vercel.com using GitHub.
5. Choose **Add New → Project**, import `villuh-portfolio`, then click **Deploy**.
6. Vercel will give you a live `*.vercel.app` URL.

Framework preset: **Other**. Build command: leave blank. Output directory: `.` (or leave the default if Vercel detects the static project).

## Notes
- Only add music you created, own, or are licensed to use.
- If you don't add `public/song.mp3`, the rest of the website still works; the player will prompt you to add the file.
