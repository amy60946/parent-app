// Her bildirim türüne dokununca doğru ekran açılır; uygulamadan çıkan özelliklerin eski bildirimleri yalnız okundu olur
module.exports = ({ akis, git, bekle, esit, dogru, db, metin, yerel }) => {
  const N = { child_id: 'c-nazli' }, g = yerel();
  // [tür, veri, açılan ekranda görünmesi gereken]; null = ekran değişmez
  const TURLER = [
    ['task_done', N, /İnceleme/], ['routine_done', N, /İnceleme/], ['day_complete', N, /İnceleme/], ['day_complete', { ...N, unanswered: 2, pending: 0, date: g }, /Rutinler/, 'günün özeti, yanıtsız'],
    ['routine_left', { ...N, pending: 1 }, /İnceleme/], ['routine_left', { ...N, pending: 0, date: g }, /Rutinler/, 'yarım rutin'], ['task_undone', { ...N, date: g }, /Rutinler/], ['task_declined', { ...N, date: g }, /Rutinler/],
    ['message', N, /Mesajlar/], ['reward_request', N, /Ödüller/], ['reward_canceled', N, /Ödüller/], ['target_behavior_added', { link_id: 'demo-link', count: 2 }, /Hangi davranış oldu/],
    ['clinic_suggestion', { link_id: 'demo-link' }, /Elif Örnek/], ['report_shared', { report_id: 'demo-report-2' }, /Rapor|Kısaca/], ['kvkk_answered', {}, /Başvurularım/],
    ['child_reminder_quiet', { task_id: 'yok' }, /bulunamadı/i, 'silinmiş adım'], ['session_changed', { session_id: 'yok' }, /Elif Örnek|bulunamadı/i, 'silinmiş randevu'],
    ['nudge', { nudge: 'child_none' }, /Aile/], ['nudge', { nudge: 'game_link' }, /cihaz/i, 'oyun bağlantısı'], ['nudge', { nudge: 'routine_none' }, /Rutin ekle/, 'rutin yok'], ['nudge', { nudge: 'trial_ending' }, /Merhaba/, 'eski deneme hatırlatması'],
    ['care_plan_shared', { link_id: 'demo-link' }, /Elif Örnek/, 'çıkan özellik: takip planı'],
    ['retry_done', { ...N, task_id: 'yok', date: g }, /İnceleme/, 'silinmiş adım'], ['retry_done', N, /İnceleme/, 'adım bilgisi yok'],
    ['clinic_suggestion', { suggestion_ids: ['yok'] }, /Uzman/, 'uzman kimliği yok'], ['nudge', { nudge: 'done_none' }, /Rutinler/, 'hiç adım yapılmamış'], ['nudge', { nudge: 'review_waiting' }, /İnceleme/, 'onay bekliyor'], ['nudge', { nudge: 'inactive' }, /Merhaba/, 'uzun süredir açılmamış'],
    ...['session_scheduled', 'session_changed', 'session_cancelled', 'session_offer', 'session_change_kept', 'session_change_expired', 'session_note'].map((k) => [k, { session_id: 'demo-ses-3' }, /Elif Örnek/, 'randevu']), ['session_note', {}, null, 'randevu kimliği yok'],
    // Yalnız bilgi veren bildirimler: okundu olur, ekran değişmez
    ...['clinic_revoked', 'device_linked', 'parent_joined', 'parent_left', 'reward_given', 'reward_decided', 'stones_deducted'].map((k) => [k, N, null, 'yalnız bilgi']),
    ...['guest_pass_used', 'referral_reward', 'trial_ending', 'lesson_assigned', 'training_assigned', 'training_mastered', 'training_reminder', 'hic_bilinmeyen_tur'].map((k) => [k, { id: 'x' }, null, 'çıkan özellik ya da tanınmayan']),
  ];
  for (const [tur, veri, beklenen, not] of TURLER) {
    akis(`bildirim: ${tur}${not ? ` (${not})` : ''}`, async (p) => {
      await git(p, 'Notifications'); await bekle(p, 1000); await p.getByText('Deneme bildirimi').locator('visible=true').last().click(); await bekle(p, 1500); const m = (await metin(p)).replace(/\s+/g, ' ');
      const okundu = async () => (await db(p)).notifications.find((n) => n.title === 'Deneme bildirimi').read_at; for (let s = 0; s < 2400 && !(await okundu()); s += 300) await bekle(p, 300);
      dogru(await okundu(), 'okundu olmalı'); if (beklenen) { dogru(beklenen.test(m), `beklenen ${beklenen}, ekranda: ${m.slice(-300)}`); dogru(!/Deneme bildirimi/.test(m), 'bildirimler kapanmalı'); } else dogru(/Deneme bildirimi/.test(m), 'ekran değişmemeli');
    }, { veri: `d.notifications.push({ id: 987654, user_id: 'demo-user', app: 'parent', family_id: 'demo-family', kind: '${tur}', title: 'Deneme bildirimi', body: 'Deneme', data: ${JSON.stringify(veri)}, read_at: null, created_at: new Date().toISOString() })` });
  }
};
