# iAmaran Games v2.3 – Shared Player Profile

26 family-friendly games: the original Starry Sudoku plus 25 games in five categories. Recommended for ages 4 and up, with adult assistance for younger children and no upper age restriction.

## Deploy to your existing GitHub / Vercel project

1. Keep a backup of your current repository (or create a new branch/tag).
2. Extract the update ZIP. Upload its **contents** (not the enclosing ZIP or a nested folder) to the root of the same GitHub repository. Keep repository settings such as the existing custom domain unchanged.
3. Replace `index.html`, `sw.js` and the entire `arcade/` folder; add `privacy.html`. Keep the unchanged original icons, manifest and Sudoku game.js from this archive. If your repository already has a custom `vercel.json`, merge its headers rather than overwriting unrelated rules.
4. Commit the files. If your Vercel project already watches the branch, deploy that commit using the existing project and domain. This is a dependency-free static website; Framework Preset **Other**, no install or build command, output root `.` if your existing project needs settings. There is no database or environment variable requirement.
5. Open the deployed URL while online. Refresh once to allow the updated service worker to replace its old cache; if the installed Home Screen app still shows only Sudoku, close and reopen it while online. Do not clear browser storage if you want to keep existing Sudoku or arcade progress.
6. Select the same nickname you used before on the home page, launch Sudoku and several other games, then test switching players. On iPhone Safari, add the app to the Home Screen if it is not installed yet.

## Public and family access
- Age recommendations: 4–5 (beginner/Easy with adult help), 6–8 (Easy), 9–12 (Medium), 13–17 (Hard), 18+ (Expert). The age selector is optional and only recommends starting levels and games. An optional filter shows recommended games; all 26 remain accessible. Sudoku is the original fixed-size 4 × 4 puzzle.
- The Share button shares the app's public home URL using the browser share sheet or clipboard. It does not share player data.
- New visitors can play as Guest without supplying a name. Existing local nicknames are preserved. Players may use an optional non-identifying nickname to keep separate records on a shared browser.
- The app includes a privacy and local data page with a confirmed reset of only iAmaran-specific local game storage. No account, remote database, advertising SDK, analytics script, public leaderboard or chat was added.
- Age guidance is an informal suitability recommendation, not an official age rating or a promise of cognitive improvement. Some levels remain elementary even at Expert; older players may prefer the logic, memory and concentration games.
- Before sharing widely, review the hosting provider's privacy/logging behavior and applicable requirements for child-directed public games. The included privacy page accurately describes this source code but is not a verification of hosting settings or legal compliance.

## One player for all games (v2.3)
- Choose a nickname or Play as Guest on the home page, once per player. The home page remembers your choice across reloads in the same browser. A first-time upgrade offers previously used nicknames where available.
- All 26 games and My Progress use the selected nickname. Sudoku receives the nickname automatically through its existing entry form, without showing a second prompt. Tap Change player on the lobby or arcade game screens to switch.
- Existing game records remain separate by nickname. Reuse your original nickname (case-insensitive); Sudoku's saved-puzzle data is unchanged. Older arcade nicknames containing repeated spaces may not match after normalizing spaces for consistency with Sudoku. Those old records are not deleted.
- Progress now shows the selected player's arcade sessions and a separate all-time Starry Sudoku stars row. Sudoku stars are not included in arcade date-filtered totals.
- Direct game links use the selected local profile or Guest. Nicknames are not placed in links and no shared account or cloud sync has been added. Browser storage must be available for a nickname to persist across pages.
- Run `node tests/profile.cjs` for shared profile, score preservation, legacy nickname and fallback checks.

## Learn to Play (v2.2)
- Each of the 26 games includes short, plain-English instructions with a speaker button plus an illustrated, three-step demonstration using an independent sample board. Demo controls provide automatic playback, pause, previous/next, replay and optional spoken captions.
- The first time a player opens each game in a browser tab, a skippable guide appears without automatically playing sound. Tap Listen to hear the instructions, Watch demo for the examples, or Play game to continue. Existing Sudoku saved-puzzle dialogs retain priority. A session-only flag remembers which guides were shown; the privacy page clears these flags too.
- Live gameplay is paused while learning. Examples do not read, solve or modify the current puzzle, award points, or record completion. Sudoku's original game.js and all 25 arcade game implementations (arcade/games.js) are byte-for-byte unchanged. A small adapter adds the Sudoku Help and Demo controls, using its existing pause/resume functions.
- Narration uses the device/browser's speech synthesis, with text fallback and a replay option. Voice availability and automatic voice playback across steps depend on the device. Captions and visual demonstrations work without a voice.
- The app remains a static, dependency-free PWA. No API key, audio account or backend is needed.
- Run `node tests/tutorials.cjs` for the simulated tutorial navigation and voice-fallback checks. The included logic tests verify all existing games; browser UI, audio playback, installed PWA and actual iPhone touch testing are still required.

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
- Original Sudoku `game.js`, icons, manifest, and the original Sudoku board HTML are retained; `index.html` loads the new lobby and guide assets. The shared service worker is updated to cache the new games. Sudoku localStorage keys, game logic, score, timer, pause and sound are untouched. The Help button opens the new spoken tutorial, and Demo is available alongside it. The shared home-page profile selector replaces the separate Sudoku nickname prompt, while retaining its original form and save logic.
- New games have a separate responsive screen, four manual difficulty choices, randomized challenges, elapsed time, pause, reset, sound effects, success feedback, a daily featured game and a local progress dashboard with player and date filters. Strong performance displays a suggestion to try a higher difficulty.
- All progress stays in the current browser; use the same origin/domain to retain Sudoku data. New-game progress is separate from Sudoku and records completed sessions, not active puzzles. There is no cloud sync or login.
- Listening games use browser speech synthesis for spoken words/onomatopoeic sound cues, with text fallback in Listen and Match. Device voice availability and offline speech support vary. Fullscreen availability depends on browser; iPhone Home Screen mode is supported via the existing PWA manifest.
- The new games use original procedural boards and pictures, emoji symbols, and canvas illustrations. Tangram uses seven-piece square/diamond outlines, with touch and numbered-space selection. Hidden Object Hunt uses a randomized icon board. These are intentional lightweight, offline-friendly versions.
- The existing Sudoku has not been rewritten. The history dashboard reads the selected player’s separate Sudoku record for a read-only all-time star count; it does not change that record.
- Before a public release, verify all games on your actual iPhone/iPad and test installed Home Screen offline behavior. This is a web/PWA release, not a signed native App Store binary.

## Validation performed for these releases
- All 25 new game modules completed simulated solution paths at Easy, Medium, Hard and Expert difficulty (five test runs, 300 randomized challenges per run: 1,500 total).
- Run the included logic test again with Node: `node tests/game-logic.cjs`.
- JavaScript syntax checks and local HTTP file responses passed. The family update also passed age recommendation metadata and confirmed local-data deletion checks (`node tests/family-access.cjs`), and the existing 25-game simulation suite passed again.
- Original Sudoku game script, manifest and all icons hash-identical to v1.1. The lobby metadata, game-selection interface, nickname-entry convenience and shared offline cache changed; the original Sudoku board and game script did not.
- The automated test uses a lightweight simulated DOM, not a real browser. Browser rendering, touch gestures, speech playback, actual service-worker offline operation and native fullscreen on iOS still need device validation.
