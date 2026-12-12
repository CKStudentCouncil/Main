<template>
  <router-link class="list-row has-tile announcement" :to="{ name: 'news-detail', params: { id: item.id } }">
    <UnitTile :unit="item.unit" />
    <div class="row-body">
      <div class="row-title title">{{ item.title }}</div>
      <div class="row-sub meta">
        <span v-if="item.pinned" class="pin">置頂</span>
        <span>{{ unit?.short }}</span>
        <span aria-hidden="true">·</span>
        <time class="num" :datetime="iso">{{ formatDate(item.publishedAt) }}</time>
      </div>
    </div>
    <img v-if="showCover && item.coverUrl" class="thumb" :src="item.coverUrl" alt="" loading="lazy" />
    <q-icon class="row-chevron" :name="symRoundedChevronRight" />
  </router-link>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { symRoundedChevronRight } from '@quasar/extras/material-symbols-rounded';
import UnitTile from 'components/UnitTile.vue';
import { unitOf } from 'src/data/org';
import { formatDate, toDate } from 'src/utils/format';
import type { Announcement } from 'src/types/models';

const props = withDefaults(defineProps<{ item: Announcement; showCover?: boolean }>(), { showCover: false });
const unit = computed(() => unitOf(props.item.unit));
const iso = computed(() => toDate(props.item.publishedAt)?.toISOString() ?? '');
</script>

<style scoped lang="scss">
@use '../css/tokens' as *;

.announcement {
  align-items: flex-start;
  padding-top: 16px;
  padding-bottom: 16px;

  > .tile {
    margin-top: 4px;
  }

  > .row-chevron {
    align-self: center;
  }
}

.title {
  font-weight: 700;
  @include line-clamp(2);
}

.meta {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

// The crooked 置頂 stamp, as on the home notices.
.pin {
  display: inline-block;
  padding: 0 5px;
  border: 1.5px solid var(--tint);
  border-radius: 3px;
  font-family: var(--font-chalk);
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--tint);
  transform: rotate(-4deg);
}

.thumb {
  flex: none;
  align-self: center;
  width: 72px;
  height: 72px;
  object-fit: cover;
  border-radius: 4px;
  background: var(--fill);
  box-shadow: 0 0 0 1px var(--rule);
}
</style>
