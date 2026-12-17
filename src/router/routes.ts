import type { RouteRecordRaw } from 'vue-router';
import type { Role } from 'src/types/models';

declare module 'vue-router' {
  interface RouteMeta {
    title?: string;
    /** Search and link-preview description (src/data/seo.ts has the default). */
    description?: string;
    /** Requires a staff account at or above this role. */
    role?: Role;
    /** Active bottom-tab / nav key for public pages. */
    tab?: 'home' | 'news' | 'events' | 'org' | 'finance' | 'publications' | 'about';
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('pages/HomePage.vue'), meta: { tab: 'home' } },
      // Announcements are not used for now; old links land on the home page.
      // { path: 'news', name: 'news', component: () => import('pages/NewsPage.vue'), meta: { title: '公告', tab: 'news' } },
      // {
      //   path: 'news/:id',
      //   name: 'news-detail',
      //   component: () => import('pages/NewsDetailPage.vue'),
      //   meta: { title: '公告', tab: 'news' },
      // },
      { path: 'news/:id?', redirect: { name: 'home' } },
      {
        path: 'events',
        name: 'events',
        component: () => import('pages/EventsPage.vue'),
        meta: {
          title: '活動',
          tab: 'events',
          description: '建中班聯會即將舉行與已結束的活動，依月份排列：舞會、社團聯展、講座與各項競賽。',
        },
      },
      {
        path: 'org',
        name: 'org',
        component: () => import('pages/OrgPage.vue'),
        meta: {
          title: '組織',
          tab: 'org',
          description: '全體建中學生都是班聯會的會員。班聯會由行政部門、班代大會與評議委員會三個部門分工運作，這裡介紹每個單位與其法源。',
        },
      },
      { path: 'org/:unit', name: 'unit', component: () => import('pages/UnitPage.vue'), meta: { tab: 'org' } },
      {
        path: 'officers',
        name: 'officers',
        component: () => import('pages/OfficersPage.vue'),
        meta: {
          title: '幹部名單',
          tab: 'org',
          description: '建中班聯會各屆幹部名單：行政部門各股、行政秘書、選舉委員會、班代大會與評議委員會，依行政部門組織法第 9 條公開。',
        },
      },
      {
        path: 'history',
        name: 'history',
        component: () => import('pages/HistoryPage.vue'),
        meta: {
          title: '會史',
          tab: 'org',
          description: '建中班聯會會史：1966 年至今的大事年表、組織與法制沿革、歷屆正副主席、行政部門、班代大會、評議委員會與選舉委員會，可閱讀全文 PDF。',
        },
      },
      {
        path: 'finance',
        name: 'finance',
        component: () => import('pages/DocumentsPage.vue'),
        props: { shelf: 'finance' },
        meta: {
          title: '預決算',
          tab: 'finance',
          description: '建中班聯會依法公開的預算書與決算書，可依屆期篩選。',
        },
      },
      {
        path: 'publications',
        name: 'publications',
        component: () => import('pages/DocumentsPage.vue'),
        props: { shelf: 'publications' },
        meta: {
          title: '刊物',
          tab: 'publications',
          description: '建中班聯會出版的刊物，例如帶新生認識每一個社團的《建社望友》，可依屆期篩選。',
        },
      },
      // Old combined page; keep shared links working.
      { path: 'documents', redirect: { name: 'finance' } },
      {
        path: 'about',
        name: 'about',
        component: () => import('pages/AboutPage.vue'),
        meta: {
          title: '關於',
          tab: 'about',
          description: '關於建中班聯會會網：由班聯會維運的官方網站，以及聯絡信箱與開發團隊。',
        },
      },
      {
        path: 'complaint',
        name: 'complaint',
        component: () => import('pages/ComplaintPage.vue'),
        meta: {
          title: '申訴窗口',
          description: '建中學生向班聯會提出申訴的窗口，可以匿名送出，只有班聯會幹部看得到，送出後可在同一裝置查看回覆。',
        },
      },
      { path: ':catchAll(.*)*', name: 'not-found', component: () => import('pages/NotFoundPage.vue'), meta: { title: '找不到頁面' } },
    ],
  },
  {
    path: '/admin/login',
    name: 'admin-login',
    component: () => import('pages/admin/AdminLoginPage.vue'),
    meta: { title: '幹部登入' },
  },
  {
    path: '/admin',
    component: () => import('layouts/AdminLayout.vue'),
    meta: { role: 'admin' },
    children: [
      { path: '', name: 'admin', component: () => import('pages/admin/AdminHomePage.vue'), meta: { title: '總覽' } },
      // Announcements are not used for now.
      // {
      //   path: 'announcements',
      //   name: 'admin-announcements',
      //   component: () => import('pages/admin/AdminAnnouncementsPage.vue'),
      //   meta: { title: '公告' },
      // },
      // {
      //   path: 'announcements/:id',
      //   name: 'admin-announcement',
      //   component: () => import('pages/admin/AdminAnnouncementEditPage.vue'),
      //   meta: { title: '編輯公告' },
      // },
      { path: 'events', name: 'admin-events', component: () => import('pages/admin/AdminEventsPage.vue'), meta: { title: '活動' } },
      {
        path: 'finance',
        name: 'admin-finance',
        component: () => import('pages/admin/AdminDocumentsPage.vue'),
        props: { shelf: 'finance' },
        meta: { title: '預決算' },
      },
      {
        path: 'publications',
        name: 'admin-publications',
        component: () => import('pages/admin/AdminDocumentsPage.vue'),
        props: { shelf: 'publications' },
        meta: { title: '刊物' },
      },
      { path: 'documents', redirect: { name: 'admin-finance' } },
      {
        path: 'officers',
        name: 'admin-officers',
        component: () => import('pages/admin/AdminOfficersPage.vue'),
        meta: { title: '幹部名單' },
      },
      {
        path: 'complaints',
        name: 'admin-complaints',
        component: () => import('pages/admin/AdminComplaintsPage.vue'),
        meta: { title: '申訴' },
      },
      {
        path: 'accounts',
        name: 'admin-accounts',
        component: () => import('pages/admin/AdminAccountsPage.vue'),
        meta: { title: '帳號', role: 'super_admin' },
      },
      {
        path: 'settings',
        name: 'admin-settings',
        component: () => import('pages/admin/AdminSettingsPage.vue'),
        meta: { title: '網站設定', role: 'super_admin' },
      },
    ],
  },
];

export default routes;
