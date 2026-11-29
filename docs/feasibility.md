# Train Timer feasibility

Train Timer can run on a static host. HTML and CSS provide the controls, JavaScript manages the countdown, and original SVG artwork provides the train, track, station and scenery. The proposed app needs no server process, database, API key or third-party runtime dependency. It can use relative asset paths so it works on a host that serves the app under a subdirectory.

## Timer and journey

| Mode | Proposed behavior |
| --- | --- |
| Single timer | Set a duration, depart from a station, cruise and brake into the next platform as the countdown reaches zero. |
| Sprints | Set work length, break length and number of rounds. For two rounds of five minutes on and two minutes off, each work phase ends at a station, the train stays parked for each break, and the session ends at the last station after the second break. |
| Pause and resume | Freeze the clock and journey at their current position, then resume from that point. |

Compute phase boundaries from fixed deadlines. On each update, derive the current phase and seconds remaining from the clock. Reconcile on tab visibility changes and advance across multiple boundaries if needed. Drive visible motion with `requestAnimationFrame` and make the exact station stop position a function of the timer state. Browsers throttle callbacks in hidden tabs, so an offscreen transition or sound may be delayed until the browser runs the page again. [Page Visibility API](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API)

Use a short acceleration and braking window scaled to the length of the work phase. The arrival scenery moves into view during braking, and the train and platform share a fixed alignment while stopped. During the break, the station stays in place while ambient effects can continue. Scenery should extend cleanly between stations at both desktop and mobile widths.

## Art and environment

Use flat, filled SVG shapes with a shared side-on rail baseline. Give each train a reusable group for the body, wheels and light fixtures. Stack sky, distant scenery, near scenery, track and platform layers. Move distant layers less than near layers to give the landscape depth. [SVG reusable templates](https://www.w3.org/TR/SVG/struct.html#SymbolElement) · [SVG coordinate systems](https://www.w3.org/TR/SVG/coords.html#ViewBoxAttribute)

| Setting | Proposed treatment |
| --- | --- |
| City | Layered rooftops, a raised railway and elevated platforms. |
| Mountains | Distant peaks, dark foothills and a valley station. |
| Windmill country | Rolling green hills, wind turbines and a small rural platform. |
| Day and night | Optional lighting cycle across the journey, with a fixed daylight setting when disabled. Headlights, carriage windows and platform lamps warm up after dusk. Distant turbine and radio tower beacons pulse slowly. |
| Weather and seasons | Local visual presets. Rain, snow and fog sit on separate layers, while seasonal palettes change foliage, grass and snow cover. |

Honor the browser's reduced-motion preference. Keep countdown digits and the current phase in HTML. Reduce or remove parallax, particles and blinking while keeping changes of station and time of day visible. Browser-local storage can remember the selected options, with a fallback to defaults when storage is unavailable. [Reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion) · [Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API)

## Ideas for later

- A small route strip where each station marks a sprint, with the next stop highlighted during a work phase.
- An optional soft station chime on arrival and departure.
- A quiet view that leaves the scenery, countdown and pause control visible during a session.

## Review and implementation order

The [vehicle design review](design/vehicle-review.svg) shows all four concepts at a shared rail height and includes a night lighting sample. The ICE 3 uses a shortened five-car silhouette for screen space. The classic electric and steam trains are period-inspired designs. The BR 423 keeps its four articulated cars. [Deutsche Bahn ICE 3 reference](https://www.deutschebahn.com/de/ICE-3-7033052) · [S-Bahn München vehicle reference](https://www.s-bahn-muenchen.de/de/ueber-uns/fahrzeuge)

1. Review the four vehicle concepts with the user and adjust the silhouette, color and level of detail.
2. Build the timer and one route with working station arrivals. Check short runs, pauses, background tab recovery and mobile scale.
3. Add the other landscapes and environmental settings, then verify the static files under a hosted subdirectory.
