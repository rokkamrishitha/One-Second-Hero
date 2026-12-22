# ONE SECOND HERO

A 3D browser adventure. Pick a place, **freeze time for one second**, find the **hidden magical water**, measure it exactly, bring an object to life and deliver it.

Plain HTML + CSS + JavaScript with Three.js. **No build step.**

## Run on localhost
You need a small local web server. Open a terminal in this folder and run one of:

```
python -m http.server 8000      # or: python3 -m http.server 8000
npx serve .
```
Then open **http://localhost:8000**. (VS Code: right-click `index.html` -> "Open with Live Server".)
An internet connection is needed because Three.js loads from a CDN (see "Offline use").

## Deploy to Netlify (public link for anyone)
1. Go to <https://app.netlify.com/drop> and drag this whole folder onto the page, or
2. Push the folder to GitHub, then "Add new site -> Import from Git". Leave the build command empty; publish directory is `.` (already set in `netlify.toml`).

## How to play
1. **Login** with a hero name and outfit colour. Progress is saved per name in this browser.
2. **Home**: choose Classroom, Garden, Playground or Aerospace, read the briefing, start.
3. Walk to the target object (yellow diamond) and press **E**. A 1-second window opens: press **F** to freeze time. Missed it? Press E on the object again.
4. While time is frozen the **hidden water** glows. Walk to it, press **E**, and fill the bottle to exactly the red line (use *Pour back* if you overfill), then *Take bottle*.
5. Press **I** (bag): select the water, select the target object, press **ACTIVATE** while standing near the object. The water flows into it.
6. Press **E** to pick the object up and carry it to the yellow marker, then press **E** to deliver. In **Aerospace** the target is the plane: press **E** next to it to start the flight and land at the landing zone.
7. Earn XP, coins and a badge. Every 200 XP is a level.

| Place | Mission | Water | Difficulty |
|---|---|---|---|
| Classroom | The Missing Pen - deliver to the exam desk | 5 ml | Easy |
| Garden | The Garden Key - water hidden in the fountain, deliver to the gardener | 3 ml | Medium |
| Playground | The Coach's Whistle - water behind the slide, deliver to the coach | 4 ml | Medium |
| Aerospace | Wake the Aircraft - water behind the fuel tanks, fly to the landing zone | 7 ml | Hard |

## Controls
Arrow keys move - Shift run - Space jump - hold mouse button and drag to look - **E / Enter** interact - **F** freeze - **I** bag - **H** hint (3 free, then 10 coins) - **Esc** pause.
Phones/tablets: on-screen joystick, drag the right half of the screen to look, on-screen buttons.

## Files
```
index.html        page markup (all screens)
css/style.css     styling
js/engine.js      renderer, lights, shared helpers, human model, markers
js/places.js      the 4 places + mission data (add a new place here)
js/game.js        login, home, freeze, water bottle, inventory, rewards, saving, main loop
assets/favicon.svg
netlify.toml      Netlify config
tests/            automated browser test (Playwright) + stand-in 3D engine
```
To add a place: write a builder function in `places.js` (it returns spawn, bounds, target, decoys, water position, destination, NPC animation) and register it in `LOCS` and `ORDER`.

## Saving
Progress (name, XP, coins, completed places) is stored in the browser's `localStorage` under `osh2u_<name>`. It is per browser and per device. It is not a real server login.

## Offline use
Download `three.min.js` r128 and change the first `<script>` tag in `index.html` to point to your local copy.

## Testing
`tests/run.py` drives the real game in headless Chromium (login, all four missions, freeze window, bottle limits, activation, delivery/flight, XP, refresh persistence, timer, pause). Because the Three.js CDN is not reachable in some environments, the test swaps in a tiny stand-in engine (`tests/stub.js`), so it verifies game logic and UI, not graphics. Run: `pip install playwright && playwright install chromium && python tests/run.py` (serves on port 8123).

## Known limits
Models are built from simple shapes (no GLB files). No real accounts or cloud save. No AI-generated missions or teleport map in this version.
