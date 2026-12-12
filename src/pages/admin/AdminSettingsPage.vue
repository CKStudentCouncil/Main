<template>
  <div>
    <PageTitle title="網站設定" />

    <form @submit.prevent="save">
      <h2 class="group-header">屆期</h2>
      <div class="group">
        <div class="form-row">
          <label for="s-term">現任屆期</label>
          <select id="s-term" v-model="form.currentTerm" class="input">
            <option v-for="t in form.terms" :key="t" :value="t">{{ termLabel(t) }}（{{ t }}）</option>
          </select>
        </div>
        <div class="form-row form-row--stack">
          <span class="form-label">所有屆期</span>
          <div class="terms">
            <span v-for="t in form.terms" :key="t" class="term-chip num">
              {{ t }}
              <button
                type="button"
                class="term-remove"
                :aria-label="`移除 ${t}`"
                :disabled="t === form.currentTerm"
                @click="form.terms = form.terms.filter((x) => x !== t)"
              >
                <q-icon :name="symRoundedClose" />
              </button>
            </span>
          </div>
        </div>
        <div class="form-row">
          <label for="s-newterm">新增屆期</label>
          <input id="s-newterm" v-model.trim="newTerm" class="input num" placeholder="例如 81-2" @keydown.enter.prevent="addTerm" />
          <button class="btn btn--tinted btn--small" type="button" @click="addTerm">新增</button>
        </div>
      </div>
      <p class="group-footer">格式為「屆次-期間」，1 為第一期間（8 月至 1 月），2 為第二期間（2 月至 7 月）每學期開始時新增並切換現任屆期</p>

      <h2 class="group-header gap">首頁</h2>
      <div class="group">
        <div class="form-row form-row--stack">
          <label for="s-lead">簡介</label>
          <input id="s-lead" v-model="form.lead" class="input" maxlength="60" />
        </div>
        <div class="form-row">
          <label for="s-email">聯絡信箱</label>
          <input id="s-email" v-model.trim="form.email" class="input" type="email" placeholder="選填，顯示在頁尾" />
        </div>
      </div>

      <h2 class="group-header gap">Instagram 帳號</h2>
      <div class="group">
        <div v-for="(label, key) in INSTAGRAM_LABELS" :key="key" class="form-row">
          <label :for="`s-ig-${key}`">{{ label }}</label>
          <span class="at">@</span>
          <input :id="`s-ig-${key}`" v-model.trim="form.instagram[key]" class="input" maxlength="30" autocapitalize="off" />
        </div>
      </div>
      <p class="group-footer">主帳號每屆會換名稱（例如 cksc.81th），換屆時記得更新</p>

      <p v-if="error" class="field-error" role="alert">{{ error }}</p>
      <div class="admin-actions">
        <button class="btn btn--filled" type="submit" :disabled="saving">{{ saving ? '儲存中…' : '儲存設定' }}</button>
      </div>
    </form>

    <template v-if="hasRole('developer')">
      <h2 class="group-header gap-lg">開發者工具</h2>
      <div class="group">
        <button class="list-row" type="button" :disabled="busy" @click="seed">
          <div class="row-body">
            <div class="row-title tint">建立範例內容</div>
            <div class="row-sub">公告、活動、預決算、刊物與名單各數筆，標題標有【範例】</div>
          </div>
        </button>
        <button class="list-row" type="button" :disabled="busy" @click="clear">
          <div class="row-body">
            <div class="row-title danger">刪除所有範例內容</div>
            <div class="row-sub">只刪除標記為範例的資料</div>
          </div>
        </button>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { symRoundedClose } from '@quasar/extras/material-symbols-rounded';
import PageTitle from 'components/PageTitle.vue';
import { INSTAGRAM_LABELS, TERM_PATTERN, termLabel } from 'src/data/org';
import { hasRole } from 'src/services/auth';
import { clearSampleContent, copySettings, loadSettings, saveSettings, seedSampleContent, site } from 'src/services/content';
import { confirmAction, toast, toastError } from 'src/utils/dialogs';
import type { SiteSettings } from 'src/types/models';

const form = reactive<SiteSettings>(copySettings(site.settings));
const newTerm = ref('');
const saving = ref(false);
const busy = ref(false);
const error = ref('');

void loadSettings(true).then(() => Object.assign(form, copySettings(site.settings)));

function sortTerms(list: string[]) {
  const key = (t: string) => {
    const [s, p] = t.split('-').map(Number);
    return (s ?? 0) * 10 + (p ?? 0);
  };
  return [...new Set(list)].sort((a, b) => key(b) - key(a));
}

function addTerm() {
  error.value = '';
  if (!TERM_PATTERN.test(newTerm.value)) return void (error.value = '屆期格式不正確，例如 81-2');
  form.terms = sortTerms([...form.terms, newTerm.value]);
  newTerm.value = '';
}

async function save() {
  error.value = '';
  if (!form.terms.includes(form.currentTerm)) return void (error.value = '現任屆期必須在屆期清單中');
  if (!form.lead.trim()) return void (error.value = '請填寫首頁簡介');
  for (const [k, v] of Object.entries(form.instagram)) form.instagram[k as keyof SiteSettings['instagram']] = v.replace(/^@/, '');
  saving.value = true;
  try {
    await saveSettings({ ...form, lead: form.lead.trim(), terms: sortTerms(form.terms) });
    toast('已儲存設定');
  } catch (e) {
    toastError(e);
  } finally {
    saving.value = false;
  }
}

async function seed() {
  if (!(await confirmAction({ title: '建立範例內容？', message: '會新增數筆標示為範例的公開資料', ok: '建立' }))) return;
  busy.value = true;
  try {
    toast(`已建立 ${await seedSampleContent(site.settings.currentTerm)} 筆範例內容`);
  } catch (e) {
    toastError(e);
  } finally {
    busy.value = false;
  }
}

async function clear() {
  if (!(await confirmAction({ title: '刪除所有範例內容？', ok: '刪除', destructive: true }))) return;
  busy.value = true;
  try {
    toast(`已刪除 ${await clearSampleContent()} 筆範例內容`);
  } catch (e) {
    toastError(e);
  } finally {
    busy.value = false;
  }
}
</script>

<style scoped lang="scss">
.gap {
  margin-top: 28px;
}

.gap-lg {
  margin-top: 48px;
}

.form-row > label,
.form-row > .form-label {
  width: 96px;
}

.terms {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 4px 0;
}

.term-chip {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 32px;
  padding: 0 4px 0 12px;
  border-radius: 980px;
  background: var(--fill);
  font-size: 15px;
}

.term-remove {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--ink-2);
  cursor: pointer;

  &:disabled {
    opacity: 0.3;
    cursor: default;
  }
}

.at {
  color: var(--ink-2);
  margin-right: -8px;
}

.tint {
  color: var(--tint);
}

.danger {
  color: var(--danger);
}

.field-error {
  padding-left: 0;
  margin-top: 16px;
}
</style>
