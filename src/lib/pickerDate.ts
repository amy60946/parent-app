// Tarih / saat seçicinin açılış değeri: çarkın gösterdiğiyle aynı olsun diye sınırlara ve dakika adımına çekilir
// (iOS çarkı sınırda durur ama değişiklik bildirmez; "Tamam" ekrandakinden başka değer yazardı). Saf; testi tests/pickerDate.test.mjs.
export function pickerStart(d: Date, o: { min?: Date; max?: Date; minuteStep?: number } = {}): Date {
  let x = new Date(d);
  if (o.minuteStep && o.minuteStep > 1) x.setMinutes(Math.min(60 - o.minuteStep, Math.round(x.getMinutes() / o.minuteStep) * o.minuteStep), 0, 0);
  if (o.max && x > o.max) x = new Date(o.max);
  if (o.min && x < o.min) x = new Date(o.min);
  return x;
}
