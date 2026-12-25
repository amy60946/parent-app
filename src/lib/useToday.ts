import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { todayISO } from '../dates';
import { msToNextDay } from './dayClock';

// Bugünün tarihi; uygulama gece açık kalırsa gece yarısında, arka plandaysa öne gelince yenilenir.
// (Ekran açılışta hesaplanan günde kalırsa ertesi sabah dünün adımları "bugün" diye görünür.)
export function useToday(): string {
  const [today, setToday] = useState(todayISO);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const check = () => {
      clearTimeout(timer);
      setToday(todayISO());
      timer = setTimeout(check, msToNextDay(new Date()));
    };
    check();
    const sub = AppState.addEventListener('change', (s) => { if (s === 'active') check(); });
    return () => { clearTimeout(timer); sub.remove(); };
  }, []);
  return today;
}
