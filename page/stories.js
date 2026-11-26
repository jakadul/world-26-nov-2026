// Thursday 26 November 2026: every story on the page, each one first reported on that day (UTC),
// with its place, region, how sure the record is (OFFICIAL on the record, REPORTED by wires or
// outlets, CLAIM from one side) and its sources. page.js lays these out; nothing else holds text.

export const DAY = {
  weekday: 'Thursday',
  date: '26 November 2026',
  deck: 'Kim urges wider tactical nukes · China, EU and Brazil reject new US tariffs · EU summit fights over €45bn Ukraine loan',
};

export const NUMBERS = [
  ['3.25%', 'Bank of Korea rate, hiked'],
  ['12,000+', 'DR Congo Ebola cases'],
  ['20%', 'top new US tariff rejected'],
  ['11,000', 'Poundland jobs at risk'],
  ['3.3 t', 'meth on Pacific "mothership"'],
  ['8', 'French IS members jailed for life'],
];

// First-reported times (UTC) on the day, from the wires' own timestamps.
export const TIMELINE = [
  ['00:51', 'Bank of Korea hikes'],
  ['01:43', 'Yoon acquittal upheld'],
  ['06:28', 'Iraq jails 8 French'],
  ['07:16', 'Allies slam US tariffs'],
  ['07:41', 'Ebola tops 12,000'],
  ['08:27', 'Bangkok depot blast'],
];

export const LEADS = [
  {
    art: 'nukes', place: 'PYONGYANG · SECURITY', region: 'East Asia', tag: 'OFFICIAL',
    head: 'Kim calls for wider deployment of tactical nukes',
    body: 'Touring nuclear-material sites, he said any move to deny the North\'s nuclear status would be "an open declaration of war".',
    src: 'KCNA · Yonhap · Al Jazeera',
  },
  {
    art: 'tariffs', place: 'BEIJING · BRUSSELS · BRASÍLIA · TRADE', region: 'Global', tag: 'OFFICIAL',
    head: 'China, EU and Brazil reject new US tariffs',
    body: 'Levies of up to 20% after a US "overcapacity" probe are called "unacceptable"; Brazil says it will not yield to threats.',
    src: 'AFP · BBC · Al Jazeera',
  },
  {
    art: 'eu', place: 'BRUSSELS · POLITICS', region: 'Europe', tag: 'REPORTED',
    head: 'EU summit clashes over €45bn Ukraine loan',
    body: 'The 27 leaders also wrestle over the 2028-34 budget; Trump and NATO\'s Rutte urge Moscow not to widen the war.',
    src: 'DW · France 24 · Reuters',
  },
];

export const CARDS = [
  { art: 'bank', place: 'SEOUL · ECONOMY', region: 'East Asia', tag: 'OFFICIAL', head: 'Bank of Korea raises rate to 3.25%', body: 'AI-chip boom lifts 2027 growth forecast to 4.1%; two members dissent.', src: 'Yonhap · CNBC' },
  { art: 'depot', place: 'BANGKOK · DISASTER', region: 'Southeast Asia', tag: 'REPORTED', head: 'Oil depot blast sends fireball over Bangkok', body: 'Thick black smoke; people living nearby told to evacuate.', src: 'AFP · France 24' },
  { art: 'virus', place: 'EASTERN DR CONGO · HEALTH', region: 'Africa', tag: 'OFFICIAL', head: 'DR Congo Ebola cases pass 12,000', body: 'Its worst outbreak; fighting in the east disrupts the response.', src: 'Al Jazeera · Reuters' },
  { art: 'gavel', place: 'NAIROBI · LAW', region: 'Africa', tag: 'OFFICIAL', head: 'Kenyan court faults US-backed Ebola site', body: 'Building the quarantine base breached the constitution, judge rules.', src: 'Reuters' },
  { art: 'gaza', place: 'GAZA · CONFLICT', region: 'Middle East', tag: 'REPORTED', head: 'Israeli strikes kill 9 in Gaza', body: 'A Hamas-run deputy minister among dead; third night of raids despite truce.', src: 'Reuters · Gaza officials' },
  { art: 'bars', place: 'BAGHDAD · JUSTICE', region: 'Middle East', tag: 'OFFICIAL', head: 'Iraq jails 8 French nationals for life', body: 'Convicted of joining Islamic State; two more get 15 years.', src: 'AFP' },
  { art: 'laser', place: 'UKRAINE · WAR', region: 'Europe', tag: 'CLAIM', head: 'Ukraine says laser downed a jet drone', body: 'A first: its "Blysk" system hit a Russian Geran drone, Kyiv says.', src: 'Reuters · Ukraine' },
  { art: 'mine', place: 'INDONESIA · DISASTER', region: 'Southeast Asia', tag: 'OFFICIAL', head: '13 dead as flood swamps gold mine', body: 'Illegal pit; rescuers search for 13 still trapped.', src: 'Al Jazeera · AFP' },
  { art: 'shop', place: 'LONDON · BUSINESS', region: 'Europe', tag: 'OFFICIAL', head: 'Poundland collapses; 11,000 jobs at risk', body: 'The discount chain goes into administration with no buyer.', src: 'BBC' },
  { art: 'court', place: 'SEOUL · LAW', region: 'East Asia', tag: 'OFFICIAL', head: 'Top court upholds Yoon perjury acquittal', body: 'Supreme Court confirms the ex-president\'s acquittal.', src: 'Yonhap' },
];

// Stories 14 onward: place, one line, and a tag only where it is not on the record.
export const BRIEFS = [
  ['Brasília', 'Brazil pulls its ambassador from Argentina, snubs Milei', 'REPORTED'],
  ['Bogotá', 'Colombia drops its bid to join the BRICS bank in a shift toward the US', 'REPORTED'],
  ['San Juan', 'Puerto Rico\'s Supreme Court cancels a major power contract', ''],
  ['New York', 'Storm keeps Macy\'s 100th Thanksgiving parade off the streets, a first', ''],
  ['Jerusalem', 'Anti-Netanyahu bloc vows a new government this week', 'CLAIM'],
  ['Gaza', 'Meningitis cases surge as water and sewage systems collapse', 'REPORTED'],
  ['Abuja', 'Appeal court convicts Omokore in $823m oil fraud case', ''],
  ['Kabul', 'Aid cuts curb Afghan women\'s access to health care, schooling and food', 'REPORTED'],
  ['New Delhi', 'India urges the US to settle its tariff concerns in trade talks', ''],
  ['Ibiza', 'Diesel tanker sinks; one crew member dead, Spain starts pollution plan', ''],
  ['Oslo', 'Norse Atlantic halts all flights and warns of possible bankruptcy', ''],
  ['London', 'UK-EU treaty text out today with a 10-year termination clause', 'REPORTED'],
  ['Europe', 'Europe\'s largest satellite factory opens, built to take on Starlink', 'REPORTED'],
  ['Markets', 'Global stocks rally, shrugging off US tariffs and AI jitters', 'REPORTED'],
  ['New York', 'S&P warns it may cut Nvidia\'s credit rating over governance risk', ''],
  ['Singapore', 'Nvidia halts server shipments to four Southeast Asian countries', 'REPORTED'],
  ['Cupertino', 'Apple pulls the MiniMax AI chatbot over child-safety concerns', 'REPORTED'],
  ['Kuala Lumpur', 'Malaysia sues Google over "harmful" online content', ''],
  ['Seoul', 'Court strikes down the ban on foreigners\' political activity', ''],
  ['Seoul', 'South Korea and Russia talk after warplanes near its air-defence zone', ''],
  ['Hong Kong', 'Mourners mark one year since the Tai Po fire that killed 168', ''],
  ['Pacific', '3.3 tonnes of meth seized on an unflagged tanker "mothership"', ''],
  ['Melbourne', 'Sinner out of the 2027 Australian Open after knee surgery', ''],
  ['London', 'Duran Duran guitarist Andy Taylor dies aged 65', ''],
];

export const REGIONS = [
  ['Europe', 8], ['East Asia', 6], ['Middle East', 4], ['Southeast Asia', 4], ['Africa', 3],
  ['South Asia', 2], ['North America', 3], ['Latin America', 3], ['Oceania', 2], ['Global', 2],
];

// Big stories of other days, left out on purpose.
export const LEFT_OUT = 'Wed 25 Nov: Cairo fuel-truck fire kills 31 · US unveils the tariffs (reactions above are Thursday\'s) · Trump–Rutte talks in Florida · FCC clears SpaceX\'s million satellites · FedEx jet overshoots Miami runway (Wed night) · Tue 24 Nov: Egypt–Sudan rebuilding pact';
