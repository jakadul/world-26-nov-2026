// Thursday 26 November 2026: every story on the page, each one first reported on that day (UTC),
// with its place, region, map position [longitude, latitude], how sure the record is (OFFICIAL on
// the record, REPORTED by wires or outlets, CLAIM from one side) and its sources. page.js lays
// these out and counts the regions; nothing else holds text.

export const DAY = {
  weekday: 'Thursday',
  date: '26 November 2026',
  deck: 'Kim urges wider tactical nukes · China, EU and Brazil reject new US tariffs · EU summit fights over €45bn Ukraine loan',
};

export const NUMBERS = [
  ['3.25%', 'Bank of Korea rate, hiked'],
  ['12,000+', 'DR Congo Ebola cases'],
  ['20%', 'top new US tariff rejected'],
  ['77,000', 'UK net migration, a 28-year low'],
  ['2', 'grain ships hit at Odesa'],
  ['8', 'French IS members jailed for life'],
];

// First-reported times (UTC) on the day, from the wires' own timestamps.
export const TIMELINE = [
  ['00:51', 'Bank of Korea hikes'],
  ['07:16', 'Allies slam US tariffs'],
  ['08:27', 'Bangkok depot blast'],
  ['10:51', 'Odesa grain ships hit'],
  ['11:06', 'Iran: tankers hit mines'],
];

export const LEADS = [
  {
    art: 'nukes', place: 'PYONGYANG · SECURITY', region: 'East Asia', at: [124.0, 42.0], tag: 'OFFICIAL',
    head: 'Kim calls for wider deployment of tactical nukes',
    body: 'Touring nuclear-material sites, he said any move to deny the North\'s nuclear status would be "an open declaration of war".',
    src: 'KCNA · Yonhap · Al Jazeera',
  },
  {
    art: 'tariffs', place: 'BEIJING · BRUSSELS · BRASÍLIA · TRADE', region: 'Global', at: [-50.0, -12.0], tag: 'OFFICIAL',
    head: 'China, EU and Brazil reject new US tariffs',
    body: 'Levies of up to 20% on 14 partners after a US "overcapacity" probe are called "unacceptable"; Brazil says it will not yield.',
    src: 'AFP · BBC · Al Jazeera',
  },
];

export const CARDS = [
  { art: 'eu', place: 'BRUSSELS · POLITICS', region: 'Europe', at: [4.35, 50.85], tag: 'REPORTED', head: 'EU summit clashes over €45bn Ukraine loan', body: 'The 27 also wrestle over the 2028-34 budget.', src: 'DW · France 24' },
  { art: 'bank', place: 'SEOUL · ECONOMY', region: 'East Asia', at: [131.0, 34.0], tag: 'OFFICIAL', head: 'Bank of Korea raises rate to 3.25%', body: 'AI-chip boom lifts its 2027 growth forecast to 4.1%.', src: 'Yonhap · CNBC' },
  { art: 'depot', place: 'BANGKOK · DISASTER', region: 'Southeast Asia', at: [100.5, 13.75], tag: 'OFFICIAL', head: 'Oil depot blast injures 7 in Bangkok', body: 'Four critical; residents told to leave the area.', src: 'BBC · AFP' },
  { art: 'virus', place: 'EASTERN DR CONGO · HEALTH', region: 'Africa', at: [29.2, -1.68], tag: 'OFFICIAL', head: 'DR Congo Ebola cases pass 12,000', body: 'Fighting in the east disrupts the response.', src: 'Al Jazeera · Reuters' },
  { art: 'gaza', place: 'GAZA · CONFLICT', region: 'Middle East', at: [34.45, 31.5], tag: 'REPORTED', head: 'Israeli strikes kill 9 in Gaza', body: 'A Hamas-run deputy minister among them, despite the truce.', src: 'Reuters · BBC' },
  { art: 'bars', place: 'BAGHDAD · JUSTICE', region: 'Middle East', at: [44.36, 33.31], tag: 'OFFICIAL', head: 'Iraq jails 8 French nationals for life', body: 'For joining Islamic State; two more get 15 years.', src: 'AFP' },
  { art: 'tanker', place: 'STRAIT OF HORMUZ · SHIPPING', region: 'Middle East', at: [56.25, 26.2], tag: 'CLAIM', head: 'Iran says 2 tankers hit sea mines', body: 'Revolutionary Guards say they burned off Oman\'s Khasab.', src: 'Reuters · IRGC' },
  { art: 'laser', place: 'UKRAINE · WAR', region: 'Europe', at: [30.5, 50.45], tag: 'CLAIM', head: 'Ukraine says laser downed a jet drone', body: 'A first: its "Blysk" system hit a Russian Geran.', src: 'Reuters · Ukraine' },
  { art: 'mine', place: 'WEST JAVA · DISASTER', region: 'Southeast Asia', at: [107.6, -6.9], tag: 'OFFICIAL', head: '13 dead as flood swamps gold mine', body: 'Illegal pit hit by heavy rain; others still missing.', src: 'Al Jazeera · AFP' },
  { art: 'flood', place: 'KATHMANDU · DISASTER', region: 'South Asia', at: [85.32, 27.7], tag: 'OFFICIAL', head: 'Nepal moves to declare 4,000 flood missing dead', body: 'Legal process begins three months after summer floods.', src: 'SCMP · AFP' },
];

// Stories 13 onward: place, one line, tag where it is not on the record, region, map position.
export const BRIEFS = [
  ['Odesa', 'Russia hits two ships carrying 100,000 t of grain, Kyiv says', 'CLAIM', 'Europe', [30.73, 46.48]],
  ['Warsaw', 'Poland asks NATO to shoot down Russian missiles over Ukraine', '', 'Europe', [21.0, 52.23]],
  ['London', 'UK net migration falls to 77,000, lowest since 1997 outside Covid', '', 'Europe', [-0.13, 51.5]],
  ['London', 'Poundland collapses into administration; 11,000 jobs at risk', '', 'Europe', [-0.13, 51.5]],
  ['Heidelberg / Cologne', 'Two arrested over a suspected synagogue attack plot', '', 'Europe', [7.5, 50.2]],
  ['Bucharest', 'Hard-right leader George Simion charged with inciting violence', '', 'Europe', [26.1, 44.43]],
  ['Belgrade', 'Serbia sets its presidential election for 27 December', '', 'Europe', [20.46, 44.8]],
  ['Ibiza', 'Diesel tanker sinks; one crew member dead, pollution plan begins', '', 'Europe', [1.43, 38.9]],
  ['London', 'Duran Duran guitarist Andy Taylor dies aged 65', '', 'Europe', [-0.13, 51.5]],
  ['Nairobi', 'Court: US-backed Ebola quarantine site breached the constitution', '', 'Africa', [36.82, -1.29]],
  ['Edo, Nigeria', 'Gunmen open fire at Peter Obi\'s rally', 'REPORTED', 'Africa', [5.62, 6.34]],
  ['Abuja', 'Appeal court jails Omokore 7 years in $823m oil fraud', '', 'Africa', [7.49, 9.06]],
  ['Africa', 'Cheaper twice-a-year HIV prevention jab reaches Africa', 'REPORTED', 'Africa', [28.3, -15.4]],
  ['Myanmar', 'Refuses to comply with parts of the ICJ genocide ruling', '', 'Southeast Asia', [96.1, 19.75]],
  ['Singapore', 'Nvidia halts server shipments to four Southeast Asian states', 'REPORTED', 'Southeast Asia', [103.8, 1.35]],
  ['Kabul', 'Aid cuts curb Afghan women\'s health care and schooling', 'REPORTED', 'South Asia', [69.2, 34.55]],
  ['Seoul', 'Supreme Court upholds ex-President Yoon\'s perjury acquittal', '', 'East Asia', [126.98, 37.57]],
  ['Hong Kong', 'Mourners mark one year since the Tai Po fire that killed 168', '', 'East Asia', [114.17, 22.3]],
  ['Brasília', 'Brazil pulls its ambassador from Argentina, snubs Milei', 'REPORTED', 'Latin America', [-47.9, -15.8]],
  ['Bogotá', 'Colombia drops its bid to join the BRICS bank', 'REPORTED', 'Latin America', [-74.07, 4.71]],
  ['New York', 'Storm keeps Macy\'s 100th Thanksgiving parade off the streets', '', 'North America', [-74.0, 40.7]],
  ['New York', 'S&P warns it may cut Nvidia\'s credit rating over governance', '', 'North America', [-74.0, 40.7]],
  ['Pacific', '3.3 tonnes of meth seized on an unflagged "mothership"', '', 'Oceania', [160.0, -20.0]],
  ['Melbourne', 'Sinner out of the 2027 Australian Open after knee surgery', '', 'Oceania', [144.96, -37.81]],
];

// Big stories of other days, left out on purpose.
export const LEFT_OUT = 'Wed 25 Nov: Cairo fuel-truck fire kills 31 · Karachi building collapse · US unveils the tariffs (the reactions above are Thursday\'s) · Trump–Rutte talks in Florida · FCC clears SpaceX\'s million satellites · FedEx jet overshoots Miami runway · Tue 24 Nov: Egypt–Sudan rebuilding pact';
