import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { useAuth } from '../lib/auth';
import { supabase } from '../lib/supabase';
import { hasTotp, mfaHeld, mfaState, onMfaRelease } from '../lib/mfa';
import { tokenAal } from '../lib/mfaCore';
import { Cta, Layout, LinkText } from '../screens/AuthScreens';
import { MfaCodeScreen } from '../screens/MfaScreens';
import Column from './Column';
import Splash from './Splash';

type Gate = 'wait' | 'error' | 'code' | 'open';

// İki adımlı doğrulama kapısı (ortak sozlesme/uzman-guvenligi.md §1). Kural sunucudadır, burası yol gösterir. Kapı açılmadan altındaki
// hiçbir şey kurulmaz: kodsuz oturumda aile verisi boş döner, "aile yok" sanılıp kurulum açılmasın. Doğrulamayı açmayan hesapta ve
// işlev sunucuda yokken akış bugünkü gibidir.
// mode 'password': yeni şifre ekranının önü. Doğrulaması olan hesapta Supabase şifreyi kodsuz değiştirmez.
export default function MfaGate({ mode = 'app', children }: { mode?: 'app' | 'password'; children: React.ReactElement }) {
  const { session, signOut } = useAuth();
  const aal = tokenAal(session?.access_token);
  const [gate, setGate] = useState<Gate>('wait');
  const turn = useRef(0);        // geç gelen eski yanıt yok sayılır
  const watch = useRef(false);   // özellik bu hesapta var: uygulama öne gelince yeniden bakılır

  const look = useCallback(async () => {
    if (mfaHeld()) return;
    const n = ++turn.current;
    const put = (g: Gate) => { if (n === turn.current) setGate(g); };
    // Anahtar o an okunur: kod az önce girildiyse bu işlevin kurulduğu andaki değer eskidir
    let token: string | undefined;
    try { token = (await supabase.auth.getSession()).data.session?.access_token; }
    catch { return n === turn.current ? setGate((g) => (g === 'open' ? g : 'error')) : undefined; }
    if (tokenAal(token) === 'aal2') return put('open');
    if (mode === 'password') {
      try { return put((await hasTotp()) ? 'code' : 'open'); } catch { return put('error'); }
    }
    const r = await mfaState();
    if (r.kind === 'absent') return put('open');
    // Açık uygulama bir ağ hatasıyla kapanmaz; veriyi zaten sunucu korur
    if (r.kind === 'error') return n === turn.current ? setGate((g) => (g === 'open' ? g : 'error')) : undefined;
    watch.current = r.state.offer;
    put(r.state.ok ? 'open' : 'code');
  }, [mode]);
  useEffect(() => { look(); }, [look, aal]);
  useEffect(() => onMfaRelease(look), [look]);
  // Doğrulama başka bir cihazda açıldıysa burada da kod istenir
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => { if (s === 'active' && watch.current) look(); });
    return () => sub.remove();
  }, [look]);

  if (gate === 'open') return children;
  if (gate === 'wait') return <Splash />;
  if (gate === 'code') return <Column><MfaCodeScreen onDone={look} reset={mode === 'password'} /></Column>;
  return (
    <Column>
      <Layout title="Bağlantı kurulamadı" subtitle="Hesabının güvenlik durumu okunamadı. İnternet bağlantını kontrol edip yeniden dene.">
        <Cta label="Tekrar dene" onPress={() => { setGate('wait'); look(); }} />
        <LinkText onPress={signOut}>Çıkış yap</LinkText>
      </Layout>
    </Column>
  );
}
