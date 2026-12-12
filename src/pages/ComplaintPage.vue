<template>
  <div class="container page complaint">
    <PageTitle title="申訴窗口">你的申訴只有班聯會幹部看得到可以匿名送出</PageTitle>

    <div class="layout">
      <form v-if="!sentId" class="form" novalidate @submit.prevent="submit">
        <div class="group">
          <div class="form-row">
            <label for="c-subject">主旨</label>
            <input id="c-subject" v-model.trim="form.subject" class="input" maxlength="80" placeholder="一句話說明" required />
          </div>
          <div class="form-row">
            <label for="c-unit">對象</label>
            <select id="c-unit" v-model="form.unit" class="input">
              <option value="other">不確定／其他</option>
              <option v-for="u in UNITS" :key="u.key" :value="u.key">{{ u.name }}</option>
            </select>
          </div>
          <div class="form-row form-row--stack">
            <label for="c-body">內容</label>
            <textarea
              id="c-body"
              v-model="form.body"
              class="input"
              maxlength="4000"
              placeholder="發生了什麼事？希望班聯會怎麼協助？"
              required
            />
          </div>
        </div>
        <p class="group-footer num">{{ form.body.length }} / 4000</p>

        <div class="group gap">
          <div class="form-row">
            <label for="c-anon" class="grow">匿名送出</label>
            <input id="c-anon" v-model="form.anonymous" class="switch" type="checkbox" role="switch" />
          </div>
          <template v-if="!form.anonymous">
            <div class="form-row">
              <label for="c-name">姓名</label>
              <input id="c-name" v-model.trim="form.name" class="input" maxlength="40" autocomplete="name" />
            </div>
            <div class="form-row">
              <label for="c-class">班級座號</label>
              <input id="c-class" v-model.trim="form.className" class="input" maxlength="20" inputmode="numeric" placeholder="例如 21003" />
            </div>
            <div class="form-row">
              <label for="c-contact">聯絡方式</label>
              <input id="c-contact" v-model.trim="form.contact" class="input" maxlength="120" placeholder="Email 或 IG" />
            </div>
          </template>
        </div>
        <p class="group-footer">{{ form.anonymous ? '匿名時幹部無法主動聯絡你，回覆會顯示在下方「我的申訴」' : '留下聯絡方式，幹部可以直接回覆你' }}</p>

        <p v-if="error" class="field-error" role="alert">{{ error }}</p>
        <button class="btn btn--filled btn--block submit" type="submit" :disabled="sending">
          {{ sending ? '送出中…' : '送出申訴' }}
        </button>
      </form>

      <div v-else class="group sent" role="status">
        <q-icon :name="symRoundedCheckCircle" class="sent-icon" />
        <p class="t-title3">已送出</p>
        <p class="t-subhead label-2">申訴編號 <span class="num">{{ referenceOf(sentId) }}</span></p>
        <button class="btn btn--gray btn--small" type="button" @click="reset">再寫一則</button>
      </div>

      <aside class="mine" aria-labelledby="mine-title">
        <h2 id="mine-title" class="group-header">我的申訴</h2>
        <div class="group">
          <div v-for="c in mine" :key="c.id" class="list-row mine-row">
            <div class="row-body">
              <div class="mine-top">
                <span class="row-title">{{ c.subject }}</span>
                <span class="badge" :class="STATUS[c.status].cls">{{ STATUS[c.status].label }}</span>
              </div>
              <div class="row-sub num">{{ formatDate(c.createdAt) }}</div>
              <p v-if="c.reply" class="reply"><strong>幹部回覆</strong>{{ c.reply }}</p>
            </div>
          </div>
          <div v-if="!mine.length" class="list-row"><span class="row-title label-2 t-subhead">在這個瀏覽器送出的申訴會顯示在這裡</span></div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { symRoundedCheckCircle } from '@quasar/extras/material-symbols-rounded';
import PageTitle from 'components/PageTitle.vue';
import { UNITS } from 'src/data/org';
import { initAuth } from 'src/services/auth';
import { listMyComplaints, submitComplaint, type ComplaintInput } from 'src/services/content';
import { formatDate } from 'src/utils/format';
import { referenceOf } from 'src/utils/reference';
import type { Complaint, ComplaintStatus } from 'src/types/models';

const STATUS: Record<ComplaintStatus, { label: string; cls: string }> = {
  new: { label: '已收到', cls: 'badge--tint' },
  processing: { label: '處理中', cls: 'badge--warning' },
  closed: { label: '已結案', cls: 'badge--success' },
};

const blank = (): ComplaintInput => ({
  subject: '',
  body: '',
  unit: 'other',
  anonymous: true,
  name: '',
  className: '',
  contact: '',
});

const form = reactive<ComplaintInput>(blank());
const sending = ref(false);
const error = ref('');
const sentId = ref('');
const mine = ref<Complaint[]>([]);

async function refreshMine() {
  await initAuth();
  mine.value = await listMyComplaints().catch(() => []);
}

async function submit() {
  error.value = '';
  if (!form.subject) return void (error.value = '請填寫主旨');
  if (form.body.trim().length < 10) return void (error.value = '內容至少 10 個字，幹部才能了解狀況');
  sending.value = true;
  try {
    sentId.value = await submitComplaint({ ...form, body: form.body.trim() });
    await refreshMine();
  } catch (e) {
    const code = (e as { code?: string }).code ?? '';
    error.value =
      code === 'permission-denied'
        ? '一分鐘內只能送出一則申訴，請稍後再試'
        : code === 'auth/operation-not-allowed' || code === 'auth/admin-restricted-operation'
          ? '申訴功能尚未開放，請改用 Instagram 聯絡班聯會'
          : '送出失敗，請檢查網路連線後再試一次';
  } finally {
    sending.value = false;
  }
}

function reset() {
  Object.assign(form, blank());
  sentId.value = '';
}

onMounted(refreshMine);
</script>

<style scoped lang="scss" src="../css/pages/complaint.scss"></style>
