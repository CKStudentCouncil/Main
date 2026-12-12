// Every publication linked from the old Google Site's 刊物專區 (cksc.tw/刊物專區 and
// its subpages 建中人-舊, 建中人電子報 and 特刊). Dates come from each PDF's creation
// date, except 建中人 issue 20, whose PDF was re-exported later: its cover says June 2018.
// The old site linked 80-1 第001刊 to the same file as the 79-2 issue and
// 80-1 第003刊 to the 002 file, so neither is listed here until its own PDF turns up.
// Imported from the admin 刊物 page; entries already on the site (same url) are skipped.
// Known gaps (no file anywhere on the old site): 建中人 issues 1-19, 電子報 第 002 刊,
// 建中人 80-1 第 003 刊, 建社望友 before 114, 建北聯合新生特刊 112.
import type { UnitKey } from '../types/models';

export interface ArchiveDocument {
  title: string;
  term: string;
  /** YYYY-MM-DD, local time. */
  date: string;
  url: string;
  unit: UnitKey;
}

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;

export const PUBLICATION_ARCHIVE: ArchiveDocument[] = [
  // Printed newspaper, written mostly by student contributors.
  { title: '《建中人》第 20 期', term: '72-2', date: '2018-06-01', url: drive('12mLCI5x50ceHQX7s68GFT11FgPrIyAeh') },
  { title: '《建中人》第 21 期', term: '73-1', date: '2018-11-08', url: drive('1h2if2JdKo7UvBV8k0QLW-543e9zFdOkO') },
  { title: '《建中人》第 22 期', term: '73-1', date: '2019-01-08', url: drive('1QSVDLNdOAI_MzfyHxCo5sit86-kpK9OP') },
  { title: '《建中人》第 23 期', term: '73-2', date: '2019-07-17', url: drive('1ULW9IvZmdbs7UgeR0mGt7RnPZHcR0_AQ') },
  { title: '《建中人》第 24 期', term: '74-1', date: '2019-12-08', url: drive('14qwVHgZRHI2omhQHZCesFQnudGXuo_wr') },
  { title: '《建中人》第 25 期', term: '75-1', date: '2021-01-31', url: drive('1nvltWfkZJC3_5afmZkL5n1jtl-SL-oDu') },
  { title: '《建中人》第 26 期', term: '75-2', date: '2021-05-31', url: drive('17KC28AHwxG8pAEZtL2VSnKrRxxhYzVV8') },
  { title: '《建中人》2021 新生特刊', term: '76-1', date: '2021-08-06', url: drive('1_baRUzxHpqqVsaLIsPrgL8lOpzq9Jwhw') },
  { title: '《建中人》第 27 期', term: '77-1', date: '2023-01-07', url: drive('1rLfGin5QU6Nx1yDbnDcUmfv4o1--enwo') },
  // E-paper from 77-2 on.
  { title: '《建中人電子報》第 001 刊', term: '77-2', date: '2023-05-03', url: drive('149Nt-8QW1hQTuQMCIunb6dASQ-jnSQgg') },
  { title: '《建中人電子報》第 003 刊', term: '78-2', date: '2024-03-01', url: drive('149_Zep3UPwnMM1O55XW7eh0-p4SoF-Ns') },
  { title: '《建中人電子報》第 004 刊：社', term: '79-1', date: '2024-10-05', url: drive('14AaKSzO2depY49qmuV6sPIAJsHN_JDtD') },
  { title: '《建中人電子報》第 005 刊：舞', term: '79-1', date: '2024-11-27', url: drive('1UBCaFAWdejGxniln4GPAlYyk2XnqvKNR') },
  { title: '《建中人電子報》第 006 刊：終', term: '79-1', date: '2025-01-21', url: drive('1Hvkcy1LkYMiyU8g7S79vHQK1tGD2ds8k') },
  // Print and electronic together from 79-2 on, with numbering restarted.
  { title: '《建中人》第 001 刊', term: '79-2', date: '2025-06-19', url: drive('1lNIAgMIdY-077knYPWIX9e_W5QgYsFTG') },
  { title: '《建中人》第 002 刊', term: '80-1', date: '2025-12-28', url: drive('1sNl8fHAioJlrOMFGk2KkyzoB7y-Ht-i-') },
  // Other publications.
  { title: '《建北聯合新生特刊》113 學年度', term: '79-1', date: '2024-08-23', url: drive('1-LwB8z1ObtELHq4pYnGe2m8fuPzsToiF') },
  { title: '《建中班聯特刊》113 學年度學測特刊', term: '79-1', date: '2024-11-13', url: drive('1xAiG8aDYbcxlAoPBpDTsVEAzVRR6BQOD') },
  { title: '《建社望友》114 學年度', term: '80-1', date: '2025-07-20', url: drive('1XTfWapbrfQOhl_AmzD1YWZZV5faDtVmY') },
].map((d) => ({ ...d, unit: 'publicity' as const }));
