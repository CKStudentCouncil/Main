<template>
  <div class="event" :class="{ 'is-open': open, 'is-past': past }">
    <component
      :is="expandable ? 'button' : 'router-link'"
      class="list-row event-row"
      v-bind="expandable ? { type: 'button', 'aria-expanded': open } : { to: { name: 'events' } }"
      @click="expandable && (open = !open)"
    >
      <div class="date" aria-hidden="true">
        <span class="month">{{ month }}</span>
        <span class="day num">{{ day }}</span>
        <span class="weekday">{{ formatWeekday(item.startAt) }}</span>
      </div>
      <div class="row-body">
        <span class="sr-only">{{ formatFullDate(item.startAt) }}</span>
        <div class="row-title event-title">{{ item.title }}</div>
        <div class="row-sub num">{{ when }}<template v-if="item.location"> · {{ item.location }}</template></div>
        <div class="unit-line">
          <UnitTile :unit="item.unit" size="xs" />
          <span>{{ unit?.short }}</span>
        </div>
      </div>
      <q-icon class="row-chevron chevron" :name="expandable ? symRoundedKeyboardArrowDown : symRoundedChevronRight" />
    </component>
    <div v-if="expandable && open" class="event-detail">
      <p v-if="item.description" class="description">{{ item.description }}</p>
      <a v-if="item.link" class="btn btn--tinted btn--small" :href="item.link" target="_blank" rel="noopener noreferrer">
        詳細資訊
        <q-icon :name="symRoundedArrowOutward" />
      </a>
      <p v-if="!item.description && !item.link" class="label-2 t-subhead">沒有其他說明</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  symRoundedArrowOutward,
  symRoundedChevronRight,
  symRoundedKeyboardArrowDown,
} from '@quasar/extras/material-symbols-rounded';
import UnitTile from 'components/UnitTile.vue';
import { unitOf } from 'src/data/org';
import { formatDate, formatFullDate, formatTime, formatWeekday, toDate } from 'src/utils/format';
import type { CouncilEvent } from 'src/types/models';

const props = withDefaults(defineProps<{ item: CouncilEvent; expandable?: boolean }>(), { expandable: false });
const open = ref(false);
const unit = computed(() => unitOf(props.item.unit));
const start = computed(() => toDate(props.item.startAt));
const end = computed(() => toDate(props.item.endAt));
const month = computed(() => (start.value ? `${start.value.getMonth() + 1}月` : ''));
const day = computed(() => start.value?.getDate() ?? '');
const past = computed(() => (end.value ?? start.value ?? new Date()).getTime() < Date.now());

const when = computed(() => {
  const s = start.value;
  const e = end.value;
  if (!s) return '';
  const sameDay = !e || e.toDateString() === s.toDateString();
  if (props.item.allDay) return sameDay ? '全天' : `至 ${formatDate(e)}`;
  if (sameDay) return e ? `${formatTime(s)}–${formatTime(e)}` : formatTime(s);
  return `${formatTime(s)} 至 ${formatDate(e)} ${formatTime(e)}`;
});
</script>

<style scoped lang="scss" src="../css/components/event-row.scss"></style>
