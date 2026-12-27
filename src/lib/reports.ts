import { supabase } from './supabase';
import { isMissingRpc } from './clinic';
import { AppError } from './errors';
import { ReportContent, toContent } from './reportContent';

// Uzmandan gelen raporlar (kullanıcı kararları 23 Kasım 2026; ortak öneri 20261123100000_mercek_updates):
// uzman Moyo Mercek'te "Ebeveyne gönder" der, ebeveyne report_shared bildirimi gider. Rapor uygulama içi sayfa olarak
// açılır (PDF değil); arşiv yalnız çocuğun Gelişim sayfasında (Moyo penceresinde kullanıcı seçimi). Paylaşım bitse de
// rapor ailede kalır. Liste içerik taşımaz; içerik family_report ile, ilk açılışta "görüldü" yazılır.
export type ReportRow = {
  id: string; childId: string | null; childName: string; title: string; clinicianName: string;
  periodStart: string | null; periodEnd: string | null; createdAt: string; seenAt: string | null;
};

// İçerik şeması v1 + v2 (ortak report_content_check ile aynı; v2 = rapor Aşama 1b, ortak rapor.md §6.3, veritabani.md 40.2):
// v2'de v1'in dört türü aynen, üç grafik türü eklenir. Tanınmayan bölüm türü başlığı ve `alt` metniyle gösterilir.
export type Report = ReportRow & { content: ReportContent | null };

const toRow = (r: any): ReportRow => ({
  id: r.id, childId: r.child_id ?? null, childName: r.child_name ?? '', title: r.title ?? '', clinicianName: r.clinician_name ?? '',
  periodStart: r.period_start ?? null, periodEnd: r.period_end ?? null, createdAt: r.created_at, seenAt: r.seen_at ?? null,
});

// null: sunucuda işlev yok (öneri uygulanmadı): bölüm görünmez
export async function familyReports(childId?: string): Promise<ReportRow[] | null> {
  const { data, error } = await supabase.rpc('family_reports', childId ? { p_child: childId } : {});
  if (error) { if (isMissingRpc(error)) return null; throw new AppError(error.message, error.hint); }
  return ((data ?? []) as any[]).map(toRow);
}

export async function familyReport(id: string): Promise<Report> {
  const { data, error } = await supabase.rpc('family_report', { p_id: id });
  if (error) throw new AppError(error.message, error.hint);
  return { ...toRow(data), content: toContent((data as any)?.content) };
}
