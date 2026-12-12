<template>
  <img class="mark" :src="logo" alt="" width="36" height="36" />
</template>

<script setup lang="ts">
// The current term's logo (81st). Replace src/assets/brand/logo-81.webp
// when a new term designs its own.
import logo from 'src/assets/brand/logo-81.webp';
</script>

<style scoped lang="scss">
.mark {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
}
</style>
