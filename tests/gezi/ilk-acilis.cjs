// Yenilemede depo işareti kaybolsa bile çıkış yapılan hesaba örnek oturumu geri yazma.
module.exports = async (p, adres, depo) => {
  const kurulum = await p.addInitScript((veri) => {
    if (window !== window.top) return;
    for (const [k, v] of Object.entries(veri)) localStorage.setItem(k, v);
  }, depo);
  try {
    await p.goto(adres);
  } finally {
    await kurulum.dispose();
  }
};
