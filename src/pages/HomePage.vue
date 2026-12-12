<template>
  <div class="home">
    <!-- 紅樓 under the transparent header, the council's name at its foot. -->
    <section class="hero" aria-labelledby="hero-title">
      <img
        class="hero-photo"
        :src="heroLarge"
        :srcset="`${heroSmall} 860w, ${heroLarge} 1226w`"
        sizes="100vw"
        alt="雨後的紅樓，地上映著它的倒影"
        fetchpriority="high"
      />
      <div class="container hero-copy">
        <h1 id="hero-title" class="hero-title">建中班聯會</h1>
        <p class="hero-lead">{{ site.settings.lead }}</p>
        <p class="hero-meta">
          <span class="capsule num">{{ termLabel(site.settings.currentTerm) }}</span>
          <router-link class="hero-link" :to="{ name: 'org' }">認識班聯會<q-icon :name="symRoundedArrowForward" /></router-link>
        </p>
      </div>
    </section>
    <p class="container hero-credit">雨後的紅樓 · 攝影 謝元睿</p>

    <!-- Who the council is: since 1961 on the left, then what it does,
         one paper slip per job, each pinned by the executive magnet. -->
    <section class="container intro" aria-labelledby="intro-title">
      <div class="section-head">
        <h2 id="intro-title" class="t-title2">關於本會</h2>
        <router-link :to="{ name: 'org' }">認識班聯會<q-icon :name="symRoundedArrowForward" /></router-link>
      </div>
      <div class="intro-top">
        <p class="intro-since">
          <span class="intro-year num">1961</span>
          <span class="intro-since-text">由班長會議演變而來</span>
        </p>
        <p class="intro-lead">
          建中班聯會是全體建中學生的自治組織。行政部門作為學生與學校之間的橋梁，代表學生與校方溝通，爭取與維護學生權利；班代大會代表學生民意監督施政，評議委員會守護本會的法治。
        </p>
      </div>
      <ul class="slips">
        <li v-for="(w, i) in WORK" :key="w.title" :style="{ '--tilt': TILTS[i % TILTS.length] }">
          <router-link class="work" :to="w.to">
            <span class="magnet magnet--executive work-magnet" aria-hidden="true" />
            <span class="work-title">{{ w.title }}</span>
            <span class="work-text">{{ w.text }}</span>
            <span class="work-foot">{{ w.by }}</span>
          </router-link>
        </li>
      </ul>
    </section>

    <!-- Announcements are not used for now; the introduction above took their place.
    Latest notices, held up on paper.
    <section class="container notices" aria-labelledby="news-title">
      <div class="section-head">
        <h2 id="news-title" class="t-title2">最新公告</h2>
        <router-link :to="{ name: 'news' }">全部公告<q-icon :name="symRoundedArrowForward" /></router-link>
      </div>
      <ol class="slips">
        <template v-if="news === null">
          <li v-for="n in 4" :key="n" class="slip-skeleton" aria-hidden="true">
            <div class="skeleton" style="height: 13px; width: 40%" />
            <div class="skeleton" style="height: 18px; width: 90%; margin-top: 14px" />
            <div class="skeleton" style="height: 18px; width: 70%; margin-top: 8px" />
          </li>
        </template>
        <li v-for="(item, i) in news ?? []" :key="item.id" :style="{ '--tilt': TILTS[i % TILTS.length] }">
          <NoticeSlip :item="item" />
        </li>
      </ol>
      <EmptyState v-if="news && !news.length" :icon="symRoundedCampaign" title="還沒有公告" />
    </section>
    -->

    <!-- The board: what is coming up, with today's date down the right edge
         and the days to the next event beside it. -->
    <section class="board agenda" aria-labelledby="events-title">
      <img class="board-ghost agenda-ghost" :src="lines" alt="" loading="lazy" />
      <div class="container agenda-inner">
        <div class="section-head agenda-head">
          <h2 id="events-title" class="t-title2 agenda-title">近期活動</h2>
          <router-link :to="{ name: 'events' }">全部活動<q-icon :name="symRoundedArrowForward" /></router-link>
        </div>

        <aside class="today" aria-label="今天與倒數">
          <p class="today-date">
            <span>{{ today.date }}</span>
            <span class="today-weekday">{{ today.weekday }}</span>
          </p>
          <div v-if="next && days !== null" class="countdown">
            <p class="countdown-what">{{ next.title }}</p>
            <p v-if="days === 0" class="countdown-n countdown-today"><span class="chalk-ring">今天</span></p>
            <p v-else class="countdown-n">
              <span class="countdown-unit">還有</span><span class="num">{{ days }}</span><span class="countdown-unit">天</span>
            </p>
          </div>
        </aside>

        <div class="agenda-list">
          <ul v-if="items && items.length" class="chalk-events">
            <li v-for="e in items" :key="e.id">
              <component
                :is="e.href ? 'a' : 'router-link'"
                class="chalk-event"
                v-bind="e.href ? { href: e.href, target: '_blank', rel: 'noopener noreferrer' } : { to: { name: 'events' } }"
              >
                <span class="ce-date num" aria-hidden="true">
                  <span class="ce-month">{{ e.at.getMonth() + 1 }}月</span>
                  <span class="ce-day">{{ e.at.getDate() }}</span>
                </span>
                <span class="ce-body">
                  <span class="sr-only">{{ formatFullDate(e.at) }}</span>
                  <span class="ce-title">{{ e.title }}</span>
                  <span class="ce-meta">
                    <span v-if="e.branch" class="magnet ce-magnet" :class="`magnet--${e.branch}`" aria-hidden="true" />
                    {{ e.meta }}
                  </span>
                </span>
              </component>
            </li>
          </ul>
          <div v-else-if="items" class="chalk-empty">
            <p>目前沒有即將舉行的活動</p>
            <router-link :to="{ name: 'events', query: { when: 'past' } }">看看過去的活動<q-icon :name="symRoundedArrowForward" /></router-link>
          </div>
          <div v-else class="chalk-loading" aria-hidden="true" />
        </div>
      </div>
    </section>

    <section class="container section" aria-labelledby="branches-title">
      <div class="section-head">
        <h2 id="branches-title" class="t-title1">三權分立</h2>
        <router-link :to="{ name: 'officers' }">幹部名單<q-icon :name="symRoundedArrowForward" /></router-link>
      </div>
      <BranchMap />
    </section>

    <section class="container section" aria-labelledby="links-title">
      <h2 id="links-title" class="t-title1 links-title">常用</h2>
      <div class="index">
        <p id="index-site" class="index-label">本站</p>
        <nav class="index-col" aria-labelledby="index-site">
          <router-link v-for="l in LINKS" :key="l.name" class="index-row" :to="l.to">
            <span class="index-name">{{ l.name }}</span>
            <span class="index-sub num">{{ l.sub }}</span>
            <q-icon class="index-arrow" :name="symRoundedArrowForward" />
          </router-link>
        </nav>
        <p id="index-systems" class="index-label">班聯會的其他系統</p>
        <ul class="index-col" aria-labelledby="index-systems">
          <li v-for="s in SYSTEMS" :key="s.url">
            <a class="index-row" :href="s.url" target="_blank" rel="noopener noreferrer">
              <span class="index-name">{{ s.name }}</span>
              <span class="index-sub">{{ s.host }}<template v-if="s.seasonal"> · 限期開放</template></span>
              <q-icon class="index-arrow" :name="symRoundedArrowOutward" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { symRoundedArrowForward, symRoundedArrowOutward } from '@quasar/extras/material-symbols-rounded';
import BranchMap from 'components/BranchMap.vue';
// Announcements are not used for now.
// import EmptyState from 'components/EmptyState.vue';
// import NoticeSlip from 'components/NoticeSlip.vue';
import { HIGHLIGHTS } from 'src/data/highlights';
import { SYSTEMS, termLabel, unitOf } from 'src/data/org';
import { listEvents, site } from 'src/services/content';
import { boardDate, daysUntil, formatFullDate, formatWeekday, toDate } from 'src/utils/format';
import type { BranchKey, CouncilEvent } from 'src/types/models';
import heroLarge from 'src/assets/photos/redhouse-rain.webp';
import heroSmall from 'src/assets/photos/redhouse-rain-860.webp';
import lines from 'src/assets/brand/redhouse-lines.webp';

// Paper never hangs perfectly straight.
const TILTS = ['-0.7deg', '0.6deg', '-0.3deg', '0.8deg'];

const LINKS = computed(() => [
  { name: '申訴窗口', sub: '可以匿名，只有幹部看得到', to: { name: 'complaint' } },
  { name: '預算與決算', sub: '依法公開的預算書、決算書', to: { name: 'finance' } },
  { name: '刊物', sub: '班聯會出版的刊物', to: { name: 'publications' } },
  { name: '幹部名單', sub: termLabel(site.settings.currentTerm), to: { name: 'officers' } },
]);

// What the council does, in the old cksc.tw's words, one slip each.
const WORK = [
  { title: '爭取學生權益', text: '代表學生與校方溝通，促進學生自治，也舉辦名人講座等學術活動。', by: '學權股', to: { name: 'unit', params: { unit: 'rights' } } },
  { title: '舉辦活動', text: '舞會、社團聯展，以及電競、歌唱、體育等各項競賽。', by: '活動股', to: { name: 'unit', params: { unit: 'activity' } } },
  { title: '出版刊物', text: '《建社望友》自 1982 年發行，帶新生認識每一個社團。', by: '文宣股', to: { name: 'publications' } },
  { title: '服務同學', text: '特約商店、校慶紀念品、電影欣賞節與衛生紙補給站。', by: '服務股', to: { name: 'unit', params: { unit: 'service' } } },
];

// const news = ref<Announcement[] | null>(null); // announcements are not used for now
const events = ref<CouncilEvent[] | null>(null);

interface BoardItem {
  id: string;
  title: string;
  at: Date;
  meta: string;
  branch: BranchKey | null;
  /** External page; rows without one open /events. */
  href: string;
}

// Staff events plus the year's highlights (src/data/highlights.ts) still to
// come, soonest first. null while events load.
const items = computed<BoardItem[] | null>(() => {
  if (!events.value) return null;
  const fromEvents = events.value.flatMap((e): BoardItem[] => {
    const at = toDate(e.startAt);
    if (!at) return [];
    const unit = unitOf(e.unit);
    const meta = [unit?.short, formatWeekday(at), e.location].filter(Boolean).join(' · ');
    return [{ id: e.id, title: e.title, at, meta, branch: unit?.branch ?? null, href: '' }];
  });
  const fromHighlights = HIGHLIGHTS.flatMap((h): BoardItem[] => {
    const at = new Date(`${h.date}T12:00:00+08:00`);
    if ((daysUntil(at) ?? -1) < 0) return [];
    const meta = [formatWeekday(at), h.location].filter(Boolean).join(' · ');
    return [{ id: h.id, title: h.title, at, meta, branch: 'executive', href: h.url }];
  });
  return [...fromHighlights, ...fromEvents].sort((a, b) => a.at.getTime() - b.at.getTime()).slice(0, 4);
});

const today = boardDate();
const next = computed(() => items.value?.[0] ?? null);
const days = computed(() => (next.value ? daysUntil(next.value.at) : null));

onMounted(() => {
  // Announcements are not used for now.
  // latestAnnouncements(4)
  //   .then((list) => (news.value = list))
  //   .catch(() => (news.value = []));
  listEvents('upcoming', 4)
    .then((list) => (events.value = list))
    .catch(() => (events.value = []));
});
</script>

<style scoped lang="scss" src="../css/pages/home.scss"></style>
