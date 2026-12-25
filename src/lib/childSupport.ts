import { Platform } from 'react-native';
import { supabase } from './supabase';
import { isMissingRpc } from './clinic';
import { CHILD_SUPPORT } from '../data/childSupport';
import { ChildSupport, NO_SUPPORT, toSupport } from './childSupportRule';

// Çocuğun gidişinin izlenmesi izni (ortak hukuk/30 bölüm 4, öneri 20261225140000_option_children.sql). Bayrak `child_analysis_consent`
// (yoksa kapalı) ya da sunucudaki metin kapalıyken izin sorulmaz; verilmiş izin yine görünür ki geri alınabilsin.
export const CHILD_SUPPORT_FLAG = 'child_analysis_consent';
export const childSupportKey = (userId: string) => `child-support:${userId}`;

export async function loadChildSupport(): Promise<ChildSupport> {
  const { data, error } = await supabase.rpc('child_analysis_consent');
  if (error) { if (isMissingRpc(error)) return NO_SUPPORT; throw error; }
  return toSupport(data);
}

export async function saveChildSupport(childId: string, on: boolean): Promise<ChildSupport> {
  const { data, error } = await supabase.rpc('child_analysis_consent_set', {
    p_child: childId, p_on: on, p_version: on ? CHILD_SUPPORT : null, p_platform: Platform.OS,
  });
  if (error) throw error;
  return toSupport(data);
}
