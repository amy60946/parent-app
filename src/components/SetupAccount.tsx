import React from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { useAuth } from '../lib/auth';
import { isHiddenEmail } from '../lib/socialAccount';
import { colors } from '../theme';

export default function SetupAccount() {
  const { session, signOut } = useAuth();
  const email = session?.user.email;
  const account = email && isHiddenEmail(email) ? 'Apple' : email;
  const confirm = () => Alert.alert('Çıkış yapılsın mı?', '', [
    { text: 'Vazgeç', style: 'cancel' },
    { text: 'Çıkış yap', style: 'destructive', onPress: signOut },
  ]);

  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ fontSize: 12, color: colors.muted, textAlign: 'center' }}>
        {account ? `${account} ile giriş yaptın` : 'Oturumun açık'}
      </Text>
      <Pressable accessibilityRole="button" onPress={confirm} style={{ paddingVertical: 10 }}>
        <Text style={{ fontSize: 14, fontWeight: '600', color: colors.ink }}>Başka hesapla giriş yap</Text>
      </Pressable>
    </View>
  );
}
