import { symRoundedCheckCircle, symRoundedError } from '@quasar/extras/material-symbols-rounded';
import { Dialog, Notify } from 'quasar';

/** Confirmation dialog (styled as a board in app.scss); resolves true only when the action is confirmed. */
export function confirmAction(opts: { title: string; message?: string; ok: string; destructive?: boolean }): Promise<boolean> {
  return new Promise((resolve) => {
    Dialog.create({
      title: opts.title,
      message: opts.message ?? '',
      class: 'alert-dialog',
      ok: { label: opts.ok, flat: true, noCaps: true, color: opts.destructive ? 'negative' : 'primary' },
      cancel: { label: '取消', flat: true, noCaps: true, color: 'primary' },
      persistent: false,
    })
      .onOk(() => resolve(true))
      .onCancel(() => resolve(false))
      .onDismiss(() => resolve(false));
  });
}

/** A short chalk-on-board confirmation; styled as .toast in app.scss. */
export function toast(message: string): void {
  Notify.create({ message, icon: symRoundedCheckCircle, classes: 'toast' });
}

/** Maps Firebase error codes to a sentence a staff member can act on. */
export function errorText(e: unknown): string {
  const code = (e as { code?: string }).code ?? '';
  if (code === 'permission-denied') return '沒有權限執行這個動作';
  if (code === 'unavailable') return '連不上伺服器，請檢查網路';
  if (code === 'failed-precondition') return '資料庫索引尚未建立，請開發者部署 firestore.indexes.json';
  return '發生錯誤，請再試一次';
}

export function toastError(e: unknown): void {
  Notify.create({ message: errorText(e), icon: symRoundedError, classes: 'toast toast--error', timeout: 4200 });
}
