<template>
  <div>
    <PageTitle title="總覽">{{ staffName() }} · {{ authState.staff ? ROLE_LABEL[authState.staff.role] : '' }}</PageTitle>

    <div v-if="hasRole('super_admin') && !settingsSaved" class="notice first-run">
      <q-icon :name="symRoundedInfo" />
      <span>網站設定尚未儲存，首頁正在使用預設的屆期與簡介<router-link :to="{ name: 'admin-settings' }">前往網站設定</router-link></span>
    </div>

    <div class="group-grid">
      <div>
        <h2 class="group-header">待處理</h2>
        <div class="group">
          <router-link class="list-row" :to="{ name: 'admin-complaints' }">
            <div class="row-body"><div class="row-title">新申訴</div></div>
            <span v-if="counts.complaints" class="count">{{ counts.complaints }}</span>
            <span v-else class="row-value">{{ counts.complaints === null ? '—' : '沒有' }}</span>
            <q-icon class="row-chevron" :name="symRoundedChevronRight" />
          </router-link>
          <!-- Announcements are not used for now.
          <router-link class="list-row" :to="{ name: 'admin-announcements', query: { status: 'draft' } }">
            <div class="row-body"><div class="row-title">公告草稿</div></div>
            <span class="row-value num">{{ counts.drafts ?? '—' }}</span>
            <q-icon class="row-chevron" :name="symRoundedChevronRight" />
          </router-link>
          -->
        </div>
      </div>

      <div>
        <h2 class="group-header">新增</h2>
        <div class="group">
          <!-- Announcements are not used for now.
          <router-link class="list-row" :to="{ name: 'admin-announcement', params: { id: 'new' } }">
            <div class="row-body"><div class="row-title">發布公告</div></div>
            <q-icon class="row-chevron" :name="symRoundedChevronRight" />
          </router-link>
          -->
          <router-link class="list-row" :to="{ name: 'admin-events', query: { new: '1' } }">
            <div class="row-body"><div class="row-title">新增活動</div></div>
            <q-icon class="row-chevron" :name="symRoundedChevronRight" />
          </router-link>
          <router-link class="list-row" :to="{ name: 'admin-finance', query: { new: '1' } }">
            <div class="row-body"><div class="row-title">上傳預決算</div></div>
            <q-icon class="row-chevron" :name="symRoundedChevronRight" />
          </router-link>
          <router-link class="list-row" :to="{ name: 'admin-publications', query: { new: '1' } }">
            <div class="row-body"><div class="row-title">上傳刊物</div></div>
            <q-icon class="row-chevron" :name="symRoundedChevronRight" />
          </router-link>
          <router-link class="list-row" :to="{ name: 'admin-officers' }">
            <div class="row-body"><div class="row-title">更新幹部名單</div></div>
            <q-icon class="row-chevron" :name="symRoundedChevronRight" />
          </router-link>
        </div>
      </div>
    </div>

    <h2 class="group-header section-gap">網站</h2>
    <div class="group">
      <div class="list-row">
        <div class="row-body"><div class="row-title">現任屆期</div></div>
        <span class="row-value">{{ termLabel(site.settings.currentTerm) }}（{{ site.settings.currentTerm }}）</span>
      </div>
      <router-link class="list-row" :to="{ name: 'home' }" target="_blank">
        <div class="row-body"><div class="row-title">查看網站</div></div>
        <q-icon class="row-chevron" :name="symRoundedArrowOutward" />
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { doc, getDoc } from 'firebase/firestore';
import {
  symRoundedArrowOutward,
  symRoundedChevronRight,
  symRoundedInfo,
} from '@quasar/extras/material-symbols-rounded';
import { db } from 'boot/firebase';
import PageTitle from 'components/PageTitle.vue';
import { termLabel } from 'src/data/org';
import { ROLE_LABEL, authState, hasRole, staffName } from 'src/services/auth';
import { countWhere, site } from 'src/services/content';

const counts = reactive<{ complaints: number | null; drafts: number | null }>({ complaints: null, drafts: null });
const settingsSaved = ref(true);

onMounted(() => {
  countWhere('complaints', 'status', 'new')
    .then((n) => (counts.complaints = n))
    .catch(() => undefined);
  // Announcements are not used for now.
  // countWhere('announcements', 'status', 'draft')
  //   .then((n) => (counts.drafts = n))
  //   .catch(() => undefined);
  getDoc(doc(db, 'settings', 'site'))
    .then((snap) => (settingsSaved.value = snap.exists()))
    .catch(() => undefined);
});
</script>

<style scoped lang="scss">
.first-run {
  margin-bottom: 24px;
}


.section-gap {
  margin-top: 28px;
}
</style>
