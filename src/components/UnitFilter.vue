<template>
  <div class="chip-row" role="group" :aria-label="label">
    <button type="button" class="chip chip--text" :aria-pressed="modelValue === null" @click="emit('update:modelValue', null)">
      全部
    </button>
    <button
      v-for="u in units"
      :key="u.key"
      type="button"
      class="chip"
      :aria-pressed="modelValue === u.key"
      @click="emit('update:modelValue', u.key)"
    >
      <UnitTile :unit="u.key" size="xs" />
      {{ u.short }}
    </button>
  </div>
</template>

<script setup lang="ts">
import UnitTile from 'components/UnitTile.vue';
import { UNITS } from 'src/data/org';
import type { UnitKey } from 'src/types/models';

withDefaults(defineProps<{ modelValue: UnitKey | null; units?: typeof UNITS; label?: string }>(), {
  units: () => UNITS,
  label: '依單位篩選',
});
const emit = defineEmits<{ 'update:modelValue': [value: UnitKey | null] }>();
</script>
