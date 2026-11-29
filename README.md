<p align="center">
  <img src="assets/icon.svg" width="76" height="76" alt="">
</p>

<h1 align="center">Train Timer</h1>

<p align="center">A browser focus timer that takes you on a train journey.</p>

<p align="center">
  <a href="CHANGELOG.md"><img alt="Version 0.1.0" src="https://img.shields.io/badge/version-0.1.0-235247?style=flat-square"></a>
  <a href="docs/README.md"><img alt="Hosting: static files" src="https://img.shields.io/badge/hosting-static%20files-537c65?style=flat-square"></a>
  <a href="docs/design/landscapes.md"><img alt="Artwork: hand-drawn SVG" src="https://img.shields.io/badge/artwork-hand--drawn%20SVG-a77a66?style=flat-square"></a>
  <a href="#versioning"><img alt="Conventional Commits" src="https://img.shields.io/badge/commits-conventional-536e7d?style=flat-square"></a>
</p>

<p align="center">
  <a href="https://traintimer.shibabox.eu/">Live demo</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#trains-and-routes">Trains and routes</a> ·
  <a href="docs/README.md">User guide</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

## Quick start

Clone or download the repository and open `index.html` in your browser. To preview it over HTTP, run this in the project directory.

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. To deploy, serve `index.html`, `manifest.webmanifest`, `sw.js`, `assets/`, and `src/` together on a static host. [Run and hosting guide](docs/README.md)

## Take a journey

- **Single timer** takes you from departure to the next platform.
- **Sprints** alternate focus legs and breaks. The train rests at a platform during each break.
- **Depart again** starts a fresh countdown from the platform you reached. **Reset** returns the train to the original station.
- **Scene settings** let you choose the train, route, season, weather, and day/night lighting. The app remembers these choices in your browser and honors your reduced-motion setting.
- The controls follow your system's light or dark preference. The upper-right language selector offers English, German, Polish, Ukrainian, and French.
- Refreshing restores the current journey. **Scene** lets you enable station chimes and train sounds independently.
- Install the hosted app through **Scene** or your browser's install menu. The timer works offline after its first successful load and cache setup.

## Trains and routes

| Train | Scenery speed |
| --- | ---: |
| Steam Train | 1× |
| Regional Train | 2× |
| Classic Electric | 3× |
| Bullet Train | 6× |

Ride through **windmill country**, an **alpine valley**, or a **city viaduct**. Each route is a hand-drawn SVG scene with layers that scroll at different speeds. Rain and night light the train windows, and wind turbines turn as the countryside passes. [Vehicle design review](docs/design/vehicle-review.svg) · [Landscape design notes](docs/design/landscapes.md)

## Versioning

The release baseline is `0.1.0`. Use `type(scope): description` or `type: description` for every new commit. Commit messages describe each change and guide the version bump when those changes are released. [Semantic Versioning](https://semver.org/) · [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)

| Change | Example commit | Release impact |
| --- | --- | --- |
| Compatible bug fix | `fix(timer): preserve the arrival platform` | PATCH |
| Compatible feature | `feat(scene): add an alpine lake route` | MINOR |
| Breaking change | `feat(timer)!: change saved session format` | MINOR during `0.x`, MAJOR from `1.0.0` onward |
| Docs, tests, or internal maintenance | `docs: clarify the local preview instructions` | No bump by itself |

Record user-facing changes under **Unreleased** in the changelog. When preparing a release, apply the highest relevant bump, update `VERSION` and the README badge, move the changelog entries under the new version, and tag the release commit as `vMAJOR.MINOR.PATCH`. [Changelog](CHANGELOG.md)

## License

Train Timer's source code, original SVG artwork, and sound generator are available under the [MIT License](LICENSE).

The [GitHub icon from Font Awesome Free 6.7.2](https://fontawesome.com/icons/github?f=brands&s=solid) by Fonticons, Inc. is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
