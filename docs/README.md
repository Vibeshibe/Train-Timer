# Using Train Timer

Open `index.html` directly to run the app from a local checkout. To preview it over HTTP, run this from the project root.

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. To host the app, publish `index.html`, `assets/` and `src/` inside the same static directory. The app works under a site subdirectory and has no build step.

## Run a session

The scene fills the viewport, with the controls in the bottom bar. The full-screen icon also hides the browser chrome where the browser supports it. Open **Timer** and choose **Single timer** for one timed leg, or **Sprints** to set a focus duration, break duration and round count. Enter time in minutes, with tenths available for short runs. A two-round sprint with five minutes of focus and two minutes of break lasts fourteen minutes. The train arrives as each focus leg ends and waits at the platform for each break, including the last one.

Use **Depart**, **Pause** and **Resume** to control the journey. **Depart again** starts a fresh countdown from the arrival station. **Reset** returns the train to the original station. The active page reconciles the countdown and station position when you return from a background tab. Reloading starts a fresh timer.

## Change the scene

Use **DE** or **EN** in the upper right to switch the interface language. The browser remembers your choice. The controls follow your system's light or dark preference, and **Light** sets the landscape lighting.

Open **Scene** to choose a train, landscape, light, weather and season. Each train can run through windmill country, an alpine valley or a city viaduct. Set the light to fixed daylight, fixed night or a day and night cycle. The cycle follows the session from daylight through dusk and night to dawn. Rain and night give the train windows a warm glow and spread the headlight softly over the track. Night also lights the platforms and distant beacons. Scene choices are saved in the browser.

The distant skyline stays fixed as the nearer terrain and track move at different speeds. Relative to the Steam Train, the Regional Train moves the scenery twice as fast, the Classic Electric three times as fast, and the Bullet Train six times as fast. Only the train body moves on its suspension, with the wheels held at rail height. Windmill blades turn as the turbines and radio masts pass by on the middle layer. With the system's reduced-motion setting on, the app leaves the scenery still and shows arrivals without parallax or suspension motion.

[Vehicle design review](design/vehicle-review.svg) · [Landscape references](design/landscapes.md) · [Initial feasibility brief](feasibility.md)
