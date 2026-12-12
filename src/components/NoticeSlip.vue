<template>
  <!-- An announcement as a paper notice on the wall; a dot in the foot gives
       the issuing branch's colour.
       Pinned notices carry a purple top edge and a stamped 置頂. -->
  <router-link class="slip" :class="{ 'is-pinned': item.pinned }" :to="{ name: 'news-detail', params: { id: item.id } }">
    <span class="slip-title">{{ item.title }}</span>
    <span class="slip-foot">
      <span class="slip-meta">
        <span v-if="unit" class="magnet slip-dot" :class="`magnet--${unit.branch}`" aria-hidden="true" />
        <template v-if="unit">{{ unit.short }} · </template>
        <time class="num" :datetime="iso">{{ formatDate(item.publishedAt) }}</time>
      </span>
      <span v-if="item.pinned" class="slip-pin">置頂</span>
    </span>
  </router-link>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { unitOf } from 'src/data/org';
import { formatDate, toDate } from 'src/utils/format';
import type { Announcement } from 'src/types/models';

const props = defineProps<{ item: Announcement }>();
const unit = computed(() => unitOf(props.item.unit));
const iso = computed(() => toDate(props.item.publishedAt)?.toISOString() ?? '');
</script>

<style scoped lang="scss">
@use '../css/tokens' as *;

.slip {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 150px;
  padding: 20px 20px 18px;
  background: var(--paper);
  color: var(--ink);
  text-decoration: none;
  box-shadow: var(--shadow-paper);
  transform: rotate(var(--tilt, 0deg));
  transition:
    transform 0.35s var(--ease-out),
    box-shadow 0.35s var(--ease-out);

  @include regular {
    min-height: 150px;
  }

  @include hover {
    text-decoration: none;
    transform: rotate(0deg) translateY(-3px);
    box-shadow:
      0 2px 2px rgba(38, 29, 43, 0.06),
      0 14px 28px rgba(38, 29, 43, 0.16);

    .slip-title {
      color: var(--tint);
    }
  }

  &:focus-visible {
    outline-offset: 4px;
  }
}

.is-pinned {
  border-top: 5px solid var(--tint);
  padding-top: 15px;
}

.slip-meta {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
}

// The branch colour as a small dot, like the 公告 list and the events board.
.slip-dot {
  width: 9px;
  height: 9px;
  margin-right: 3px;
  box-shadow: 0 0 0 1px rgba(38, 29, 43, 0.2);
}

.slip-title {
  font-size: 18px;
  font-weight: 700;
  line-height: 1.45;
  transition: color 0.2s;
  @include line-clamp(3);
}

.slip-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
  padding-top: 14px;
  font-size: 13px;
  color: var(--ink-2);
}

// A rubber stamp: outlined, a little crooked.
.slip-pin {
  padding: 1px 7px;
  border: 1.5px solid var(--tint);
  border-radius: 3px;
  font-family: var(--font-chalk);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--tint);
  transform: rotate(-4deg);
}
</style>
