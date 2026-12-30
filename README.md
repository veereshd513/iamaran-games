# iAmaran Games v2.7 – Product Attribution

38 family-friendly games: the original Starry Sudoku, 25 existing arcade games, and 12 new GT-style reasoning games in six categories. Recommended for ages 4 and up, with adult assistance for younger children and no upper age restriction.

## Deploy to your existing GitHub / Vercel project

1. Keep a backup of your current repository (or create a new branch/tag).
2. Extract the update ZIP. Upload its **contents** (not the enclosing ZIP or a nested folder) to the root of the same GitHub repository. Keep repository settings such as the existing custom domain unchanged.
3. Replace `index.html`, `sw.js` and the entire `arcade/` folder; add `privacy.html`. Keep the unchanged original icons, manifest and Sudoku game.js from this archive. If your repository already has a custom `vercel.json`, merge its headers rather than overwriting unrelated rules.
4. Commit the files. If your Vercel project already watches the branch, deploy that commit using the existing project and domain. This is a dependency-free static website; Framework Preset **Other**, no install or build command, output root `.` if your existing project needs settings. There is no database or environment variable requirement.
5. Open the deployed URL while online. Refresh once to allow the updated service worker to replace its old cache; if the installed Home Screen app still shows only Sudoku, close and reopen it while online. Do not clear browser storage if you want to keep existing Sudoku or arcade progress.
6. Select the same nickname you used before on the home page. Test Read question, Help, Demo, switching players, GT grade presets, and all three Word Search selection methods in the deployed site. On iPhone Safari, add the app to the Home Screen if it is not installed yet.

## Public and family access
- Age recommendations: 4–5 (beginner/Easy with adult help), 6–8 (Easy), 9–12 (Medium), 13–17 (Hard), 18+ (Expert). The age selector is optional and only recommends starting levels and games. The recommended-only filter switches on automatically for a selected age band; all 38 remain accessible through All ages or the filter override. Sudoku is the original fixed-size 4 × 4 puzzle.
- The Share button shares the app's public home URL using the browser share sheet or clipboard. It does not share player data.
- New visitors can play as Guest without supplying a name. Existing local nicknames are preserved. Players may use an optional non-identifying nickname to keep separate records on a shared browser.
- The app includes a privacy and local data page with a confirmed reset of only iAmaran-specific local game storage. No account, remote database, advertising SDK, analytics script, public leaderboard or chat was added.
- Age guidance is an informal suitability recommendation, not an official age rating or a promise of cognitive improvement. Some levels remain elementary even at Expert; older players may prefer the logic, memory and concentration games.
- Before sharing widely, review the hosting provider's privacy/logging behavior and applicable requirements for child-directed public games. The included privacy page accurately describes this source code but is not a verification of hosting settings or legal compliance.

## Age filter and game count (v2.7)
- Choosing an age group automatically shows the recommended games; turn off Show recommended games only to include the full catalog. All ages restores all 38 games, subject to other active filters.
- The age guide shows the total recommended for the selected age band. The result count shows exactly how many games are visible out of 38, including Sudoku and excluding the duplicate Daily Game shortcut. Search, category and GT grade filters combine with the age filter. Show all games clears all filters. The chosen age and filter override are remembered for this browser tab; no exact age or birth date is collected.
- The recommendation metadata and game logic are unchanged. Current full-list recommendations are 29 games for ages 4–5, 38 for ages 6–8, 38 for ages 9–12, and 31 each for ages 13–17 and adults.

## Product attribution (v2.7)
- Every page and game screen displays the exact footer credit: **A product from iAmaran LLC**.
- The credit appears on the home/player selection screen, Sudoku, all 37 arcade game screens, progress, privacy, and the tutorial/demo dialog. The homepage and offline cache are versioned v2.7. Gameplay, saved progress, navigation and question narration are unchanged.

## GT & Reasoning (v2.6)
- Twelve original, randomized practice games cover verbal relationships, visual patterns and matrices, categorization, quantitative reasoning, spatial reasoning, sequencing and deduction.
- Choose the GT & Reasoning tab, then a grade recommendation: Pre-K (8 picture-friendly games, Easy), Kindergarten (11 games, Easy), Grades 1–2 (all 12, Medium), Grades 3–5 (all 12, Hard), or Grades 5+ / challenge (all 12, Expert). The grade selector recommends starting difficulty and filters the GT list; any game and level remain available via All games.
- All 12 include four manual difficulty choices, 5–8 randomized questions per session, spoken questions, Help, three-step animated demo examples, pause, sound, player profiles and progress. No personal data or test scores are sent to a server. These are informal skill-practice activities, not copies of specific assessments, placement tests, or guarantees of gifted-program eligibility.
- The game count is calculated from the catalog. The existing 26 games and original Sudoku engine are retained. New game data lives under new IDs, so existing progress is not overwritten.
- The home page version marker and cache name are v2.6.

## Word Search fix (v2.6)
- Select a listed word by tapping its first and last letters, tapping each letter along the straight path, or dragging across the word. Forward, reverse and valid diagonal selections are supported; a partial valid selection remains highlighted until finished.
- Already-found words give a friendly message rather than an incorrect-answer penalty. Valid words at overlapping or alternate visible positions count. The tutorial now explains all three input methods.
- The suspected partial-selection issue has been addressed. Browser and touch testing on the user's actual iPhone/iPad is still needed; the original reported behavior could not be reproduced on that device here.

## Consistent navigation (v2.5)
- All 38 game cards and the Daily Game shortcut have a matching purple Play label. The whole card is still clickable; links keep their original game and difficulty destinations.
- Sudoku and the other game screens use the same white All Games button at the top left. Sudoku returns to the home menu through its existing save-and-home handler; the arcade button returns to the home page. Existing player selection and game progress are retained.
- All v2.4 Read Question, Help and Demo controls remain available. The v2.5 change did not alter gameplay; v2.6 updates Word Search selection and adds 12 games.
- The current offline cache is versioned to v2.7. If an installed Home Screen app shows the older appearance, open it while online, then close and reopen it after the update. Do not clear website data if you want to retain scores.

## Read Question (v2.4)
- Every game, including the original Starry Sudoku, has a dedicated 🔊 Read question button beside its current question or task. Tap once to hear it, tap again while speaking to stop, or tap after it finishes to repeat.
- Math reads the equation and operators, Missing Number and Pattern Challenge read the visible sequence with a blank, Little Shopkeeper reads the price and payment, and word/target games read their current clues. The original spelling/phonics/audio cue buttons still work.
- Memory and timing games read the visible task, not the concealed answer, location, or sequence. Follow the Instructions intentionally allows listening to the existing spoken sequence as before. Sudoku reads what to do with the selected square (including retry guidance) without accessing the solution.
- Question narration follows the current stage; old questions stop when the task changes or play pauses/ends. Reading is on demand, not automatic. Timers and scoring continue using the existing game rules, and the speaker does not award points or select an answer. Explicit narration works independently of the sound-effects mute setting.
- Spoken English uses browser/device text-to-speech, preferring a local English voice when available. Some devices may require a compatible voice or Internet access. Text stays visible if narration is unavailable.
- All 38 game screens and their question buttons passed simulated voice tests, and the existing 300 simulated game challenges plus tutorial, profile and privacy checks passed. Actual speech and touch behavior on iPhone/iPad and installed web app still need device testing.

## One player for all games (v2.3)
- Choose a nickname or Play as Guest on the home page, once per player. The home page remembers your choice across reloads in the same browser. A first-time upgrade offers previously used nicknames where available.
- All 38 games and My Progress use the selected nickname. Sudoku receives the nickname automatically through its existing entry form, without showing a second prompt. Tap Change player on the lobby or arcade game screens to switch.
- Existing game records remain separate by nickname. Reuse your original nickname (case-insensitive); Sudoku's saved-puzzle data is unchanged. Older arcade nicknames containing repeated spaces may not match after normalizing spaces for consistency with Sudoku. Those old records are not deleted.
- Progress now shows the selected player's arcade sessions and a separate all-time Starry Sudoku stars row. Sudoku stars are not included in arcade date-filtered totals.
- Direct game links use the selected local profile or Guest. Nicknames are not placed in links and no shared account or cloud sync has been added. Browser storage must be available for a nickname to persist across pages.
- Run `node tests/profile.cjs` for shared profile, score preservation, legacy nickname and fallback checks.

## Learn to Play (v2.2)
- Each of the 38 games includes short, plain-English instructions with a speaker button plus an illustrated, three-step demonstration using an independent sample board. Demo controls provide automatic playback, pause, previous/next, replay and optional spoken captions.
- The first time a player opens each game in a browser tab, a skippable guide appears without automatically playing sound. Tap Listen to hear the instructions, Watch demo for the examples, or Play game to continue. Existing Sudoku saved-puzzle dialogs retain priority. A session-only flag remembers which guides were shown; the privacy page clears these flags too.
- Live gameplay is paused while learning. Examples do not read, solve or modify the current puzzle, award points, or record completion. Sudoku's original game.js is byte-for-byte unchanged. All 37 arcade games supply spoken question clues; existing gameplay rules, levels and scoring are retained except for the Word Search selection fix. A small adapter adds Sudoku Help, Demo and Read Question controls, using its existing state and pause/resume functions.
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
| GT & Reasoning | Picture Relationships, Category Detective, Shape Rule Detective, Visual Matrix, Story Sequence, Quantity Detective, Balance the Scale, Location Logic, Shape Rotation, Mirror Match, Logic Clue Challenge, Fold & Punch |
| Logic & Brain | Starry Sudoku, Memory Match, Pattern Challenge, Tangram Puzzle, Maze Adventure, Spot the Difference |
| Mathematics | Math Adventure, Missing Number, Time Master, Little Shopkeeper |
| English & Language | Spelling Bee, Word Search, Phonics Challenge |
| Creativity & Technology | Color Memory, Magical Pet, Little Programmer |
| Focus & Concentration | Hidden Object Hunt, Odd One Out, Red Light Green Light, Find the Hidden Ball, Connect the Dots, Listen and Match, Focus Finder, Remember the Position, Follow the Instructions, Balance Tower |

## Notes
- Original Sudoku `game.js`, icons, manifest, and the original Sudoku board HTML are retained; `index.html` loads the new lobby and guide assets. The shared service worker is updated to cache the new games. Sudoku localStorage keys, game logic, score, timer, pause and sound are untouched. The Help button opens the spoken tutorial, Demo is available alongside it, and Read question is beside the current task. The shared home-page profile selector replaces the separate Sudoku nickname prompt, while retaining its original form and save logic.
- New games have a separate responsive screen, four manual difficulty choices, randomized challenges, elapsed time, pause, reset, sound effects, success feedback, a daily featured game and a local progress dashboard with player and date filters. Strong performance displays a suggestion to try a higher difficulty.
- All progress stays in the current browser; use the same origin/domain to retain Sudoku data. New-game progress is separate from Sudoku and records completed sessions, not active puzzles. There is no cloud sync or login.
- Listening games use browser speech synthesis for spoken words/onomatopoeic sound cues, with text fallback in Listen and Match. Device voice availability and offline speech support vary. Fullscreen availability depends on browser; iPhone Home Screen mode is supported via the existing PWA manifest.
- The new games use original procedural boards and pictures, emoji symbols, and canvas illustrations. Tangram uses seven-piece square/diamond outlines, with touch and numbered-space selection. Hidden Object Hunt uses a randomized icon board. These are intentional lightweight, offline-friendly versions.
- The existing Sudoku has not been rewritten. The history dashboard reads the selected player’s separate Sudoku record for a read-only all-time star count; it does not change that record.
- Before a public release, verify all games on your actual iPhone/iPad and test installed Home Screen offline behavior. This is a web/PWA release, not a signed native App Store binary.

## Validation performed for these releases
- v2.6 includes 6,000 randomized GT model checks and 480 simulated wrong/correct-answer UI paths, a simulated lobby test covering the five grade recommendations, and 38 voice/tutorial checks (114 example frames). The Word Search suite covers 120 randomly generated boards and endpoint taps, letter-by-letter taps, and simulated drag input in both directions, accepting all tested correct selections without false errors.
- Run `node tests/gt-games.cjs`, `node tests/gt-lobby.cjs`, and `node tests/word-search.cjs` for the new suites.
- All 25 new game modules completed simulated solution paths at Easy, Medium, Hard and Expert difficulty (five test runs, 300 randomized challenges per run: 1,500 total).
- Run the included logic test again with Node: `node tests/game-logic.cjs`.
- JavaScript syntax checks and local HTTP file responses passed. The family update also passed age recommendation metadata and confirmed local-data deletion checks (`node tests/family-access.cjs`), and the existing 25-game simulation suite passed again.
- Original Sudoku game script, manifest and all icons hash-identical to v1.1. The lobby metadata, game-selection interface, nickname-entry convenience and shared offline cache changed; the original Sudoku board and game script did not.
- The automated test uses a lightweight simulated DOM, not a real browser. Browser rendering, touch gestures, speech playback, actual service-worker offline operation and native fullscreen on iOS still need device validation.
