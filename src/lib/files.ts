import { audioFormat } from './audioFormat';
import { File } from 'expo-file-system';

// Telefondaki yerel dosyayı (fotoğraf, ses kaydı) yüklemek için oku
export const readFileBytes = (uri: string): Promise<ArrayBuffer> => new File(uri).arrayBuffer();

export async function readRecording(uri: string) {
  return { body: await readFileBytes(uri), ...audioFormat(uri, 'audio/mp4') };
}
