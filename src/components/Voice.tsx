import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { useEventListener } from 'expo';
import { useAudioPlayer, useAudioPlayerStatus, setAudioModeAsync } from 'expo-audio';
import { Ionicons } from '@expo/vector-icons';

export const mmss = (ms: number) => {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

type Props = { uri?: string; durationMs?: number; color: string };

// Ses kaydı (sohbet, davranış kaydı). Dosya açılamıyorsa (bağlantı yok, geçici adresin süresi dolmuş, dosya silinmiş) düğme sessizce
// boşa basılmaz: "Ses açılamadı" + "Yeniden dene". renew: dosyanın yeni geçici adresi (kaydedilmemiş yerel kayıtta yok).
export function Voice({ uri, durationMs, color, renew }: Props & { renew?: () => Promise<string | undefined> }) {
  const [turn, setTurn] = useState(0);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fresh, setFresh] = useState<string>();
  useEffect(() => { setFailed(false); setFresh(undefined); }, [uri]);

  const src = fresh ?? uri;
  if (failed || !src) {
    const again = async () => {
      setBusy(true);
      const url = renew ? await renew().catch(() => undefined) : uri;
      setBusy(false);
      if (!url) return setFailed(true);
      setFresh(url); setFailed(false); setTurn((n) => n + 1);
    };
    return (
      <View style={styles.err} accessibilityLiveRegion="polite">
        <Text style={{ fontSize: 13, color }}>Ses açılamadı.</Text>
        <Pressable onPress={again} disabled={busy} hitSlop={10} accessibilityRole="button" accessibilityLabel="Sesi yeniden dene">
          {busy ? <ActivityIndicator size="small" color={color} /> : <Text style={[styles.again, { color }]}>Yeniden dene</Text>}
        </Pressable>
      </View>
    );
  }
  // Her deneme yeni oynatıcıdır: öncekinin hatası yenisine taşınmaz
  return <Player key={`${turn}|${src}`} uri={src} durationMs={durationMs} color={color} onFail={() => setFailed(true)} />;
}

function Player({ uri, durationMs, color, onFail }: Props & { uri: string; onFail: () => void }) {
  const player = useAudioPlayer({ uri });
  const status = useAudioPlayerStatus(player);
  // Olay doğrudan dinlenir: Android hatanın hemen ardından hatasız bir durum daha yolluyor, `status.error` ekrana hiç yansımıyor
  useEventListener(player, 'playbackStatusUpdate', (s) => { if (s.error) onFail(); });

  useEffect(() => {
    if (status.didJustFinish) {
      player.pause();
      player.seekTo(0);
    }
  }, [status.didJustFinish, player]);

  const total = status.duration > 0 ? status.duration * 1000 : durationMs ?? 0;
  const pos = status.currentTime * 1000;
  const progress = total > 0 ? Math.min(1, pos / total) : 0;
  const toggle = async () => {
    if (status.playing) return player.pause();
    await setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
    player.play();
  };

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, width: 190 }}>
      <Pressable accessibilityRole="button" onPress={toggle} hitSlop={8} accessibilityLabel={status.playing ? 'Duraklat' : 'Oynat'}>
        <Ionicons name={status.playing ? 'pause' : 'play'} size={22} color={color} />
      </Pressable>
      <View style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: color, opacity: 0.3 }}>
        <View style={{ width: `${progress * 100}%`, height: 3, borderRadius: 2, backgroundColor: color }} />
      </View>
      <Text style={{ fontSize: 11, color, fontVariant: ['tabular-nums'] }}>{mmss(status.playing || pos > 0 ? pos : total)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  err: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 10, rowGap: 2 },
  again: { fontSize: 13, fontWeight: '600', textDecorationLine: 'underline' },
});
