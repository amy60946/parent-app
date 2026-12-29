export function declinedCount(completions: Record<string, string>, date: string) {
  return Object.entries(completions).filter(([key, status]) => status === 'declined' && key.endsWith(`|${date}`)).length;
}

export function declinedParams(date: string) {
  return { date, filter: 'declined' };
}

export function declinedTarget(kind: string, data: Record<string, unknown>, today: string): [string, object] | null {
  // Rutin bitti: onay bekleyen varsa önce İnceleme (null), yoksa yapılamayan adımlar
  const routine = kind === 'routine_done' && !(Number(data.pending) > 0) && Number(data.declined) > 0;
  if (kind !== 'task_declined' && !routine && !(kind === 'day_complete' && data.unanswered === undefined && Number(data.declined) > 0)) return null; // akşam özeti (unanswered) burada açılmaz
  const date = typeof data.date === 'string' && data.date ? data.date : today;
  return ['Tabs', { screen: 'Maceralar', params: declinedParams(date) }];
}
