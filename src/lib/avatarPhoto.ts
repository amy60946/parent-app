import { stripPhotoMeta } from './photoMeta';
import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { supabase, MAIL_BUCKET } from './supabase';
import { readFileBytes } from './files';
import { uuid } from './uuid';

// Çocuğun fotoğrafı avatar olarak: children.avatar = 'photo:<storage yolu>' (kova 'mail', yol <family_id>/avatars/<dosya>).
// Aile (ebeveyn + çocuğun cihazı) okuyabilir; uzman göremez, ona hazır avatar gösterilir (ortak/sozlesme/durumlar.md).
export const PHOTO_PREFIX = 'photo:';
export const isPhoto = (id?: string) => !!id && id.startsWith(PHOTO_PREFIX);

export async function uploadChildPhoto(familyId: string, localUri: string, mime = 'image/jpeg') {
  const path = `${familyId}/avatars/${uuid()}.${mime.includes('png') ? 'png' : 'jpg'}`;
  const body = stripPhotoMeta(await readFileBytes(localUri));
  const { error } = await supabase.storage.from(MAIL_BUCKET).upload(path, body, { contentType: mime, upsert: false });
  if (error) throw new Error(error.message);
  return PHOTO_PREFIX + path;
}

// İmzalı bağlantılar 1 saat geçerli; uygulama boyunca önbellek
const cache = new Map<string, { url: string; at: number }>();
export function usePhotoUrl(id?: string) {
  const path = isPhoto(id) ? id!.slice(PHOTO_PREFIX.length) : undefined;
  const hit = path ? cache.get(path) : undefined;
  const fresh = hit && Date.now() - hit.at < 50 * 60e3 ? hit.url : undefined;
  const [url, setUrl] = useState<string | undefined>(fresh);
  const [shownPath, setShownPath] = useState(path);
  // Resim değişince eskisi, yenisi yüklenene kadar görünmesin (başka çocuğun resmi olabilir)
  if (shownPath !== path) { setShownPath(path); setUrl(fresh); }
  useEffect(() => {
    if (!path || fresh) { setUrl(fresh); return; }
    let live = true;
    let done = false;
    const sign = () => supabase.storage.from(MAIL_BUCKET).createSignedUrl(path, 3600).then(({ data }) => {
      if (!data?.signedUrl) return;
      done = true;
      cache.set(path, { url: data.signedUrl, at: Date.now() });
      if (live) setUrl(data.signedUrl);
    }).catch(() => {});
    sign();
    // Bağlantı yokken açıldıysa uygulama öne gelince yeniden denenir
    const sub = AppState.addEventListener('change', (s) => { if (s === 'active' && !done) sign(); });
    return () => { live = false; sub.remove(); };
  }, [path, fresh]);
  return url;
}
