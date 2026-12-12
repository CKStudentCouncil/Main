<template>
  <div class="login">
    <div class="login-card card">
      <CouncilMark class="login-mark" />
      <h1 class="t-title1">幹部登入</h1>
      <p class="t-subhead label-2">建中班聯會網站管理</p>

      <div v-if="authState.denied" class="notice denied" role="alert">
        <q-icon :name="symRoundedInfo" />
        <span>
          <strong>{{ authState.user?.email }}</strong> 沒有幹部權限請超級管理員在「帳號」頁邀請這個 Email，再重新登入
        </span>
      </div>
      <p v-if="error" class="field-error" role="alert">{{ error }}</p>

      <button class="btn btn--filled btn--block" type="button" :disabled="busy" @click="login">
        <q-icon :name="symRoundedLogin" />
        {{ busy ? '登入中…' : authState.denied ? '換一個 Google 帳號' : '使用 Google 帳號登入' }}
      </button>
      <router-link class="t-subhead" :to="{ name: 'home' }">回到網站</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { symRoundedInfo, symRoundedLogin } from '@quasar/extras/material-symbols-rounded';
import CouncilMark from 'components/CouncilMark.vue';
import { authState, initAuth, signInWithGoogle, signOut } from 'src/services/auth';

const route = useRoute();
const router = useRouter();
const busy = ref(false);
const error = ref('');

function next() {
  const target = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/admin') ? route.query.redirect : '/admin';
  void router.replace(target);
}

async function login() {
  error.value = '';
  busy.value = true;
  try {
    if (authState.denied) await signOut();
    await signInWithGoogle();
    if (authState.staff) next();
  } catch (e) {
    const code = (e as { code?: string }).code ?? '';
    if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
      error.value =
        code === 'auth/popup-blocked'
          ? '瀏覽器擋下了登入視窗，請允許彈出式視窗後再試'
          : code === 'auth/unauthorized-domain'
            ? '這個網域尚未加入 Firebase 的授權網域'
            : '登入失敗，請再試一次';
    }
  } finally {
    busy.value = false;
  }
}

onMounted(async () => {
  await initAuth();
  if (authState.staff) next();
});
</script>

<style scoped lang="scss">
.login {
  min-height: 100vh;
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: 24px var(--gutter);
}

.login-card {
  width: min(400px, 100%);
  display: grid;
  justify-items: center;
  gap: 12px;
  padding: 40px 28px 28px;
  text-align: center;

  .btn {
    margin-top: 16px;
  }
}

.login-mark {
  width: 56px;
  height: 56px;
  border-radius: 13px;
  font-size: 30px;
  margin-bottom: 4px;
}

.denied {
  margin-top: 8px;
  text-align: left;
}
</style>
