import { todayISO } from '../dates';
import { PrintDoc, pdfName, reportBody, reportStyle } from './reportHtml';

// Web: tarayıcının yazdırma penceresi ("PDF olarak kaydet" oradadır). Gizli çerçeve iPhone Safari'de bütün sayfayı yazdırdığı için
// kâğıt rutin çizelgesindeki gibi gövdenin altına konur; baskıda yalnız o görünür, pencere kapanınca kaldırılır.
export const CAN_SHARE = false;
export function cleanReports() {
  document.getElementById('mr-baski')?.remove();
  document.body.classList.remove('mr-basiliyor');
}
const PRINT = `#mr-baski{display:none}
@page{size:A4 portrait;margin:14mm}
@media print{html,body{height:auto!important;overflow:visible!important;background:#FFFFFF!important;margin:0!important;display:block!important;position:static!important}
body.mr-basiliyor>:not(#mr-baski){display:none!important}body.mr-basiliyor>#mr-baski{display:block}}`;

export async function printReport(doc: PrintDoc, _how: 'print' | 'share') {
  cleanReports();
  const box = document.createElement('div');
  box.id = 'mr-baski';
  box.innerHTML = `<style>${PRINT}${reportStyle(1)}</style>${reportBody(doc)}`; // uzmanın yazdıkları reportHtml'de kaçışlanır
  document.body.append(box);
  document.body.classList.add('mr-basiliyor');
  const title = document.title;
  document.title = pdfName(todayISO()); // tarayıcının önerdiği dosya adı
  window.addEventListener('afterprint', () => { document.title = title; cleanReports(); }, { once: true });
  window.print();
}
