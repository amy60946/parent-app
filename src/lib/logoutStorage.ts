// İşaret oturumun yerine yazılır. Böylece yarım çıkıştan sonra eski oturum okunamaz,
// yeni giriş de ayrı bir işaretin silinmesini beklemez.
const EXIT = 'logout-pending';
export const sessionOnOpen = (value: string | null) => value === EXIT ? null : value;

type Store = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
};

export function logoutStorage(store: Store, sessionKey: string) {
  // Bildirim kaydını kaldırmak ve sunucuda çıkmak için yalnız bellekte tut.
  let leaving: string | null | undefined;
  const storage: Store = {
    async getItem(key) {
      if (key !== sessionKey) return store.getItem(key);
      if (leaving !== undefined) return leaving;
      const value = await store.getItem(key);
      const session = sessionOnOpen(value);
      if (session !== value) await store.removeItem(key);
      return session;
    },
    async setItem(key, value) {
      if (key === sessionKey && leaving !== undefined) leaving = value;
      else await store.setItem(key, value);
    },
    async removeItem(key) {
      if (key === sessionKey) leaving = undefined;
      await store.removeItem(key);
    },
  };

  async function withLogout(action: () => Promise<void>) {
    if (leaving !== undefined) return;
    const current = await storage.getItem(sessionKey);
    if (leaving !== undefined) return;
    leaving = current;
    try {
      await store.setItem(sessionKey, EXIT);
    } catch (error) {
      leaving = undefined;
      throw error;
    }
    try {
      await action();
    } finally {
      // Normalde SDK, SIGNED_OUT olayından önce siler. Yeni girişe dokunma.
      if (leaving !== undefined) await storage.removeItem(sessionKey);
    }
  }
  return { storage, withLogout };
}
