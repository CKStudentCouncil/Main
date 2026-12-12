<template>
  <div>
    <PageTitle title="公告">
      <template #actions>
        <router-link class="btn btn--filled btn--small" :to="{ name: 'admin-announcement', params: { id: 'new' } }">
          <q-icon :name="symRoundedAdd" />新增
        </router-link>
      </template>
    </PageTitle>

    <div class="admin-toolbar">
      <div class="segmented" role="group" aria-label="狀態">
        <button v-for="s in FILTERS" :key="s.key" type="button" :aria-pressed="status === s.key" @click="status = s.key">
          {{ s.label }}
        </button>
      </div>
      <input v-model="search" class="admin-search" type="search" placeholder="搜尋標題" aria-label="搜尋標題" />
    </div>

    <div class="group">
      <div v-if="loading" class="list-row"><div class="skeleton" style="height: 20px; width: 60%" /></div>
      <router-link
        v-for="a in shown"
        :key="a.id"
        class="list-row has-tile"
        :to="{ name: 'admin-announcement', params: { id: a.id } }"
      >
        <UnitTile :unit="a.unit" />
        <div class="row-body">
          <div class="row-title">{{ a.title || '（未命名）' }}</div>
          <div class="row-sub admin-row-meta">
            <span class="badge" :class="a.status === 'published' ? 'badge--success' : ''">
              {{ a.status === 'published' ? '已發布' : '草稿' }}
            </span>
            <span v-if="a.pinned" class="badge badge--tint">置頂</span>
            <span v-if="a.sample" class="badge badge--warning">範例</span>
            <span class="num">{{ formatDate(a.publishedAt) }}</span>
          </div>
        </div>
        <q-icon class="row-chevron" :name="symRoundedChevronRight" />
      </router-link>
      <EmptyState v-if="!loading && !shown.length" :icon="symRoundedCampaign" title="沒有公告" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { symRoundedAdd, symRoundedCampaign, symRoundedChevronRight } from '@quasar/extras/material-symbols-rounded';
import EmptyState from 'components/EmptyState.vue';
import PageTitle from 'components/PageTitle.vue';
import UnitTile from 'components/UnitTile.vue';
import { listAll } from 'src/services/content';
import { toastError } from 'src/utils/dialogs';
import { formatDate } from 'src/utils/format';
import type { Announcement } from 'src/types/models';

const FILTERS = [
  { key: 'all', label: '全部' },
  { key: 'published', label: '已發布' },
  { key: 'draft', label: '草稿' },
] as const;
type Filter = (typeof FILTERS)[number]['key'];

const route = useRoute();
const router = useRouter();
const status = ref<Filter>(route.query.status === 'draft' || route.query.status === 'published' ? route.query.status : 'all');
const search = ref('');
const items = ref<Announcement[]>([]);
const loading = ref(true);

const shown = computed(() =>
  items.value.filter(
    (a) => (status.value === 'all' || a.status === status.value) && (!search.value || a.title.includes(search.value.trim())),
  ),
);

watch(status, (s) => void router.replace({ query: s === 'all' ? {} : { status: s } }));

onMounted(async () => {
  try {
    items.value = await listAll<Announcement>('announcements');
  } catch (e) {
    toastError(e);
  } finally {
    loading.value = false;
  }
});
</script>
