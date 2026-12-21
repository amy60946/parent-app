export function declinedCount(completions: Record<string, string>, date: string) {
  return Object.entries(completions).filter(([key, status]) => status === 'declined' && key.endsWith(`|${date}`)).length;
}

export function declinedParams(date: string) {
  return { date, filter: 'declined' };
}

export function declinedTarget(kind: string, data: Record<string, unknown>, today: string): [string, object] | null {
  if (kind !== 'task_declined' && !(kind === 'day_complete' && Number(data.declined) > 0)) return null;
  const date = typeof data.date === 'string' && data.date ? data.date : today;
  return ['Tabs', { screen: 'Maceralar', params: declinedParams(date) }];
}
