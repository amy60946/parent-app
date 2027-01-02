import 'react-native-gesture-handler';
import { errorScreen } from './src/lib/appErrors'; // erken alınır: hata dinleyicileri erken kurulsun
import React from 'react';
import { Alert, AppState, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import './src/lib/webAlert';
import { NavigationContainer, DefaultTheme, createNavigationContainerRef } from '@react-navigation/native';
import { startTracking, trackScreen } from './src/lib/track';
import { ClientConfigProvider } from './src/clientConfig';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { columnLayout } from './src/components/Column';
import ScreenGuard from './src/components/ScreenGuard';
import { KeyboardSpace } from './src/components/KeyboardSpace';
import LiquidTabBar from './src/components/LiquidTabBar';
import { StoreProvider, useStore } from './src/store';
import { createRepeatGuard, type LinkSource } from './src/lib/authLink';
import { AuthProvider, useAuth, takeJustSignedUp } from './src/lib/auth';
import { colors, PALETTE } from './src/theme';
import { loadAppearance } from './src/lib/appearance';
import TasksScreen from './src/screens/TasksScreen';
import ReviewScreen from './src/screens/ReviewScreen';
import MeScreen from './src/screens/MeScreen';
import CareScreen from './src/screens/CareScreen';
import ClinicianScreen from './src/screens/ClinicianScreen';
import IntakeScreen from './src/screens/IntakeScreen';
import ConnectionWait from './src/components/ConnectionWait';
import Splash from './src/components/Splash';
import ProgressScreen from './src/screens/ProgressScreen';
import FamilyScreen from './src/screens/FamilyScreen';
import CreateTaskScreen from './src/screens/CreateTaskScreen';
import TaskDetailsScreen from './src/screens/TaskDetailsScreen';
import RoutineScreen from './src/screens/RoutineScreen';
import RoutineChartScreen from './src/screens/RoutineChartScreen';
import StonesScreen from './src/screens/StonesScreen';
import GiftShopScreen from './src/screens/GiftShopScreen';
import LegalUpdateScreen from './src/screens/LegalUpdateScreen';
import LegalDocsScreen from './src/screens/LegalDocsScreen';
import KvkkScreen from './src/screens/KvkkScreen';
import DeleteAccountScreen from './src/screens/DeleteAccountScreen';
import LeaveFamilyScreen from './src/screens/LeaveFamilyScreen';
import LegalTextScreen from './src/screens/LegalTextScreen';
import { afterModal, SCREEN_MODAL_GAP } from './src/lib/modal';
import { resetPlan } from './src/lib/recommend';
import { acceptSignupConsent, legalPending } from './src/lib/legal';
import ChatScreen from './src/screens/ChatScreen';
import NotificationsScreen, { openNotification } from './src/screens/NotificationsScreen';
import NotificationSettingsScreen from './src/screens/NotificationSettingsScreen';
import ReportScreen from './src/screens/ReportScreen';
import AbcScreen from './src/screens/AbcScreen';
import IncidentScreen from './src/screens/IncidentScreen';
import { modalOpen, whenNoModal } from './src/lib/modal';
import { SessionReminderSync } from './src/components/SessionsSection';
import RewardsScreen from './src/screens/RewardsScreen';
import InviteScreen from './src/screens/InviteScreen';
import * as Linking from 'expo-linking';
import { INVITE_FINAL, inviteErrorTitle, openInvite } from './src/lib/clinic';
import { hintOf, errorText, NETWORK } from './src/lib/errors';
import { clearPendingClinicInvite, isInviteToken, onClinicInvite, parseInviteUrl, setPendingClinicInvite, takeInvite } from './src/lib/clinicInvite';
import Onboarding, { markOnboardingSeen, shouldShowOnboarding } from './src/components/Onboarding';
import { codeErrorText, useRedeemCode } from './src/components/CodeEntry';
import CodeStep from './src/components/CodeStep';
import AccountGate from './src/components/AccountGate';
import MfaGate from './src/components/MfaGate';
import SecurityScreen from './src/screens/SecurityScreen';
import { FinishSignUpScreen } from './src/screens/SocialSignUpScreens';
import SetupScreen from './src/screens/SetupScreen';
import DeviceSetupScreen from './src/screens/DeviceSetupScreen';
import { SetupCtx, SetupEnd } from './src/setupContext';
import { completeSetup, setupDone } from './src/lib/intake';
import { track } from './src/lib/track';
import type { CodeResult } from './src/components/CodeEntry';
import { NotificationsProvider } from './src/notifications';
import { ParentTasksProvider } from './src/parentTasks';
import { onNotificationTap, shouldAskPush } from './src/lib/notifications';
import PushAsk from './src/components/PushAsk';
import { canAskPushHere } from './src/lib/pushAsk';
import {
  LoginScreen, SignUpScreen, ForgotPasswordScreen, NewPasswordScreen, LinkConfirmScreen, EmailConfirmedScreen, PasswordChangeScreen, ChildHomeScreen, WelcomeScreen, ExpertAskScreen, ExpertCodeScreen,
} from './src/screens/AuthScreens';

const Tab = createBottomTabNavigator();
const PUSH_ASK_CALM = 2500; // ms; ekran açılır açılmaz araya girmesin
const Stack = createNativeStackNavigator();
const navRef = createNavigationContainerRef<any>();
// Giriş ve kayıt tamamlama ekranları: hata kaydında ekran adı (kullanım kaydı oturum açılınca başlar)
const outerRef = createNavigationContainerRef<any>();
const outerScreen = () => errorScreen(outerRef.getCurrentRoute()?.name);

// Web'de tarayıcı sekmesi: ekranın iç adı ("Welcome") değil uygulamanın adı
const TAB_TITLE = { formatter: () => 'Leikki' };
const navTheme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: colors.bg } };
// Gezinme seçeneklerine dinamik renk (colors.*) verilmez: kitaplık rengi kendi hesaplayabilir; sabit değer kullanılır.
const BADGE_STYLE = { backgroundColor: PALETTE.badge[0], color: PALETTE.onBadge[0] };

loadAppearance(); // görünüm seçimi (karara kadar hep Açık; src/lib/appearance.ts)

// Sekmeler (kullanıcı isteği 28 Ekim 2026, Joon "Me / Care" örneği): Ben (ana sayfa; İnceleme içinde) · Uzmanım · Görevler · Gelişim · Aile
// 3 Kasım 2026: ana sayfa sekmesi yalnız ev simgesi; Uzmanım simgesi artısız çanta (sağlık çağrışımı olmasın)
const icons: Record<string, [keyof typeof Ionicons.glyphMap, keyof typeof Ionicons.glyphMap]> = {
  Ben: ['home-outline', 'home'],
  Uzmanım: ['briefcase-outline', 'briefcase'],
  Maceralar: ['list-outline', 'list'],
  Gelişim: ['stats-chart-outline', 'stats-chart'],
  Aile: ['people-outline', 'people'],
};

function Tabs() {
  const { completions, messages } = useStore();
  const { signOut } = useAuth();
  const pending = Object.values(completions).filter((s) => s === 'pending').length;
  const unread = messages.filter((m) => m.sender === 'child' && !m.readAt).length;
  return (
    // Yüzen "liquid" sekme çubuğu (kullanıcı isteği 18 Kasım 2026, Instagram örneği): ekranların üstünde durur, yer ayırmaz;
    // sekme ekranları ana kaydırmalarını useTabBarScroll ile bağlar (kaydırınca küçülür, durunca büyür) ve alt boşluk bırakır.
    <Tab.Navigator
      screenLayout={columnLayout}
      tabBar={(props) => <LiquidTabBar {...props} />}
      screenOptions={({ route }) => ({
        headerShown: false,
        // simge rengini LiquidTabBar verir (açık cam: seçili koyu dolu glif, ötekiler gri)
        tabBarStyle: { position: 'absolute' }, // çubuk içeriğin üstünde yüzer
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons name={icons[route.name][focused ? 1 : 0]} size={size} color={color} />
        ),
      })}
    >
      {/* Ana sayfa sekmesi "Bugün" (kullanıcı kararı 3 Kasım 2026; benchmark: Headspace, Cozi; Apple/Google: simgeler ya hep yazılı
          ya hep yazısız). Rota adı "Ben" kalır (bağlantılar ve gezinme bu adı kullanır). */}
      <Tab.Screen
        name="Ben"
        component={MeScreen}
        options={{
          tabBarLabel: 'Bugün', tabBarAccessibilityLabel: 'Bugün, ana sayfa',
          tabBarBadge: pending || undefined, tabBarBadgeStyle: BADGE_STYLE,
        }}
      />
      <Tab.Screen name="Uzmanım" component={CareScreen} />
      <Tab.Screen name="Maceralar" component={TasksScreen} options={{ tabBarLabel: 'Rutinler' }} />
      <Tab.Screen name="Gelişim" component={ProgressScreen} />
      <Tab.Screen name="Aile" options={{ tabBarBadge: unread || undefined, tabBarBadgeStyle: BADGE_STYLE }}>
        {() => <FamilyScreen onLogout={signOut} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

// Yükleme: açılış ekranıyla aynı görünüm (yerel açılış görselinden fark edilmeden geçer)
const Loading = Splash;

const familyJoined = () => Alert.alert('Aileye katıldın', 'Ailenin çocuklarını, rutinlerini ve bildirimlerini artık görüyorsun.');

function Main() {
  const { ready, children, setupCompleted, joinCount } = useStore();
  const redeem = useRedeemCode();
  const redeemRef = React.useRef(redeem);
  redeemRef.current = redeem;
  const { session } = useAuth();
  // İlk kurulum (kullanıcı kararları 27 Ekim 2026; ortak/sozlesme/akislar.md 16): bitmemişse uygulama "Setup" ile açılır.
  // Sunucuda kurulum alanı yoksa (öneri uygulanmadı) bitmiş sayılır ve aşağıdaki "Kodun var mı?" akışı sürer.
  const [setupAttempt, retrySetup] = React.useReducer((n: number) => n + 1, 0);
  const [setup, setSetup] = React.useState<'loading' | 'offline' | 'needed' | 'done'>('loading');
  const afterDevice = React.useRef(false);
  React.useEffect(() => {
    // Veri baştan okunuyor (ör. aileden ayrıldı): eski karar kalmaz, yoksa kurulum yerine boş sekmeler açılır
    if (!ready) { setSetup('loading'); return; }
    if (!session) return;
    // Açılışta store profili zaten okudu: ikinci istek yok ("Moyo Mercek: G2"); okunmadıysa eskisi gibi sor
    if (setupCompleted != null) { setSetup(setupCompleted ? 'done' : 'needed'); return; }
    // Okunamazsa kurulum bitmiş sayılmaz: birkaç saniyede bir yeniden denenir
    let live = true;
    let timer: ReturnType<typeof setTimeout>;
    const ask = () => setupDone(session.user.id).then((d) => { if (live) setSetup(d ? 'done' : 'needed'); })
      .catch(() => {
        if (!live) return;
        setSetup('offline');
        timer = setTimeout(ask, 4000);
      });
    ask();
    return () => { live = false; clearTimeout(timer); };
  }, [ready, setupAttempt]); // eslint-disable-line react-hooks/exhaustive-deps
  // Yasal metinler (hukuk/50 §1.1, §2; ortak proposed/20261027200000_legal.sql): kayıtta işaretlenen koşullar oturum açılınca
  // yazılır; ilk kurulum bittiyse açılışta ve öne gelişte güncellenen metin varsa yeniden onay ekranı. Pofi Adası metinleri
  // yalnız oyuna bağlı çocuğu olan veliye sorulur. Sunucuda işlev yoksa (null) hiçbir şey olmaz.
  const setupRef = React.useRef(setup);
  setupRef.current = setup;
  const kidsRef = React.useRef(children);
  kidsRef.current = children;
  // Bu açılışta aileye katıldıysa oyuna bağlı çocuklar geç de okunsa yeniden bakılır
  const joinedKids = joinCount ? `${joinCount}:${children.filter((c) => c.linked).map((c) => c.id).join()}` : '';
  React.useEffect(() => {
    if (!ready || !session) return;
    let live = true;
    let waits = false; // koşul ekranı açıkken katılma oldu: kapanınca yeniden bakılır
    const open = () => navRef.isReady() && !!navRef.getRootState()?.routes.some((r) => r.name === 'LegalUpdate');
    const check = async () => {
      await acceptSignupConsent();
      if (!live || setupRef.current !== 'done' || !navRef.isReady()) return;
      if (open()) { waits = true; return; }
      const linked = kidsRef.current.filter((c) => c.linked);
      try {
        const [parent, child] = await Promise.all([legalPending('parent'), linked.length ? legalPending('child') : Promise.resolve([])]);
        if (!live || (!parent?.length && !child?.length)) return;
        whenNoModal(() => live && !open() && navRef.navigate('LegalUpdate', { parent: parent ?? [], child: child ?? [], kids: linked.map((c) => c.name).join(', ') }));
      } catch { /* ağ: bir sonraki açılışta */ }
    };
    check();
    const sub = AppState.addEventListener('change', (st) => { if (st === 'active') check(); });
    const nav = navRef.addListener('state', () => { if (waits && !open()) { waits = false; afterModal(check, SCREEN_MODAL_GAP); } });
    return () => { live = false; sub.remove(); nav(); };
  }, [ready, setup, joinedKids]); // eslint-disable-line react-hooks/exhaustive-deps
  const finishSetup = React.useCallback(async (how: SetupEnd) => {
    try { await completeSetup(); } catch (e) { Alert.alert('Kaydedilemedi', errorText(e)); return; }
    await takeJustSignedUp(); // kurulum bitti: "Kodun var mı?" artık gösterilmez
    resetPlan(); // tanışma yanıtları kişisel plana yeniden okunur
    markOnboardingSeen();
    track('setup.done', { how });
    setSetup('done');
    if (!navRef.isReady()) return;
    if (how === 'children') {
      afterDevice.current = true;
      navRef.reset({ index: 1, routes: [{ name: 'Tabs' }, { name: 'DeviceSetup' }] });
    } else {
      navRef.reset({ index: 0, routes: [{ name: 'Tabs' }] });
    }
  }, []);
  // Yeni aile (bu cihazda ilk kez, henüz çocuk yok): önce "Kodun var mı?" (kullanıcı kararı 26 Ekim 2026, "B"),
  // sonra ilk kullanım rehberi. Uzman davetiyle gelen davetten dönünce kısa rehberi görür (oyun kodu · görev · onay);
  // eşinin ailesine katılan rehber görmez. Rehber Aile › Hesap › Nasıl kullanılır? ile yeniden açılır.
  const [guide, setGuide] = React.useState<false | 'full' | 'clinic' | 'short'>(false);
  // Rehber bitince bildirim ön sorusu (izin hiç sorulmadıysa); yoksa ilk incelemede sorulur
  const [pushAsk, setPushAsk] = React.useState(false);
  const endGuide = () => { setGuide(false); shouldAskPush().then((v) => v && afterModal(() => setPushAsk(true))); };
  const [codeStep, setCodeStep] = React.useState(false);
  const afterInvite = React.useRef(false);
  const childCount = React.useRef(children.length);
  childCount.current = children.length;
  // İzin bu telefonda hiç sorulmadıysa (yeniden kurulum, eski hesapla giriş: rehber açılmaz) ana sekmede kısa bir sakin
  // andan sonra sorulur; açılışta, öne gelişte ve her ekran değişiminde yeniden bakılır. Sıklık: lib/pushAsk.
  const askBusy = React.useRef(false);
  askBusy.current = !!guide || codeStep || pushAsk;
  const hasChild = children.length > 0;
  React.useEffect(() => {
    if (!ready || setup !== 'done' || !hasChild) return;
    let live = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const here = () => live && canAskPushHere({
      route: navRef.isReady() ? navRef.getCurrentRoute()?.name : undefined,
      active: AppState.currentState === 'active', children: childCount.current,
      busy: askBusy.current || modalOpen() || afterDevice.current || afterInvite.current,
    });
    const plan = () => {
      clearTimeout(timer);
      timer = setTimeout(async () => { if (here() && (await shouldAskPush()) && here()) setPushAsk(true); }, PUSH_ASK_CALM);
    };
    plan();
    const nav = navRef.addListener('state', plan);
    const app = AppState.addEventListener('change', (s) => { if (s === 'active') plan(); });
    return () => { live = false; clearTimeout(timer); nav(); app.remove(); };
  }, [ready, setup, hasChild]);
  React.useEffect(() => {
    if (!ready || setup !== 'done') return;
    let busy = false;
    let live = true;
    let missed = false;
    let fresh = false;
    // Uzman davet bağlantısı: daveti bu aileye bağla, hâlâ bekliyorsa davet ekranını aç (akislar.md 10 adım 5b)
    // Girişten önce yazılan 6 haneli kod eşin aile kodu da olabilir: tür Kod gir'dekiyle aynı yoldan anlaşılır
    const claim = async (): Promise<boolean> => {
      if (!live) return false;
      if (busy) { missed = true; return false; } // sürerken gelen bağlantı bitince işlenir
      busy = true;
      let retry = false;
      let key: string | null = null;
      try {
        key = await takeInvite(session?.user);
        if (!key) return false;
        const r = isInviteToken(key) ? await openInvite(key) : await redeemRef.current(key);
        await clearPendingClinicInvite(key);
        if (!r) return false; // vazgeçti
        // Gezinme hazır olana kadar bekle (açılışta bağlantıyla gelindiyse); hazır olmazsa Görevler'deki bant hatırlatır
        for (let i = 0; i < 20 && !navRef.isReady(); i++) await new Promise((res) => setTimeout(res, 150));
        if (r.kind === 'family') {
          fresh = false;
          markOnboardingSeen();
          familyJoined();
        }
        if ((r.kind === 'pending' || r.kind === 'invite') && navRef.isReady()) {
          const invite = r.invite;
          whenNoModal(() => navRef.navigate('Invite', { invite })); // açık pencere varken istek iOS'ta sessizce düşer
          return true;
        }
        if (r.kind === 'done' || r.kind === 'accepted') {
          Alert.alert('Bu daveti zaten kabul ettin', `${r.invite.clinician || r.invite.clinic} ile paylaşım Uzmanım sekmesinde.`);
        }
      } catch (e) {
        const hint = hintOf(e);
        // 6 haneli kod sunucunun her reddinde silinir (yoksa her açılışta yeniden uyarır); bağlantı yoksa bekler
        const text = codeErrorText(e);
        const final = hint && INVITE_FINAL.includes(hint);
        const network = NETWORK.test((e as Error)?.message ?? '');
        if (key && !isInviteToken(key) && network && !final) {
          retry = await new Promise<boolean>((resolve) => Alert.alert('Davet kodun kullanılamadı', text, [
            { text: 'Vazgeç', style: 'cancel', onPress: () => resolve(false) },
            { text: 'Tekrar dene', onPress: () => resolve(true) },
          ]));
          if (retry) missed = false; // yeniden deneme zaten en son bekleyen kodu okuyacak
        } else {
          if (key && (final || !isInviteToken(key))) await clearPendingClinicInvite(key);
          Alert.alert(hint ? inviteErrorTitle(hint) : 'Davet kodun kullanılamadı', hint === 'accepted' ? undefined : text);
        }
      } finally {
        busy = false;
        if (missed) { missed = false; setTimeout(() => { claim().then((opened) => { if (opened && fresh) afterInvite.current = true; }); }, 0); }
      }
      return retry ? claim() : false;
    };
    (async () => {
      const [signedUp, show] = await Promise.all([takeJustSignedUp(), shouldShowOnboarding()]);
      fresh = (signedUp || show) && childCount.current === 0;
      if (show && childCount.current > 0) markOnboardingSeen();
      const opened = await claim();
      if (!live || !fresh) return;
      if (opened) afterInvite.current = true;
      else if (signedUp) setCodeStep(true); // kayıttan hemen sonra: "Kodun var mı?"
      else setGuide('full'); // kayıtlı hesap, bu cihazda ilk kez ve henüz çocuk yok
    })();
    const unsubscribe = onClinicInvite(() => { claim().then((opened) => { if (opened && fresh) afterInvite.current = true; }); });
    return () => { live = false; unsubscribe(); };
  }, [ready, setup === 'done', session?.user.id]); // eslint-disable-line react-hooks/exhaustive-deps
  // Davet ekranından dönünce: çocuk eklendiyse kısa rehber, davet reddedildiyse tam rehber
  React.useEffect(() => navRef.addListener('state', () => {
    // Kurulumdan sonra cihaz ekranı kapanınca kısa rehber: görev ver · onayla
    // Rehber modal ekran kapanma animasyonu bitince açılır: kapanırken açılan pencere iOS'ta dokunuşları kilitleyebilir
    if (afterDevice.current && navRef.getCurrentRoute()?.name === 'Ben') {
      afterDevice.current = false;
      afterModal(() => setGuide('short'), SCREEN_MODAL_GAP);
      return;
    }
    if (!afterInvite.current) return;
    const route = navRef.getCurrentRoute()?.name;
    if (!route || route === 'Invite') return;
    afterInvite.current = false;
    afterModal(() => setGuide(childCount.current > 0 ? 'clinic' : 'full'), SCREEN_MODAL_GAP);
  }), []);
  const onCode = (r: CodeResult) => {
    setCodeStep(false);
    if (r.kind === 'invite') {
      afterInvite.current = true;
      afterModal(() => { if (navRef.isReady()) navRef.navigate('Invite', { invite: r.invite }); });
    } else if (r.kind === 'family') {
      markOnboardingSeen();
      familyJoined();
    } else {
      Alert.alert('Bu daveti zaten kabul ettin', `${r.invite.clinician || r.invite.clinic} ile paylaşım Uzmanım sekmesinde.`);
      afterModal(() => setGuide('full'));
    }
  };
  // Telefon bildirimine dokununca ilgili ekranı aç (uygulama kapalıyken açıldıysa da). Dokunuş hemen dinlenir, ekran ancak
  // kurulum bitip gezinme kurulunca açılır: önceden soğuk açılışta gezinme henüz yokken (açılış ekranı)
  // dokunuş düşüyor, uygulama yalnız ana ekranla açılıyordu (geri bildirim 7 Aralık 2026). Açık bir pencere varsa kapanınca açılır.
  const pendingTap = React.useRef<Record<string, any> | null>(null);
  const flushTap = React.useCallback(async () => {
    const data = pendingTap.current;
    if (!data || !ready || setupRef.current !== 'done') return;
    pendingTap.current = null;
    for (let i = 0; i < 20 && !navRef.isReady(); i++) await new Promise((res) => setTimeout(res, 150));
    if (!navRef.isReady()) return;
    // Yeri olmayan tür (ör. clinic_revoked, kaldırılan özellikler) bildirim listesini açar; dokunuş boşa gitmesin
    whenNoModal(() => { if (!openNotification(navRef, { kind: data.kind, data })) navRef.navigate('Notifications' as never); });
  }, [ready]);
  React.useEffect(() => onNotificationTap((data) => { pendingTap.current = data; flushTap(); }), [flushTap]);
  React.useEffect(() => { if (ready && setup === 'done') flushTap(); }, [ready, setup, flushTap]);
  if (!ready || setup === 'loading') return <Loading />;
  if (setup === 'offline') return <ConnectionWait onRetry={() => { setSetup('loading'); retrySetup(); }} />;
  return (
    <SetupCtx.Provider value={{ finish: finishSetup }}>
    <Stack.Navigator screenOptions={{ headerShown: false }} screenLayout={columnLayout} initialRouteName={setup === 'needed' ? 'Setup' : 'Tabs'}>
      <Stack.Screen name="Setup" component={SetupScreen} options={{ gestureEnabled: false }} />
      <Stack.Screen name="DeviceSetup" component={DeviceSetupScreen} options={{ presentation: 'fullScreenModal' }} />
      <Stack.Screen name="Tabs" component={Tabs} />
      <Stack.Screen name="CreateTask" component={CreateTaskScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="TaskDetails" component={TaskDetailsScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="Routine" component={RoutineScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="RoutineChart" component={RoutineChartScreen} options={{ gestureEnabled: false }} />
      <Stack.Screen name="Stones" component={StonesScreen} />
      <Stack.Screen name="GiftShop" component={GiftShopScreen} />
      <Stack.Screen name="LegalUpdate" component={LegalUpdateScreen} options={{ presentation: 'fullScreenModal', gestureEnabled: false }} />
      <Stack.Screen name="LegalDocs" component={LegalDocsScreen} />
      <Stack.Screen name="LegalText" component={LegalTextScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="Kvkk" component={KvkkScreen} />
      <Stack.Screen name="DeleteAccount" component={DeleteAccountScreen} />
      <Stack.Screen name="LeaveFamily" component={LeaveFamilyScreen} />
      <Stack.Screen name="PasswordChange" component={PasswordChangeScreen} />
      <Stack.Screen name="Security" component={SecurityScreen} />
      <Stack.Screen name="Chat" component={ChatScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="NotificationSettings" component={NotificationSettingsScreen} />
      <Stack.Screen name="Report" component={ReportScreen} />
      <Stack.Screen name="Abc" component={AbcScreen} />
      {/* Davranış olayı (ortak akislar.md 24; 9 Kasım 2026) */}
      <Stack.Screen name="Incident" component={IncidentScreen} options={{ presentation: 'modal', gestureEnabled: false }} />
      <Stack.Screen name="Rewards" component={RewardsScreen} />
      <Stack.Screen name="Invite" component={InviteScreen} options={{ presentation: 'modal', gestureEnabled: false }} />
      <Stack.Screen name="Review" component={ReviewScreen} />
      <Stack.Screen name="Clinician" component={ClinicianScreen} />
      <Stack.Screen name="Intake" component={IntakeScreen} options={{ presentation: 'modal' }} />
    </Stack.Navigator>
    <CodeStep visible={codeStep} onResult={onCode} onSkip={() => { setCodeStep(false); afterModal(() => setGuide('full')); }} />
    {/* Kendiliğinden açılan rehber (3 Kasım 2026): önce sorulur, sonra kısa tur; çocuk ekle / oyuna bağla Ben › İlk adımlar'da */}
    <Onboarding visible={!!guide} mode="short" ask onClose={endGuide} />
    <PushAsk visible={pushAsk} onDone={() => setPushAsk(false)} />
    </SetupCtx.Provider>
  );
}

function AuthFlow() {
  return (
    <NavigationContainer documentTitle={TAB_TITLE} theme={navTheme} ref={outerRef} onReady={outerScreen} onStateChange={outerScreen}>
      <Stack.Navigator screenOptions={{ headerShown: false }} screenLayout={columnLayout}>
        {/* ParentApp yalnızca ebeveyn uygulaması (çocuk girişi Pofi Adası oyununda). Açılış: Başla / Hesabım var (27 Ekim 2026) */}
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="ExpertAsk" component={ExpertAskScreen} />
        <Stack.Screen name="ExpertCode" component={ExpertCodeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Forgot" component={ForgotPasswordScreen} />
        <Stack.Screen name="LegalText" component={LegalTextScreen} options={{ presentation: 'modal' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Google / Apple ile gelen yeni kişi: ad ve Kullanım Koşulları alınmadan aile açılmaz (ortak akislar.md 33)
function FinishFlow({ onDone }: { onDone?: () => void }) {
  return (
    <NavigationContainer documentTitle={TAB_TITLE} theme={navTheme} ref={outerRef} onReady={outerScreen} onStateChange={outerScreen}>
      <Stack.Navigator screenOptions={{ headerShown: false }} screenLayout={columnLayout}>
        <Stack.Screen name="FinishSignUp">{(props) => <FinishSignUpScreen {...props} onDone={onDone} />}</Stack.Screen>
        <Stack.Screen name="LegalText" component={LegalTextScreen} options={{ presentation: 'modal' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Kullanım kaydı: oturum açıkken başlar (kişisel veri yok; ortak/sozlesme/akislar.md 9)
function Tracking({ userId }: { userId: string }) {
  React.useEffect(() => startTracking(), [userId]);
  return null;
}

function Root() {
  const { session, loading, offline, recovery, passwordChange, pendingLink, socialOpening, confirmedEmail } = useAuth();
  if (loading) return <Loading />;
  // E-posta bağlantısı web'de "Devam et"le doğrulanır (ortak akislar.md 30); açık oturum olsa da önce bu ekran
  if (pendingLink) return <LinkConfirmScreen />;
  // Eski sürümden kalan çocuk (anonim) oturumu ebeveyn paneline giremez; bilgi ekranı + ebeveyn girişine geçiş
  if (session?.user.is_anonymous) return <ChildHomeScreen />;
  if ((recovery || passwordChange) && session) return <MfaGate key={`p-${session.user.id}`} mode="password"><NewPasswordScreen /></MfaGate>;
  // Bağlantıyla e-posta onaylandı: hesabın e-postası görünür (akislar.md 30, satır 3)
  if (confirmedEmail !== null && session) return <EmailConfirmedScreen />;
  // Hesap cihazda duruyor, internet yok: giriş istenmez
  if (!session && offline) return <ConnectionWait />;
  // Gösterge giriş ekranlarının yerine geçmez, üstünü örter: hata olursa kişi aynı ekranda, yazdıklarıyla kalır
  if (!session) return (
    <View style={{ flex: 1 }}>
      <AuthFlow />
      {socialOpening && <View style={StyleSheet.absoluteFill} accessibilityViewIsModal><Loading /></View>}
    </View>
  );
  return (
    <MfaGate key={session.user.id}>
    <AccountGate finish={<FinishFlow />}>
    <ClientConfigProvider>
    <StoreProvider userId={session?.user.id ?? null}>
      <ParentTasksProvider>
      <NotificationsProvider userId={session.user.id}>
        <NavigationContainer documentTitle={TAB_TITLE} theme={navTheme} ref={navRef}
          onReady={() => trackScreen(navRef.getCurrentRoute()?.name)}
          onStateChange={() => trackScreen(navRef.getCurrentRoute()?.name)}>
          <StatusBar style="dark" />
          <Tracking userId={session.user.id} />
          {/* bağlantıyla doğrudan başka hesaba geçilince önceki hesabın ekranı ve hatırlatmaları kalmasın */}
          <SessionReminderSync key={`r-${session.user.id}`} />
          <Main key={session.user.id} />
        </NavigationContainer>
      </NotificationsProvider>
      </ParentTasksProvider>
    </StoreProvider>
    </ClientConfigProvider>
    </AccountGate>
    </MfaGate>
  );
}

export default function App() {
  // Uzman davet bağlantısı oturumdan bağımsız yakalanır: kayıt/giriş bitince Main bağlar
  React.useEffect(() => {
    const repeated = createRepeatGuard(); // iOS scene düzeni: aynı bağlantı iki yoldan gelebilir
    const take = (url: string | null, source: LinkSource) => {
      const k = parseInviteUrl(url);
      if (k && url && !repeated(url, source)) setPendingClinicInvite(k);
    };
    Linking.getInitialURL().then((url) => take(url, 'initial'));
    const sub = Linking.addEventListener('url', ({ url }) => take(url, 'event'));
    return () => sub.remove();
  }, []);
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <KeyboardSpace>
          <ScreenGuard>
            <AuthProvider>
              <Root />
            </AuthProvider>
          </ScreenGuard>
        </KeyboardSpace>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
