<template>
  <div class="container page">
    <PageTitle title="活動">
      <template #actions>
        <div class="segmented" role="group" aria-label="時間">
          <button type="button" :aria-pressed="when === 'upcoming'" @click="when = 'upcoming'">即將舉行</button>
          <button type="button" :aria-pressed="when === 'past'" @click="when = 'past'">已結束</button>
        </div>
      </template>
    </PageTitle>

    <div v-if="loading" class="group">
      <div v-for="n in 4" :key="n" class="list-row"><div class="skeleton" style="height: 56px; width: 100%" /></div>
    </div>

    <template v-else-if="months.length">
      <template v-for="m in months" :key="m.label">
        <h2 class="group-header month">{{ m.label }}</h2>
        <div class="group">
          <EventRow v-for="item in m.items" :key="item.id" :item="item" expandable />
        </div>
      </template>
    </template>

    <div v-else class="group">
      <EmptyState :icon="symRoundedEventBusy" :title="when === 'upcoming' ? '目前沒有即將舉行的活動' : '還沒有過去的活動'">
        <template v-if="failed">無法載入活動，請稍後再試</template>
      </EmptyState>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { symRoundedEventBusy } from '@quasar/extras/material-symbols-rounded';
import EmptyState from 'components/EmptyState.vue';
import EventRow from 'components/EventRow.vue';
import PageTitle from 'components/PageTitle.vue';
import { listEvents } from 'src/services/content';
import { formatMonth } from 'src/utils/format';
import type { CouncilEvent } from 'src/types/models';

const route = useRoute();
const router = useRouter();
const when = ref<'upcoming' | 'past'>(route.query.when === 'past' ? 'past' : 'upcoming');
const items = ref<CouncilEvent[]>([]);
const loading = ref(true);
const failed = ref(false);

const months = computed(() => {
  const groups: { label: string; items: CouncilEvent[] }[] = [];
  for (const item of items.value) {
    const label = formatMonth(item.startAt);
    const last = groups[groups.length - 1];
    if (last && last.label === label) last.items.push(item);
    else groups.push({ label, items: [item] });
  }
  return groups;
});

watch(
  when,
  async (value) => {
    void router.replace({ query: value === 'past' ? { when: 'past' } : {} });
    loading.value = true;
    failed.value = false;
    try {
      items.value = await listEvents(value);
    } catch {
      items.value = [];
      failed.value = true;
    } finally {
      loading.value = false;
    }
  },
  { immediate: true },
);
</script>

<style scoped lang="scss">
.month {
  margin-top: 28px;
  font-weight: 600;

  &:first-of-type {
    margin-top: 0;
  }
}
</style>
