# Gopika's Little Dream Diary ♡

A cute, animated, multi-page personal diary website built with HTML, CSS and JavaScript.

## Files
- `index.html` — Login page
- `home.html` — Welcome dashboard
- `profile.html` — Personal profile
- `diary.html` — Daily diary (saved in browser localStorage)
- `music.html` — Music playlist links
- `goals.html` — Goal checklist and sample schedule
- `style.css` — Shared pastel theme, floating emojis and animations
- `script.js` — Demo login, page protection and diary saving

## Run it
1. Download and extract the ZIP.
2. Keep all files together in one folder.
3. Open `index.html` in Chrome.
4. Demo username: `gopika`
5. Demo password: `dreams123`

## Customise
Edit the profile details directly in `profile.html`. Change the demo credentials at the top of `script.js`. Change colours and animations in `style.css`.

## Important security note
This is a front-end educational demo, not production authentication. Credentials are stored in client-side JavaScript and can be inspected. Do not use a real password or sensitive information. A real full-stack version needs a server (such as Node.js + Express), a database, securely hashed passwords and server-managed sessions.

Diary entries are saved only in the current browser using localStorage. They do not sync between devices. Login state uses sessionStorage and ends when the browser tab/session is closed.
