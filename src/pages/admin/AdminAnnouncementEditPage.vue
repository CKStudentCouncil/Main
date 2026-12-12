<template>
  <div>
    <router-link class="back" :to="{ name: 'admin-announcements' }"><q-icon :name="symRoundedChevronLeft" />公告</router-link>
    <PageTitle :title="isNew ? '新增公告' : '編輯公告'">
      <template #actions>
        <div class="segmented" role="group" aria-label="檢視">
          <button type="button" :aria-pressed="!preview" @click="preview = false">編輯</button>
          <button type="button" :aria-pressed="preview" @click="preview = true">預覽</button>
        </div>
      </template>
    </PageTitle>

    <div v-if="loading" class="group"><div class="list-row"><div class="skeleton" style="height: 20px; width: 50%" /></div></div>

    <template v-else-if="!preview">
      <div class="group">
        <div class="form-row">
          <label for="a-title">標題</label>
          <input id="a-title" v-model="form.title" class="input" maxlength="120" required />
        </div>
        <div class="form-row">
          <label for="a-unit">發布單位</label>
          <select id="a-unit" v-model="form.unit" class="input">
            <option v-for="u in UNITS" :key="u.key" :value="u.key">{{ u.name }}</option>
          </select>
        </div>
        <div class="form-row">
          <label for="a-date">發布時間</label>
          <input id="a-date" v-model="publishedAt" class="input" type="datetime-local" />
        </div>
        <div class="form-row">
          <label for="a-pin" class="grow">置頂</label>
          <input id="a-pin" v-model="form.pinned" class="switch" type="checkbox" role="switch" />
        </div>
      </div>

      <div class="group gap">
        <FileField v-model="form.coverUrl" label="封面圖片（選填）" accept="image/*" show-preview />
      </div>

      <div class="group gap">
        <div class="form-row form-row--stack">
          <label for="a-body">內容</label>
          <textarea id="a-body" v-model="form.body" class="input body-input" maxlength="20000" />
        </div>
      </div>
      <p class="group-footer">空一行分段；以「- 」開頭成為清單，「## 」開頭成為小標題；網址會自動變成連結</p>
    </template>

    <article v-else class="card preview-card">
      <div class="issuer"><UnitTile :unit="form.unit" /><span>{{ unitOf(form.unit)?.name }}</span></div>
      <h1 class="t-title1">{{ form.title || '（未命名）' }}</h1>
      <img v-if="form.coverUrl" class="cover" :src="form.coverUrl" alt="" />
      <RichText :body="form.body" />
    </article>

    <p v-if="error" class="field-error" role="alert">{{ error }}</p>

    <div class="admin-actions">
      <button class="btn btn--filled" type="button" :disabled="saving" @click="save('published')">
        {{ form.status === 'published' && !isNew ? '更新' : '發布' }}
      </button>
      <button class="btn btn--gray" type="button" :disabled="saving" @click="save('draft')">
        {{ form.status === 'published' && !isNew ? '改為草稿' : '儲存草稿' }}
      </button>
      <span class="spacer" />
      <router-link v-if="!isNew && form.status === 'published'" class="btn btn--plain" :to="{ name: 'news-detail', params: { id } }" target="_blank">
        在網站上查看
      </router-link>
      <button v-if="!isNew" class="btn btn--destructive" type="button" :disabled="saving" @click="remove">刪除</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Timestamp } from 'firebase/firestore';
import { symRoundedChevronLeft } from '@quasar/extras/material-symbols-rounded';
import FileField from 'components/admin/FileField.vue';
import PageTitle from 'components/PageTitle.vue';
import RichText from 'components/RichText.vue';
import UnitTile from 'components/UnitTile.vue';
import { UNITS, unitOf } from 'src/data/org';
import { getAnnouncement, removeRecord, saveAnnouncement, type AnnouncementInput } from 'src/services/content';
import { confirmAction, toast, toastError } from 'src/utils/dialogs';
import { fromLocalInput, isHttpUrl, toLocalInput } from 'src/utils/format';
import type { PublishStatus } from 'src/types/models';

const route = useRoute();
const router = useRouter();
const id = computed(() => String(route.params.id));
const isNew = computed(() => id.value === 'new');

const form = reactive<AnnouncementInput>({
  title: '',
  body: '',
  unit: 'chair',
  coverUrl: '',
  pinned: false,
  status: 'draft',
  publishedAt: Timestamp.now(),
  authorName: '',
});
const publishedAt = ref(toLocalInput(new Date()));
const loading = ref(!isNew.value);
const saving = ref(false);
const preview = ref(false);
const error = ref('');

onMounted(async () => {
  if (isNew.value) return;
  const a = await getAnnouncement(id.value);
  if (!a) {
    toast('找不到這則公告');
    void router.replace({ name: 'admin-announcements' });
    return;
  }
  Object.assign(form, {
    title: a.title,
    body: a.body,
    unit: a.unit,
    coverUrl: a.coverUrl,
    pinned: a.pinned,
    status: a.status,
    publishedAt: a.publishedAt,
    authorName: a.authorName,
    ...(a.sample ? { sample: true } : {}),
  });
  publishedAt.value = toLocalInput(a.publishedAt);
  loading.value = false;
});

async function save(status: PublishStatus) {
  error.value = '';
  form.title = form.title.trim();
  if (!form.title) return void (error.value = '請填寫標題');
  if (status === 'published' && form.body.trim().length < 2) return void (error.value = '發布前請填寫內容');
  if (form.coverUrl && !isHttpUrl(form.coverUrl)) return void (error.value = '封面圖片需是 https:// 開頭的網址');
  const when = fromLocalInput(publishedAt.value) ?? Timestamp.now();
  saving.value = true;
  try {
    const newId = await saveAnnouncement(isNew.value ? null : id.value, { ...form, status, publishedAt: when });
    form.status = status;
    toast(status === 'published' ? '已發布' : '已儲存草稿');
    if (isNew.value) void router.replace({ name: 'admin-announcement', params: { id: newId } });
  } catch (e) {
    toastError(e);
  } finally {
    saving.value = false;
  }
}

async function remove() {
  const ok = await confirmAction({ title: '刪除這則公告？', message: '刪除後無法復原', ok: '刪除', destructive: true });
  if (!ok) return;
  try {
    await removeRecord('announcements', id.value);
    toast('已刪除');
    void router.replace({ name: 'admin-announcements' });
  } catch (e) {
    toastError(e);
  }
}
</script>

<style scoped lang="scss" src="../../css/pages/admin-edit.scss"></style>
