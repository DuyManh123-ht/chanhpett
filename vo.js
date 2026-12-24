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

  // Giữ hộ app những gì cần nhớ trên máy (phiên đăng nhập, số liệu lần trước), vì điện thoại hay xoá dữ liệu của trang lồng bên trong.
  // Chỉ trả lời đúng app nằm trong khung của trang này; không gửi đi đâu khác.
  var KEY = /^cp_[a-z]+$/, APP = /^https:\/\/[\w-]+\.googleusercontent\.com$/;
  function inside(w) {
    for (var i = 0; w && i < 6; i++) { if (w === f.contentWindow) return true; if (w === w.parent) return false; w = w.parent; }
    return false;
  }
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || d.cp !== 1 || !APP.test(e.origin) || !inside(e.source)) return;
    try {
      if (d.t === 'hi') {
        var o = {};
        for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (KEY.test(k)) o[k] = localStorage.getItem(k); }
        e.source.postMessage({ cp: 1, t: 'store', data: o }, e.origin);
      } else if (d.t === 'set' && KEY.test(d.k)) {
        if (typeof d.v === 'string') localStorage.setItem(d.k, d.v); else localStorage.removeItem(d.k);
      }
    } catch (err) {}
  });
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (err) {}

  var shown = false;
  f.onload = function () { shown = true; document.getElementById('load').className = 'hide'; };
  setTimeout(function () { if (!shown) msg.innerHTML = 'Mạng chậm, vẫn đang mở…<br><small><a href="' + url + '">Bấm đây nếu chờ quá lâu</a></small>'; }, 12000);
  f.src = url;
})();
