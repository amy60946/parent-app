// Gezginin açtığı ekranlar (App.tsx Stack.Screen adları). Yeni ekran eklenince buraya da eklenir; denetim: tests/gezi.test.mjs
const N = { childId: 'c-nazli' };
module.exports = [
  { ad: 'Bugün', ekran: 'Tabs', params: { screen: 'Bugün' } }, { ad: 'Uzmanım', ekran: 'Tabs', params: { screen: 'Uzmanım' }, bekle: 1200 },
  { ad: 'Rutinler', ekran: 'Tabs', params: { screen: 'Maceralar' } }, { ad: 'Gelişim', ekran: 'Tabs', params: { screen: 'Gelişim' }, bekle: 1200 },
  { ad: 'Aile', ekran: 'Tabs', params: { screen: 'Aile' } },
  { ekran: 'CreateTask' }, { ekran: 'TaskDetails', params: { templateIds: ['gs_home_001'] } }, { ekran: 'Routine', params: { id: 'morning-k' } }, { ekran: 'RoutineChart', params: N, bekle: 1500 },
  { ekran: 'Stones' }, { ad: 'Stones (çocuk)', ekran: 'Stones', params: N }, { ekran: 'GiftShop' }, { ekran: 'Rewards', kapat: 'Atla' }, { ekran: 'Review' },
  { ekran: 'LegalDocs' }, { ekran: 'Kvkk' }, { ekran: 'DeleteAccount' }, { ekran: 'LeaveFamily' }, { ekran: 'PasswordChange' }, { ekran: 'Security' }, { ekran: 'Chat', params: N },
  { ekran: 'Notifications' }, { ekran: 'NotificationSettings' }, { ekran: 'Report', params: { reportId: 'demo-report-2' }, bekle: 1500 }, { ekran: 'Abc' }, { ekran: 'Incident', bekle: 1200 },
  { ekran: 'Invite' }, { ekran: 'Clinician', params: { linkId: 'demo-link' }, bekle: 1500 }, { ekran: 'Intake', bekle: 1500 },
  { ekran: 'DeviceSetup', params: N }, { ekran: 'Setup', bekle: 1200 }, { ekran: 'LegalText', params: { key: 'gizlilik' }, bekle: 1200 },
];
// Oturum kapalıyken açılan ekranlar (yalnız gezgin.cjs dolaşır)
module.exports.cikis = [{ ekran: 'Welcome' }, { ekran: 'ExpertAsk' }, { ekran: 'ExpertCode' }, { ekran: 'Login' }, { ekran: 'SignUp' }, { ekran: 'Forgot' }];
// Kendi koşulu olmadan açılamayan ekranlar: hangi akışta denendiği yazılır
module.exports.akista = { FinishSignUp: ['hesap', 'Kaydını tamamla'], LegalUpdate: ['hesap', 'Koşullarımızı onayla'] };
