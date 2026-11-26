// Lays out the one-day front page from stories.js: masthead with the date, day-in-numbers strip,
// UTC timeline, region chips, three illustrated lead stories, ten illustrated cards, the numbered
// briefs, and the date check that names what was left out for belonging to other days.
import { DAY, NUMBERS, TIMELINE, LEADS, CARDS, BRIEFS, REGIONS, LEFT_OUT } from './stories.js';
import { art } from './art.js';

const REGION_COLOURS = ['#1f3f7a', '#6a1b9a', '#b71c1c', '#00796b', '#e65100', '#827717', '#283593', '#ad1457', '#00838f', '#455a64'];
const total = LEADS.length + CARDS.length + BRIEFS.length;

const card = (s, n) => `
  <div class="card">
    <div class="pic">${art(s.art)}<div class="n">${n}</div><div class="tag ${s.tag}">${s.tag}</div></div>
    <div class="txt"><div class="place">${s.place}</div><h2>${s.head}</h2><p>${s.body}</p><div class="src">${s.src}</div></div>
  </div>`;

const brief = ([place, line, tag], n) => `
  <div class="b"><span class="bn">${n}</span><span><em>${place}</em> ${line}${tag ? ` <span class="t ${tag}">${tag}</span>` : ''}</span></div>`;

document.getElementById('page').innerHTML = `
  <div class="strip"><span>THE WORLD IN ONE DAY</span><span>${total} STORIES · ${REGIONS.length} REGIONS · EVERY ONE DATED ${DAY.weekday.toUpperCase()} ${DAY.date.toUpperCase()}</span></div>
  <div class="mast"><h1>${DAY.weekday} ${DAY.date}</h1></div>
  <div class="deck">${DAY.deck}</div>
  <div class="nums">${NUMBERS.map(([v, l]) => `<div class="num"><b>${v}</b><span>${l}</span></div>`).join('')}</div>
  <div class="utc"><span class="lab">${DAY.weekday.toUpperCase()} IN UTC</span>${TIMELINE.map(([t, e]) => `<span class="ev"><i>${t}</i>${e}</span>`).join('')}</div>
  <div class="regions">${REGIONS.map(([r, c], i) => `<span style="background:${REGION_COLOURS[i]}">${r} ${c}</span>`).join('')}</div>
  <div class="leads">${LEADS.map((s, i) => card(s, i + 1)).join('')}</div>
  <div class="grid">${CARDS.map((s, i) => card(s, i + 1 + LEADS.length)).join('')}</div>
  <div class="also"><h3><span>ALSO ON ${DAY.weekday.toUpperCase()} ${DAY.date.toUpperCase().replace(' 2026', '')} — STORIES ${LEADS.length + CARDS.length + 1}–${total}</span><span>every line first reported 26 Nov 2026</span></h3>
    ${BRIEFS.map((b, i) => brief(b, i + 1 + LEADS.length + CARDS.length)).join('')}</div>
  <div class="foot">
    <div class="check"><div class="lab">DATE<br>CHECK</div><div class="body"><b>Left out, happened other days:</b> ${LEFT_OUT}</div></div>
    <div class="legend"><b class="OFFICIAL">OFFICIAL</b> on the record · <b class="REPORTED">REPORTED</b> by wires · <b class="CLAIM">CLAIM</b> one side, unverified. From reports dated 26 Nov 2026 (UTC); drawings made in code.</div>
  </div>`;
document.body.dataset.ready = '1';
