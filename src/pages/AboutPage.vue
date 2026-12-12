<template>
  <!-- Same shape as the About page on tickets.cksc.tw: one narrow column of
       short sections split by hairlines, set here on the whole board. -->
  <div class="about board">
    <img class="board-ghost about-ghost" :src="lines" alt="" />

    <article class="about-card">
      <p class="eyebrow" lang="en">CKSC · About</p>
      <h1>關於建中班聯會會網</h1>
      <p>此網站由建中班聯會維運，是{{ COUNCIL_NAME }}的官方網站，整理組織、活動、刊物與預決算等資訊</p>
      <p>若有任何問題或改進建議，例如內容有誤、連結失效，歡迎寄信至班聯會信箱或資訊股信箱</p>

      <section class="about-section contact">
        <h2>需要協助嗎？</h2>
        <ul>
          <li v-for="c in contacts" :key="c.email">
            {{ c.label }}：<a class="mono" :href="`mailto:${c.email}`">{{ c.email }}</a>
          </li>
        </ul>
      </section>

      <section class="about-section">
        <h2>開發團隊</h2>
        <div v-for="m in TEAM" :key="m.name" class="member">
          <p class="member-name">{{ m.name }}</p>
          <ul>
            <li v-for="r in m.roles" :key="r">{{ r }}</li>
          </ul>
        </div>
      </section>

      <div class="about-section actions">
        <a class="btn-gold" :href="`mailto:${IT_EMAIL}`">回報網站問題</a>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import lines from 'src/assets/brand/redhouse-lines.webp';
import { COUNCIL_NAME } from 'src/data/org';
import { site } from 'src/services/content';

const COUNCIL_EMAIL = 'ckhssc@gl.ck.tp.edu.tw';
const IT_EMAIL = 'ckscitdivision@gmail.com';

const contacts = computed(() => [
  { label: '開發者孫逢邦', email: 'chris20090731@gmail.com' },
  { label: '建國中學班聯會', email: site.settings.email || COUNCIL_EMAIL },
  { label: '建中班聯資訊股', email: IT_EMAIL },
]);

const TEAM = [
  {
    name: '孫逢邦 Chris Sun',
    roles: ['建中班聯會 79-2 班代大會副議長', '建中班聯會 80-1 班聯會主席', '建中班聯會 80-2 班代大會議長'],
  },
];
</script>

<style scoped lang="scss" src="../css/pages/about.scss"></style>
