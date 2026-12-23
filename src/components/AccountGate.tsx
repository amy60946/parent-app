import React, { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../lib/auth';
import { supabase } from '../lib/supabase';
import { needsKindCheck, type AccountKind } from '../lib/socialAccount';
import { AccountCheckFailedScreen, ClinicianAccountScreen } from '../screens/SocialSignUpScreens';
import Splash from './Splash';

// Oturum var ama hesap aile hesabı mı? (ortak akislar.md 33) Google / Apple ile gelen yeni kişi önce kaydını tamamlar (onay alınmadan aile
// açılmaz); uzman hesabı Moyo'da açılmaz. E-postayla açılmış aile hesabında hiçbir şey sorulmaz.
export default function AccountGate({ finish, children }: { finish: React.ReactElement; children: React.ReactElement }) {
  const { session } = useAuth();
  const uid = session?.user.id;
  const check = needsKindCheck(session?.user);
  const [state, setState] = useState<{ uid?: string; kind: AccountKind | 'error' } | null>(null);
  const ask = useCallback(async () => {
    setState(null);
    const { data, error } = await supabase.rpc('account_kind');
    // İşlev sunucuda yoksa (öneri uygulanmadı) tetikleyici aileyi eskisi gibi açmıştır
    if (error) setState({ uid, kind: error.code === 'PGRST202' ? 'parent' : 'error' });
    else setState({ uid, kind: data as AccountKind });
  }, [uid]);
  useEffect(() => { if (check) ask(); }, [check, ask]);
  if (!check) return children;
  if (!state || state.uid !== uid) return <Splash />;
  if (state.kind === 'parent') return children;
  if (state.kind === 'clinician') return <ClinicianAccountScreen />;
  if (state.kind === 'none') return React.cloneElement(finish, { onDone: ask } as object);
  return <AccountCheckFailedScreen onRetry={ask} />;
}
