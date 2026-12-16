<template>
  <div class="site">
    <a class="skip" href="#main">跳到主要內容</a>

    <!-- Transparent over the photo or board that opens every page; it turns
         to board once the page scrolls under it. -->
    <header class="site-header" :class="{ 'is-solid': solid || menuOpen }">
      <div class="container header-inner">
        <router-link class="brand" :to="{ name: 'home' }" aria-label="建中班聯會首頁">
          <img class="brand-logo" :src="logo" alt="" width="40" height="40" />
          <span class="brand-name">建中班聯會</span>
        </router-link>

        <nav class="top-nav" aria-label="主要">
          <router-link
            v-for="tab in TABS"
            :key="tab.key"
            :to="tab.to"
            class="top-link"
            :aria-current="active === tab.key ? 'page' : undefined"
          >
            {{ tab.label }}
          </router-link>
        </nav>

        <router-link class="complaint-btn" :to="{ name: 'complaint' }">申訴</router-link>

        <button
          ref="menuBtn"
          class="menu-btn"
          type="button"
          aria-controls="site-menu"
          :aria-expanded="menuOpen"
          :aria-label="menuOpen ? '關閉選單' : '開啟選單'"
          @click="menuOpen = !menuOpen"
        >
          <q-icon :name="menuOpen ? symRoundedClose : symRoundedMenu" />
        </button>
      </div>
    </header>

    <Transition name="menu">
      <nav v-if="menuOpen" id="site-menu" ref="menu" class="site-menu board" aria-label="選單" @keydown.esc="closeMenu">
        <img class="board-ghost menu-ghost" :src="lines" alt="" />
        <div class="container menu-inner">
          <router-link
            v-for="tab in MENU"
            :key="tab.label"
            :to="tab.to"
            class="menu-link"
            :aria-current="active === tab.key ? 'page' : undefined"
          >
            {{ tab.label }}
          </router-link>
          <p class="menu-head">班聯會的系統</p>
          <div class="menu-systems">
            <a v-for="s in SYSTEMS" :key="s.url" :href="s.url" target="_blank" rel="noopener noreferrer">{{ s.name }}</a>
          </div>
        </div>
      </nav>
    </Transition>

    <main id="main" tabindex="-1">
      <router-view />
    </main>

    <footer class="site-footer board">
      <div class="container footer-inner">
        <div class="footer-id">
          <img class="footer-logo" :src="logo" alt="" width="72" height="72" loading="lazy" />
          <p class="footer-name">{{ COUNCIL_NAME }}</p>
          <p class="footer-lead">{{ site.settings.lead }}</p>
          <p class="footer-lead">
            <router-link class="footer-credit" :to="{ name: 'about' }">Developed by Chris Sun</router-link>
          </p>
        </div>

        <nav class="footer-col" aria-label="Navigation">
          <p class="footer-head">Navigation</p>
          <router-link v-for="tab in MENU" :key="tab.label" :to="tab.to">{{ tab.label }}</router-link>
        </nav>

        <nav class="footer-col" aria-label="Links">
          <p class="footer-head">Links</p>
          <a v-for="s in SYSTEMS" :key="s.url" :href="s.url" target="_blank" rel="noopener noreferrer">{{ s.name }}</a>
        </nav>

        <nav class="footer-col" aria-label="Instagram 與聯絡">
          <p class="footer-head">Instagram</p>
          <template v-for="(label, key) in INSTAGRAM_LABELS" :key="key">
            <a
              v-if="site.settings.instagram[key]"
              :href="`https://www.instagram.com/${site.settings.instagram[key]}/`"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ label }}
            </a>
          </template>
          <a v-if="site.settings.email" class="footer-mail" :href="`mailto:${site.settings.email}`">{{ site.settings.email }}</a>
        </nav>

        <div class="footer-legal">
          <span>© {{ year }} CK Student Council. All rights reserved.</span>
          <router-link :to="{ name: 'admin' }">
            幹部登入
          </router-link>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { symRoundedClose, symRoundedMenu } from '@quasar/extras/material-symbols-rounded';
import { COUNCIL_NAME, COUNCIL_SHORT, INSTAGRAM_LABELS, SYSTEMS } from 'src/data/org';
import { loadSettings, site } from 'src/services/content';
import logo from 'src/assets/brand/logo-81.webp';
import lines from 'src/assets/brand/redhouse-lines.webp';

const TABS = [
  // Announcements are not used for now.
  // { key: 'news', label: '公告', to: { name: 'news' } },
  { key: 'events', label: '活動', to: { name: 'events' } },
  { key: 'org', label: '組織', to: { name: 'org' } },
  { key: 'publications', label: '刊物', to: { name: 'publications' } },
  { key: 'finance', label: '預決算', to: { name: 'finance' } },
  { key: 'about', label: '關於', to: { name: 'about' } },
] as const;

const MENU = [
  { key: 'home', label: '首頁', to: { name: 'home' } },
  ...TABS,
  { key: 'officers', label: '幹部名單', to: { name: 'officers' } },
  { key: 'complaint', label: '申訴窗口', to: { name: 'complaint' } },
] as const;

const route = useRoute();
const active = computed(() => route.meta.tab);
const year = new Date().getFullYear();

const solid = ref(false);
const menuOpen = ref(false);
const menu = ref<HTMLElement | null>(null);
const menuBtn = ref<HTMLButtonElement | null>(null);

function onScroll() {
  solid.value = window.scrollY > 24;
}

function closeMenu() {
  menuOpen.value = false;
  menuBtn.value?.focus();
}

watch(menuOpen, async (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : '';
  if (open) {
    await nextTick();
    menu.value?.querySelector<HTMLElement>('a')?.focus();
  }
});

watch(
  () => route.fullPath,
  () => (menuOpen.value = false),
);

onMounted(() => {
  void loadSettings();
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  document.documentElement.style.overflow = '';
});
</script>

<style scoped lang="scss" src="../css/layouts/main-layout.scss"></style>
