import { audioFormat } from './audioFormat';
// Web: görsel seçici dosyayı data: adresi olarak verir
export async function readFileBytes(uri: string): Promise<ArrayBuffer> {
  if (uri.startsWith('data:')) {
    const bin = atob(uri.slice(uri.indexOf(',') + 1));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  }
  return (await fetch(uri)).arrayBuffer();
}

export async function readRecording(uri: string) {
  const response = await fetch(uri);
  if (!response.ok) throw new Error('Ses kaydı okunamadı.');
  const blob = await response.blob();
  return { body: await blob.arrayBuffer(), ...audioFormat(uri, blob.type) };
}
