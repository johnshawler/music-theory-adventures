# Music Theory Adventures

**A climbing game for the Theory 1 course: reading notes, writing notes and music terms**

A sibling of [Band Adventures](https://github.com/johnshawler/band-adventures), and built from its code. Each chapter is a climb up a landmark on a stair of floating islands, and each island holds one exercise, in turn: Write Notes, Read Notes and Terms & Symbols, four times round (12 islands). Reaching the top plays the chapter's summit scene and its finish, then the results for each game.

Play it at https://johnshawler.com/theory/ (also https://johnshawler.github.io/music-theory-adventures/). The test page, with the course backend, is at https://johnshawler.com/theory/test/.

## Chapters

There is one chapter for each level of the course: Theory 1 has five levels, so the game has five chapters. On the test page, a test student's course structure from the backend sets the number of chapters (up to twelve). Chapter n uses Band Adventures' n-th landmark, scenery and music:

| Chapter | Level | Landmark |
| --- | --- | --- |
| 1. The Climb to the Castle | 1 | Mountain citadel |
| 2. The Great Tree | 2 | Giant hollow tree |
| 3. The Lighthouse at Cloud's End | 3 | Sea-stack lighthouse |
| 4. The Crystal Spire | 4 | Crystal spire on a frozen lake |
| 5. The Falls of Echo | 5 | Cliff beside great waterfalls |

The site opens on a map of the realm: pick a landmark to climb its chapter, or open one directly with `?ch=<n>`.

## Questions

- **On the test page, with a test student** (David or Lee, the Theory 1 students): each climb asks the backend for the chapter's level, one question of each type (`write`, `read`, `terms`) per round, and saves every answer to the student's playthrough. Notes follow the student's instrument, so David (tuba) reads and writes in bass clef and Lee (flute) in treble clef. A climb left part-way picks up where it stopped. Reset progress deletes the saved playthrough; the student's learning history stays.
- **Without a backend** (the public page): the game makes its own questions. Until the Theory course's own content is available here, chapter n uses the notes and terms of Band Essentials unit n (`src/units-data.json`, `UNIT_TERMS` in `src/chapters.js`). There is no instrument choice: these questions use flute (treble clef, sounding as written; `THEORY_INST` in `src/chapters.js`), and a test student uses their own instrument.

The backend frontend id is `music-theory-adventures`, so saved playthroughs are separate from Band Adventures'. Progress saved in the browser uses its own keys (`theory-realm`, `theory-realm-test`, `theory-test-student`), apart from Band Adventures' on the same site.

## How it is built

- `index.html` is the whole game: one page, three.js from jsDelivr, fonts from Google Fonts, sound synthesized in the browser.
- `src/` holds the parts it is assembled from (see Band Adventures' README for each one). The Theory changes:
  - `realm-game.js`: `PLAYED` lists the games a climb plays (indices into `GAMES`); the others' props are built but never placed.
  - `realm-play.js`: island j plays `PLAYED[j % 3]` in round `floor(j / 3)`; the "backend" section asks only for those games' question types.
  - `chapters.js`: `shownChapters(levels)` gives the course's chapters.
  - `stages.js`: a climb is four rounds unless the backend or `?stages=` says otherwise.
  - `backend.js`: the connection (`LINK`); it also tells the page the course's name and number of levels (a `course` event).
  - `dev-students.html`: the test page's controls; it lists the students of Theory courses.
- After editing anything in `src/`, run `python3 build.py` to rebuild `index.html` (`python3 build.py test` builds the test page).
- To release, run `python3 release.py "What changed for the player"` on `main`. It adds one to `VERSION`, rebuilds, commits, pushes, and waits until both addresses serve the new version.
- Backend work happens on the `test` branch: `python3 publish-test.py "What changed"` publishes it to johnshawler.com/theory/test/. Merge `test` into `main`, then release, to bring it to the real game.
- johnshawler.com/theory/ is the Cloudflare Worker in `deploy/johnshawler-com/` (it passes through the GitHub Pages build, so releases need no redeploy); johnshawler.com/theory/test/ is the Worker in `deploy/test-page/`.
- Both scripts add each published change to the [project board](https://github.com/users/johnshawler/projects/1), titled "Music Theory Adventures: …": In Progress while it is only on the test page, Done once it is in the real game.
- The course backend is described in [docs/backend.md](docs/backend.md).

URL options: `?size=1920x1080` renders at a higher resolution (default 1280x720); `?shadow=4096` uses a sharper shadow map; on the test page, `?stage=` and `?stages=` choose where a climb starts and how many islands it has.
