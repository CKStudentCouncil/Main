// 會史 (/history): the council's history is one PDF, public/cksc-history.pdf.
// To publish a new edition, replace that file and update the edition, the
// page count and each chapter's first page below.

export interface HistoryChapter {
  /** The chapter's numeral in the PDF; front and back matter have none. */
  numeral?: string;
  title: string;
  /** Section titles, as in the PDF. */
  sections?: string[];
  /** First page in the PDF, counted from 1. */
  page: number;
}

export const HISTORY_FILE = 'cksc-history.pdf';
/** The edition, as printed on the cover. */
export const HISTORY_EDITION = '2026 年 12 月';
export const HISTORY_PAGES = 46;

export const HISTORY_CHAPTERS: HistoryChapter[] = [
  { title: '凡例', page: 3 },
  { numeral: '壹', title: '大事年表', page: 4 },
  { numeral: '貳', title: '組織與法制沿革', sections: ['早期章程', '「兩份章程」問題與規章委員會', '三部憲法並存', '制定憲章'], page: 6 },
  { numeral: '參', title: '正副主席', sections: ['選舉制度的演變', '歷屆正副主席'], page: 9 },
  {
    numeral: '肆',
    title: '行政部門',
    sections: ['組織與職掌', '成員的產生', '運作課題', '建中舞會', '資訊股與數位系統', '歷屆行政內閣名冊'],
    page: 14,
  },
  {
    numeral: '伍',
    title: '班代大會',
    sections: ['章程時期的組織與職責', '運作課題', '《建中人》的歸屬', '憲章時期的發展', '歷屆議長'],
    page: 25,
  },
  { numeral: '陸', title: '評議委員會', sections: ['成立與職權', '法庭組織', '重要案件', '歷屆評議委員'], page: 29 },
  { numeral: '柒', title: '選舉委員會', sections: ['沿革', '歷屆選舉委員', '72 屆下選舉無效案'], page: 31 },
  { title: '附錄', sections: ['參考文獻', '舊法規重點', '組織章程', '組織章程增修條文', '組織基本法'], page: 34 },
];
