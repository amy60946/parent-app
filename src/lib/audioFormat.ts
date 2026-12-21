// Tarayıcı blob adreslerinde uzantı olmayabilir. Kaydın MIME türü öncelikli.
export function audioFormat(uri: string, mime = '') {
  const type = mime.split(';')[0].trim().toLowerCase();
  const ext = uri.split(/[?#]/)[0].split('.').pop()?.toLowerCase();
  const format = /^(?:audio|video)\/(webm|ogg|mp4|m4a|x-m4a)$/.exec(type)?.[1] ?? ext;
  if (format === 'ogg') return { extension: 'ogg', contentType: 'audio/ogg' };
  if (format === 'mp4' || format === 'm4a' || format === 'x-m4a') {
    return { extension: 'm4a', contentType: 'audio/mp4' };
  }
  // Expo HIGH_QUALITY web varsayılanı
  return { extension: 'webm', contentType: 'audio/webm' };
}
