// Lays out the one-day front page from stories.js: masthead with the date and the day's calendar
// markers, a day-in-numbers strip, the UTC timeline, region chips counted from the stories, three
// illustrated leads beside a world map that pins every story, twelve illustrated cards, the briefs,
// and the date check that names what was left out for belonging to other days. Text stays large so
// every story still reads when the page is shown about 300 pixels across.
import { DAY, NUMBERS, TIMELINE, LEADS, CARDS, BRIEFS, LEFT_OUT } from './stories.js';
import { art } from './art.js';
import { LAND } from './landpath.js';

const REGION_ORDER = ['Europe', 'Middle East', 'East Asia', 'Southeast Asia', 'South Asia', 'Africa', 'North America', 'Latin America', 'Oceania', 'Global'];
const REGION_COLOURS = ['#1f3f7a', '#b71c1c', '#6a1b9a', '#00796b', '#827717', '#e65100', '#283593', '#ad1457', '#00838f', '#455a64'];
const STORIES = [...LEADS, ...CARDS];
const total = STORIES.length + BRIEFS.length;

const counts = Object.fromEntries(REGION_ORDER.map((r) => [r, 0]));
for (const s of STORIES) counts[s.region] += 1;
for (const b of BRIEFS) counts[b[3]] += 1;
const regions = REGION_ORDER.filter((r) => counts[r] > 0);
const fields = new Set([...STORIES.map((s) => s.field), ...BRIEFS.map((b) => b[4])]);

// Map: equirectangular, longitude -170..190, latitude 78..-58 (tools/make_map.py).
const mx = (lon) => (lon < -170 ? lon + 360 : lon) + 170;
const my = (lat) => 78 - lat;

function worldMap() {
  const dots = BRIEFS.map((b) => `<circle cx="${mx(b[5][0])}" cy="${my(b[5][1])}" r="3.4" fill="#b71c1c" stroke="#fff" stroke-width=".8"/>`).join('');
  const pins = STORIES.map((s, i) => {
    const x = mx(s.at[0]), y = my(s.at[1]);
    return `<circle cx="${x}" cy="${y}" r="8" fill="#10213a" stroke="#fff" stroke-width="1.2"/><text x="${x}" y="${y + 3.3}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff" font-family="Liberation Sans">${i + 1}</text>`;
  }).join('');
  return `<div class="card map"><div class="maphead">WHERE IT HAPPENED</div>
    <svg viewBox="70 6 250 112" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><rect x="0" width="360" height="136" fill="#cfe3f1"/>
    <path d="${LAND}" fill="#efe6d2" stroke="#9c8f74" stroke-width=".5"/>${dots}${pins}</svg>
    <div class="mapkey"><span class="k1">1</span> stories 1–${STORIES.length} <span class="k2"></span> stories ${STORIES.length + 1}–${total}</div></div>`;
}

const meta = (s) => `<div class="meta"><span class="src">${s.src}</span><span class="tag ${s.tag}">${s.tag}</span></div>`;

const card = (s, n) => `
  <div class="card">
    <div class="pic">${art(s.art)}<div class="n">${n}</div></div>
    <div class="txt"><div class="place">${s.place} · ${s.field.toUpperCase()}</div><h2>${s.head}</h2><p>${s.body}</p></div>
    ${meta(s)}
  </div>`;

const brief = ([place, line, tag], n) => `
  <div class="b"><span class="bn">${n}</span><span><em>${place}</em> ${line}${tag ? ` <span class="tag ${tag}">${tag}</span>` : ''}</span></div>`;

document.getElementById('page').innerHTML = `
  <div class="strip"><span>THE WORLD IN ONE DAY</span><span>${total} STORIES · ${regions.length} REGIONS · ${fields.size} FIELDS · ALL FROM ${DAY.weekday.toUpperCase()} ${DAY.date.toUpperCase()}</span></div>
  <div class="mast"><h1>${DAY.weekday} ${DAY.date}</h1></div>
  <div class="anchors">${DAY.anchors.join(' · ')}</div>
  <div class="nums">${NUMBERS.map(([v, l]) => `<div class="num"><b>${v}</b><span>${l}</span></div>`).join('')}</div>
  <div class="utc"><span class="lab">${DAY.weekday.toUpperCase()} IN UTC</span>${TIMELINE.map(([t, e]) => `<span class="ev"><i>${t}</i>${e}</span>`).join('')}</div>
  <div class="regions">${regions.map((r) => `<span style="background:${REGION_COLOURS[REGION_ORDER.indexOf(r)]}">${r} ${counts[r]}</span>`).join('')}</div>
  <div class="leads">${LEADS.map((s, i) => card(s, i + 1)).join('')}${worldMap()}</div>
  <div class="grid">${CARDS.map((s, i) => card(s, i + 1 + LEADS.length)).join('')}</div>
  <div class="also"><h3>ALSO ON ${DAY.weekday.toUpperCase()} — STORIES ${STORIES.length + 1}–${total}</h3>
    ${BRIEFS.map((b, i) => brief(b, i + 1 + STORIES.length)).join('')}</div>
  <div class="foot">
    <div class="check"><div class="lab">DATE<br>CHECK</div><div class="body"><b>Left out, happened other days:</b> ${LEFT_OUT}</div></div>
    <div class="legend"><span class="tag OFFICIAL">OFFICIAL</span> on the record <span class="tag REPORTED">REPORTED</span> by wires <span class="tag CLAIM">CLAIM</span> one side's word. Drawings made in code.</div>
  </div>`;
document.body.dataset.ready = '1';
