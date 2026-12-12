<template>
  <div>
    <PageTitle title="活動">
      <template #actions>
        <button class="btn btn--filled btn--small" type="button" @click="openEditor(null)"><q-icon :name="symRoundedAdd" />新增</button>
      </template>
    </PageTitle>

    <div class="group">
      <div v-if="loading" class="list-row"><div class="skeleton" style="height: 20px; width: 60%" /></div>
      <button v-for="e in items" :key="e.id" class="list-row has-tile" type="button" @click="openEditor(e)">
        <UnitTile :unit="e.unit" />
        <div class="row-body">
          <div class="row-title">{{ e.title }}</div>
          <div class="row-sub admin-row-meta">
            <span class="badge" :class="e.status === 'published' ? 'badge--success' : ''">{{ e.status === 'published' ? '已發布' : '草稿' }}</span>
            <span v-if="e.sample" class="badge badge--warning">範例</span>
            <span class="num">{{ formatDate(e.startAt) }} {{ e.allDay ? '' : formatTime(e.startAt) }}</span>
          </div>
        </div>
        <q-icon class="row-chevron" :name="symRoundedChevronRight" />
      </button>
      <EmptyState v-if="!loading && !items.length" :icon="symRoundedEvent" title="還沒有活動" />
    </div>

    <q-dialog v-model="editorOpen" :position="$q.screen.lt.sm ? 'bottom' : 'standard'">
      <form class="sheet" @submit.prevent="save">
        <div class="sheet-bar">
          <button class="btn btn--plain" type="button" @click="editorOpen = false">取消</button>
          <span class="sheet-title">{{ editingId ? '編輯活動' : '新增活動' }}</span>
          <button class="btn btn--plain strong" type="submit" :disabled="saving">儲存</button>
        </div>
        <div class="sheet-body">
          <div class="group">
            <div class="form-row">
              <label for="e-title">名稱</label>
              <input id="e-title" v-model="form.title" class="input" maxlength="120" required />
            </div>
            <div class="form-row">
              <label for="e-unit">主辦</label>
              <select id="e-unit" v-model="form.unit" class="input">
                <option v-for="u in UNITS" :key="u.key" :value="u.key">{{ u.name }}</option>
              </select>
            </div>
            <div class="form-row">
              <label for="e-loc">地點</label>
              <input id="e-loc" v-model="form.location" class="input" maxlength="80" placeholder="選填" />
            </div>
          </div>

          <div class="group gap">
            <div class="form-row">
              <label for="e-allday" class="grow">全天</label>
              <input id="e-allday" v-model="form.allDay" class="switch" type="checkbox" role="switch" />
            </div>
            <div class="form-row">
              <label for="e-start">開始</label>
              <input id="e-start" v-model="start" class="input" :type="form.allDay ? 'date' : 'datetime-local'" required />
            </div>
            <div class="form-row">
              <label for="e-end">結束</label>
              <input id="e-end" v-model="end" class="input" :type="form.allDay ? 'date' : 'datetime-local'" />
            </div>
          </div>

          <div class="group gap">
            <div class="form-row form-row--stack">
              <label for="e-desc">說明</label>
              <textarea id="e-desc" v-model="form.description" class="input" maxlength="4000" placeholder="選填" />
            </div>
            <div class="form-row">
              <label for="e-link">連結</label>
              <input id="e-link" v-model.trim="form.link" class="input" type="url" placeholder="https://（選填）" />
            </div>
          </div>

          <div class="group gap">
            <div class="form-row">
              <label for="e-pub" class="grow">發布到網站</label>
              <input id="e-pub" v-model="published" class="switch" type="checkbox" role="switch" />
            </div>
          </div>

          <p v-if="error" class="field-error" role="alert">{{ error }}</p>
          <button v-if="editingId" class="btn btn--destructive btn--block gap" type="button" @click="remove">刪除活動</button>
        </div>
      </form>
    </q-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Timestamp } from 'firebase/firestore';
import { symRoundedAdd, symRoundedChevronRight, symRoundedEvent } from '@quasar/extras/material-symbols-rounded';
import EmptyState from 'components/EmptyState.vue';
import PageTitle from 'components/PageTitle.vue';
import UnitTile from 'components/UnitTile.vue';
import { UNITS } from 'src/data/org';
import { listAll, removeRecord, saveEvent, type EventInput } from 'src/services/content';
import { confirmAction, toast, toastError } from 'src/utils/dialogs';
import { formatDate, formatTime, fromLocalInput, isHttpUrl, toDateInput, toLocalInput } from 'src/utils/format';
import type { CouncilEvent } from 'src/types/models';

const route = useRoute();
const router = useRouter();
const items = ref<CouncilEvent[]>([]);
const loading = ref(true);
const editorOpen = ref(false);
const editingId = ref<string | null>(null);
const saving = ref(false);
const error = ref('');

const blank = (): EventInput => ({
  title: '',
  description: '',
  location: '',
  unit: 'activity',
  startAt: Timestamp.now(),
  endAt: null,
  allDay: false,
  link: '',
  status: 'published',
});
const form = reactive<EventInput>(blank());
const start = ref('');
const end = ref('');
const published = ref(true);

// Switching 全天 changes the input type; keep the typed values valid.
watch(
  () => form.allDay,
  (allDay) => {
    const convert = (v: string) => (!v ? v : allDay ? v.slice(0, 10) : v.length === 10 ? `${v}T09:00` : v);
    start.value = convert(start.value);
    end.value = convert(end.value);
  },
);

async function load() {
  try {
    const all = await listAll<CouncilEvent>('events');
    items.value = all.sort((a, b) => b.startAt.toMillis() - a.startAt.toMillis());
  } catch (e) {
    toastError(e);
  } finally {
    loading.value = false;
  }
}

function openEditor(e: CouncilEvent | null) {
  error.value = '';
  editingId.value = e?.id ?? null;
  const { id: _id, createdAt: _c, updatedAt: _u, createdBy: _cb, updatedBy: _ub, ...rest } = e ?? { ...blank(), id: '' };
  Object.assign(form, blank(), rest);
  const toInput = form.allDay ? toDateInput : toLocalInput;
  start.value = e ? toInput(e.startAt) : '';
  end.value = e?.endAt ? toInput(e.endAt) : '';
  published.value = form.status === 'published';
  editorOpen.value = true;
}

async function save() {
  error.value = '';
  form.title = form.title.trim();
  const s = fromLocalInput(start.value);
  const en = fromLocalInput(end.value);
  if (!form.title) return void (error.value = '請填寫名稱');
  if (!s) return void (error.value = '請選擇開始時間');
  if (en && en.toMillis() < s.toMillis()) return void (error.value = '結束時間早於開始時間');
  if (form.link && !isHttpUrl(form.link)) return void (error.value = '連結需是 https:// 開頭的網址');
  saving.value = true;
  try {
    await saveEvent(editingId.value, { ...form, startAt: s, endAt: en, status: published.value ? 'published' : 'draft' });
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
  if (!(await confirmAction({ title: '刪除這個活動？', ok: '刪除', destructive: true }))) return;
  try {
    await removeRecord('events', editingId.value);
    editorOpen.value = false;
    toast('已刪除');
    await load();
  } catch (e) {
    toastError(e);
  }
}

onMounted(async () => {
  await load();
  if (route.query.new) {
    void router.replace({ query: {} });
    openEditor(null);
  }
});
</script>

<style scoped lang="scss" src="../../css/pages/admin-sheet.scss"></style>
