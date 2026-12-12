<template>
  <!-- A unit is marked by the magnet of its branch; anything else by its glyph. -->
  <span v-if="u && !glyph" class="tile magnet" :class="[`tile--${size}`, `magnet--${u.branch}`]" aria-hidden="true" />
  <span v-else class="tile tile--glyph" :class="`tile--${size}`" aria-hidden="true">
    <q-icon :name="icon" />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { unitOf } from 'src/data/org';

const props = withDefaults(
  defineProps<{
    unit?: string | null;
    /** A glyph instead of a magnet, for things that are not units. */
    glyph?: string;
    size?: 'xs' | 'sm';
  }>(),
  { unit: null, glyph: '', size: 'sm' },
);

const u = computed(() => unitOf(props.unit));
const icon = computed(() => props.glyph || u.value?.icon || '');
</script>

<style scoped lang="scss" src="../css/components/unit-tile.scss"></style>
