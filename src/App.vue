<template>
  <router-view />
</template>

<script setup lang="ts">
// Self-hosted faces, sliced by unicode-range so a page downloads only the
// characters it uses: the chalk hand for headings and boards, and the heavy
// sans for the home title.
import '@fontsource/lxgw-wenkai-tc/400.css';
import '@fontsource/lxgw-wenkai-tc/700.css';
import '@fontsource/noto-sans-tc/900.css';

defineOptions({ name: 'App' });
</script>
