<template>
  <div class="admin" :class="{ 'menu-open': menuOpen }">
    <aside id="admin-nav" class="sidebar" aria-label="管理">
      <router-link class="side-brand" :to="{ name: 'admin' }">
        <CouncilMark />
        <span>
          <span class="side-brand-name">建中班聯會</span>
          <span class="side-brand-sub">網站管理</span>
        </span>
      </router-link>

      <nav class="side-nav">
        <template v-for="section in sections" :key="section.label">
          <p v-if="section.label" class="side-head">{{ section.label }}</p>
          <router-link
            v-for="item in section.items"
            :key="item.name"
            :to="{ name: item.name }"
            class="side-link"
            :class="{ active: isActive(item.name) }"
            @click="menuOpen = false"
          >
            <q-icon :name="item.icon" />
            <span class="side-label">{{ item.label }}</span>
            <span v-if="item.name === 'admin-complaints' && newComplaints" class="count">{{ newComplaints }}</span>
          </router-link>
        </template>
      </nav>

      <div class="side-user">
        <span class="avatar" aria-hidden="true">
          <img v-if="authState.staff?.photoURL" :src="authState.staff.photoURL" alt="" referrerpolicy="no-referrer" />
          <template v-else>{{ initial }}</template>
        </span>
        <span class="side-user-text">
          <span class="side-user-name">{{ staffName() }}</span>
          <span class="side-user-role">{{ authState.staff ? ROLE_LABEL[authState.staff.role] : '' }}</span>
        </span>
        <button class="icon-btn" type="button" aria-label="登出" title="登出" @click="logout">
          <q-icon :name="symRoundedLogout" />
        </button>
      </div>
      <router-link class="side-site" :to="{ name: 'home' }">
        回到網站<q-icon :name="symRoundedArrowOutward" />
      </router-link>
    </aside>

    <button v-if="menuOpen" class="scrim" type="button" aria-label="關閉選單" @click="menuOpen = false" />

    <div class="admin-main">
      <header class="admin-bar">
        <button class="icon-btn" type="button" aria-label="選單" aria-controls="admin-nav" :aria-expanded="menuOpen" @click="menuOpen = true">
          <q-icon :name="symRoundedMenu" />
        </button>
        <span class="admin-bar-title">{{ route.meta.title }}</span>
        <span class="admin-bar-spacer" />
      </header>
      <main class="admin-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  symRoundedArrowOutward,
  symRoundedAutoStories,
  symRoundedBadge,
  symRoundedCampaign,
  symRoundedDashboard,
  symRoundedEvent,
  symRoundedInbox,
  symRoundedLogout,
  symRoundedManageAccounts,
  symRoundedMenu,
  symRoundedSavings,
  symRoundedTune,
} from '@quasar/extras/material-symbols-rounded';
import CouncilMark from 'components/CouncilMark.vue';
import { ROLE_LABEL, authState, hasRole, signOut, staffName } from 'src/services/auth';
import { countWhere, loadSettings } from 'src/services/content';

const route = useRoute();
const router = useRouter();
const menuOpen = ref(false);
const newComplaints = ref(0);

const sections = computed(() => {
  const list = [
    { label: '', items: [{ name: 'admin', label: '總覽', icon: symRoundedDashboard }] },
    {
      label: '內容',
      items: [
        // Announcements are not used for now.
        // { name: 'admin-announcements', label: '公告', icon: symRoundedCampaign },
        { name: 'admin-events', label: '活動', icon: symRoundedEvent },
        { name: 'admin-publications', label: '刊物', icon: symRoundedAutoStories },
        { name: 'admin-finance', label: '預決算', icon: symRoundedSavings },
        { name: 'admin-officers', label: '幹部名單', icon: symRoundedBadge },
      ],
    },
    { label: '處理', items: [{ name: 'admin-complaints', label: '申訴', icon: symRoundedInbox }] },
  ];
  if (hasRole('super_admin')) {
    list.push({
      label: '管理',
      items: [
        { name: 'admin-accounts', label: '帳號', icon: symRoundedManageAccounts },
        { name: 'admin-settings', label: '網站設定', icon: symRoundedTune },
      ],
    });
  }
  return list;
});

const initial = computed(() => staffName().slice(0, 1).toUpperCase());

function isActive(name: string) {
  if (name === 'admin') return route.name === 'admin';
  return route.name === name || (name === 'admin-announcements' && route.name === 'admin-announcement');
}

async function logout() {
  await signOut();
  void router.replace({ name: 'admin-login' });
}

watch(
  () => route.fullPath,
  () => {
    countWhere('complaints', 'status', 'new')
      .then((n) => (newComplaints.value = n))
      .catch(() => undefined);
  },
  { immediate: true },
);

void loadSettings();
</script>

<style lang="scss" src="../css/layouts/admin-layout.scss"></style>
