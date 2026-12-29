import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { stateProps } from '../lib/a11y';
import { colors, radius } from '../theme';
import { tick } from '../lib/haptics';
import { SHIFT_MIN } from '../lib/shiftTimes';

// "−30 dk / +30 dk": rutinin bütün saatleri birlikte (hazır rutin ve ekli rutinde adım düzenleme). can: o yöne yer var mı
export default function ShiftTimes({ label, sub, can, onShift }: {
  label: string; sub?: string; can: (minutes: number) => boolean; onShift: (minutes: number) => void;
}) {
  return (
    <View style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{label}</Text>
        {!!sub && <Text style={styles.sub}>{sub}</Text>}
      </View>
      {[-SHIFT_MIN, SHIFT_MIN].map((min) => {
        const off = !can(min);
        return (
          <Pressable needsOffscreenAlphaCompositing key={min} disabled={off} onPress={() => { tick(); onShift(min); }} hitSlop={{ top: 6, bottom: 6 }} style={[styles.btn, off && { opacity: 0.4 }]}
            accessibilityRole="button" {...stateProps({ disabled: off })} accessibilityLabel={`Bütün saatleri ${SHIFT_MIN} dakika ${min < 0 ? 'geri' : 'ileri'} al`}>
            <Text style={styles.btnText}>{min < 0 ? '−' : '+'}{SHIFT_MIN} dk</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 10 },
  label: { fontSize: 13, color: colors.muted },
  sub: { fontSize: 13, fontWeight: '600', color: colors.text, marginTop: 2 },
  btn: { height: 36, minWidth: 72, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.inset, borderRadius: radius.pill, paddingHorizontal: 12 },
  btnText: { fontSize: 13, fontWeight: '700', color: colors.text },
});
