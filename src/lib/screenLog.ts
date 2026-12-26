// Ekran sayımı (ortak/sozlesme/akislar.md 9.2; testi tests/screenLog.test.mjs). Olay adı "screen.<ad>", özellik yok.
// Gezinmeye yeni ekran eklenince adı buraya yazılır; yazılmazsa test kırılır (ekran sessizce sayım dışı kalmasın).
export const SCREEN_NAME: Record<string, string> = {
  Ben: 'me', Uzmanım: 'expert', Maceralar: 'tasks', Gelişim: 'progress', Aile: 'family',
  Review: 'review', CreateTask: 'create_task', TaskDetails: 'task_details', Routine: 'routine', RoutineChart: 'routine_chart',
  Rewards: 'rewards', Stones: 'stones', GiftShop: 'gift_shop',
  Chat: 'chat', Notifications: 'notifications', NotificationSettings: 'notification_settings',
  Abc: 'observation', Incident: 'incident', Report: 'report', CarePlan: 'care_plan', Clinician: 'clinician', Invite: 'invite', GuestPass: 'guest_pass',
  Lesson: 'lesson', Training: 'training', TrainingPlayer: 'training', TrainingTask: 'training', TrainingTodo: 'training',
  Setup: 'setup', DeviceSetup: 'device_setup', Intake: 'intake',
  LegalDocs: 'legal', LegalText: 'legal', LegalUpdate: 'legal', Kvkk: 'legal',
  PasswordChange: 'password_change', DeleteAccount: 'delete_account',
};
// Sayılmayanlar: Tabs sekmelerin kabıdır; ötekiler oturum açılmadan görünür (olay hesaba yazıldığı için gönderilemez)
export const NOT_COUNTED = ['Tabs', 'Welcome', 'ExpertAsk', 'ExpertCode', 'Login', 'SignUp', 'Forgot', 'FinishSignUp'];

export function createScreenLog(write: (event: string) => void) {
  let open = '';      // şu an açık ekran
  let written = '';   // bu oturumda son yazılan
  const put = () => {
    if (!open || open === written) return;
    written = open;
    write(`screen.${open}`);
  };
  return {
    show(route?: string) { open = (route && SCREEN_NAME[route]) || ''; put(); },
    resume() { written = ''; put(); },              // uygulama öne geldi: yeni oturum, açık ekran yeniden yazılır
    reset() { open = ''; written = ''; },           // çıkış: sonraki hesaba önceki ekran yazılmaz
  };
}
