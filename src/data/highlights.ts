// The year's flagship events, shown on the home page's 近期活動 board next to
// the events staff add in Firestore. Each one shows until its day is over.
// Update these each school year.
export interface Highlight {
  id: string;
  title: string;
  /** YYYY-MM-DD, Taiwan time. */
  date: string;
  location: string;
  /** Where to read more; external sites open in a new tab. */
  url: string;
}

export const HIGHLIGHTS: Highlight[] = [
  // Date and place as tickets.cksc.tw gives them.
  {
    id: 'party-2026',
    title: 'CK PARTY NIGHT 2026 · COSMOS',
    date: '2026-12-13',
    location: '建中明道樓後停車場',
    url: 'https://tickets.cksc.tw/',
  },
  // 社團聯展: add once this year's date is set.
  // {
  //   id: 'club-expo-2027',
  //   title: '社團聯展',
  //   date: 'YYYY-MM-DD',
  //   location: '',
  //   url: '',
  // },
];
