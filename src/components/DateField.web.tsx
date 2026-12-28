// Web önizlemesi için tarih/saat alanı (telefonda DateField.tsx kullanılır)
import { toISO } from '../dates';
import React from 'react';
import { View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';

type Props = {
  mode: 'date' | 'time';
  value?: string; // date: ISO, time: HH:MM
  onChange: (v: string | undefined) => void;
  placeholder: string;
  clearable?: boolean;
  maximumDate?: Date;
  minimumDate?: Date;
  minuteInterval?: 1 | 5 | 10 | 15 | 30;
  compact?: boolean;
  bg?: string; // telefondaki DateField ile aynı: kartın içinde colors.inset
};

export default function DateField({ mode, value, onChange, placeholder, clearable, maximumDate, minimumDate, minuteInterval, compact, bg = colors.card }: Props) {
  const max = maximumDate ? toISO(maximumDate) : undefined;
  const min = minimumDate ? toISO(minimumDate) : undefined;
  return (
    <View style={{
      backgroundColor: bg, borderRadius: radius.md, paddingHorizontal: compact ? 12 : 14, minHeight: compact ? 40 : 48,
      borderWidth: compact ? 1 : 1.5, borderColor: 'transparent', // telefondaki DateField ile aynı (çerçeve yok, yer kaymasın)
      flexDirection: 'row', alignItems: 'center', gap: 8,
    }}>
      {React.createElement('input', {
        type: mode,
        lang: 'tr',
        'aria-label': placeholder,
        max: mode === 'date' ? max : undefined,
        min: mode === 'date' ? min : undefined,
        step: mode === 'time' && minuteInterval ? minuteInterval * 60 : undefined,
        value: value ?? '',
        onChange: (e: { target: { value: string } }) => onChange(e.target.value || undefined),
        style: {
          flex: 1, minWidth: 0, border: 0, outline: 'none', background: 'transparent', padding: compact ? '9px 0' : '14px 0',
          fontSize: compact ? 14 : 15, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', color: value ? colors.text : colors.muted,
        },
      })}
      {clearable && !!value && (
        <Pressable accessibilityRole="button" onPress={() => onChange(undefined)} hitSlop={10} accessibilityLabel="Temizle">
          <Ionicons name="close-circle" size={20} color={colors.faint} />
        </Pressable>
      )}
    </View>
  );
}
