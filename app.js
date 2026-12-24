import { PLACES, placeById } from './core/places.js';
import { POLLUTANTS, category } from './core/aqi.js';
import { sky, main, section, facts, select, controls, el, note, fmt, day, load } from './core/ui.js';
import { lineChart, barChart } from './core/chart.js';
const region = el('div', { class: 'region' }), HIST = 7 * 24;
const show = (id) => load(region, async () => {
  const p = placeById(id), r = await sky(p); if (!r) throw new Error('The live reading did not load. Try again.');
  const { a, i, w, o, c } = r, from = Math.max(0, i - HIST), t = a.time.slice(from, i + 1), v = a.pm25.slice(from, i + 1);
  const worst = o.main && POLLUTANTS[o.main], over = v.filter((x) => x > 60).length;
  return [
    section(`What this means in ${p.name}`, c?.advice, facts([['Highest pollutant', worst?.name ?? 'no data', 'The AQI is set by whichever pollutant scores worst.'], ['PM2.5, last 24 hours', `${fmt(w.pm25)} µg/m³`, 'India’s daily limit is 60.'], ['Hours above 60 this week', `${over} of ${v.length}`]])),
    section('Each pollutant on the AQI scale', 'Averages over the last 24 hours, or 8 hours for ozone and CO. Above 100 is worse than satisfactory.', barChart({ title: 'AQI sub-index by pollutant', items: o.subs.map((s) => ({ label: POLLUTANTS[s.key].name, value: s.value, color: category(s.value).color, note: `${category(s.value).name}, ${fmt(w[s.key], s.key === 'co' ? 2 : 0)} ${POLLUTANTS[s.key].unit}` })) })),
    section('The last seven days', null, lineChart({ title: 'Hourly PM2.5', x: t, fmtX: day, unit: 'µg/m³', series: [{ name: 'PM2.5', values: v }], refs: [{ value: 60, label: 'Daily limit' }] })),
  ];
});
main().append(controls(select('City', PLACES.map((p) => [p.id, p.name]), 'hyderabad', show)), region, note('These are model estimates for an area about 45 km across, not readings from a street monitor. For official bulletins use CPCB.')); show('hyderabad');
