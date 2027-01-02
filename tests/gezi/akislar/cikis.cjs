module.exports = ({ git, bas, bekle, gorunur, db, dogru }) => {
  const karsilama = (p, adim) => process.env.CIHAZ
    ? gorunur(p, /Hesabım var, giriş yap/, adim)
    : p.getByText('Başla', { exact: true }).first().waitFor({ state: 'visible', timeout: 10000 }).catch((e) => { throw new Error(adim + ': ' + e.message); });
  const cik = async (p) => { await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 1000); await bas(p, 'Hesap', { ms: 900 }); await bas(p, 'Çıkış Yap', { ms: 700 }); await bas(p, 'Çıkış yap', { ms: 0 }); await karsilama(p, 'çıkış sonrası karşılama'); };
  const bos = async (p, adim) => dogru((await db(p)).sessions.parent === null, adim + ': ebeveyn oturumu boş olmalı');
  const cikisSonrasiYenile = async (p) => {
    await bos(p, 'yenilemeden önce');
    await p.reload();
    await bos(p, 'yenilemeden sonra');
    await karsilama(p, 'yenileme sonrası karşılama');
    await bos(p, 'karşılama ekranında');
  };
  return { cik, cikisSonrasiYenile };
};
