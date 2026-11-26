// Lays out the one-day front page from stories.js: masthead with the date, day-in-numbers strip,
// UTC timeline, region chips counted from the stories, two illustrated leads beside a world map
// that pins every story, ten illustrated cards, the numbered briefs, and the date check that names
// what was left out for belonging to other days.
import { DAY, NUMBERS, TIMELINE, LEADS, CARDS, BRIEFS, LEFT_OUT } from './stories.js';
import { art } from './art.js';
import { LAND } from './landpath.js';

const REGION_ORDER = ['Europe', 'East Asia', 'Southeast Asia', 'South Asia', 'Middle East', 'Africa', 'North America', 'Latin America', 'Oceania', 'Global'];
const REGION_COLOURS = ['#1f3f7a', '#6a1b9a', '#00796b', '#827717', '#b71c1c', '#e65100', '#283593', '#ad1457', '#00838f', '#455a64'];
const total = LEADS.length + CARDS.length + BRIEFS.length;

const counts = Object.fromEntries(REGION_ORDER.map((r) => [r, 0]));
for (const s of [...LEADS, ...CARDS]) counts[s.region] += 1;
for (const b of BRIEFS) counts[b[3]] += 1;
const regions = REGION_ORDER.filter((r) => counts[r] > 0);

// Map: equirectangular, longitude -170..190, latitude 78..-58 (tools/make_map.py).
const mx = (lon) => (lon < -170 ? lon + 360 : lon) + 170;
const my = (lat) => 78 - lat;

function worldMap() {
  const dots = BRIEFS.filter((b) => b[4]).map((b) => `<circle cx="${mx(b[4][0])}" cy="${my(b[4][1])}" r="2.8" fill="#b71c1c" stroke="#fff" stroke-width=".6"/>`).join('');
  const pins = [...LEADS, ...CARDS].map((s, i) => {
    const x = mx(s.at[0]), y = my(s.at[1]);
    return `<g><circle cx="${x}" cy="${y}" r="6.6" fill="#10213a" stroke="#fff" stroke-width="1"/><text x="${x}" y="${y + 2.7}" text-anchor="middle" font-size="7.6" font-weight="700" fill="#fff" font-family="Liberation Sans">${i + 1}</text></g>`;
  }).join('');
  return `<div class="map card"><div class="maphead"><b>WHERE IT HAPPENED</b><span>Thursday 26 Nov 2026</span></div>
    <svg viewBox="44 0 290 136" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="136" fill="#cfe3f1"/>
    <path d="${LAND}" fill="#efe6d2" stroke="#9c8f74" stroke-width=".4"/>${dots}${pins}</svg>
    <div class="mapkey"><span class="k1">1</span> pinned stories 1–${LEADS.length + CARDS.length} · <span class="k2"></span> stories ${LEADS.length + CARDS.length + 1}–${total}</div></div>`;
}

const card = (s, n) => `
  <div class="card">
    <div class="pic">${art(s.art)}<div class="n">${n}</div><div class="tag ${s.tag}">${s.tag}</div></div>
    <div class="txt"><div class="place">${s.place}</div><h2>${s.head}</h2><p>${s.body}</p><div class="src">${s.src}</div></div>
  </div>`;

const brief = ([place, line, tag], n) => `
  <div class="b"><span class="bn">${n}</span><span><em>${place}</em> ${line}${tag ? ` <span class="t ${tag}">${tag}</span>` : ''}</span></div>`;

document.getElementById('page').innerHTML = `
  <div class="strip"><span>THE WORLD IN ONE DAY</span><span>${total} STORIES · ${regions.length} REGIONS · EVERY ONE DATED ${DAY.weekday.toUpperCase()} ${DAY.date.toUpperCase()}</span></div>
  <div class="mast"><h1>${DAY.weekday} ${DAY.date}</h1></div>
  <div class="deck">${DAY.deck}</div>
  <div class="nums">${NUMBERS.map(([v, l]) => `<div class="num"><b>${v}</b><span>${l}</span></div>`).join('')}</div>
  <div class="utc"><span class="lab">${DAY.weekday.toUpperCase()} IN UTC</span>${TIMELINE.map(([t, e]) => `<span class="ev"><i>${t}</i>${e}</span>`).join('')}</div>
  <div class="regions">${regions.map((r) => `<span style="background:${REGION_COLOURS[REGION_ORDER.indexOf(r)]}">${r} ${counts[r]}</span>`).join('')}</div>
  <div class="leads">${LEADS.map((s, i) => card(s, i + 1)).join('')}${worldMap()}</div>
  <div class="grid">${CARDS.map((s, i) => card(s, i + 1 + LEADS.length)).join('')}</div>
  <div class="also"><h3><span>ALSO ON ${DAY.weekday.toUpperCase()} ${DAY.date.toUpperCase().replace(' 2026', '')} — STORIES ${LEADS.length + CARDS.length + 1}–${total}</span><span>every line first reported 26 Nov 2026</span></h3>
    ${BRIEFS.map((b, i) => brief(b, i + 1 + LEADS.length + CARDS.length)).join('')}</div>
  <div class="foot">
    <div class="check"><div class="lab">DATE<br>CHECK</div><div class="body"><b>Left out, happened other days:</b> ${LEFT_OUT}</div></div>
    <div class="legend"><b class="OFFICIAL">OFFICIAL</b> on the record · <b class="REPORTED">REPORTED</b> by wires · <b class="CLAIM">CLAIM</b> one side, unverified. From reports dated 26 Nov 2026 (UTC); drawings made in code.</div>
  </div>`;
document.body.dataset.ready = '1';
