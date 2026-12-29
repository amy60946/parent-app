import React from 'react';
import { View, Text, Pressable, TextInput, StyleSheet, ActivityIndicator } from 'react-native';
import { stateProps } from '../lib/a11y';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass } from '../theme';
import { tap, tick } from '../lib/haptics';

// Ebeveyn eğitimi ve davranış olayı ekranlarının ortak parçaları (rakibin aile uygulamasındaki düzen; ClinicApp
// "Ebeveyn deneyimini önizle" ekranlarıyla aynı: training/ParentPreview.tsx, behaviors/IncidentPreview.tsx).

export const TRAINING_NOTE = 'Bu içerikler bilgi amaçlıdır; tanı ya da tedavi yerine geçmez.';

export function Check({ on, size = 22 }: { on: boolean; size?: number }) {
  return (
    <View style={[s.box, { width: size, height: size }, on && s.boxOn]}>
      {on && <Ionicons name="checkmark" size={size - 7} color={colors.white} />}
    </View>
  );
}

export function Bar({ pct, tone = colors.progress }: { pct: number; tone?: string }) {
  return <View style={s.bar}><View style={[s.fill, { width: `${Math.max(0, Math.min(100, pct))}%`, backgroundColor: tone }]} /></View>;
}

export function Footer({ back, onBack, next, onNext, disabled, busy }: {
  back?: string; onBack?: () => void; next: string; onNext: () => void; disabled?: boolean; busy?: boolean;
}) {
  return (
    <View style={s.footer}>
      {!!back && onBack && (
        <Pressable onPress={onBack} style={s.ghost} accessibilityRole="button"><Text style={s.ghostText}>{back}</Text></Pressable>
      )}
      <Pressable onPress={() => { tap(); onNext(); }} disabled={disabled || busy} style={[s.primary, { flex: 1 }, (disabled || busy) && { opacity: 0.45 }]}
        accessibilityRole="button" {...stateProps({ disabled: !!disabled || !!busy })}>
        {busy ? <ActivityIndicator color={colors.onCta} /> : <Text style={s.primaryText}>{next}</Text>}
      </Pressable>
    </View>
  );
}

export function Radio({ label, on, onPress, disabled }: { label: string; on: boolean; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable onPress={() => { if (!on) tick(); onPress(); }} disabled={disabled} style={[s.opt, on && s.optOn]} accessibilityRole="radio" {...stateProps({ selected: on }, 'radio')}>
      <Text style={[s.p, { flex: 1 }]}>{label}</Text>
      <Ionicons name={on ? 'radio-button-on' : 'radio-button-off'} size={20} color={on ? colors.sel : colors.faint} />
    </Pressable>
  );
}

export function Field({ label, value, onChange, placeholder, numeric, multiline, max, editable = true }: {
  label: string; value: string; onChange?: (v: string) => void; placeholder?: string; numeric?: boolean; multiline?: boolean; max?: number; editable?: boolean;
}) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={s.label}>{label}</Text>
      <TextInput value={value} onChangeText={(v) => onChange?.(numeric ? v.replace(/[^0-9]/g, '').slice(0, 4) : max ? v.slice(0, max) : v)}
        placeholder={placeholder} placeholderTextColor={colors.muted} accessibilityLabel={label} editable={editable}
        keyboardType={numeric ? 'number-pad' : 'default'} multiline={multiline}
        style={[s.input, multiline && { minHeight: 84, textAlignVertical: 'top', paddingTop: 12 }, !editable && { backgroundColor: colors.inset }]} />
      {!!max && editable && <Text style={[s.tiny, { alignSelf: 'flex-end' }]}>{value.length}/{max}</Text>}
    </View>
  );
}

// 1–5 seçici (tek seferlik görevde "Nasıl geçti?", olayda "Çocuğun tepkisi")
export function Scale({ value, onChange, low, high, labels }: { value: number | null; onChange: (v: number) => void; low: string; high: string; labels: string[] }) {
  return (
    <View style={{ gap: 6 }}>
      <View style={{ flexDirection: 'row', gap: 8 }} accessibilityRole="radiogroup">
        {labels.map((l, i) => {
          const on = value === i + 1;
          return (
            <Pressable key={l} onPress={() => { if (!on) tick(); onChange(i + 1); }} style={[s.scale, on && s.scaleOn]} accessibilityRole="radio"
              {...stateProps({ selected: on }, 'radio')} accessibilityLabel={`${i + 1}: ${l}`}>
              <Text style={[s.scaleText, on && { color: colors.onSel }]}>{i + 1}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Text style={s.tiny}>{low}</Text><Text style={s.tiny}>{high}</Text></View>
    </View>
  );
}

export const s = StyleSheet.create({
  box: { borderRadius: 6, borderWidth: 2, borderColor: colors.faint, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.card },
  boxOn: { backgroundColor: colors.easy.fg, borderColor: colors.easy.fg },
  bar: { height: 8, borderRadius: 4, backgroundColor: colors.inset, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 4 },
  footer: { flexDirection: 'row', gap: 10, padding: 14, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line, backgroundColor: colors.card },
  primary: { height: 50, borderRadius: radius.pill, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  primaryText: { color: colors.onCta, fontSize: 15, fontWeight: '700' },
  ghost: { height: 50, borderRadius: radius.pill, borderWidth: 1, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18, backgroundColor: colors.inset },
  ghostText: { color: colors.text, fontSize: 15, fontWeight: '600' },
  opt: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderColor: 'transparent', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, backgroundColor: colors.card },
  optOn: { backgroundColor: colors.selSoft },
  label: { fontSize: 14, fontWeight: '600', color: colors.text },
  input: { borderWidth: 1, borderColor: 'transparent', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, minHeight: 48, fontSize: 15, color: colors.text, backgroundColor: colors.card },
  scale: { flex: 1, minWidth: 0, height: 46, borderRadius: 12, borderWidth: 1, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.card },
  scaleOn: { backgroundColor: colors.sel },
  scaleText: { fontSize: 16, fontWeight: '700', color: colors.text },
  big: { fontSize: 22, fontWeight: '800', color: colors.text, flexShrink: 1 },
  h: { fontSize: 17, fontWeight: '700', color: colors.text, flexShrink: 1 },
  p: { fontSize: 15, lineHeight: 22, color: colors.text, flexShrink: 1 },
  tiny: { fontSize: 12, color: colors.muted, fontWeight: '600' },
  sec: { fontSize: 13, fontWeight: '700', color: colors.muted },
  yellow: { backgroundColor: colors.amberBg, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, gap: 4 },
  yellowTitle: { fontSize: 16, fontWeight: '800', color: colors.amber, textTransform: 'uppercase', letterSpacing: 0.3 },
  intro: { alignItems: 'center', justifyContent: 'center', gap: 10, borderWidth: 1, borderColor: 'transparent', borderRadius: 18, padding: 26, backgroundColor: colors.card, ...glass.card },
  note: { fontSize: 11, lineHeight: 16, color: colors.muted, textAlign: 'center' },
});
