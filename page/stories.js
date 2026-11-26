// Thursday 26 November 2026: every story on the page, each one first reported on that day, with
// its place, field, region, map position [longitude, latitude], how sure the record is (OFFICIAL on
// the record, REPORTED by wires or outlets, CLAIM from one side) and its sources. page.js lays these
// out and counts regions and fields; nothing else holds text.

export const DAY = {
  weekday: 'Thursday',
  date: '26 November 2026',
  // Fixed-date markers a reader can check against the calendar.
  anchors: ['Thanksgiving Day in the US, the 4th Thursday', 'Constitution Day in India', '18 years since the 26/11 Mumbai attacks'],
};

export const NUMBERS = [
  ['20%', 'US tariff allies reject'],
  ['1m', 'Gazans Israel may move'],
  ['12,000+', 'Ebola cases, DR Congo'],
  ['3.25%', 'Bank of Korea rate'],
  ['77,000', 'UK net migration'],
  ['100k t', 'grain on ships hit at Odesa'],
];

// First-reported times (UTC), from the wires' own timestamps.
export const TIMELINE = [
  ['00:51', 'Bank of Korea hikes'],
  ['07:16', 'Allies reject US tariffs'],
  ['07:41', 'Ebola passes 12,000'],
  ['10:51', 'Odesa grain ships hit'],
  ['11:06', 'Iran: tankers hit mines'],
];

export const LEADS = [
  {
    art: 'parade', place: 'NEW YORK', field: 'Weather', region: 'North America', at: [-74.0, 40.7], tag: 'OFFICIAL',
    head: 'Storm postpones Macy\'s Thanksgiving parade',
    body: 'A first in its history, as wind and rain lash the US East Coast.',
    src: 'BBC · DW',
  },
  {
    art: 'tariffs', place: 'CHINA · EU · BRAZIL', field: 'Trade', region: 'Global', at: [-50.0, -12.0], tag: 'OFFICIAL',
    head: 'China, EU and Brazil reject new US tariffs',
    body: 'Levies of up to 20% on 14 partners called "unacceptable".',
    src: 'AFP · BBC · Al Jazeera',
  },
  {
    art: 'grainship', place: 'ODESA, UKRAINE', field: 'War', region: 'Europe', at: [30.73, 46.48], tag: 'CLAIM',
    head: 'Russia hits two grain ships off Odesa',
    body: 'Carrying over 100,000 t of grain, Ukraine\'s PM says.',
    src: 'Reuters',
  },
];

export const CARDS = [
  { art: 'nukes', place: 'PYONGYANG', field: 'Security', region: 'East Asia', at: [125.75, 39.03], tag: 'OFFICIAL', head: 'Kim orders wider tactical nuclear deployment', body: 'He vows a bigger nuclear arsenal.', src: 'KCNA · Yonhap' },
  { art: 'gaza', place: 'GAZA', field: 'Conflict', region: 'Middle East', at: [34.45, 31.5], tag: 'OFFICIAL', head: 'Israel threatens to move 1m Gazans', body: 'Unless Hamas disarms; 9 killed in strikes.', src: 'Reuters · AFP' },
  { art: 'tanker', place: 'STRAIT OF HORMUZ', field: 'Shipping', region: 'Middle East', at: [56.25, 26.2], tag: 'CLAIM', head: 'Iran says 2 tankers hit sea mines', body: 'The Guards say both burned off Khasab.', src: 'Reuters' },
  { art: 'eu', place: 'BRUSSELS', field: 'Politics', region: 'Europe', at: [4.35, 50.85], tag: 'REPORTED', head: 'EU summit split over €45bn Ukraine loan', body: 'Leaders also fight over the budget.', src: 'DW · France 24' },
  { art: 'bank', place: 'SEOUL', field: 'Economy', region: 'East Asia', at: [129.0, 35.5], tag: 'OFFICIAL', head: 'Bank of Korea hikes rate to 3.25%', body: 'AI-chip boom lifts growth outlook.', src: 'Yonhap' },
  { art: 'depot', place: 'BANGKOK', field: 'Disaster', region: 'Southeast Asia', at: [100.5, 13.75], tag: 'OFFICIAL', head: 'Oil depot blast injures 7 in Bangkok', body: 'Four critical; nearby areas evacuated.', src: 'BBC · AFP' },
  { art: 'virus', place: 'EASTERN DR CONGO', field: 'Health', region: 'Africa', at: [29.2, -1.68], tag: 'OFFICIAL', head: 'DR Congo Ebola cases pass 12,000', body: 'Fighting disrupts the response.', src: 'Al Jazeera · NPR' },
  { art: 'syringe', place: 'SOUTHERN AFRICA', field: 'Science', region: 'Africa', at: [28.3, -15.4], tag: 'REPORTED', head: 'Twice-a-year HIV prevention jab reaches Africa', body: 'Cheaper lenacapavir rollout begins.', src: 'BBC' },
  { art: 'bars', place: 'BAGHDAD', field: 'Justice', region: 'Middle East', at: [44.36, 33.31], tag: 'OFFICIAL', head: 'Iraq jails 8 French IS members for life', body: 'Two more get 15 years.', src: 'AFP' },
  { art: 'passport', place: 'LONDON', field: 'Migration', region: 'Europe', at: [-0.13, 51.5], tag: 'OFFICIAL', head: 'UK net migration falls to 77,000', body: 'Lowest since 1997, outside Covid.', src: 'ONS · BBC' },
  { art: 'mine', place: 'WEST JAVA', field: 'Disaster', region: 'Southeast Asia', at: [107.6, -6.9], tag: 'OFFICIAL', head: '13 dead as flood swamps gold mine', body: 'Heavy rain floods an illegal pit.', src: 'NYT · Al Jazeera' },
  { art: 'envoy', place: 'BRASÍLIA', field: 'Diplomacy', region: 'Latin America', at: [-47.9, -15.8], tag: 'REPORTED', head: 'Brazil pulls its envoy from Argentina', body: 'Milei left off Lula\'s inauguration list.', src: 'UOL · MercoPress' },
];

// Stories 16 onward: place, one line, tag where it is not on the record, region, field, map position.
export const BRIEFS = [
  ['Kathmandu', 'Nepal moves to declare 4,000 flood missing dead', '', 'South Asia', 'Disaster', [85.32, 27.7]],
  ['Kabul', 'Aid cuts curb Afghan women\'s health care and school', 'REPORTED', 'South Asia', 'Aid', [69.2, 34.55]],
  ['Frankfurt', 'Spain\'s Hernández de Cos set to lead the ECB', 'REPORTED', 'Europe', 'Finance', [8.68, 50.11]],
  ['Warsaw', 'Poland to set up a no-fly zone on the Ukraine border', '', 'Europe', 'Security', [21.0, 52.23]],
  ['Cologne', 'Two Iraqis held over an alleged synagogue bomb plot', '', 'Europe', 'Crime', [6.96, 50.94]],
  ['Zurich', 'FIFA says personal data was stolen in a cyberattack', '', 'Europe', 'Sport', [8.54, 47.37]],
  ['Washington', 'Judge blocks the FCC\'s early review of ABC\'s licences', '', 'North America', 'Media', [-77.0, 38.9]],
  ['Bogotá', 'Colombia drops its bid to join the BRICS bank', 'REPORTED', 'Latin America', 'Diplomacy', [-74.07, 4.71]],
  ['Pacific', '3.3 tonnes of meth seized on a "mothership" tanker', '', 'Oceania', 'Crime', [160.0, -20.0]],
  ['Melbourne', 'Sinner out of the 2027 Australian Open after surgery', '', 'Oceania', 'Sport', [144.96, -37.81]],
];

// Big stories of other days, left out on purpose.
export const LEFT_OUT = 'Wed 25 Nov: Cairo fuel-truck fire kills 31 · Karachi building collapse · US unveils the tariffs (reactions above are Thursday\'s) · FCC clears SpaceX\'s million satellites · Tue 24 Nov: Egypt–Sudan rebuilding pact';
