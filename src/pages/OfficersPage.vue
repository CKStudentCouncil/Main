<template>
  <div class="container page">
    <PageTitle title="幹部名單">
      <template #actions>
        <label class="term-pick">
          <span class="sr-only">屆期</span>
          <select v-model="term" class="pill-select num">
            <option v-for="t in site.settings.terms" :key="t" :value="t">{{ termLabel(t) }}</option>
          </select>
        </label>
      </template>
    </PageTitle>

    <div v-if="loading" class="group">
      <div v-for="n in 5" :key="n" class="list-row"><div class="skeleton" style="height: 20px; width: 60%" /></div>
    </div>

    <div v-else-if="byUnit.length" class="roster">
      <section v-for="g in byUnit" :key="g.unit.key" class="roster-unit">
        <h2 class="group-header unit-head">
          <UnitTile :unit="g.unit.key" size="xs" />
          <router-link :to="{ name: 'unit', params: { unit: g.unit.key } }">{{ g.unit.name }}</router-link>
        </h2>
        <div class="group">
          <div v-for="o in g.people" :key="o.id" class="list-row person">
            <span class="position">{{ o.position }}</span>
            <span class="row-title">{{ o.name }}</span>
            <span v-if="o.detail" class="row-value t-subhead">{{ o.detail }}</span>
          </div>
        </div>
      </section>
    </div>

    <div v-else class="group">
      <EmptyState :icon="symRoundedBadge" title="尚未公告名單">{{ termLabel(term) }}的幹部名單還沒有公布</EmptyState>
    </div>

    <p class="legal t-footnote label-2">
      依<a :href="`${LAW_BASE}/ED001`" target="_blank" rel="noopener noreferrer">行政部門組織法第 9 條</a>，股長與執行任命後一日內上網公告
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { symRoundedBadge } from '@quasar/extras/material-symbols-rounded';
import EmptyState from 'components/EmptyState.vue';
import PageTitle from 'components/PageTitle.vue';
import UnitTile from 'components/UnitTile.vue';
import { LAW_BASE, TERM_PATTERN, UNITS, termLabel } from 'src/data/org';
import { listOfficers, loadSettings, site } from 'src/services/content';
import type { Officer } from 'src/types/models';

const route = useRoute();
const router = useRouter();
const queryTerm = typeof route.query.term === 'string' && TERM_PATTERN.test(route.query.term) ? route.query.term : '';
const term = ref(queryTerm || site.settings.currentTerm);
const people = ref<Officer[]>([]);
const loading = ref(true);

const byUnit = computed(() =>
  UNITS.map((unit) => ({ unit, people: people.value.filter((p) => p.unit === unit.key) })).filter((g) => g.people.length),
);

void loadSettings().then(() => {
  if (!queryTerm) term.value = site.settings.currentTerm;
});

watch(
  term,
  async (value) => {
    if (value !== site.settings.currentTerm) void router.replace({ query: { term: value } });
    else void router.replace({ query: {} });
    loading.value = true;
    people.value = await listOfficers(value).catch(() => []);
    loading.value = false;
  },
  { immediate: true },
);
</script>

<style scoped lang="scss" src="../css/pages/officers.scss"></style>
