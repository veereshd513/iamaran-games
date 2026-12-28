# iAmaran Games v2.1 – Family Edition

26 family-friendly games: the original Starry Sudoku plus 25 games in five categories. Recommended for ages 4 and up, with adult assistance for younger children and no upper age restriction.

## Deploy to your existing GitHub / Vercel project

1. Keep a backup of your current repository (or create a new branch/tag).
2. Extract the update ZIP. Upload its **contents** (not the enclosing ZIP or a nested folder) to the root of the same GitHub repository. Keep repository settings such as the existing custom domain unchanged.
3. Replace `index.html`, `sw.js` and the entire `arcade/` folder; add `privacy.html`. Keep the unchanged original icons, manifest and Sudoku game.js from this archive. If your repository already has a custom `vercel.json`, merge its headers rather than overwriting unrelated rules.
4. Commit the files. If your Vercel project already watches the branch, deploy that commit using the existing project and domain. This is a dependency-free static website; Framework Preset **Other**, no install or build command, output root `.` if your existing project needs settings. There is no database or environment variable requirement.
5. Open the deployed URL while online. Refresh once to allow the updated service worker to replace its old cache; if the installed Home Screen app still shows only Sudoku, close and reopen it while online. Do not clear browser storage if you want to keep existing Sudoku or arcade progress.
6. Test a Sudoku nickname already in use, then launch the new games. On iPhone Safari, add the app to the Home Screen if it is not installed yet.

## Public and family access
- Age recommendations: 4–5 (beginner/Easy with adult help), 6–8 (Easy), 9–12 (Medium), 13–17 (Hard), 18+ (Expert). The age selector is optional and only recommends starting levels and games. An optional filter shows recommended games; all 26 remain accessible. Sudoku is the original fixed-size 4 × 4 puzzle.
- The Share button shares the app's public home URL using the browser share sheet or clipboard. It does not share player data.
- New visitors can play as Guest without supplying a name. Existing local nicknames are preserved. Players may use an optional non-identifying nickname to keep separate records on a shared browser.
- The app includes a privacy and local data page with a confirmed reset of only iAmaran-specific local game storage. No account, remote database, advertising SDK, analytics script, public leaderboard or chat was added.
- Age guidance is an informal suitability recommendation, not an official age rating or a promise of cognitive improvement. Some levels remain elementary even at Expert; older players may prefer the logic, memory and concentration games.
- Before sharing widely, review the hosting provider's privacy/logging behavior and applicable requirements for child-directed public games. The included privacy page accurately describes this source code but is not a verification of hosting settings or legal compliance.

## Local preview
From the extracted directory:
```bash
python3 -m http.server 8000
```
Open http://localhost:8000. Service workers require HTTPS or localhost; opening index.html as a file does not give offline/PWA support.

## Game catalog
| Category | Games |
| --- | --- |
| Logic & Brain | Starry Sudoku, Memory Match, Pattern Challenge, Tangram Puzzle, Maze Adventure, Spot the Difference |
| Mathematics | Math Adventure, Missing Number, Time Master, Little Shopkeeper |
| English & Language | Spelling Bee, Word Search, Phonics Challenge |
| Creativity & Technology | Color Memory, Magical Pet, Little Programmer |
| Focus & Concentration | Hidden Object Hunt, Odd One Out, Red Light Green Light, Find the Hidden Ball, Connect the Dots, Listen and Match, Focus Finder, Remember the Position, Follow the Instructions, Balance Tower |

## Notes
- Original Sudoku `game.js`, icons, manifest, and all original game HTML are retained byte-for-byte; `index.html` only gains links to the new lobby assets. The shared service worker is updated to cache the new games. Sudoku localStorage keys, game logic, score, timer, pause, help and sound are untouched. The entry screen adds a Play as Guest button and a privacy-friendly nickname hint; existing nicknames continue to work.
- New games have a separate responsive screen, four manual difficulty choices, randomized challenges, elapsed time, pause, reset, sound effects, success feedback, a daily featured game and a local progress dashboard with player and date filters. Strong performance displays a suggestion to try a higher difficulty.
- All progress stays in the current browser; use the same origin/domain to retain Sudoku data. New-game progress is separate from Sudoku and records completed sessions, not active puzzles. There is no cloud sync or login.
- Listening games use browser speech synthesis for spoken words/onomatopoeic sound cues, with text fallback in Listen and Match. Device voice availability and offline speech support vary. Fullscreen availability depends on browser; iPhone Home Screen mode is supported via the existing PWA manifest.
- The new games use original procedural boards and pictures, emoji symbols, and canvas illustrations. Tangram uses seven-piece square/diamond outlines, with touch and numbered-space selection. Hidden Object Hunt uses a randomized icon board. These are intentional lightweight, offline-friendly versions.
- The existing Sudoku has not been rewritten. New-game history dashboard does not read or change Sudoku's separate saved records.
- Before a public release, verify all games on your actual iPhone/iPad and test installed Home Screen offline behavior. This is a web/PWA release, not a signed native App Store binary.

## Validation performed for these releases
- All 25 new game modules completed simulated solution paths at Easy, Medium, Hard and Expert difficulty (five test runs, 300 randomized challenges per run: 1,500 total).
- Run the included logic test again with Node: `node tests/game-logic.cjs`.
- JavaScript syntax checks and local HTTP file responses passed. The family update also passed age recommendation metadata and confirmed local-data deletion checks (`node tests/family-access.cjs`), and the existing 25-game simulation suite passed again.
- Original Sudoku game script, manifest and all icons hash-identical to v1.1. The lobby metadata, game-selection interface, nickname-entry convenience and shared offline cache changed; the original Sudoku board and game script did not.
- The automated test uses a lightweight simulated DOM, not a real browser. Browser rendering, touch gestures, speech playback, actual service-worker offline operation and native fullscreen on iOS still need device validation.
