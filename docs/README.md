# Using Train Timer

Open `index.html` directly to run the app from a local checkout. To preview it over HTTP, run this from the project root.

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. To host the app, publish `index.html`, `assets/` and `src/` inside the same static directory. The app works under a site subdirectory and has no build step.

## Run a session

Choose **Single timer** for one timed leg, or **Sprints** to set a focus duration, break duration and round count. Enter time in minutes, with tenths available for short runs. A two-round sprint with five minutes of focus and two minutes of break lasts fourteen minutes. The train arrives as each focus leg ends and waits at the platform for each break, including the last one.

Use **Depart**, **Pause**, **Resume** and **Reset** to control the journey. The active page reconciles the countdown and station position when you return from a background tab. Reloading starts a fresh timer.

## Change the scene

Choose an ICE 3, classic electric locomotive with three coaches, steam train, or BR 423. Each can run through windmill country, an alpine valley or a city viaduct. Set the light to fixed daylight, fixed night or a day and night cycle. The cycle follows the session from daylight through dusk and night to dawn. Rain and night both give the train windows a warm glow. Night also lights the platforms and distant beacons. Weather, season, light, landscape and train choices are saved in the browser.

The distant skyline stays fixed as the nearer terrain and track move at different speeds. The train sways gently at cruising speed and settles as it brakes into the station. With the system's reduced-motion setting on, the app leaves the scenery still and shows arrivals without parallax or sway.

[Vehicle design review](design/vehicle-review.svg) · [Landscape references](design/landscapes.md) · [Initial feasibility brief](feasibility.md)
