# Little Orbit · Together
A mobile-first, two-person habit tracker for Sepehr and Mina. No frontend dependencies or external fonts. The online version uses a Netlify Function with Netlify Blobs for shared storage. Start a new Netlify project to keep the older site untouched.

## Publish online (recommended: GitHub + Netlify, no terminal required)
1. Unzip the downloaded project. Open the `little-orbit` folder. Its top level contains `package.json`, `netlify.toml`, `build.mjs`, `lib`, `public`, `netlify`, `tests` and this README.
2. Go to https://github.com/new and create a **private** repository (e.g. `little-orbit-together`). You can initialize it with a README. Open the repository and click **Add file > Upload files**. Drag the contents of the extracted folder into the upload area, preserving folders (do not upload the ZIP itself). Commit the files. Verify `package.json` and `netlify.toml` are at the repository root and the `lib` and `netlify/functions` folders are present.
3. Go to https://app.netlify.com/ and sign in. Choose **Add new project > Import an existing project** (wording may vary), connect GitHub, select your new repository, and deploy. The `netlify.toml` file sets the build and functions automatically. If prompted: base directory blank, build command `npm run build`, publish directory `public`, functions directory `netlify/functions`. No API keys or database setup are needed; the deployed Netlify Function uses the site's Blobs store automatically. Netlify plan limits apply.
4. Once the deploy says Published, open its HTTPS site URL. Choose **Sepehr**, then **Create our room**. Wait for the status to say Synced. Open **Our space > Copy private invite link**, and send that exact link to Mina. Mina opens it on her phone, chooses **Mina**, and should NOT create another room. Bookmark the link or add it to your home screen. Do not share the private link with anyone else.
5. Smoke test: add a habit on Sepehr's phone, then open Sepehr's tab on Mina's phone. It should appear after the next sync (up to about 20 seconds while the page is active; `Our space > Sync now` or reopening the page also checks). Check it on Sepehr's phone, and verify Mina sees the checkmark. Then add a habit from Mina's phone, verify Sepehr sees it, and reload both phones.

## Alternative: deploy from a Mac with Node.js installed
Open Terminal, type `cd ` (with a trailing space), drag the extracted `little-orbit` folder onto Terminal, press Return. Then run:
```
npm install
npm run build
npx netlify-cli deploy --prod
```
Log in to Netlify when prompted; choose a new project (not the previous site) and your team. The Netlify configuration declares the published folder and functions. Open the deployment URL and follow steps 4–5 above. This uses npm and requires a working internet connection. A plain Netlify Drop upload of only `public/` will not deploy the sync function.

## Preview
Open `public/index.html` locally on a computer (or the separately provided preview HTML file). The local preview stores data in that browser only, where supported; it does not connect the phones. The online room starts fresh. You can also visit the deployed site with `?preview=1` before creating a room; preview data is isolated from online rooms.

## How it works
- Profile selector: Sepehr or Mina. Tap the partner tab to read their progress and notes. Switch identity via the arrow at the top to edit that identity's data.
- Sepehr's calendar uses Toronto time and Gregorian months. Mina's uses Iran time and Solar Hijri months with Latin transliteration; daily dates also display the alternate calendar. Month boundaries are independent.
- Add any number of habits with no fixed slots. The repeat checkbox copies existing habits and subsequent additions from the selected date through the last day of that person's calendar month. Checkmarks never propagate. Turning it off offers a choice to keep or remove matching future copies. Rename/delete via the three-dot menu: selected day only, or matching copies on remaining days. No new-month rollover occurs automatically.
- Monthly percentage is completed habit instances divided by planned instances on dates through local today; future plans and empty days are excluded. This is a habit-weighted rate, not an average of daily percentages. Blank days are shown as a dash. Use Progress to navigate months and days. Journal displays all saved notes for a selected month. Notes are visible to both people and save automatically.
- Changes are queued locally and synced when connected. Existing loaded screens can work offline, provided browser storage is enabled; a fully offline reload isn't supported. Sync checks when the page is opened, focused, reconnected, manually requested, or every 20 seconds while active. Conflicting edits to the same field use arrival order; unrelated changes merge using conditional storage writes. The room link is an access secret, not an individual login. Anyone with it can read/edit both profiles; notes are not end-to-end encrypted. Keep the link private. Export JSON in Our space for a backup; automatic re-import is not included. Backend room storage is capped at roughly 5 MB of JSON, and Netlify usage limits apply. The app starts with no previous Little Orbit data.

## Tests and limitations
`npm test` runs model unit tests. Mobile-sized Chromium UI testing exercised the profile selector, daily additions, recurrence, independent checks, edit/delete, date navigation, Persian date conversion, note saving and monthly journal. A real Netlify deploy and two physical phones (especially connectivity from Iran) must still be verified after publishing. No claim of zero bugs is made.
