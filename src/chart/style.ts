import { CSS } from './markup';

// Düzenleyicinin uygulama görünümü; web ekranı ve telefondaki sayfa ortak kullanır
export const STYLE = `.r-uyg { --beyaz: #FFFFFF; --sis: #F3F3F5; --cizgi: #E6E6E9; --lacivert: #171717; --yazi-2: #5C5C5C; --k-ara: 0px;
  --golge-kart: 0 1px 2px rgba(0,0,0,.06); --golge-yuzen: 0 18px 50px rgba(0,0,0,.2);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; font-size: 16px; line-height: 1.5; color: #171717; }
.r-uyg *, .r-hayal { box-sizing: border-box; } .r-uyg p { margin: 0; }
${CSS}
.r-uyg .r-not { margin-top: 8px; } .r-uyg .r-sag { top: 0; }
.r-uyg .b-cip { font: inherit; font-size: 15px; font-weight: 700; min-height: 44px; border: 0; border-radius: 999px; background: #E9E9EC; color: #171717; cursor: pointer; }
.r-uyg .b-cip[aria-pressed="true"] { background: #171717; color: #FFFFFF; }
.r-uyg .hap { font: inherit; font-size: 16px; font-weight: 700; min-height: 50px; padding: 0 20px; border: 0; border-radius: 999px; cursor: pointer; }
.r-uyg .hap.dolu { background: #171717; color: #FFFFFF; } .r-uyg .hap.cizgi { background: #E9E9EC; color: #171717; }
@media (max-width: 899px) { .r-uyg .r-iki { grid-template-columns: minmax(0, 1fr); } }`;
