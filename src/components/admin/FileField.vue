<template>
  <div class="form-row form-row--stack file-field">
    <label :for="id">{{ label }}</label>
    <div class="file-line">
      <input
        :id="id"
        class="input"
        type="url"
        inputmode="url"
        :value="modelValue"
        :placeholder="placeholder"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value.trim())"
      />
      <input ref="picker" class="sr-only" type="file" :accept="accept" tabindex="-1" @change="onPick" />
      <button class="btn btn--tinted btn--small" type="button" :disabled="busy" @click="picker?.click()">
        <q-icon :name="symRoundedUpload" />{{ busy ? '上傳中…' : '上傳' }}
      </button>
    </div>
    <img v-if="showPreview && modelValue && isHttpUrl(modelValue)" class="preview" :src="modelValue" alt="預覽" />
    <p v-if="error" class="file-error">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue';
import { symRoundedUpload } from '@quasar/extras/material-symbols-rounded';
import { MAX_UPLOAD_BYTES, uploadFile } from 'src/services/upload';
import { isHttpUrl } from 'src/utils/format';

withDefaults(
  defineProps<{ modelValue: string; label: string; accept?: string; placeholder?: string; showPreview?: boolean }>(),
  { accept: 'image/*', placeholder: 'https:// 貼上連結，或上傳檔案', showPreview: false },
);
const emit = defineEmits<{ 'update:modelValue': [value: string] }>();

const id = useId();
const picker = ref<HTMLInputElement | null>(null);
const busy = ref(false);
const error = ref('');

async function onPick(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  error.value = '';
  if (file.size > MAX_UPLOAD_BYTES) {
    error.value = '檔案超過 15 MB';
    return;
  }
  busy.value = true;
  try {
    emit('update:modelValue', await uploadFile(file));
  } catch (e) {
    const code = (e as { code?: string; message?: string }).code ?? (e as Error).message;
    error.value =
      code === 'bad-type'
        ? '只能上傳圖片或 PDF'
        : code === 'storage/unauthorized'
          ? '沒有上傳權限'
          : '上傳失敗Firebase Storage 可能尚未啟用，請改貼上 Google 雲端硬碟等連結';
  } finally {
    busy.value = false;
  }
}
</script>

<style scoped lang="scss">
.file-line {
  display: flex;
  align-items: center;
  gap: 8px;
}

.preview {
  margin-top: 8px;
  max-height: 180px;
  width: auto;
  border-radius: 10px;
  background: var(--fill);
}

.file-error {
  font-size: 13px;
  color: var(--danger);
}
</style>
