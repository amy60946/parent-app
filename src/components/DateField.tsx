import React, { useState } from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass, PALETTE } from '../theme';
import { formatTR, fromISO, toISO } from '../dates';
import { pickerStart } from '../lib/pickerDate';

type Props = {
  mode: 'date' | 'time';
  value?: string; // date: ISO, time: HH:MM
  onChange: (v: string | undefined) => void;
  placeholder: string;
  clearable?: boolean;
  maximumDate?: Date;
  minimumDate?: Date;
  minuteInterval?: 1 | 5 | 10 | 15 | 30; // saat seçicide dakika adımı (iOS)
  compact?: boolean; // daha alçak kutu (ör. randevu önerisi satırı)
  onOpenChange?: (open: boolean) => void; // seçici açılınca ekran ana düğmeyi gizleyip seçiciye kaydırabilir
  bg?: string; // alanın dolgusu: sayfa zemininde card (varsayılan), kartın / pencerenin içinde colors.inset (çerçeve yok)
};

const box = {
  backgroundColor: colors.card, borderRadius: radius.md, paddingHorizontal: 14, minHeight: 48,
  borderWidth: 1.5, borderColor: 'transparent',
  flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const,
};

const toDate = (mode: Props['mode'], value?: string): Date => {
  if (!value) {
    const d = new Date();
    if (mode === 'time') d.setHours(19, 0, 0, 0);
    return d;
  }
  if (mode === 'date') return fromISO(value);
  const [h, m] = value.split(':').map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
};

const fromDate = (mode: Props['mode'], d: Date) =>
  mode === 'date'
    ? toISO(d)
    : `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

// iOS: alanın altında açılan seçici + Vazgeç / Tamam (formun Kaydet düğmesiyle karışmasın). Telefon karanlık moddaysa
// yazılar beyaz kalıp boş görünmesin diye seçici her zaman açık temada çizilir; zemini de bu yüzden koyu görünümde de beyaz.
// Android: sistemin kendi tarih/saat penceresi (Tamam/İptal içinde).
export default function DateField({ mode, value, onChange, placeholder, clearable, maximumDate, minimumDate, minuteInterval, compact, onOpenChange, bg = colors.card }: Props) {
  const [open, setOpenState] = useState(false);
  const setOpen = (v: boolean) => { setOpenState(v); onOpenChange?.(v); };
  const [draft, setDraft] = useState<Date>(() => toDate(mode, value));

  const label = value ? (mode === 'date' ? formatTR(value) : value) : placeholder;

  const show = () => {
    setDraft(pickerStart(toDate(mode, value), { min: minimumDate, max: maximumDate, minuteStep: mode === 'time' ? minuteInterval : undefined }));
    setOpen(true);
  };

  return (
    <View>
      <View style={[box, { backgroundColor: bg }, compact && { minHeight: 40, paddingHorizontal: 12, borderWidth: 1 }, open && { backgroundColor: colors.selSoft }]}>
        <Pressable accessibilityRole="button" style={{ flex: 1, paddingVertical: compact ? 9 : 14 }} onPress={open ? () => setOpen(false) : show}>
          <Text style={{ fontSize: compact ? 14 : 15, color: value ? colors.text : colors.muted }} numberOfLines={1}>{label}</Text>
        </Pressable>
        {clearable && !!value && !open && (
          <Pressable accessibilityRole="button" onPress={() => onChange(undefined)} hitSlop={10} accessibilityLabel="Temizle">
            <Ionicons name="close-circle" size={20} color={colors.faint} />
          </Pressable>
        )}
        {!value && <Ionicons name={mode === 'date' ? 'calendar-outline' : 'time-outline'} size={18} color={colors.muted} />}
      </View>

      {open && Platform.OS === 'android' && (
        <DateTimePicker
          value={draft}
          mode={mode}
          is24Hour
          maximumDate={maximumDate}
          minimumDate={minimumDate}
          onChange={(e, d) => {
            setOpen(false);
            if (e.type === 'set' && d) onChange(fromDate(mode, d));
          }}
        />
      )}

      {open && Platform.OS !== 'android' && (
        <View style={{ backgroundColor: colors.white, borderRadius: radius.md, ...glass.cardEdge, marginTop: 8, paddingTop: 4, overflow: 'hidden' }}>
          <DateTimePicker
            value={draft}
            mode={mode}
            is24Hour
            locale="tr-TR"
            display="spinner"
            themeVariant="light"
            textColor={PALETTE.text[0]}
            maximumDate={maximumDate}
            minimumDate={minimumDate}
            minuteInterval={minuteInterval}
            onChange={(_, d) => d && setDraft(d)}
            style={{ height: 200, width: 320, alignSelf: 'center' }} // tekerlek kutudan dar: ortalanmazsa solda kalır
          />
          <View style={{ flexDirection: 'row', gap: 10, padding: 12 }}>
            <Pressable accessibilityRole="button"
              onPress={() => setOpen(false)}
              style={{ flex: 1, height: 44, borderRadius: radius.pill, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ fontSize: 15, fontWeight: '600', color: colors.text }}>Vazgeç</Text>
            </Pressable>
            <Pressable accessibilityRole="button"
              onPress={() => { onChange(fromDate(mode, draft)); setOpen(false); }}
              style={{ flex: 1, height: 44, borderRadius: radius.pill, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ fontSize: 15, fontWeight: '700', color: colors.onInk }}>Tamam</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}
