<template>
  <div class="container page">
    <PageTitle :title="item?.title ?? (loading ? '公告' : '找不到這則公告')" :back="{ to: { name: 'news' }, label: '公告' }">
      <template v-if="item" #meta>
        <p class="meta">
          <router-link class="issuer" :to="{ name: 'unit', params: { unit: item.unit } }">
            <UnitTile :unit="item.unit" />
            <span>{{ unit?.name }}</span>
          </router-link>
          <time class="num" :datetime="iso">{{ formatFullDate(item.publishedAt) }}</time>
          <span v-if="item.pinned" class="pinned">置頂</span>
        </p>
      </template>
    </PageTitle>

    <article v-if="item" class="article">

      <img v-if="item.coverUrl" class="cover" :src="item.coverUrl" alt="" />

      <RichText class="article-body" :body="item.body" />

      <footer class="article-foot">
        <button class="btn btn--gray btn--small" type="button" @click="share">
          <q-icon :name="symRoundedIosShare" />分享
        </button>
        <router-link :to="{ name: 'news', query: { unit: item.unit } }">更多{{ unit?.short }}公告</router-link>
      </footer>
    </article>

    <div v-else-if="loading" class="article" aria-busy="true">
      <div class="skeleton" style="height: 16px; width: 100%" />
      <div class="skeleton" style="height: 16px; width: 92%; margin-top: 12px" />
      <div class="skeleton" style="height: 16px; width: 70%; margin-top: 12px" />
    </div>

    <EmptyState v-else :icon="symRoundedSearchOff" title="它可能已被移除">
      <router-link :to="{ name: 'news' }">回到公告</router-link>
    </EmptyState>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useQuasar } from 'quasar';
import { symRoundedIosShare, symRoundedSearchOff } from '@quasar/extras/material-symbols-rounded';
import EmptyState from 'components/EmptyState.vue';
import PageTitle from 'components/PageTitle.vue';
import RichText from 'components/RichText.vue';
import UnitTile from 'components/UnitTile.vue';
import { unitOf } from 'src/data/org';
import { getAnnouncement } from 'src/services/content';
import { formatFullDate, toDate } from 'src/utils/format';
import { excerpt } from 'src/utils/richText';
import type { Announcement } from 'src/types/models';

const route = useRoute();
const $q = useQuasar();
const item = ref<Announcement | null>(null);
const loading = ref(true);
const unit = computed(() => unitOf(item.value?.unit));
const iso = computed(() => toDate(item.value?.publishedAt)?.toISOString() ?? '');

watch(
  () => route.params.id,
  async (id) => {
    if (typeof id !== 'string') return;
    loading.value = true;
    item.value = await getAnnouncement(id);
    loading.value = false;
    if (item.value) {
      document.title = `${item.value.title}｜建中班聯會`;
      document.querySelector('meta[name="description"]')?.setAttribute('content', excerpt(item.value.body, 120));
    }
  },
  { immediate: true },
);

async function share() {
  const url = window.location.href;
  const title = item.value?.title ?? '建中班聯會公告';
  if (navigator.share) {
    await navigator.share({ title, url }).catch(() => undefined);
    return;
  }
  try {
    await navigator.clipboard.writeText(url);
    $q.notify({ message: '已複製連結' });
  } catch {
    $q.notify({ message: url });
  }
}
</script>

<style scoped lang="scss" src="../css/pages/news-detail.scss"></style>
