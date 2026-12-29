# USAFGC

[USAFGC.com](https://usafgc.com/) helps players find local fighting game communities across the US. It grew out of the [original Ohio FGC website](https://github.com/OhioFGC/OhioFGC.github.io).

## Add or fix a listing

- [Submit a public link or report a problem](https://github.com/OhioFGC/USAFGC.github.io/issues/new?template=community.yml).
- Or edit [one state file](_data/states) right in GitHub. [See the copy-and-paste example](CONTRIBUTING.md).

## How it works

GitHub Pages builds the directory with Jekyll. The HTML includes every community link. Plain CSS handles layout and a small script adds filtering. No database, npm or third-party theme required.

For an optional local preview with Ruby and Jekyll 3.10, run `jekyll serve` from this directory and visit <http://localhost:4000>. Edit the source, not `_site/`. Run `jekyll build --safe` for a static build. Google Analytics is enabled only for production builds.

- `_data/states/`: one file per state, DC and Puerto Rico. State codes double as permanent URL fragments, e.g. `/#OH`.
- `_data/platforms.yml`: supported link labels.
- `_includes/`, `index.html`: page templates and metadata.
- `static/main.css`, `index.js`: layout and search.
- `images/states.svg`: simplified [US Atlas](https://github.com/topojson/us-atlas) outlines ([license](images/us-atlas-license.txt)). Fonts: [Barlow Condensed](static/fonts/barlow-OFL.txt) and [Public Sans](static/fonts/public-sans-OFL.txt).

Pull requests that change listings run `ruby .github/check-listings.rb` to catch missing fields and incomplete URLs. No network calls or additional gems required.

## Contributors

- [corysutyak](https://github.com/corysutyak)
- [ADTerminal](https://github.com/ADTerminaI)
- [klyee](https://github.com/klyye)
- [TheChavelo](https://github.com/TheChavelo)
- [tristanmelton](https://github.com/tristanmelton)
- [PeterAlanAnderson](https://github.com/PeterAlanAnderson)
- [Clockknight](https://github.com/Clockknight)
- [Schonsee](https://github.com/Schonsee)
- [Burandoon](https://github.com/burandoon)
