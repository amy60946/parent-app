import React, { useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { stateProps } from '../lib/a11y';
import * as AppleAuthentication from 'expo-apple-authentication';
import Svg, { Path } from 'react-native-svg';
import { colors, radius } from '../theme';
import { bindInvite, unbindSocial } from '../lib/clinicInvite';
import { useAuth, type SocialOutcome } from '../lib/auth';
import { useSocialProviders } from '../lib/socialProviders';
import { tap } from '../lib/haptics';

// "Google ile devam et" ve iOS'ta "Apple ile devam et" (ortak akislar.md 33). Renkler ve logo Google'ın marka kuralından ("light" düğme: beyaz zemin, #747775 kenar,
// #1F1F1F yazı, dört renkli G; https://developers.google.com/identity/branding-guidelines); temanın renkleriyle değiştirilmez.
const G = [
  ['#4285F4', 'M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z'],
  ['#34A853', 'M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z'],
  ['#FBBC05', 'M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z'],
  ['#EA4335', 'M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z'],
] as const;

export function GoogleLogo({ size = 20 }: { size?: number }) {
  return <Svg width={size} height={size} viewBox="0 0 48 48">{G.map(([fill, d]) => <Path key={fill} fill={fill} d={d} />)}</Svg>;
}

// Düğmeler + "ya da" ayracı; sunucuda sağlayıcı açık değilse hiçbir şey çizmez. iOS'ta Apple üstte, aynı boyda (Apple HIG).
export default function SocialSignIn() {
  const on = useSocialProviders();
  const { signInWithGoogle, signInWithApple } = useAuth();
  const [busy, setBusy] = useState(false);
  const running = useRef(false); // Apple düğmesine tek dokunuş hem düğmeyi hem zemini çalıştırır; ikincisi ekran yenilenmeden gelir
  if (!on.google && !on.apple) return null;
  const run = async (f: () => Promise<SocialOutcome>) => {
    if (running.current) return;
    running.current = true;
    tap();
    setBusy(true);
    await bindInvite({ social: true });
    const r = await f();
    if (r === 'cancelled' || r === 'failed') await unbindSocial();
    if (r !== 'redirect') { running.current = false; setBusy(false); }
  };
  const byApple = () => run(async () => (await signInWithApple()).outcome);
  return (
    <>
      {on.apple && (
        <Pressable accessible={false} accessibilityRole="button" onPress={byApple} style={styles.apple}>
          <AppleAuthentication.AppleAuthenticationButton style={styles.appleIn} cornerRadius={0} onPress={byApple}
            buttonType={AppleAuthentication.AppleAuthenticationButtonType.CONTINUE} buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK} />
        </Pressable>
      )}
      {on.google && (
        <Pressable needsOffscreenAlphaCompositing onPress={() => run(() => signInWithGoogle())} disabled={busy} style={[styles.btn, busy && { opacity: 0.7 }]} accessibilityRole="button"
          {...stateProps({ disabled: busy })} accessibilityLabel="Google ile devam et">
          {busy ? <ActivityIndicator color="#1F1F1F" /> : <><GoogleLogo /><Text style={styles.text}>Google ile devam et</Text></>}
        </Pressable>
      )}
      <View style={styles.or}><View style={styles.line} /><Text style={styles.orText}>ya da e-postayla</Text><View style={styles.line} /></View>
    </>
  );
}

const styles = StyleSheet.create({
  // Apple düğmesinin yazısı kendi boyuna göre büyür (yaklaşık %43), ayrıca ayarlanamaz: düğme alçak tutulur, siyah zemin
  // 52'ye tamamlar; yazı Google düğmesiyle aynı boyda olur (Oguz, 30 Aralık 2026). Zemine dokunmak da girişi açar.
  apple: { height: 52, borderRadius: radius.pill, backgroundColor: '#000000', justifyContent: 'center', overflow: 'hidden' },
  appleIn: { height: 40 },
  btn: { height: 52, borderRadius: radius.pill, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#747775', flexDirection: 'row', gap: 10, alignItems: 'center', justifyContent: 'center' },
  text: { color: '#1F1F1F', fontSize: 15, fontWeight: '600' },
  or: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 4 },
  line: { flex: 1, height: 1, backgroundColor: colors.inset },
  orText: { fontSize: 12, color: colors.muted },
});
