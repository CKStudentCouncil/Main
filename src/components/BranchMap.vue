<template>
  <!-- The charter as a diagram: every student is a member, the members elect
       the chair who heads the council, and its powers are split three ways.
       Width follows scope. -->
  <div ref="root" class="branch-map" :data-anim="anim">
    <p class="members">
      <span class="members-name">全體建中學生</span>
      <span class="members-sub">都是班聯會的會員</span>
    </p>
    <router-link class="chair" :to="{ name: 'unit', params: { unit: 'chair' } }">
      <span class="chair-body">
        <span class="chair-name">{{ UNIT_MAP.chair.name }}</span>
        <span class="chair-role">對外代表本會，對內綜理會務</span>
        <span class="chair-facts">{{ CHAIR_FACTS.join(' · ') }}</span>
      </span>
      <q-icon class="unit-arrow" :name="symRoundedChevronRight" />
    </router-link>
    <div class="branches">
      <section
        v-for="branch in BRANCHES"
        :key="branch.key"
        class="branch"
        :class="`branch--${branch.key}`"
        :aria-labelledby="`branch-${branch.key}`"
      >
        <header class="branch-head">
          <img class="emblem" :src="EMBLEMS[branch.key]" alt="" width="72" height="72" decoding="async" loading="lazy" />
          <div class="branch-title">
            <h3 :id="`branch-${branch.key}`" class="branch-name">{{ branch.name }}</h3>
            <span class="branch-role">{{ branch.role }}</span>
          </div>
        </header>
        <ul class="facts" aria-label="重點">
          <li v-for="fact in branch.facts" :key="fact">{{ fact }}</li>
        </ul>
        <ul v-if="branch.units.length > 1" class="units">
          <li v-for="key in branch.units" :key="key">
            <router-link class="unit" :to="{ name: 'unit', params: { unit: key } }">
              <span class="unit-name">{{ UNIT_MAP[key].name }}</span>
              <q-icon class="unit-arrow" :name="symRoundedChevronRight" />
            </router-link>
          </li>
        </ul>
        <!-- A one-unit branch is already named by its emblem and heading. -->
        <router-link v-else class="more" :to="{ name: 'unit', params: { unit: branch.units[0]! } }">
          認識{{ UNIT_MAP[branch.units[0]!].name }}<q-icon :name="symRoundedArrowForward" />
        </router-link>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { symRoundedArrowForward, symRoundedChevronRight } from '@quasar/extras/material-symbols-rounded';
import { BRANCHES, CHAIR_FACTS, UNIT_MAP } from 'src/data/org';
import type { BranchKey } from 'src/types/models';
import executiveEmblem from 'src/assets/emblems/executive.webp';
import legislativeEmblem from 'src/assets/emblems/legislative.webp';
import judicialEmblem from 'src/assets/emblems/judicial.webp';

// Each branch's own emblem, as the old cksc.tw showed them. The executive one
// carries the term number (81st): replace the file when a new term designs its own.
const EMBLEMS: Record<BranchKey, string> = {
  executive: executiveEmblem,
  legislative: legislativeEmblem,
  judicial: judicialEmblem,
};

// The diagram's lines draw themselves the first time it scrolls into view.
// Content is visible by default and stays static under reduced motion or
// without IntersectionObserver.
const root = ref<HTMLElement | null>(null);
const anim = ref<'off' | 'pending' | 'in'>('off');
let observer: IntersectionObserver | null = null;

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const grid = root.value?.querySelector('.branches');
  if (reduce || !('IntersectionObserver' in window) || !grid) return;
  anim.value = 'pending';
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        requestAnimationFrame(() => (anim.value = 'in'));
        observer?.disconnect();
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  observer.observe(grid);
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<style scoped lang="scss" src="../css/components/branch-map.scss"></style>
