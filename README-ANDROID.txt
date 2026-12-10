ORBIT — PUBLISH FROM AN ANDROID PHONE (FREE OPTIONS)

IMPORTANT
This is a starter app, not a fully moderated public service. It has no report/block tools, age verification, spam protection, or human moderation. Do not advertise it widely or invite minors until those safeguards and suitable privacy/terms pages are implemented. The 18+ notice is only a notice, not age verification. Messages are relayed live and not intentionally saved by this server, but hosting providers may keep operational logs.

WHAT YOU GET
- A web app that can be installed on Android from Chrome ("Add to Home screen" / "Install app").
- Random one-to-one text matching using a small Node.js WebSocket server.
- No Claude/ChatGPT dependency and no database.
- The app needs internet and a running server; offline mode only caches the app shell, not chat.

PUBLISHING ROUTE
You need a GitHub account and a free hosting account. Free hosting availability/limits can change; free services may sleep when idle.

1) On your Android phone, download and extract orbit-public-chat.zip using Files by Google or another ZIP app.
2) Open https://github.com in Chrome and create/sign in to a GitHub account.
3) Create a new repository named orbit-chat. Keep it Public (or use a private repo if your host supports it).
4) In the repository, use Add file > Upload files. Upload the CONTENTS of the extracted folder (package.json, server.js, README-ANDROID.txt, and the public folder). Do not upload the ZIP itself. Commit the files.
5) Open https://render.com in Chrome and create/sign in. Choose New > Web Service, connect GitHub, and select orbit-chat.
6) Use these settings:
   - Runtime: Node
   - Build Command: npm install
   - Start Command: npm start
   - Instance: Free (if offered in your region/account)
7) Deploy. Wait until Render reports the service is live. Open its https://....onrender.com URL. The chat app and WebSocket server use the same address.
8) On Android Chrome, open the live URL, tap ⋮, then "Install app" or "Add to Home screen". Share that same HTTPS URL with friends.

TROUBLESHOOTING
- First load may take a minute if the free server has been sleeping. Refresh if it says Disconnected.
- If GitHub upload on mobile is awkward, use Chrome's Desktop site option.
- Never share your GitHub password or hosting login with anyone.
- If the hosting provider no longer offers a free Node service, do not enter payment details; ask for another free hosting route.

BEFORE A REAL PUBLIC LAUNCH
Add report and block controls, moderation and abuse response, rate limits, stronger age protections, privacy policy, terms, contact details, and a process to handle harmful content. Consider local legal requirements. This demo is not designed for sensitive conversations or emergency support.
