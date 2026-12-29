import React from 'react';
import { View, Pressable, Image, StyleSheet, Alert } from 'react-native';
import { stateProps } from '../lib/a11y';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';
import { Avatar } from './ui';
import { childAvatars } from '../data/avatars';
import { isPhoto } from '../lib/avatarPhoto';
import { tick } from '../lib/haptics';
import { errorText } from '../lib/errors';

// Çocuğun avatarı: ebeveynin fotoğraflarından kare kırpılmış bir fotoğraf ya da hazır simge.
// photo: seçilen yerel fotoğraf (kaydedilince yüklenir); avatar: hazır simge ya da kayıtlı fotoğraf ('photo:…').
export type LocalPhoto = { uri: string; mime?: string };

export async function pickChildPhoto(): Promise<LocalPhoto | null> {
  try {
    const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.6 });
    if (r.canceled || !r.assets?.[0]) return null;
    return { uri: r.assets[0].uri, mime: r.assets[0].mimeType ?? undefined };
  } catch (e) {
    Alert.alert('Fotoğraf açılamadı', errorText(e));
    return null;
  }
}

// gender verilirse o cinsiyetin Okti'leri önce gelir (12 Okti: 6 kız, 6 erkek)
export default function ChildAvatarPicker({ avatar, photo, onAvatar, onPhoto, size = 48, gender }: {
  avatar: string; photo: LocalPhoto | null; onAvatar: (id: string) => void; onPhoto: (p: LocalPhoto | null) => void; size?: number;
  gender?: 'kız' | 'erkek';
}) {
  const savedPhoto = !photo && isPhoto(avatar);
  const list = gender === 'erkek' ? [...childAvatars.slice(6), ...childAvatars.slice(0, 6)] : childAvatars;
  const pick = async () => { const p = await pickChildPhoto(); if (p) onPhoto(p); };
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
      <Pressable onPress={pick} accessibilityRole="button" accessibilityLabel="Fotoğraflarından seç"
        style={[styles.pick, { width: size, height: size, borderRadius: size / 2 }, (photo || savedPhoto) && styles.on]}>
        {photo ? <Image source={{ uri: photo.uri }} style={{ width: '100%', height: '100%' }} />
          : savedPhoto ? <Avatar id={avatar} size={size - 4} />
          : <Ionicons name="image-outline" size={22} color={colors.ink} />}
      </Pressable>
      {list.map((a) => (
        <Pressable key={a.id} onPress={() => { if (photo || avatar !== a.id) tick(); onAvatar(a.id); onPhoto(null); }} accessibilityLabel={a.name}
          accessibilityRole="button" {...stateProps({ selected: !photo && avatar === a.id })}>
          <Avatar id={a.id} size={size} ring={!photo && avatar === a.id} />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  pick: { overflow: 'hidden', backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.faint, borderStyle: 'dashed' },
  on: { borderWidth: 2, borderColor: colors.sel, borderStyle: 'solid' },
});
