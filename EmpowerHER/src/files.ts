import { Directory, File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

// Recordings and photos are copied into the app's own folder so they survive restarts.
// Nothing here ever leaves the phone.

const MEDIA = 'media';

function mediaDir() {
  const dir = new Directory(Paths.document, MEDIA);
  if (!dir.exists) dir.create({ intermediates: true, idempotent: true });
  return dir;
}

function extOf(uri: string, fallback: string) {
  const m = /\.([a-z0-9]{2,5})(?:\?|#|$)/i.exec(uri);
  return m ? m[1].toLowerCase() : fallback;
}

/**
 * Keep a recording or photo. Returns the saved URI to store.
 * On web, files can't be kept on disk, so it is turned into a data URL instead (kept in storage).
 */
export async function keepMedia(uri: string, kind: 'audio' | 'photo' | 'video'): Promise<string> {
  if (Platform.OS === 'web') return toDataUrl(uri);
  const name = `${kind}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${extOf(uri, kind === 'audio' ? 'm4a' : kind === 'video' ? 'mp4' : 'jpg')}`;
  const dest = new File(mediaDir(), name);
  await new File(uri).copy(dest);
  return dest.uri;
}

/** Remove a kept file. Safe to call with an unknown or already-deleted URI. */
export function removeMedia(uri?: string | null) {
  if (!uri || Platform.OS === 'web') return;
  try {
    const f = new File(uri);
    if (f.exists) f.delete();
  } catch {
    // Already gone: nothing to do.
  }
}

/** Remove every kept recording and photo ("Delete my data"). */
export function removeAllMedia() {
  if (Platform.OS === 'web') return;
  try {
    const dir = new Directory(Paths.document, MEDIA);
    if (dir.exists) dir.delete();
  } catch {
    // Nothing kept yet.
  }
}

async function toDataUrl(uri: string): Promise<string> {
  if (uri.startsWith('data:')) return uri;
  const blob = await (await fetch(uri)).blob();
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}
