<template>
  <div class="container page org">
    <PageTitle title="組織">全體建中學生都是班聯會的會員，由三個部門分工運作</PageTitle>

    <BranchMap />

    <div class="section group-grid">
      <div>
        <h2 class="group-header">名單</h2>
        <div class="group">
          <router-link class="list-row" :to="{ name: 'officers' }">
            <div class="row-body">
              <div class="row-title">幹部名單</div>
              <div class="row-sub">{{ termLabel(site.settings.currentTerm) }}</div>
            </div>
            <q-icon class="row-chevron" :name="symRoundedChevronRight" />
          </router-link>
        </div>
      </div>
      <div>
        <h2 class="group-header">法源</h2>
        <div class="group">
          <a v-for="law in LAWS" :key="law.id" class="list-row" :href="`${LAW_BASE}/${law.id}`" target="_blank" rel="noopener noreferrer">
            <div class="row-body"><div class="row-title">{{ law.name }}</div></div>
            <q-icon class="row-chevron" :name="symRoundedArrowOutward" />
          </a>
        </div>
      </div>
    </div>

    <!-- 大事記 on the board: gold years down a chalk line, oldest first. -->
    <section class="board history" aria-labelledby="history-title">
      <img class="board-ghost history-ghost" :src="lines" alt="" loading="lazy" />
      <div class="container history-inner">
        <header class="history-head">
          <h2 id="history-title" class="t-title2 history-title">班聯會大事記</h2>
          <p class="history-span num">{{ TIMELINE[0]!.year }} – 至今</p>
        </header>
        <ol class="timeline">
          <li v-for="item in TIMELINE" :key="item.year" class="tl-item">
            <span class="tl-year num">{{ item.year }}</span>
            <span class="tl-text">{{ item.text }}</span>
          </li>
        </ol>
        <router-link class="history-more" :to="{ name: 'history' }">
          閱讀完整會史<q-icon :name="symRoundedChevronRight" />
        </router-link>
      </div>
    </section>

    <!-- 紅樓's arcade closes the page, credited as its licence asks. -->
    <figure class="arcade">
      <img
        :src="arcade"
        :srcset="`${arcade860} 860w, ${arcade} 1800w`"
        sizes="100vw"
        width="1800"
        height="756"
        alt="紅樓二樓的紅磚拱廊，陽光從拱門灑在走廊上，盡頭是建中校徽"
        loading="lazy"
        decoding="async"
      />
      <figcaption class="container">
        紅樓拱廊 · 攝影 Yu tptw，<a href="https://commons.wikimedia.org/wiki/File:%E7%B4%85%E6%A8%93%E6%8B%B1%E5%BB%8A.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>，<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hant" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>
      </figcaption>
    </figure>
  </div>
</template>

<script setup lang="ts">
import {
  symRoundedArrowOutward,
  symRoundedChevronRight,
} from '@quasar/extras/material-symbols-rounded';
import BranchMap from 'components/BranchMap.vue';
import PageTitle from 'components/PageTitle.vue';
import arcade from 'src/assets/photos/redhouse-arcade.webp';
import arcade860 from 'src/assets/photos/redhouse-arcade-860.webp';
import lines from 'src/assets/brand/redhouse-lines.webp';
import { TIMELINE } from 'src/data/about';
import { LAW_BASE, termLabel } from 'src/data/org';
import { site } from 'src/services/content';

const LAWS = [
  { id: 'CO001', name: '班聯會憲章' },
  { id: 'ED001', name: '行政部門組織法' },
  { id: 'ED003', name: '選舉委員會組織法' },
];
</script>

<style scoped lang="scss" src="../css/pages/org.scss"></style>
