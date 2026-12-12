<template>
  <div v-if="unit" class="container page">
    <!-- A one-unit branch shares the unit's name, so name its power instead.
         The chair heads the whole council, not one branch. -->
    <PageTitle :title="unit.name" :back="{ to: { name: 'org' }, label: '組織' }">
      {{ branch ? (branch.units.length > 1 ? branch.name : branch.role) : COUNCIL_SHORT }}
    </PageTitle>

    <section v-if="about.length" class="about" aria-label="簡介">
      <p v-for="(para, i) in about" :key="i" :class="{ 'about-lead': i === 0 }">{{ para }}</p>
    </section>

    <div class="unit-grid">
      <section aria-labelledby="duties">
        <h2 id="duties" class="group-header">職掌</h2>
        <ul class="group duties">
          <li v-for="duty in unit.duties" :key="duty" class="list-row">
            <q-icon class="duty-dot" :name="symRoundedCheck" />
            <span class="row-title">{{ duty }}</span>
          </li>
        </ul>
        <p class="group-footer">
          依據 <a :href="unit.source.url" target="_blank" rel="noopener noreferrer">{{ unit.source.label }}</a>
        </p>
      </section>

      <section aria-labelledby="people">
        <h2 id="people" class="group-header">{{ termLabel(site.settings.currentTerm) }}</h2>
        <div class="group">
          <div v-if="officers === null" class="list-row"><div class="skeleton" style="height: 20px; width: 60%" /></div>
          <div v-for="o in officers ?? []" :key="o.id" class="list-row person">
            <span class="position">{{ o.position }}</span>
            <span class="row-title">{{ o.name }}</span>
            <span v-if="o.detail" class="row-value t-subhead">{{ o.detail }}</span>
          </div>
          <div v-if="officers && !officers.length" class="list-row">
            <span class="row-title label-2">尚未公告本屆名單</span>
          </div>
        </div>
        <p class="group-footer"><router-link :to="{ name: 'officers' }">完整幹部名單</router-link></p>

        <template v-if="handle">
          <h2 class="group-header gap">社群</h2>
          <div class="group">
            <a class="list-row" :href="`https://www.instagram.com/${handle}/`" target="_blank" rel="noopener noreferrer">
              <div class="row-body"><div class="row-title">Instagram</div></div>
              <span class="row-value">@{{ handle }}</span>
              <q-icon class="row-chevron" :name="symRoundedArrowOutward" />
            </a>
          </div>
        </template>

        <template v-if="links.length">
          <h2 class="group-header gap">相關連結</h2>
          <div class="group">
            <a v-for="l in links" :key="l.url" class="list-row" :href="l.url" target="_blank" rel="noopener noreferrer">
              <div class="row-body"><div class="row-title">{{ l.label }}</div></div>
              <q-icon class="row-chevron" :name="symRoundedArrowOutward" />
            </a>
          </div>
        </template>
      </section>
    </div>

    <!-- Past leaders as a ruled ledger: one line per term, newest first. -->
    <section v-if="past.length" class="section" aria-labelledby="past">
      <h2 id="past" class="group-header">歷屆{{ pastTitle }}</h2>
      <ol class="group ledger">
        <li v-for="p in past" :key="p.term" class="ledger-row">
          <span class="ledger-term num">{{ termLabel(p.term) }}</span>
          <span class="ledger-people">
            <span v-for="person in p.people" :key="person.position" class="ledger-person">
              <span class="position">{{ person.position }}</span>{{ person.name }}<span v-if="person.note" class="ledger-note">{{ person.note }}</span>
            </span>
          </span>
        </li>
      </ol>
    </section>

    <!-- Announcements are not used for now.
    <section class="section" aria-labelledby="unit-news">
      <div class="section-head">
        <h2 id="unit-news" class="t-title2">最新公告</h2>
        <router-link :to="{ name: 'news', query: { unit: unit.key } }">全部</router-link>
      </div>
      <div class="group">
        <AnnouncementRow v-for="item in news ?? []" :key="item.id" :item="item" />
        <div v-if="news && !news.length" class="list-row"><span class="row-title label-2">目前沒有公告</span></div>
        <div v-if="news === null" class="list-row"><div class="skeleton" style="height: 20px; width: 70%" /></div>
      </div>
    </section>
    -->
  </div>

  <div v-else class="container page">
    <PageTitle title="找不到這個單位" :back="{ to: { name: 'org' }, label: '組織' }" />
    <EmptyState :icon="symRoundedSearchOff" title="網址可能有誤"><router-link :to="{ name: 'org' }">回到組織</router-link></EmptyState>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import {
  symRoundedArrowOutward,
  symRoundedCheck,
  symRoundedSearchOff,
} from '@quasar/extras/material-symbols-rounded';
// import AnnouncementRow from 'components/AnnouncementRow.vue'; // announcements are not used for now
import EmptyState from 'components/EmptyState.vue';
import PageTitle from 'components/PageTitle.vue';
import { PAST_LEADERS, UNIT_ABOUT, UNIT_LINKS } from 'src/data/about';
import { BRANCHES, COUNCIL_SHORT, termLabel, unitOf } from 'src/data/org';
import { listOfficers, loadSettings, site } from 'src/services/content';
import type { Officer } from 'src/types/models';

const route = useRoute();
const unit = computed(() => unitOf(route.params.unit as string));
const branch = computed(() => BRANCHES.find((b) => unit.value && b.units.includes(unit.value.key)));
const handle = computed(() => (unit.value?.instagram ? site.settings.instagram[unit.value.instagram] : ''));
const about = computed(() => (unit.value ? UNIT_ABOUT[unit.value.key] : []));
const links = computed(() => (unit.value ? (UNIT_LINKS[unit.value.key] ?? []) : []));
const past = computed(() => (unit.value ? (PAST_LEADERS[unit.value.key] ?? []) : []));
// The chair page lists 主席 and 副主席, the assembly 議長 and 副議長.
const pastTitle = computed(() => (unit.value?.key === 'assembly' ? '議長與副議長' : '主席與副主席'));
const officers = ref<Officer[] | null>(null);
// const news = ref<Announcement[] | null>(null); // announcements are not used for now

watch(
  unit,
  async (u) => {
    if (!u) return;
    document.title = `${u.name}｜建中班聯會`;
    officers.value = null;
    // news.value = null;
    await loadSettings();
    listOfficers(site.settings.currentTerm, u.key)
      .then((list) => (officers.value = list))
      .catch(() => (officers.value = []));
    // Announcements are not used for now.
    // listAnnouncements({ unit: u.key, size: 5 })
    //   .then((page) => (news.value = page.items))
    //   .catch(() => (news.value = []));
  },
  { immediate: true },
);
</script>

<style scoped lang="scss" src="../css/pages/unit.scss"></style>
