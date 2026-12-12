// Prose, history and links carried over from the old Google Sites page at
// cksc.tw (pages 首頁, 行政部門 and its sub-pages, 班代大會; as of 2026-12-12).
// The structure itself lives in org.ts; this file is what the old site told
// visitors about it. Names of current officers stay in Firestore (officers).
import type { UnitKey } from 'src/types/models';

export interface ExternalLink {
  label: string;
  url: string;
}

/** A unit's own description, in the council's words, one string per paragraph. */
export const UNIT_ABOUT: Record<UnitKey, string[]> = {
  // The old site's 行政部門 page, which also listed the chairs.
  chair: [
    '行政部門即一般所言狹義的「班聯會」，由正副主席領導，主掌整體運作並受班代大會監督，下轄七股（學權股、活動股、總務股、服務股、資訊股、公關股、文宣股）、行政秘書及選舉委員會。',
    '行政部門作為學生與學校間的橋梁，代表學生與校方溝通，並爭取與維護學生權利。除此之外，行政部門每年也固定舉辦許多活動，如舞會、社團聯展等等，豐富建中學生的高中生活。',
  ],
  rights: [
    '建中一向以自由的學風聞名，而本股之執掌，即為代表學生向校方溝通，促進學生自治，維護學生權益。',
    '除此之外，本股亦舉辦如名人講座等各種學術性活動，促進學生對自身權利的了解。',
  ],
  activity: [
    '參加活動股舉辦的大小活動，往往是建中學生接觸班聯最常見的途徑。活動股舉辦的活動包含由建中各大社團共同演出的社團聯展，或是不定期的電競競賽、歌唱大賽、體育競賽等等。',
    '活動股在這些活動中扮演著規劃、籌備，以及活動當天處理各項事宜的角色，是個很重視領導、分析、溝通與合作能力的部門。',
  ],
  general: [
    '會費乃班聯會得以運作的核心之一，而本股即負責在預算編列期間將此筆金額編入預算書，並於預算執行期末將各項預算執行結果編列成決算。',
    '另外，本會會辦亦由總務股管理。',
  ],
  service: [
    '服務股的主要職責為處理特約商店的規劃及統籌、製作與銷售校慶紀念品等相關事宜，及籌辦電影欣賞節。',
    '另外，協助本校打理各項服務性活動（如衛生紙補給站等）也屬於本股所管轄的業務。',
  ],
  publicity: [
    '文宣係指文書及美宣。文宣股負責班聯會之刊物編輯、美術設計及發行，如《建社望友》、《建中人》等刊物皆由文宣股操刀。',
    '文宣股也主責本會各項文宣品、貼文之設計與製作，另外也提供本會在美術設計方面之諮詢。',
  ],
  pr: [
    '公關股負責維持與友校（北一、中山、成功、景美等）的良好關係，並協助他校校慶紀念品預購單在本校的發放與耶誕傳情等事務。',
  ],
  it: [
    '資訊股的設立，旨在確保本會之法律與公文系統、議事系統能得到妥善維運，同時也保證本會有能力設計並開發所需之數位服務。',
    '當前業務包含上述網站的維運工作、供各部門使用的網站服務之開發等；另外也負責開發與維護面向學生的社團資訊網站、社團管理網站。',
  ],
  secretary: [
    '行政秘書於 112 年由秘書股改制而成，在班聯會中扮演協助者的角色，協助主席統籌各股、推動政策的實施，並協調各股間的糾紛。',
    '另外，儲備幹部的招聘、面試、培訓等亦屬行政秘書的重要職務。',
  ],
  election: [
    '選委會主責統籌與辦理各項選舉（主要為本會正副主席選舉與學生代表選舉）、罷免以及公投，亦曾辦理修憲案公投。細項之業務又包含審核候選人資格、製作選舉公報、舉辦政見發表與政見辯論會。',
    '選委會仿中選會之形式，委員由主席提名產生。',
  ],
  assembly: [
    '班代大會作為本校班聯會之立法機關，由各班選出之班級代表組成，代表建中學生之民意，如同各國之國會，負責監督行政部門施政，審核各部門預算、制定並修正班聯會各項法律條文，以及行使人事同意權，審核並批准班聯會各部門幹部人事案。',
    '班代大會下轄選舉監督委員會及紀律委員會等各委員會。',
  ],
  judiciary: [
    '司法部門，亦即評議委員會，負責統一解釋本會憲章與法律、裁判各部門行使職權時之衝突，並召開行政法庭與憲章法庭，審理違反本會法律與憲章之案件，守護建中班聯會之法治體系，維護學生權益。',
  ],
};

/** Links beyond Instagram (which comes from site settings). */
export const UNIT_LINKS: Partial<Record<UnitKey, ExternalLink[]>> = {
  assembly: [
    { label: 'Facebook 粉絲專頁', url: 'https://www.facebook.com/%E5%BB%BA%E4%B8%AD%E7%8F%AD%E8%81%AF%E6%9C%83%E7%AB%8B%E6%B3%95%E9%83%A8%E9%96%80%E7%8F%AD%E4%BB%A3%E5%A4%A7%E6%9C%83-296993321019463' },
    { label: 'YouTube 頻道', url: 'https://www.youtube.com/@ckscrep' },
    { label: '議事系統', url: 'https://parliament.cksc.tw/' },
    { label: '法規系統', url: 'https://law.cksc.tw/' },
    { label: '公文系統', url: 'https://law.cksc.tw/document' },
  ],
  judiciary: [{ label: '評議委員會網站', url: 'https://ckjudiciarycommitee.wordpress.com/' }],
};

export interface PastLeaders {
  /** "80-2" */
  term: string;
  /** Position and name pairs, in order. */
  people: { position: string; name: string; note?: string }[];
}

// Acting dates are 民國 dates, as the old site wrote them.
export const PAST_LEADERS: Partial<Record<UnitKey, PastLeaders[]>> = {
  chair: [
    {
      term: '80-2',
      people: [
        { position: '主席', name: '林哲均' },
        { position: '副主席', name: '鄭詠齊' },
        { position: '代理主席', name: '孫逢邦', note: '115/2/23–115/4/2' },
      ],
    },
    { term: '80-1', people: [{ position: '主席', name: '孫逢邦' }, { position: '副主席', name: '呂柏宜' }] },
    { term: '79-2', people: [{ position: '主席', name: '高睿愷' }, { position: '副主席', name: '趙穎廷' }] },
    { term: '79-1', people: [{ position: '主席', name: '楊家賢' }, { position: '副主席', name: '林豐平' }] },
    { term: '78-2', people: [{ position: '主席', name: '于水衡' }, { position: '副主席', name: '林豐平' }] },
    { term: '78-1', people: [{ position: '主席', name: '于水衡' }, { position: '副主席', name: '江晏' }] },
  ],
  assembly: [
    { term: '81-1', people: [{ position: '議長', name: '卓敬一' }, { position: '副議長', name: '李炫志' }] },
    {
      term: '80-2',
      people: [
        { position: '議長', name: '孫逢邦' },
        { position: '副議長', name: '謝元睿' },
        { position: '代理議長', name: '謝元睿', note: '115/2/23–115/4/2' },
      ],
    },
    { term: '80-1', people: [{ position: '議長', name: '謝楷祥' }, { position: '副議長', name: '顏于喆' }] },
    {
      term: '79-2',
      people: [
        { position: '議長', name: '李沐恩' },
        { position: '副議長', name: '孫逢邦' },
        { position: '代理議長', name: '孫逢邦', note: '114/6/2 起' },
      ],
    },
    { term: '79-1', people: [{ position: '議長', name: '施秉和' }, { position: '副議長', name: '李沐恩' }] },
    {
      term: '78-2',
      people: [
        { position: '議長', name: '翁光栩' },
        { position: '副議長', name: '林宸睿' },
        { position: '代理議長', name: '詹閎威', note: '113/5/30 起' },
      ],
    },
    { term: '78-1', people: [{ position: '議長', name: '翁光栩' }, { position: '副議長', name: '涂凱喆' }] },
    { term: '77-2', people: [{ position: '議長', name: '吳昕紘' }, { position: '副議長', name: '戈彥翔' }] },
    { term: '77-1', people: [{ position: '議長', name: '吳昕紘' }, { position: '副議長', name: '吳宥辰' }] },
  ],
};

/** 班聯會大事記, oldest first. */
export const TIMELINE: { year: string; text: string }[] = [
  { year: '1961', text: '由班長會議演變而來' },
  { year: '1966–1970', text: '組織架構逐漸明確，班長互選產生正副主席，並設有學藝、風紀、康樂、衛生、總務五股' },
  { year: '1971', text: '向美日使館呈交〈為釣魚臺列嶼主權問題抗議書〉' },
  { year: '1972', text: '《建中人》創刊' },
  { year: '1973', text: '第一次主席普選' },
  { year: '1978', text: '班代大會逐漸成形' },
  { year: '1980', text: '舉辦第一次社團聯展' },
  { year: '1982', text: '《建社望友》首次發行' },
  { year: '1987', text: '開各校高中辦理舞會之先河，首次舉辦高中舞會；解除髮禁' },
  { year: '1990', text: '和校方協商參與「野百合學運」' },
  { year: '1995', text: '舉辦教育改革座談會，北市教育局及各高中皆有參與' },
  { year: '2005', text: '南亞海嘯全校募捐活動' },
  { year: '2014', text: '班聯會憲章公投複決通過' },
  { year: '2016', text: '成功減少朝會為一週一次' },
  { year: '2022', text: '百名學生連署公開信支持十八歲公民權' },
  { year: '2023', text: '參加全臺九校總統立委選舉高中生聯合模擬投票' },
];
