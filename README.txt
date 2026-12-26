Road to 3000 with Jabari: standalone version
No account, no Claude, no server code. It is plain static files.

HOST IT (free, about 2 minutes)
- Netlify: go to app.netlify.com/drop and drag this whole folder onto the page.
- GitHub Pages: put these 3 files in a repo, then Settings > Pages > deploy from main.
- Cloudflare Pages / Vercel: upload the folder as a static site.
Keep all 3 files in the same folder. The .wasm file must be served from the same place as index.html.

INSTALL AS AN APP
Open the hosted link on your phone, then use "Add to Home Screen" (iPhone: Share menu; Android: three-dot menu). After one visit it also works offline.

OPEN LOCALLY
Double-clicking index.html works, but browsers block the Stockfish file from file://, so it uses the built-in weaker engine.
For full Stockfish locally, run in this folder:  python3 -m http.server 8000   then open http://localhost:8000

WHAT IS DIFFERENT FROM THE CLAUDE VERSION
- Progress is saved in the browser (localStorage), per device. No cross-device sync.
- The "Ask Jabari" box is hidden, because it needs Claude. Jabari's coaching, why-not explanations, walkthroughs and animated face all work without it.
- Everything else (18 lessons, 76 puzzles, Play, Review, Plan, Jabari Lab) is identical.

Chess piece artwork: cburnett set by Colin M. L. Burnett (GPLv2+ / CC BY-SA), as bundled in the chessground package.
