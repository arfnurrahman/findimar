/**
 * api.js — Pengganti google.script.run untuk website di luar Google (Netlify, dll).
 * ---------------------------------------------------------------------------
 * Kode lama memanggil server seperti ini:
 *   google.script.run.withSuccessHandler(ok).withFailureHandler(gagal).namaFungsi(arg1, arg2)
 *
 * File ini membuat objek google.script.run tiruan yang mengirim panggilan tersebut
 * ke Web App Apps Script (fungsi doPost di Kode.gs) memakai fetch(), sehingga
 * index.html dan menuhub.js tidak perlu diubah.
 */
(function () {
  'use strict';

  // Jika halaman dibuka langsung dari Apps Script, pakai google.script.run asli.
  if (window.google && window.google.script && window.google.script.run) return;

  var cfg = window.FINDIMAR_CONFIG || {};
  var API_URL = String(cfg.API_URL || '').trim();

  function callApi(fn, args) {
    if (!/^https:\/\/script\.google(usercontent)?\.com\//.test(API_URL)) {
      return Promise.reject(new Error('API_URL belum diatur. Isi URL Web App Apps Script di file config.js.'));
    }
    return fetch(API_URL, {
      method: 'POST',
      // text/plain agar browser tidak mengirim preflight CORS (Apps Script tidak mendukungnya)
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ fn: fn, args: args }),
      redirect: 'follow'
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Server merespons ' + res.status + '.');
        return res.text();
      })
      .then(function (txt) {
        var data;
        try { data = JSON.parse(txt); }
        catch (e) {
          throw new Error('Respons server bukan JSON. Pastikan Web App di-deploy dengan akses "Siapa saja" (Anyone) dan Kode.gs sudah versi terbaru.');
        }
        if (!data || data.ok !== true) throw new Error((data && data.error) || 'Terjadi kesalahan server.');
        return data.result;
      }, function (err) {
        throw err;
      })
      .catch(function (err) {
        if (err && err.name === 'TypeError') {
          throw new Error('Tidak bisa terhubung ke server. Periksa koneksi internet atau API_URL di config.js.');
        }
        throw err;
      });
  }

  function makeRunner(onOk, onFail) {
    return new Proxy({}, {
      get: function (_t, name) {
        if (name === 'withSuccessHandler') return function (f) { return makeRunner(f, onFail); };
        if (name === 'withFailureHandler') return function (f) { return makeRunner(onOk, f); };
        if (name === 'withUserObject') return function () { return makeRunner(onOk, onFail); };
        if (typeof name !== 'string' || name === 'then') return undefined;
        return function () {
          var args = Array.prototype.slice.call(arguments);
          callApi(name, args).then(
            function (result) { if (typeof onOk === 'function') onOk(result); },
            function (err) {
              if (typeof onFail === 'function') onFail(err);
              else if (window.console) console.error('[api] ' + name + ':', err);
            }
          );
        };
      }
    });
  }

  window.google = window.google || {};
  window.google.script = window.google.script || {};
  window.google.script.run = makeRunner(null, null);

  // Bisa juga dipakai langsung: findimarApi('getHubBootstrap', []).then(...)
  window.findimarApi = callApi;
})();
