import React, { useRef, useState } from 'react';
import { Pressable, Text, View, StyleSheet, useWindowDimensions } from 'react-native';
import { ScrollView } from './PageScroll';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadow } from '../theme';
import { useModalOpen } from '../lib/modal';
import { BottomFade } from './Glass';
import { Modal } from './KeyboardSpace';

// "i" düğmesi: uzun açıklama ekranda yazılmaz, ilgili başlığın/eylemin yanındaki i'ye dokununca açılır.
// Ekranda yalnız çok önemli bilgi kısa cümleyle kalır; ayrıntısı burada.
// label verilirse i yerine yazılı bağlantı görünür (ör. "Ayrıntı"). trigger verilirse açan yeri çağıran çizer (ör. cümlenin içindeki altı çizili söz).
export default function Info({ title, text, children, label, trigger, size = 18, color = colors.muted }: {
  title: string; text?: string; children?: React.ReactNode; label?: string; trigger?: (open: () => void) => React.ReactNode; size?: number; color?: string;
}) {
  const [open, setOpen] = useState(false);
  const { height } = useWindowDimensions();
  // Uzun listede altta solma: devamı olduğu görünsün, sona gelince kalkar
  const [more, setMore] = useState(false);
  const m = useRef({ y: 0, view: 0, content: 0 }).current;
  const measure = (v: Partial<typeof m>) => { Object.assign(m, v); setMore(m.view > 0 && m.content - m.view - m.y > 8); };
  useModalOpen(open); // açıkken modal ekran açılamaz (lib/modal whenNoModal)
  const link = (
      <Pressable onPress={() => setOpen(true)} hitSlop={10} accessibilityRole="button" accessibilityLabel={label ?? `Bilgi: ${title}`} style={label ? { alignSelf: 'flex-start' } : undefined}>
        {label ? <Text style={styles.link}>{label} <Ionicons name="chevron-forward" size={13} color={colors.link} /></Text> : <Ionicons name="information-circle-outline" size={size} color={color} />}
      </Pressable>
  );
  return (
    <>
      {trigger ? trigger(() => setOpen(true)) : link}
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        {/* Arka plan kartın kardeşi: içine alınırsa ekran okuyucu bütün pencereyi tek düğme sayar */}
        <View style={styles.backdrop}>
          <Pressable accessibilityRole="button" style={StyleSheet.absoluteFill} onPress={() => setOpen(false)} accessibilityLabel="Kapat" />
          <View style={styles.card} accessibilityViewIsModal>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="information-circle" size={22} color={colors.ink} />
              <Text style={styles.title} accessibilityRole="header">{title}</Text>
            </View>
            <View>
              <ScrollView keyboardShouldPersistTaps="handled" style={{ maxHeight: Math.max(240, height - 230) }} contentContainerStyle={{ gap: 8, paddingRight: 10 }} scrollEventThrottle={32}
                onLayout={(e) => measure({ view: e.nativeEvent.layout.height, y: 0 })} onContentSizeChange={(_, h) => measure({ content: h })}
                onScroll={(e) => measure({ y: e.nativeEvent.contentOffset.y })}>
                {!!text && <Text style={styles.text}>{text}</Text>}
                {children}
              </ScrollView>
              {more && <BottomFade height={40} color={colors.card} />}
            </View>
            <Pressable onPress={() => setOpen(false)} style={styles.ok} accessibilityRole="button">
              <Text style={{ color: colors.onInk, fontSize: 15, fontWeight: '700' }}>Tamam</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}

// Başlık + i yan yana (en sık kullanım)
export function InfoTitle({ title, info, infoTitle, style }: { title: string; info: string; infoTitle?: string; style?: object }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <Text style={style}>{title}</Text>
      <Info title={infoTitle ?? title} text={info} />
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: colors.scrim, alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { width: '100%', maxWidth: 420, backgroundColor: colors.card, borderRadius: radius.lg, padding: 20, gap: 12, ...shadow.float },
  title: { flex: 1, fontSize: 17, fontWeight: '800', color: colors.text },
  text: { fontSize: 14, lineHeight: 21, color: colors.text },
  link: { fontSize: 14, fontWeight: '600', color: colors.link },
  ok: { height: 46, borderRadius: radius.pill, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
});
