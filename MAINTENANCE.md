# Maintaining the village

The scheduled job runs on the default branch at 00:17 UTC (05:47 India time). It also supports manual runs. Only generated data, the README summary, interactive HTML and four data-dependent GIFs are committed. It uses the built-in workflow token to push. The repository must allow Actions to write to its default branch.

The public GitHub profile calendar supplies the rolling date range, counts and activity levels. A malformed, incomplete or stale calendar stops the refresh before any commit. The streak counts consecutive active days ending today or yesterday. The tree counts public non-fork, unarchived owner repositories excluding the profile. The artwork shows up to 16 flowers and 18 apples, and the numbers show the full counts. The fishing log counts source and SQL files in the public LeetCode repository. Multiple solutions may cover the same problem. No private login or LeetCode token is used.

To run locally, install Node 22, Python 3.12, FFmpeg, DejaVu Sans Mono Bold on Linux or Consolas Bold on Windows. Install Pillow, run `npm ci` and `npx playwright install chromium`, then run `python daily.py`. The local script does not commit or push. Run `python frog.py` and `python scenes.py` only when changing the artwork. The header cycles through clear skies, rain, sunset and night. It does not access a weather service.

The standalone Three.js scene in Village.html opens offline. Drag to orbit, select a cottage, or use the zoom and playback controls. The README uses a GIF rendered from the same scene. Publishing is a separate step.

## Dev Village

Open index.html in a modern browser. Everything needed for offline gameplay is bundled. Use the clock for all seven routines, the season selector for four palettes, and Previews for every bonus scene. Select Home for a printable project summary. The session crown resets on reload. The live clock uses Asia/Kolkata time. Seasons follow the calendar, with winter from December to February. Weather is simulated.

Use the repository name akhil-nuthalapati under the same GitHub username, with GitHub Pages configured for GitHub Actions. The README button targets https://akhil-nuthalapati.github.io/akhil-nuthalapati/ and needs that Pages site to be enabled after approval. There is no automatic initial deployment. The generated index.html contains the game, artwork and interactive Three.js town. Pages builds triggered by bot pushes can require a separate deployment, so enable the included Pages workflow after configuring Pages to use GitHub Actions. The clock workflow updates now.gif near each scene change. GitHub schedule delays are possible.

Edit game.js and game.template, then run python game.py to rebuild index.html. The daily job also runs this step. Run node render.cjs after artwork changes to regenerate the seven clock scenes, then python clock.py to pick the current scene. The README banner cycles through weather independently.

The tractor uses commits authored by akhil-nuthalapati on public default branches since Monday UTC, excluding forks, archived repos and the profile itself. The API fetches up to 1,000 commits per repository. The snail shows the latest matching commit found. Repo creation dates drive construction and the boat. GitHub stars power the squirrel. Fishing trophies use distinct top-level numbered solution folders and the log counts files. Neither is a verified LeetCode solve count. One XP per rolling public contribution, with a new level every 50. Achievement status can change as the calendar rolls. Trophy previews do not alter the stats.

