<template>
  <div class="container page">
    <PageTitle title="找不到這個頁面" />
    <EmptyState :icon="symRoundedSearchOff" title="網址可能有誤">
      或頁面已移除<router-link :to="{ name: 'home' }">回到首頁</router-link>
    </EmptyState>
  </div>
</template>

<script setup lang="ts">
import { symRoundedSearchOff } from '@quasar/extras/material-symbols-rounded';
import EmptyState from 'components/EmptyState.vue';
import PageTitle from 'components/PageTitle.vue';
</script>
