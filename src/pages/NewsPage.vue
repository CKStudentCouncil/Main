<template>
  <div class="container page">
    <PageTitle title="公告" />

    <UnitFilter v-model="unit" class="filter" />

    <div class="group">
      <template v-if="loading && !items.length">
        <div v-for="n in 6" :key="n" class="list-row has-tile">
          <span class="skeleton" style="width: 30px; height: 30px; border-radius: 7px" />
          <div class="row-body">
            <div class="skeleton" style="height: 17px; width: 75%" />
            <div class="skeleton" style="height: 13px; width: 35%; margin-top: 8px" />
          </div>
        </div>
      </template>
      <AnnouncementRow v-for="item in items" :key="item.id" :item="item" show-cover />
      <EmptyState v-if="!loading && !items.length && !failed" :icon="symRoundedCampaign" title="沒有公告">
        {{ unit ? `${unitOf(unit)?.short}目前沒有公告` : '目前還沒有任何公告' }}
      </EmptyState>
      <EmptyState v-if="failed" :icon="symRoundedCloudOff" title="無法載入公告">請檢查網路連線後重新整理</EmptyState>
    </div>

    <div v-if="cursor" class="more">
      <button class="btn btn--gray" type="button" :disabled="loading" @click="load(true)">
        {{ loading ? '載入中…' : '載入更多' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { symRoundedCampaign, symRoundedCloudOff } from '@quasar/extras/material-symbols-rounded';
import type { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore';
import AnnouncementRow from 'components/AnnouncementRow.vue';
import EmptyState from 'components/EmptyState.vue';
import PageTitle from 'components/PageTitle.vue';
import UnitFilter from 'components/UnitFilter.vue';
import { unitOf } from 'src/data/org';
import { listAnnouncements } from 'src/services/content';
import type { Announcement, UnitKey } from 'src/types/models';

const route = useRoute();
const router = useRouter();
const unit = ref<UnitKey | null>(unitOf(route.query.unit as string)?.key ?? null);
const items = ref<Announcement[]>([]);
const cursor = ref<QueryDocumentSnapshot<DocumentData> | null>(null);
const loading = ref(false);
const failed = ref(false);

async function load(more = false) {
  loading.value = true;
  failed.value = false;
  try {
    const page = await listAnnouncements({ unit: unit.value, after: more ? cursor.value : null });
    items.value = more ? [...items.value, ...page.items] : page.items;
    cursor.value = page.cursor;
  } catch {
    failed.value = true;
    if (!more) items.value = [];
  } finally {
    loading.value = false;
  }
}

watch(
  unit,
  (value) => {
    void router.replace({ query: value ? { unit: value } : {} });
    items.value = [];
    void load();
  },
  { immediate: true },
);
</script>

<style scoped lang="scss">
.filter {
  margin-bottom: 16px;
}

.more {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}
</style>
