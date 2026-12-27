import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { stateProps } from '../lib/a11y';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';
import { tick } from '../lib/haptics';
import RowTarget, { rowProps } from './RowTarget';

// Kayıt ve "Kaydını tamamla" ekranlarının hukuki satırı (hukuk/50 §1.1; Oguz, 24 Aralık 2026, C seçeneği): tek kutu Kullanım Koşulları.
// Aydınlatma Metni yalnız bilgi verir, onay istenmez; o yüzden kutunun dışında durur.
export default function TermsCheck({ on, onChange, navigation }: { on: boolean; onChange: (v: boolean) => void; navigation: any }) {
  return (
    <View style={{ gap: 6 }}>
      <Pressable {...rowProps} onPress={() => { tick(); onChange(!on); }} style={styles.row}>
        <RowTarget onPress={() => { tick(); onChange(!on); }} role="checkbox" state={{ checked: on }} label="Kullanım Koşulları'nı kabul ediyorum" />
        <Ionicons name={on ? 'checkbox' : 'square-outline'} size={20} color={on ? colors.sel : colors.muted} />
        <Text style={[styles.text, { flex: 1 }]}>
          <Text style={styles.link} onPress={() => navigation.navigate('LegalText', { key: 'kosullar-parentapp' })}>Kullanım Koşulları</Text>'nı kabul ediyorum.
        </Text>
      </Pressable>
      <Text style={[styles.text, { paddingLeft: 30 }]}>
        Verilerini nasıl işlediğimizi <Text style={styles.link} onPress={() => navigation.navigate('LegalText', { key: 'aydinlatma-ebeveyn' })}>Aydınlatma Metni</Text>'nde okuyabilirsin.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  text: { fontSize: 12, lineHeight: 17, color: colors.muted },
  link: { color: colors.link, fontWeight: '600', textDecorationLine: 'underline' },
});
