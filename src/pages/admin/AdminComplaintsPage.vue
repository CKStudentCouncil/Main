<template>
  <div>
    <PageTitle title="申訴" />

    <div class="admin-toolbar">
      <div class="segmented" role="group" aria-label="狀態">
        <button v-for="s in FILTERS" :key="s.key" type="button" :aria-pressed="filter === s.key" @click="filter = s.key">
          {{ s.label }}<span v-if="s.key !== 'all'" class="num seg-count">{{ countOf(s.key) }}</span>
        </button>
      </div>
    </div>

    <div class="group">
      <div v-if="loading" class="list-row"><div class="skeleton" style="height: 20px; width: 60%" /></div>
      <button v-for="c in shown" :key="c.id" class="list-row complaint-row" type="button" @click="open(c)">
        <span class="dot" :class="{ unread: c.status === 'new' }" aria-hidden="true" />
        <div class="row-body">
          <div class="row-title" :class="{ strong: c.status === 'new' }">{{ c.subject }}</div>
          <div class="row-sub admin-row-meta">
            <span class="badge" :class="STATUS[c.status].cls">{{ STATUS[c.status].label }}</span>
            <span>{{ c.unit === 'other' ? '未指定' : unitOf(c.unit)?.short }}</span>
            <span>·</span>
            <span>{{ c.anonymous ? '匿名' : c.name || '未留姓名' }}</span>
            <span>·</span>
            <span class="num">{{ formatRelative(c.createdAt) }}</span>
          </div>
        </div>
        <q-icon class="row-chevron" :name="symRoundedChevronRight" />
      </button>
      <EmptyState v-if="!loading && !shown.length" :icon="symRoundedInbox" title="沒有申訴" />
    </div>

    <q-dialog v-model="sheetOpen" :position="$q.screen.lt.sm ? 'bottom' : 'standard'">
      <form v-if="current" class="sheet" @submit.prevent="save">
        <div class="sheet-bar">
          <button class="btn btn--plain" type="button" @click="sheetOpen = false">關閉</button>
          <span class="sheet-title">申訴</span>
          <button class="btn btn--plain strong" type="submit" :disabled="saving">儲存</button>
        </div>
        <div class="sheet-body">
          <h3 class="t-title3">{{ current.subject }}</h3>
          <p class="t-footnote label-2 meta num">
            {{ formatFullDate(current.createdAt) }} {{ formatTime(current.createdAt) }} · 編號 {{ referenceOf(current.id) }}
          </p>
          <div class="group body-card">
            <p class="body">{{ current.body }}</p>
          </div>

          <h4 class="group-header gap">申訴人</h4>
          <div class="group">
            <template v-if="current.anonymous">
              <div class="list-row"><span class="row-title label-2">匿名</span></div>
            </template>
            <template v-else>
              <div class="list-row"><span class="row-title">姓名</span><span class="row-value">{{ current.name || '—' }}</span></div>
              <div class="list-row"><span class="row-title">班級座號</span><span class="row-value num">{{ current.className || '—' }}</span></div>
              <div class="list-row"><span class="row-title">聯絡方式</span><span class="row-value contact">{{ current.contact || '—' }}</span></div>
            </template>
            <div class="list-row">
              <span class="row-title">對象</span>
              <span class="row-value">{{ current.unit === 'other' ? '未指定' : unitOf(current.unit)?.name }}</span>
            </div>
          </div>

          <h4 class="group-header gap">處理</h4>
          <div class="group">
            <div class="form-row">
              <label for="c-status">狀態</label>
              <select id="c-status" v-model="status" class="input">
                <option v-for="(s, key) in STATUS" :key="key" :value="key">{{ s.label }}</option>
              </select>
            </div>
            <div class="form-row form-row--stack">
              <label for="c-reply">回覆</label>
              <textarea id="c-reply" v-model="reply" class="input" maxlength="4000" placeholder="申訴人會在「我的申訴」看到這段回覆" />
            </div>
          </div>
          <p class="group-footer">
            回覆會顯示給申訴人，請勿寫入內部討論
            <template v-if="current.handledByName">上次處理：{{ current.handledByName }}，{{ formatRelative(current.updatedAt) }}</template>
          </p>
          <button v-if="hasRole('super_admin')" class="btn btn--destructive btn--block gap" type="button" @click="remove">刪除申訴</button>
        </div>
      </form>
    </q-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { symRoundedChevronRight, symRoundedInbox } from '@quasar/extras/material-symbols-rounded';
import EmptyState from 'components/EmptyState.vue';
import PageTitle from 'components/PageTitle.vue';
import { unitOf } from 'src/data/org';
import { hasRole } from 'src/services/auth';
import { listComplaints, removeRecord, updateComplaint } from 'src/services/content';
import { confirmAction, toast, toastError } from 'src/utils/dialogs';
import { formatFullDate, formatRelative, formatTime } from 'src/utils/format';
import { referenceOf } from 'src/utils/reference';
import type { Complaint, ComplaintStatus } from 'src/types/models';

const STATUS: Record<ComplaintStatus, { label: string; cls: string }> = {
  new: { label: '新的', cls: 'badge--tint' },
  processing: { label: '處理中', cls: 'badge--warning' },
  closed: { label: '已結案', cls: 'badge--success' },
};
const FILTERS = [
  { key: 'new', label: '新的' },
  { key: 'processing', label: '處理中' },
  { key: 'closed', label: '已結案' },
  { key: 'all', label: '全部' },
] as const;

const items = ref<Complaint[]>([]);
const loading = ref(true);
const filter = ref<(typeof FILTERS)[number]['key']>('new');
const sheetOpen = ref(false);
const current = ref<Complaint | null>(null);
const status = ref<ComplaintStatus>('new');
const reply = ref('');
const saving = ref(false);

const shown = computed(() => items.value.filter((c) => filter.value === 'all' || c.status === filter.value));
const countOf = (key: ComplaintStatus) => items.value.filter((c) => c.status === key).length;

async function load() {
  try {
    items.value = await listComplaints();
  } catch (e) {
    toastError(e);
  } finally {
    loading.value = false;
  }
}

function open(c: Complaint) {
  current.value = c;
  // Opening a new complaint marks it as being handled.
  status.value = c.status === 'new' ? 'processing' : c.status;
  reply.value = c.reply;
  sheetOpen.value = true;
}

async function save() {
  if (!current.value) return;
  saving.value = true;
  try {
    await updateComplaint(current.value.id, { status: status.value, reply: reply.value.trim() });
    toast('已儲存');
    sheetOpen.value = false;
    await load();
  } catch (e) {
    toastError(e);
  } finally {
    saving.value = false;
  }
}

async function remove() {
  if (!current.value) return;
  if (!(await confirmAction({ title: '刪除這則申訴？', message: '申訴人也將看不到它無法復原', ok: '刪除', destructive: true })))
    return;
  try {
    await removeRecord('complaints', current.value.id);
    sheetOpen.value = false;
    toast('已刪除');
    await load();
  } catch (e) {
    toastError(e);
  }
}

onMounted(load);
</script>

<style scoped lang="scss">
.seg-count {
  margin-left: 6px;
  color: var(--ink-2);
  font-weight: 500;
}

.complaint-row {
  align-items: flex-start;
  padding-top: 12px;
  padding-bottom: 12px;
  --row-inset: 34px;
}

.dot {
  flex: none;
  width: 10px;
  height: 10px;
  margin-top: 6px;
  border-radius: 50%;

  &.unread {
    background: var(--tint);
  }
}

.strong {
  font-weight: 600;
}

.meta {
  margin: 6px 0 16px;
}

.body-card {
  padding: 14px 16px;
}

.body {
  white-space: pre-wrap;
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.contact {
  white-space: normal;
  overflow-wrap: anywhere;
  text-align: right;
}

.gap {
  margin-top: 24px;
}

.form-row > label {
  width: 72px;
}
</style>
