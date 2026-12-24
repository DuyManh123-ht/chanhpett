// Trang vỏ: mở app ChảnhPett (Google Apps Script) toàn màn hình bên trong trang này.
// Nhờ vậy không còn dải cảnh báo của Google, và có biểu tượng logo riêng.
(function () {
  var url = String(window.CP_APP || '').trim();
  var msg = document.getElementById('msg');
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)) {
    msg.innerHTML = 'Chưa có link app.<br><small>Mở file <b>app-link.js</b>, dán link Apps Script (đuôi /exec) rồi lưu.</small>';
    return;
  }
  var f = document.getElementById('app');
  var shown = false;
  f.onload = function () { shown = true; document.getElementById('load').className = 'hide'; };
  setTimeout(function () { if (!shown) msg.innerHTML = 'Mạng chậm, vẫn đang mở…<br><small><a href="' + url + '">Bấm đây nếu chờ quá lâu</a></small>'; }, 12000);
  f.src = url;
})();