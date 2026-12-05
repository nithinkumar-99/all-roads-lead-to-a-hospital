# All roads lead to a hospital

**[Open the map →](https://nithinkumar-99.github.io/all-roads-lead-to-a-hospital/)**

Every road in India that is on OpenStreetMap, coloured by how long it takes to drive from there to the nearest district, sub-district or medical college hospital. The page adds up the same journey for everyone in the country from where they live.

<p align="center">
  <img src="docs/social-preview.png" alt="All roads lead to a hospital" width="100%">
</p>

Also linked from [nithinkumar.com](https://nithinkumar.com/#projects).

## Numbers (hospitals only)

| | |
| --- | --- |
| Median person | about 24 minutes |
| Within 30 minutes | about 60% |
| More than 1 hour away | about 131 million people |
| More than 2 hours away | about 11 million people |

A second layer also counts community health centres.

## Run locally

```bash
npm install
npm run dev
```

## Rebuild the data

Needs about 12 GB of memory and the packages in `scripts/hospitals/requirements.txt`:

```bash
python3 scripts/hospitals/build.py
```

That writes `public/data/roads.json` and the two WebP road images. District outlines come from the Census 2011 shapes used on the site (`public/data/india-districts.json`).

## Licence note

Roads © OpenStreetMap contributors. Population © WorldPop (CC BY 4.0). Facility list from Esri India’s Living Atlas via the indian_facilities archive — see the page for sources and limits.

## GitHub Pages

The site is built for `https://nithinkumar-99.github.io/all-roads-lead-to-a-hospital/`.

Turn Pages on once under **Settings → Pages**:

- **Source:** Deploy from a branch
- **Branch:** `gh-pages` / `/` (root)

Or choose **GitHub Actions** and re-run the *Deploy to GitHub Pages* workflow.
