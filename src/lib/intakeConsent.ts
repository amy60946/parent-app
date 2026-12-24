import { Platform } from 'react-native';
import { supabase } from './supabase';
import { isMissingRpc } from './clinic';
import { INTAKE_CONSENT } from '../data/intakeConsent';
import { IntakeConsents, NO_CONSENTS, toConsents } from './intakeConsentRule';

// Tanışmadaki dokuz sorunun izni (ortak akislar.md 35, veritabani.md 17). Bayrak `intake_sensitive_consent` kapalıyken ya da
// sunucuda işlev yokken izin ekranı ve Aile › Hesap satırı görünmez; sorular bugünkü gibi sorulur.
export const INTAKE_CONSENT_FLAG = 'intake_sensitive_consent';
export const intakeConsentsKey = (userId: string) => `intake-consents:${userId}`;

export async function loadIntakeConsents(): Promise<IntakeConsents> {
  const { data, error } = await supabase.rpc('intake_consents');
  if (error) { if (isMissingRpc(error)) return NO_CONSENTS; throw error; }
  return toConsents(data);
}

// Geri alınca (on: false) sunucu o çocuğun dokuz yanıtını aynı işlemde siler
export async function saveIntakeConsent(childId: string, on: boolean): Promise<IntakeConsents> {
  const { data, error } = await supabase.rpc('intake_consent_set', { p_child: childId, p_on: on, p_version: INTAKE_CONSENT, p_platform: Platform.OS });
  if (error) throw error;
  return toConsents(data);
}
