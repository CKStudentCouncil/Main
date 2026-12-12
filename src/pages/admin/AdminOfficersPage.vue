<template>
  <div>
    <PageTitle title="幹部名單">
      <template #actions>
        <label>
          <span class="sr-only">屆期</span>
          <select v-model="term" class="pill-select">
            <option v-for="t in site.settings.terms" :key="t" :value="t">{{ termLabel(t) }}（{{ t }}）</option>
          </select>
        </label>
      </template>
    </PageTitle>
    <p class="admin-hint intro">依行政部門組織法第 9 條，任命後一日內公告名單會顯示在「幹部名單」與各單位頁面</p>

    <div class="units">
      <section v-for="u in UNITS" :key="u.key">
        <div class="unit-head">
          <h2 class="group-header unit-title"><UnitTile :unit="u.key" size="xs" />{{ u.name }}</h2>
          <button class="btn btn--plain btn--small" type="button" @click="openEditor(null, u.key)">
            <q-icon :name="symRoundedAdd" />新增
          </button>
        </div>
        <div class="group">
          <button v-for="o in byUnit(u.key)" :key="o.id" class="list-row" type="button" @click="openEditor(o)">
            <span class="position">{{ o.position }}</span>
            <span class="row-body row-title">{{ o.name }}</span>
            <span v-if="o.detail" class="row-value t-subhead">{{ o.detail }}</span>
            <q-icon class="row-chevron" :name="symRoundedChevronRight" />
          </button>
          <div v-if="!loading && !byUnit(u.key).length" class="list-row"><span class="row-title label-2 t-subhead">尚無名單</span></div>
          <div v-if="loading" class="list-row"><div class="skeleton" style="height: 18px; width: 40%" /></div>
        </div>
      </section>
    </div>

    <q-dialog v-model="editorOpen" :position="$q.screen.lt.sm ? 'bottom' : 'standard'">
      <form class="sheet" @submit.prevent="save">
        <div class="sheet-bar">
          <button class="btn btn--plain" type="button" @click="editorOpen = false">取消</button>
          <span class="sheet-title">{{ editingId ? '編輯幹部' : '新增幹部' }}</span>
          <button class="btn btn--plain strong" type="submit" :disabled="saving">儲存</button>
        </div>
        <div class="sheet-body">
          <div class="group">
            <div class="form-row">
              <label for="o-unit">單位</label>
              <select id="o-unit" v-model="form.unit" class="input">
                <option v-for="u in UNITS" :key="u.key" :value="u.key">{{ u.name }}</option>
              </select>
            </div>
            <div class="form-row">
              <label for="o-pos">職稱</label>
              <input id="o-pos" v-model="form.position" class="input" list="o-positions" maxlength="20" required />
              <datalist id="o-positions">
                <option v-for="p in unitOf(form.unit)?.positions ?? []" :key="p" :value="p" />
              </datalist>
            </div>
            <div class="form-row">
              <label for="o-name">姓名</label>
              <input id="o-name" v-model="form.name" class="input" maxlength="40" required />
            </div>
            <div class="form-row">
              <label for="o-detail">備註</label>
              <input id="o-detail" v-model="form.detail" class="input" maxlength="30" placeholder="選填，例如班級" />
            </div>
            <div class="form-row">
              <label for="o-order">排序</label>
              <input id="o-order" v-model.number="form.order" class="input num" type="number" min="0" max="999" />
            </div>
          </div>
          <p class="group-footer">數字小的排前面屆期：{{ termLabel(form.term) }}</p>
          <p v-if="error" class="field-error" role="alert">{{ error }}</p>
          <button v-if="editingId" class="btn btn--destructive btn--block gap" type="button" @click="remove">移除</button>
        </div>
      </form>
    </q-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import { symRoundedAdd, symRoundedChevronRight } from '@quasar/extras/material-symbols-rounded';
import PageTitle from 'components/PageTitle.vue';
import UnitTile from 'components/UnitTile.vue';
import { UNITS, termLabel, unitOf } from 'src/data/org';
import { listOfficers, loadSettings, removeRecord, saveOfficer, site, type OfficerInput } from 'src/services/content';
import { confirmAction, toast, toastError } from 'src/utils/dialogs';
import type { Officer, UnitKey } from 'src/types/models';

const term = ref(site.settings.currentTerm);
const people = ref<Officer[]>([]);
const loading = ref(true);
const editorOpen = ref(false);
const editingId = ref<string | null>(null);
const saving = ref(false);
const error = ref('');
const form = reactive<OfficerInput>({ term: '', unit: 'chair', position: '', name: '', detail: '', order: 0 });

const byUnit = (key: UnitKey) => people.value.filter((p) => p.unit === key);

async function load() {
  loading.value = true;
  try {
    people.value = await listOfficers(term.value);
  } catch (e) {
    toastError(e);
  } finally {
    loading.value = false;
  }
}

function openEditor(o: Officer | null, unit?: UnitKey) {
  error.value = '';
  editingId.value = o?.id ?? null;
  if (o) {
    Object.assign(form, { term: o.term, unit: o.unit, position: o.position, name: o.name, detail: o.detail, order: o.order });
    if (o.sample) Object.assign(form, { sample: true });
  } else {
    const key = unit ?? 'chair';
    const count = byUnit(key).length;
    Object.assign(form, {
      term: term.value,
      unit: key,
      position: unitOf(key)?.positions[Math.min(count, (unitOf(key)?.positions.length ?? 1) - 1)] ?? '',
      name: '',
      detail: '',
      order: (count + 1) * 10,
    });
    delete (form as Partial<Officer>).sample;
  }
  editorOpen.value = true;
}

async function save() {
  error.value = '';
  form.name = form.name.trim();
  form.position = form.position.trim();
  if (!form.position || !form.name) return void (error.value = '請填寫職稱與姓名');
  if (!Number.isInteger(form.order) || form.order < 0) form.order = 0;
  saving.value = true;
  try {
    await saveOfficer(editingId.value, { ...form });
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
  if (!(await confirmAction({ title: `從名單移除 ${form.name}？`, ok: '移除', destructive: true }))) return;
  try {
    await removeRecord('officers', editingId.value);
    editorOpen.value = false;
    toast('已移除');
    await load();
  } catch (e) {
    toastError(e);
  }
}

watch(term, load);
void loadSettings().then(() => {
  if (term.value !== site.settings.currentTerm && !people.value.length) term.value = site.settings.currentTerm;
  else void load();
});
</script>

<style scoped lang="scss" src="../../css/pages/admin-officers.scss"></style>
