import test from 'node:test';
import assert from 'node:assert/strict';
import { audioFormat } from '../src/lib/audioFormat.ts';

test('blob türü uzantıdan önce gelir, codec parametresi atılır', () => {
  assert.deepEqual(audioFormat('ses.m4a', 'audio/webm;codecs=opus'), { extension: 'webm', contentType: 'audio/webm' });
  assert.deepEqual(audioFormat('blob:123', 'audio/ogg; codecs=opus'), { extension: 'ogg', contentType: 'audio/ogg' });
});

test('MP4 ve M4A aynı biçimde saklanır', () => {
  for (const uri of ['ses.mp4', 'ses.M4A?x=1', 'blob:123']) {
    assert.deepEqual(audioFormat(uri, uri.startsWith('blob:') ? 'audio/mp4' : ''), { extension: 'm4a', contentType: 'audio/mp4' });
  }
});

test('tür yoksa uzantı veya web varsayılanı kullanılır', () => {
  assert.equal(audioFormat('ses.ogg#1').extension, 'ogg');
  assert.equal(audioFormat('blob:123').extension, 'webm');
});
