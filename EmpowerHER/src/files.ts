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

// Browsers keep about 5 million letters for one app. Some is left free, so her steps and words always fit.
const RESERVE = 'x'.repeat(100_000);

/** Is there space to keep this? On web a recording or picture is kept as text in the browser's small storage. */
export function hasRoom(data: string): boolean {
  if (Platform.OS !== 'web') return true;
  const key = 'empowerher-room';
  try {
    window.localStorage.setItem(key, data + RESERVE);
    return true;
  } catch {
    return false;
  } finally {
    window.localStorage?.removeItem(key);
  }
}

/**
 * Keep a recording or photo. Returns the saved URI to store, or null if there is no space for it
 * (the screen then tells her, and what she had before stays).
 * On web, files can't be kept on disk, so it is turned into a data URL instead (kept in storage).
 */
export async function keepMedia(uri: string, kind: 'audio' | 'photo' | 'video'): Promise<string | null> {
  try {
    if (Platform.OS === 'web') {
      const data = await toDataUrl(uri);
      return hasRoom(data) ? data : null;
    }
    return await copyToMedia(uri, kind);
  } catch {
    return null;
  }
}

async function copyToMedia(uri: string, kind: 'audio' | 'photo' | 'video'): Promise<string> {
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
