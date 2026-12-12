<template>
  <div>
    <PageTitle :title="DOC_SHELVES[shelf].title">
      <template #actions>
        <button class="btn btn--filled btn--small" type="button" @click="openEditor(null)"><q-icon :name="symRoundedAdd" />新增</button>
      </template>
    </PageTitle>

    <div v-if="showImport" class="group">
      <button class="list-row" type="button" :disabled="importing" @click="importArchive">
        <div class="row-body">
          <div class="row-title tint">匯入舊網站刊物</div>
          <div class="row-sub">《建中人》、《建社望友》與特刊共 {{ missing.length }} 份，已在網站上的不會重複</div>
        </div>
      </button>
    </div>

    <div class="group" :class="{ gap: showImport }">
      <div v-if="loading" class="list-row"><div class="skeleton" style="height: 20px; width: 60%" /></div>
      <button v-for="d in shown" :key="d.id" class="list-row has-tile" type="button" @click="openEditor(d)">
        <UnitTile :unit="d.unit" />
        <div class="row-body">
          <div class="row-title">{{ d.title }}</div>
          <div class="row-sub admin-row-meta">
            <span class="badge" :class="d.status === 'published' ? 'badge--success' : ''">{{ d.status === 'published' ? '公開' : '草稿' }}</span>
            <span v-if="d.sample" class="badge badge--warning">範例</span>
            <span><template v-if="kinds.length > 1">{{ docKindLabel(d.kind) }} · </template>{{ d.term }} · <span class="num">{{ formatDate(d.date) }}</span></span>
          </div>
        </div>
        <q-icon class="row-chevron" :name="symRoundedChevronRight" />
      </button>
      <EmptyState v-if="!loading && !shown.length" :icon="symRoundedFolderOpen" :title="`還沒有${DOC_SHELVES[shelf].title}`">
        <template v-if="shelf === 'finance'">預算書與決算書依法應公開（行政部門組織法第 10 條）</template>
      </EmptyState>
    </div>

    <q-dialog v-model="editorOpen" :position="$q.screen.lt.sm ? 'bottom' : 'standard'">
      <form class="sheet" @submit.prevent="save">
        <div class="sheet-bar">
          <button class="btn btn--plain" type="button" @click="editorOpen = false">取消</button>
          <span class="sheet-title">{{ editingId ? '編輯' : '新增' }}{{ DOC_SHELVES[shelf].title }}</span>
          <button class="btn btn--plain strong" type="submit" :disabled="saving">儲存</button>
        </div>
        <div class="sheet-body">
          <div class="group">
            <div class="form-row">
              <label for="d-title">標題</label>
              <input id="d-title" v-model="form.title" class="input" maxlength="120" required />
            </div>
            <div v-if="kinds.length > 1" class="form-row">
              <label for="d-kind">類別</label>
              <select id="d-kind" v-model="form.kind" class="input">
                <option v-for="k in kinds" :key="k.key" :value="k.key">{{ k.label }}</option>
              </select>
            </div>
            <div class="form-row">
              <label for="d-term">屆期</label>
              <!-- Free text so past terms not in the site's list can be filed too. -->
              <input
                id="d-term"
                v-model.trim="form.term"
                class="input num"
                list="d-terms"
                placeholder="例如 79-2"
                autocomplete="off"
                required
              />
              <datalist id="d-terms">
                <option v-for="t in knownTerms" :key="t" :value="t">{{ termLabel(t) }}</option>
              </datalist>
            </div>
            <div class="form-row">
              <label for="d-unit">單位</label>
              <select id="d-unit" v-model="form.unit" class="input">
                <option v-for="u in UNITS" :key="u.key" :value="u.key">{{ u.name }}</option>
              </select>
            </div>
            <div class="form-row">
              <label for="d-date">日期</label>
              <input id="d-date" v-model="date" class="input" type="date" required />
            </div>
          </div>
          <p class="group-footer">{{ TERM_PATTERN.test(form.term) ? termLabel(form.term) : '屆期格式為「屆-期間」，例如 79-2 是第 79 屆第二期間' }}</p>

          <div class="group gap">
            <FileField v-model="form.url" label="檔案" accept="application/pdf,image/*" />
            <div class="form-row">
              <label for="d-note">備註</label>
              <input id="d-note" v-model="form.note" class="input" maxlength="80" placeholder="選填，例如「第 3 次修正」" />
            </div>
          </div>

          <div class="group gap">
            <div class="form-row">
              <label for="d-pub" class="grow">公開到網站</label>
              <input id="d-pub" v-model="published" class="switch" type="checkbox" role="switch" />
            </div>
          </div>

          <p v-if="error" class="field-error" role="alert">{{ error }}</p>
          <button v-if="editingId" class="btn btn--destructive btn--block gap" type="button" @click="remove">刪除</button>
        </div>
      </form>
    </q-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Timestamp } from 'firebase/firestore';
import { symRoundedAdd, symRoundedChevronRight, symRoundedFolderOpen } from '@quasar/extras/material-symbols-rounded';
import FileField from 'components/admin/FileField.vue';
import EmptyState from 'components/EmptyState.vue';
import PageTitle from 'components/PageTitle.vue';
import UnitTile from 'components/UnitTile.vue';
import { DOC_KINDS, DOC_SHELVES, TERM_PATTERN, UNITS, docKindLabel, termLabel } from 'src/data/org';
import {
  importArchiveDocuments,
  listAll,
  missingArchiveDocuments,
  removeRecord,
  saveDocument,
  site,
  type DocumentInput,
} from 'src/services/content';
import { confirmAction, toast, toastError } from 'src/utils/dialogs';
import { formatDate, fromLocalInput, isHttpUrl, toDateInput } from 'src/utils/format';
import type { CouncilDocument, DocShelf } from 'src/types/models';

const props = defineProps<{ shelf: DocShelf }>();

const route = useRoute();
const router = useRouter();
const items = ref<CouncilDocument[]>([]);
const loading = ref(true);
const editorOpen = ref(false);
const editingId = ref<string | null>(null);
const saving = ref(false);
const error = ref('');

const kinds = computed(() => DOC_KINDS.filter((k) => DOC_SHELVES[props.shelf].kinds.includes(k.key)));
// Site terms plus any older ones already used by documents, newest first.
const knownTerms = computed(() =>
  [...new Set([...site.settings.terms, ...items.value.map((d) => d.term)])].sort((a, b) => {
    const [as = 0, ap = 0] = a.split('-').map(Number);
    const [bs = 0, bp = 0] = b.split('-').map(Number);
    return bs - as || bp - ap;
  }),
);
const shown = computed(() => items.value.filter((d) => DOC_SHELVES[props.shelf].kinds.includes(d.kind)));

// Old-site publications that are not filed yet (刊物 shelf only).
const missing = ref<Awaited<ReturnType<typeof missingArchiveDocuments>>>([]);
const importing = ref(false);
const showImport = computed(() => props.shelf === 'publications' && !loading.value && missing.value.length > 0);

async function importArchive() {
  const n = missing.value.length;
  if (!(await confirmAction({ title: `匯入 ${n} 份舊網站刊物？`, message: '會以文宣股名義公開到刊物頁，之後可個別編輯或刪除', ok: '匯入' })))
    return;
  importing.value = true;
  try {
    toast(`已匯入 ${await importArchiveDocuments(missing.value)} 份`);
  } catch (e) {
    toastError(e);
  } finally {
    importing.value = false;
    await load();
  }
}

const blank = (): DocumentInput => ({
  title: '',
  kind: DOC_SHELVES[props.shelf].kinds[0]!,
  term: site.settings.currentTerm,
  unit: 'general',
  url: '',
  date: Timestamp.now(),
  note: '',
  status: 'published',
});
const form = reactive<DocumentInput>(blank());
const date = ref('');
const published = ref(true);

async function load() {
  try {
    const all = await listAll<CouncilDocument>('documents');
    items.value = all.sort((a, b) => b.date.toMillis() - a.date.toMillis());
    missing.value = await missingArchiveDocuments(all.map((d) => d.url));
  } catch (e) {
    toastError(e);
  } finally {
    loading.value = false;
  }
}

function openEditor(d: CouncilDocument | null) {
  error.value = '';
  editingId.value = d?.id ?? null;
  const { id: _id, createdAt: _c, updatedAt: _u, createdBy: _cb, updatedBy: _ub, ...rest } = d ?? { ...blank(), id: '' };
  Object.assign(form, blank(), rest);
  date.value = toDateInput(d?.date ?? new Date());
  published.value = form.status === 'published';
  editorOpen.value = true;
}

async function save() {
  error.value = '';
  form.title = form.title.trim();
  const when = fromLocalInput(date.value);
  if (!form.title) return void (error.value = '請填寫標題');
  if (!TERM_PATTERN.test(form.term)) return void (error.value = '屆期格式為「屆-期間」，例如 79-2');
  if (!when) return void (error.value = '請選擇日期');
  if (!isHttpUrl(form.url)) return void (error.value = '請上傳檔案，或貼上 https:// 開頭的連結');
  saving.value = true;
  try {
    await saveDocument(editingId.value, { ...form, date: when, status: published.value ? 'published' : 'draft' });
    toast('已儲存');
    editorOpen.value = false;
    await load();
  } catch (e) {
    toastError(e);
  } finally {
    saving.value = false;
  }
}

async function remove() {
  if (!editingId.value) return;
  if (!(await confirmAction({ title: '刪除這個項目？', message: '只會移除網站上的項目，檔案本身不受影響', ok: '刪除', destructive: true })))
    return;
  try {
    await removeRecord('documents', editingId.value);
    editorOpen.value = false;
    toast('已刪除');
    await load();
  } catch (e) {
    toastError(e);
  }
}

function openFromQuery() {
  if (!route.query.new) return;
  void router.replace({ query: {} });
  openEditor(null);
}

// Both shelves share this component, so a ?new link from the other shelf must still open the editor.
watch(() => props.shelf, openFromQuery);

onMounted(async () => {
  await load();
  openFromQuery();
});
</script>

<style scoped lang="scss" src="../../css/pages/admin-sheet.scss"></style>
