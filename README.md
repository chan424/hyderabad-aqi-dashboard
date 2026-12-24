# Hyderabad air today

What is in the air right now, what it means for your day, and how the week has gone.

**Open it: https://chan424.github.io/hyderabad-aqi-dashboard/**

It is a static page. There is nothing to install, no account and no key, and files you choose are read on your device and never uploaded.

## How it works

Hourly CAMS model values are averaged over the windows India’s index requires (24 hours, or 8 for ozone and CO), converted with the CPCB breakpoints, and the worst pollutant sets the AQI.

Air quality comes from the Copernicus Atmosphere Monitoring Service (CAMS) global model and weather from ERA5 and forecast models, both through [Open-Meteo](https://open-meteo.com/) under CC BY 4.0. These are model values averaged over about 45 km, not monitor readings. For official bulletins use [CPCB](https://airquality.cpcb.gov.in/).

## Run it yourself

```sh
python -m http.server 8000
```

Then open http://localhost:8000. Any static file server works.

## Tests

```sh
node --test "tests/**/*.test.mjs"
```

Node 22 or newer, no packages to install. The same tests run on every push.

## Where things are

| File | What it holds |
| --- | --- |
| `app.js` | This page |
| `core/` | AQI formula, statistics, charts and styles shared with the sister projects |
| `tests/` | Tests for the formulas and models |

`core/` is generated from [chan424.github.io](https://github.com/chan424/chan424.github.io). Change it there, so every project gets the fix.

## Licence

Code: [MIT](LICENSE). Data: CC BY 4.0, credit Open-Meteo and CAMS.
