<template>
  <div class="empty">
    <q-icon v-if="icon" :name="icon" />
    <p class="empty-title">{{ title }}</p>
    <p v-if="$slots.default" class="t-subhead"><slot /></p>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ title: string; icon?: string }>(), { icon: '' });
</script>
