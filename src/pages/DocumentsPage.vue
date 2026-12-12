<template>
  <div class="container page">
    <PageTitle :title="DOC_SHELVES[shelf].title" />

    <div class="filters">
      <div v-if="kinds.length > 1" class="chip-row" role="group" aria-label="類別">
        <button type="button" class="chip chip--text" :aria-pressed="kind === null" @click="kind = null">全部</button>
        <button
          v-for="k in kinds"
          :key="k.key"
          type="button"
          class="chip chip--text"
          :aria-pressed="kind === k.key"
          @click="kind = k.key"
        >
          {{ k.label }}
        </button>
      </div>
      <label class="term-filter">
        <span class="sr-only">屆期</span>
        <select v-model="term" class="pill-select">
          <option value="">所有屆期</option>
          <option v-for="t in terms" :key="t" :value="t">{{ termLabel(t) }}</option>
        </select>
      </label>
    </div>

    <div class="group">
      <template v-if="loading">
        <div v-for="n in 5" :key="n" class="list-row has-tile">
          <span class="skeleton" style="width: 30px; height: 30px; border-radius: 7px" />
          <div class="row-body"><div class="skeleton" style="height: 17px; width: 70%" /></div>
        </div>
      </template>
      <a
        v-for="d in shown"
        :key="d.id"
        class="list-row has-tile"
        :href="d.url"
        target="_blank"
        rel="noopener noreferrer"
      >
        <UnitTile :glyph="KIND_ICON[d.kind] ?? symRoundedDescription" />
        <div class="row-body">
          <div class="row-title">{{ d.title }}</div>
          <div class="row-sub">
            <template v-if="kinds.length > 1">{{ docKindLabel(d.kind) }} · </template>{{ d.term }} · {{ unitOf(d.unit)?.short }}<template v-if="d.note"> · {{ d.note }}</template>
          </div>
        </div>
        <span class="row-value t-subhead num date">{{ formatDate(d.date) }}</span>
        <q-icon class="row-chevron" :name="symRoundedArrowOutward" />
      </a>
      <EmptyState v-if="!loading && !shown.length" :icon="symRoundedFolderOpen" title="沒有符合的項目" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import {
  symRoundedArrowOutward,
  symRoundedAutoStories,
  symRoundedDescription,
  symRoundedFolderOpen,
  symRoundedReceiptLong,
  symRoundedSavings,
} from '@quasar/extras/material-symbols-rounded';
import EmptyState from 'components/EmptyState.vue';
import PageTitle from 'components/PageTitle.vue';
import UnitTile from 'components/UnitTile.vue';
import { DOC_KINDS, DOC_SHELVES, docKindLabel, termLabel, unitOf } from 'src/data/org';
import { listDocuments } from 'src/services/content';
import { formatDate } from 'src/utils/format';
import type { CouncilDocument, DocKind, DocShelf } from 'src/types/models';

const props = defineProps<{ shelf: DocShelf }>();

const KIND_ICON: Record<DocKind, string> = {
  budget: symRoundedSavings,
  accounts: symRoundedReceiptLong,
  publication: symRoundedAutoStories,
};

const kinds = computed(() => DOC_KINDS.filter((k) => DOC_SHELVES[props.shelf].kinds.includes(k.key)));

const all = ref<CouncilDocument[]>([]);
const docs = computed(() => all.value.filter((d) => DOC_SHELVES[props.shelf].kinds.includes(d.kind)));
const loading = ref(true);
const kind = ref<DocKind | null>(null);
const term = ref('');

const terms = computed(() => [...new Set(docs.value.map((d) => d.term))].sort().reverse());
const shown = computed(() =>
  docs.value.filter((d) => (!kind.value || d.kind === kind.value) && (!term.value || d.term === term.value)),
);

// Both shelves share this component; reset filters when switching between them.
watch(
  () => props.shelf,
  () => {
    kind.value = null;
    term.value = '';
  },
);

onMounted(async () => {
  all.value = await listDocuments().catch(() => []);
  loading.value = false;
});
</script>

<style scoped lang="scss" src="../css/pages/documents.scss"></style>
