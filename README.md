# Tel Aviv Side Quest: GitHub Pages only (no backend)

## Deploy
1. Create a **public** GitHub repo, push this folder to `main`.
2. Settings > Pages > Source: **GitHub Actions**. Wait for the Actions run to go green.
3. Open `https://<user>.github.io/<repo>/` > **CREATE A GAME** > groom + 4–7 players > copy the link and send it to everyone.
4. Each player opens the link, taps their name. At every bar: draw a physical card, tap "I'VE DRAWN MY CARD", pick it, reveal. Everyone taps NEXT BAR when the group moves on.

## Edit rules
Edit `public/rules.csv` (Excel/Sheets, save as CSV UTF-8), commit, push; the site updates in ~1 min. The page validates the CSV on load and shows errors in red.
Check before pushing: `node tests/test-csv.js`. The previous version stays in git history.

## Honest limitations
- **Not secret**: `rules.csv` is a public file. Anyone who opens `.../rules.csv` or dev tools can read all 52 rules. The interface only hides them. Tell the group not to look.
- **No shared state**: each phone keeps its own bar number, draws and effects in its browser. There's no group dashboard, no admin who sees who drew, and no group-wide sync. Group rules just show an "announce this" note on the drawer's phone.
- State lives in the browser: clearing site data or using private mode loses it. Use the same browser all night.
- Rival targets are picked on the drawer's phone only (the target isn't notified).
- It needs signal to load the first time, then works from cache if the page stays open; no offline guarantee.
