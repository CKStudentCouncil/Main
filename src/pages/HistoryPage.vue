<template>
  <div class="container page">
    <PageTitle title="會史">從 1966 年第 21 屆，到今天的班聯會</PageTitle>

    <div class="edition">
      <a class="btn btn--filled" :href="pdf" target="_blank" rel="noopener noreferrer">
        閱讀全文<q-icon :name="symRoundedArrowOutward" />
      </a>
      <p class="t-subhead label-2 num">PDF · {{ HISTORY_PAGES }} 頁 · {{ HISTORY_EDITION }}版</p>
    </div>

    <!-- The PDF's table of contents; each row opens it at that chapter. -->
    <h2 class="group-header">目次</h2>
    <div class="group">
      <a
        v-for="c in HISTORY_CHAPTERS"
        :key="c.page"
        class="list-row chapter"
        :href="`${pdf}#page=${c.page}`"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span class="chapter-no">{{ c.numeral }}</span>
        <div class="row-body">
          <div class="row-title chapter-title">{{ c.title }}</div>
          <div v-if="c.sections" class="row-sub">{{ c.sections.join(' · ') }}</div>
        </div>
        <span class="row-value num"><span class="sr-only">第 </span>{{ c.page }}<span class="sr-only"> 頁</span></span>
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { symRoundedArrowOutward } from '@quasar/extras/material-symbols-rounded';
import PageTitle from 'components/PageTitle.vue';
import { HISTORY_CHAPTERS, HISTORY_EDITION, HISTORY_FILE, HISTORY_PAGES } from 'src/data/history';

// Served from public/, so the address stays the same between editions.
const pdf = import.meta.env.BASE_URL + HISTORY_FILE;
</script>

<style scoped lang="scss" src="../css/pages/history.scss"></style>
