<template>
  <div>
    <PageTitle title="帳號">
      <template #actions>
        <button class="btn btn--filled btn--small" type="button" @click="openInvite"><q-icon :name="symRoundedPersonAdd" />邀請</button>
      </template>
    </PageTitle>

    <h2 class="group-header">幹部</h2>
    <div class="group">
      <div v-if="loading" class="list-row"><div class="skeleton" style="height: 20px; width: 60%" /></div>
      <button v-for="s in staff" :key="s.uid" class="list-row person" type="button" :disabled="!canEdit(s)" @click="openStaff(s)">
        <span class="avatar" aria-hidden="true">
          <img v-if="s.photoURL" :src="s.photoURL" alt="" referrerpolicy="no-referrer" />
          <template v-else>{{ (s.name || s.email).slice(0, 1).toUpperCase() }}</template>
        </span>
        <div class="row-body">
          <div class="row-title">{{ s.name || s.displayName || s.email }}<span v-if="s.uid === me" class="label-2"> （你）</span></div>
          <div class="row-sub">{{ s.email }}</div>
        </div>
        <span class="badge" :class="ROLE_BADGE[s.role]">{{ ROLE_LABEL[s.role] }}</span>
        <q-icon v-if="canEdit(s)" class="row-chevron" :name="symRoundedChevronRight" />
        <q-icon v-else class="row-chevron lock" :name="symRoundedLock" />
      </button>
    </div>
    <p class="group-footer">你無法變更自己的角色或移除自己只有開發者能管理開發者帳號</p>

    <template v-if="invites.length">
      <h2 class="group-header gap">等待登入的邀請</h2>
      <div class="group">
        <div v-for="i in invites" :key="i.email" class="list-row">
          <div class="row-body">
            <div class="row-title">{{ i.name || i.email }}</div>
            <div class="row-sub">{{ i.email }} · {{ i.invitedByName }} 邀請</div>
          </div>
          <span class="badge" :class="ROLE_BADGE[i.role]">{{ ROLE_LABEL[i.role] }}</span>
          <button v-if="canGrant(i.role)" class="btn btn--plain btn--small revoke" type="button" @click="revoke(i)">撤回</button>
        </div>
      </div>
      <p class="group-footer">受邀者用這個 Google 帳號登入 /admin 後，帳號會自動啟用</p>
    </template>

    <h2 class="group-header gap">角色權限</h2>
    <div class="group roles">
      <div v-for="r in ROLE_INFO" :key="r.role" class="list-row">
        <span class="badge" :class="ROLE_BADGE[r.role]">{{ ROLE_LABEL[r.role] }}</span>
        <span class="row-body t-subhead">{{ r.can }}</span>
      </div>
    </div>

    <!-- Invite -->
    <q-dialog v-model="inviteOpen" :position="$q.screen.lt.sm ? 'bottom' : 'standard'">
      <form class="sheet" @submit.prevent="sendInvite">
        <div class="sheet-bar">
          <button class="btn btn--plain" type="button" @click="inviteOpen = false">取消</button>
          <span class="sheet-title">邀請幹部</span>
          <button class="btn btn--plain strong" type="submit" :disabled="saving">邀請</button>
        </div>
        <div class="sheet-body">
          <div class="group">
            <div class="form-row">
              <label for="i-email">Email</label>
              <input id="i-email" v-model.trim="invite.email" class="input" type="email" autocomplete="off" placeholder="Google 帳號" required />
            </div>
            <div class="form-row">
              <label for="i-name">姓名</label>
              <input id="i-name" v-model.trim="invite.name" class="input" maxlength="40" placeholder="顯示在後台" />
            </div>
            <div class="form-row">
              <label for="i-role">角色</label>
              <select id="i-role" v-model="invite.role" class="input">
                <option v-for="r in grantable" :key="r" :value="r">{{ ROLE_LABEL[r] }}</option>
              </select>
            </div>
          </div>
          <p class="group-footer">對方用這個 Email 的 Google 帳號登入後即可使用</p>
          <p v-if="error" class="field-error" role="alert">{{ error }}</p>
        </div>
      </form>
    </q-dialog>

    <!-- Existing staff -->
    <q-dialog v-model="staffOpen" :position="$q.screen.lt.sm ? 'bottom' : 'standard'">
      <form v-if="selected" class="sheet" @submit.prevent="saveRole">
        <div class="sheet-bar">
          <button class="btn btn--plain" type="button" @click="staffOpen = false">取消</button>
          <span class="sheet-title">{{ selected.name || selected.email }}</span>
          <button class="btn btn--plain strong" type="submit" :disabled="saving || role === selected.role">儲存</button>
        </div>
        <div class="sheet-body">
          <div class="group">
            <div class="list-row"><span class="row-title">Email</span><span class="row-value">{{ selected.email }}</span></div>
            <div class="form-row">
              <label for="s-role">角色</label>
              <select id="s-role" v-model="role" class="input">
                <option v-for="r in grantable" :key="r" :value="r">{{ ROLE_LABEL[r] }}</option>
              </select>
            </div>
          </div>
          <button class="btn btn--destructive btn--block gap" type="button" :disabled="saving" @click="removeSelected">移除幹部權限</button>
          <p class="group-footer">移除後對方仍可登入 Google，但無法進入後台</p>
        </div>
      </form>
    </q-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import {
  symRoundedChevronRight,
  symRoundedLock,
  symRoundedPersonAdd,
} from '@quasar/extras/material-symbols-rounded';
import PageTitle from 'components/PageTitle.vue';
import { ROLES, ROLE_LABEL, authState, canGrant, rankOf } from 'src/services/auth';
import { inviteStaff, listInvites, listStaff, removeStaff, revokeInvite, setStaffRole } from 'src/services/content';
import { confirmAction, toast, toastError } from 'src/utils/dialogs';
import type { Invite, Role, StaffUser } from 'src/types/models';

const ROLE_BADGE: Record<Role, string> = { admin: '', super_admin: 'badge--tint', developer: 'badge--warning' };
const ROLE_INFO: { role: Role; can: string }[] = [
  { role: 'admin', can: '發布公告、活動、預決算與刊物，更新幹部名單，處理申訴' },
  { role: 'super_admin', can: '以上全部，加上邀請與管理管理員、超級管理員，修改網站設定' },
  { role: 'developer', can: '以上全部，加上管理開發者帳號與開發工具其他人無法降級或移除開發者' },
];

const staff = ref<StaffUser[]>([]);
const invites = ref<Invite[]>([]);
const loading = ref(true);
const saving = ref(false);
const error = ref('');
const me = computed(() => authState.user?.uid);
const grantable = computed(() => ROLES.filter((r) => canGrant(r)));

const inviteOpen = ref(false);
const invite = reactive<{ email: string; name: string; role: Role }>({ email: '', name: '', role: 'admin' });
const staffOpen = ref(false);
const selected = ref<StaffUser | null>(null);
const role = ref<Role>('admin');

// Mirrors canManageExisting() in firestore.rules, plus "not yourself".
function canEdit(s: StaffUser) {
  return s.uid !== me.value && canGrant(s.role);
}

async function load() {
  try {
    const [s, i] = await Promise.all([listStaff(), listInvites()]);
    staff.value = s.sort((a, b) => rankOf(b.role) - rankOf(a.role) || (a.name || a.email).localeCompare(b.name || b.email, 'zh-Hant'));
    invites.value = i;
  } catch (e) {
    toastError(e);
  } finally {
    loading.value = false;
  }
}

function openInvite() {
  Object.assign(invite, { email: '', name: '', role: 'admin' });
  error.value = '';
  inviteOpen.value = true;
}

async function sendInvite() {
  error.value = '';
  const email = invite.email.toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return void (error.value = '請輸入正確的 Email');
  if (staff.value.some((s) => s.email === email)) return void (error.value = '這個 Email 已經是幹部');
  saving.value = true;
  try {
    await inviteStaff(email, invite.name, invite.role);
    toast('已送出邀請');
    inviteOpen.value = false;
    await load();
  } catch (e) {
    toastError(e);
  } finally {
    saving.value = false;
  }
}

async function revoke(i: Invite) {
  if (!(await confirmAction({ title: `撤回給 ${i.email} 的邀請？`, ok: '撤回', destructive: true }))) return;
  try {
    await revokeInvite(i.email);
    await load();
  } catch (e) {
    toastError(e);
  }
}

function openStaff(s: StaffUser) {
  if (!canEdit(s)) return;
  selected.value = s;
  role.value = s.role;
  staffOpen.value = true;
}

async function saveRole() {
  if (!selected.value) return;
  saving.value = true;
  try {
    await setStaffRole(selected.value.uid, role.value);
    toast('已更新角色');
    staffOpen.value = false;
    await load();
  } catch (e) {
    toastError(e);
  } finally {
    saving.value = false;
  }
}

async function removeSelected() {
  const s = selected.value;
  if (!s) return;
  if (!(await confirmAction({ title: `移除 ${s.name || s.email} 的幹部權限？`, ok: '移除', destructive: true }))) return;
  saving.value = true;
  try {
    await removeStaff(s.uid);
    toast('已移除');
    staffOpen.value = false;
    await load();
  } catch (e) {
    toastError(e);
  } finally {
    saving.value = false;
  }
}

onMounted(load);
</script>

<style scoped lang="scss">
.person {
  &:disabled {
    cursor: default;
    opacity: 1;
  }
}

.avatar {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  overflow: hidden;
  display: grid;
  place-items: center;
  background: var(--fill-strong);
  font-weight: 600;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.lock {
  color: var(--ink-3);
}

.revoke {
  color: var(--danger);
}

.roles .list-row {
  align-items: flex-start;
  gap: 14px;

  .badge {
    width: 84px;
    justify-content: center;
    margin-top: 1px;
  }
}

.gap {
  margin-top: 28px;
}

.strong {
  font-weight: 600;
}

.form-row > label {
  width: 64px;
}

.field-error {
  padding-left: 0;
  margin-top: 16px;
}
</style>
