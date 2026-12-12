import { firebaseApp, auth } from 'boot/firebase';

export const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

/**
 * Uploads an image or PDF to Firebase Storage and returns its public URL.
 * Storage needs the Blaze plan; when it is not enabled the caller falls back
 * to pasting a link. Loaded lazily so visitors never download the SDK.
 */
export async function uploadFile(file: File): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('not-signed-in');
  if (file.size > MAX_UPLOAD_BYTES) throw new Error('too-large');
  if (!/^image\/|^application\/pdf$/.test(file.type)) throw new Error('bad-type');
  const { getStorage, ref, uploadBytes, getDownloadURL } = await import('firebase/storage');
  const safe = file.name.replace(/[^\w.\-一-鿿]+/g, '_').slice(-80);
  const target = ref(getStorage(firebaseApp), `uploads/${uid}/${Date.now()}-${safe}`);
  await uploadBytes(target, file, { contentType: file.type, cacheControl: 'public,max-age=31536000' });
  return getDownloadURL(target);
}
