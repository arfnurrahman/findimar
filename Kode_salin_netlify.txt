/**
 * ============================================================================
 * FINDIMAR ECOSYSTEM HUB + SINKRONISASI DATA DESA GENJAHAN (Kode.gs)
 * ============================================================================
 */

const CONFIG = {
  APP_NAME: 'Findimar Ecosystem — Hub Pemberdayaan UMKM & Desa',
  SPREADSHEET_ID: '1sidcwhY1eMfeyPZNkMHvqyJlScpyk3RQtwHmXKVSEy8',
  DESA_GENJAHAN_SPREADSHEET_ID: '1WXbXwcOeT8uLWkKxAaU3DO0YAuzq3qV-P4-LyY1iOd8',
  ASSET_FOLDER_NAME: 'Findimar Hub Assets',
  REPORT_FOLDER_NAME: 'Laporan Findimar Hub',
  DEFAULT_MITRA_ID: 'desa-genjahan',
  DEFAULT_DESA_NAME: 'Desa Genjahan',
  DEFAULT_KABUPATEN: 'Kabupaten Gunungkidul',
  DEFAULT_PROVINSI: 'Daerah Istimewa Yogyakarta',
  DEFAULT_ORIGIN_ADDRESS: 'Desa Genjahan, Kecamatan Ponjong, Kabupaten Gunungkidul, DI Yogyakarta',
  DEFAULT_HERO_COVER: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80',
  TIMEZONE: 'Asia/Jakarta',
  SESSION_TTL_SECONDS: 21600,
  SHEETS: {
    PROFIL_DESA: 'ProfilDesa',
    PRODUK: 'Produk',
    MITRA: 'Mitra',
    KONTEN: 'Konten',
    PENGATURAN: 'Pengaturan',
    PESANAN: 'Pesanan',
    PESANAN_WEB: 'PesananWeb',
    DETAIL_PESANAN: 'DetailPesanan',
    PEMBAYARAN: 'Pembayaran',
    PENGIRIMAN: 'Pengiriman',
    TARIF_ESTIMASI: 'TarifEstimasi',
    QRIS: 'QRIS'
  }
};

const DEFAULT_TARIF_ESTIMASI_ = [
  ['Aceh', 'Sumatra', 26000, 24000, 22000, 30000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Sumatera Utara', 'Sumatra', 25000, 23000, 21000, 29000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Sumatera Barat', 'Sumatra', 25000, 23000, 21000, 29000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Riau', 'Sumatra', 24000, 22000, 20000, 28000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Kepulauan Riau', 'Sumatra', 28000, 26000, 24000, 32000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Jambi', 'Sumatra', 23000, 21000, 19000, 27000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Sumatera Selatan', 'Sumatra', 23000, 21000, 19000, 27000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Bengkulu', 'Sumatra', 25000, 23000, 21000, 29000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Lampung', 'Sumatra', 21000, 19000, 17000, 25000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Kepulauan Bangka Belitung', 'Sumatra', 27000, 25000, 23000, 31000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['DKI Jakarta', 'Jawa', 12000, 11000, 10000, 14000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Jawa Barat', 'Jawa', 12000, 11000, 10000, 14000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Jawa Tengah', 'Jawa', 11000, 10000, 9000, 13000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Daerah Istimewa Yogyakarta', 'Jawa', 10000, 9000, 8000, 12000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Jawa Timur', 'Jawa', 13000, 12000, 11000, 15000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Banten', 'Jawa', 13000, 12000, 11000, 15000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Bali', 'Bali-Nusa Tenggara', 16000, 15000, 14000, 19000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Nusa Tenggara Barat', 'Bali-Nusa Tenggara', 22000, 20000, 18000, 26000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Nusa Tenggara Timur', 'Bali-Nusa Tenggara', 30000, 28000, 25000, 35000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Kalimantan Barat', 'Kalimantan', 26000, 24000, 22000, 30000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Kalimantan Tengah', 'Kalimantan', 26000, 24000, 22000, 30000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Kalimantan Selatan', 'Kalimantan', 24000, 22000, 20000, 28000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Kalimantan Timur', 'Kalimantan', 27000, 25000, 23000, 31000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Kalimantan Utara', 'Kalimantan', 32000, 30000, 27000, 37000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Sulawesi Utara', 'Sulawesi', 32000, 30000, 27000, 37000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Sulawesi Tengah', 'Sulawesi', 30000, 28000, 25000, 35000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Sulawesi Selatan', 'Sulawesi', 27000, 25000, 23000, 31000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Sulawesi Tenggara', 'Sulawesi', 31000, 29000, 26000, 36000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Gorontalo', 'Sulawesi', 31000, 29000, 26000, 36000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Sulawesi Barat', 'Sulawesi', 30000, 28000, 25000, 35000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Maluku', 'Maluku', 39000, 36000, 33000, 45000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Maluku Utara', 'Maluku', 42000, 39000, 35000, 49000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Papua', 'Papua', 48000, 45000, 40000, 56000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Papua Barat', 'Papua', 45000, 42000, 38000, 52000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Papua Selatan', 'Papua', 52000, 48000, 43000, 60000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Papua Tengah', 'Papua', 52000, 48000, 43000, 60000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Papua Pegunungan', 'Papua', 55000, 51000, 46000, 63000, 'ESTIMASI - BUKAN TARIF RESMI'],
  ['Papua Barat Daya', 'Papua', 47000, 44000, 39000, 54000, 'ESTIMASI - BUKAN TARIF RESMI']
];

// ============================================================================
// 1. AUTO-KONFIGURASI & SINKRONISASI SPREADSHEET DESA GENJAHAN
// ============================================================================

function jalankanSetupOtomatis() {
  const props = PropertiesService.getScriptProperties();
  props.setProperty('SPREADSHEET_ID', CONFIG.SPREADSHEET_ID);

  const hasil = setupFindimarHubDatabase();
  const syncMsg = sinkronkanDariSpreadsheetDesa_();
  const assetFolder = getOrCreateFolder_(CONFIG.ASSET_FOLDER_NAME, 'ASSET_FOLDER_ID');
  const reportFolder = getOrCreateFolder_(CONFIG.REPORT_FOLDER_NAME, 'REPORT_FOLDER_ID');

  Logger.log('=== SETUP & SINKRONISASI SELESAI ===');
  Logger.log('Spreadsheet Hub: ' + getSS_().getUrl());
  Logger.log('Folder Aset: ' + assetFolder.getUrl());
  Logger.log('Folder Laporan: ' + reportFolder.getUrl());
  Logger.log(hasil.message);
  Logger.log(syncMsg);
  return { ok: true, message: hasil.message + '\n' + syncMsg };
}

function getSS_() {
  const props = PropertiesService.getScriptProperties();
  const savedId = props.getProperty('SPREADSHEET_ID') || CONFIG.SPREADSHEET_ID;
  if (savedId) {
    try {
      const ss = SpreadsheetApp.openById(savedId);
      if (!props.getProperty('SPREADSHEET_ID')) props.setProperty('SPREADSHEET_ID', savedId);
      return ss;
    } catch (e) {}
  }
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) {
    props.setProperty('SPREADSHEET_ID', active.getId());
    return active;
  }
  throw new Error('Spreadsheet tidak bisa dibuka. Pastikan Anda memiliki akses edit ke ID: ' + CONFIG.SPREADSHEET_ID);
}

function readExternalDesaData_() {
  const out = { products: [], content: {}, profil: null, qris: null };
  try {
    const desaSS = SpreadsheetApp.openById(CONFIG.DESA_GENJAHAN_SPREADSHEET_ID);

    const shProd = desaSS.getSheetByName('Produk') || desaSS.getSheets()[0];
    if (shProd && shProd.getLastRow() >= 2) {
      getSheetObjects_(shProd).forEach((r, idx) => {
        const name = String(r.NamaProduk || r['Nama Produk'] || r.Produk || '').trim();
        if (!name) return;
        const status = String(r.Status || 'Aktif').trim();
        if (status.toLowerCase() === 'nonaktif') return;
        const id = String(r.ID || r.ProductID || ('GEN-' + (idx + 1))).trim();
        out.products.push({
          id: id,
          mitraId: CONFIG.DEFAULT_MITRA_ID,
          name: name,
          price: parseNumber_(r.Harga || r.Price),
          variants: String(r.Varian || r.Kemasan || r.Ukuran || '').trim(),
          weight: parseNumber_(r.BeratGram || r.Berat) || 250,
          stock: parseNumber_(r.Stok || r.Stock),
          img: String(r.GambarURL || r.LinkGambar || r.Gambar || r.ImageURL || '').trim(),
          shopeeUrl: String(r.ShopeeURL || r.LinkShopee || r.Shopee || '').trim(),
          whatsapp: String(r.WhatsApp || r.LinkWA || r.WA || '').trim()
        });
      });
    }

    const shKonten = desaSS.getSheetByName('Konten');
    if (shKonten && shKonten.getLastRow() >= 2) {
      getSheetObjects_(shKonten).forEach(r => {
        const k = String(r.Key || r.Kunci || r.Halaman || '').trim().toLowerCase();
        const html = String(r.HTML || r.Konten || r.Isi || '').trim();
        if (k && html) out.content[k] = html;
      });
    }

    const shProf = desaSS.getSheetByName('ProfilDesa') || desaSS.getSheetByName('Profil');
    if (shProf && shProf.getLastRow() >= 2) {
      const rows = getSheetObjects_(shProf);
      if (rows.length) out.profil = rows[0];
    }

    const shQris = desaSS.getSheetByName('QRIS');
    if (shQris && shQris.getLastRow() >= 2) {
      const rows = getSheetObjects_(shQris);
      if (rows.length) out.qris = rows[0];
    }
  } catch (e) {
    Logger.log('Info baca spreadsheet desa: ' + e.message);
  }
  return out;
}

// Versi cache (5 menit) agar halaman tidak membuka spreadsheet desa setiap kali dibuka.
function readExternalDesaDataCached_() {
  const cache = CacheService.getScriptCache();
  const KEY = 'EXT_DESA_DATA_V1';
  try {
    const hit = cache.get(KEY);
    if (hit) return JSON.parse(hit);
  } catch (e) {}
  const data = readExternalDesaData_();
  try { cache.put(KEY, JSON.stringify(data), 300); } catch (e) {} // abaikan jika > 100KB
  return data;
}

// ---------------------------------------------------------------------------
// VARIAN PRODUK (Rasa x Berat x Harga x Stok) — disimpan sebagai JSON di kolom VarianJSON
// Stok dihitung PER UKURAN (berat). Jika ada beberapa rasa, rasa-rasa dengan berat
// yang sama memakai stok ukuran yang sama.
// ---------------------------------------------------------------------------
function sanitizeVariantOptions_(raw) {
  if (!Array.isArray(raw)) return [];
  const seen = {};
  const out = [];
  raw.slice(0, 200).forEach(o => {
    if (!o) return;
    const flavor = String(o.flavor || 'Original').trim().slice(0, 60) || 'Original';
    const weight = Math.round(parseNumber_(o.weight));
    const price = Math.round(parseNumber_(o.price));
    if (!(weight > 0) || !(price >= 0)) return;
    const key = flavor.toLowerCase() + '|' + weight;
    if (seen[key]) return;
    seen[key] = true;
    // stock null = belum diatur per ukuran (data lama) -> nanti pakai kolom Stok
    const sRaw = o.stock;
    const stock = (sRaw === '' || sRaw === null || sRaw === undefined || isNaN(Number(sRaw))) ? null : Math.max(0, Math.floor(Number(sRaw)));
    out.push({ flavor: flavor, weight: weight, price: price, stock: stock });
  });
  return out;
}

// Samakan stok untuk semua rasa dengan berat yang sama, dan isi stok yang kosong.
function normalizeWeightStocks_(opts, fallbackStock) {
  const byWeight = {};
  opts.forEach(o => {
    if (byWeight[o.weight] === undefined && o.stock !== null && o.stock !== undefined) byWeight[o.weight] = o.stock;
  });
  return opts.map(o => ({
    flavor: o.flavor, weight: o.weight, price: o.price,
    stock: byWeight[o.weight] !== undefined ? byWeight[o.weight] : Math.max(0, Math.floor(fallbackStock || 0))
  }));
}

// Total stok produk = jumlah stok setiap ukuran (berat yang berbeda)
function totalStockFromOptions_(opts) {
  const byWeight = {};
  opts.forEach(o => { if (byWeight[o.weight] === undefined) byWeight[o.weight] = Number(o.stock) || 0; });
  return Object.keys(byWeight).reduce((s, k) => s + byWeight[k], 0);
}

// p = objek baris sheet Produk (atau produk eksternal yang sudah dipetakan ke nama kolom sheet)
function getServerProductOptions_(p) {
  let opts = [];
  try { opts = sanitizeVariantOptions_(JSON.parse(String(p.VarianJSON || '[]'))); } catch (e) { opts = []; }
  if (opts.length) return normalizeWeightStocks_(opts, parseNumber_(p.Stok));
  const flavor = String(p.Varian || 'Original').split(',')[0].trim() || 'Original';
  return [{ flavor: flavor, weight: parseNumber_(p.BeratGram) || 250, price: parseNumber_(p.Harga), stock: Math.max(0, Math.floor(parseNumber_(p.Stok))) }];
}

// Cari opsi yang dipilih pembeli. Jika tidak cocok, pakai opsi pertama (harga dasar).
function findServerOption_(p, flavor, weight) {
  const opts = getServerProductOptions_(p);
  const f = String(flavor || '').trim().toLowerCase();
  const w = Math.round(parseNumber_(weight));
  return opts.find(o => o.flavor.toLowerCase() === f && o.weight === w)
    || opts.find(o => o.weight === w)
    || opts[0];
}

function sinkronkanDariSpreadsheetDesa_() {
  const ext = readExternalDesaData_();
  const ss = getSS_();
  let countProd = 0;
  let countKonten = 0;

  if (ext.products.length) {
    const shProd = ss.getSheetByName(CONFIG.SHEETS.PRODUK);
    const { map } = getHeaderMap_(shProd);
    const existingIds = new Set();
    if (shProd.getLastRow() >= 2) {
      shProd.getRange(2, map['ID'] + 1, shProd.getLastRow() - 1, 1).getValues().forEach(r => {
        if (r[0]) existingIds.add(String(r[0]).trim());
      });
    }

    ext.products.forEach(p => {
      if (existingIds.has(p.id)) return;
      appendObjectRow_(shProd, {
        ID: p.id,
        DesaID: CONFIG.DEFAULT_MITRA_ID,
        NamaDesa: CONFIG.DEFAULT_DESA_NAME,
        NamaProduk: p.name,
        Harga: p.price,
        Varian: p.variants,
        BeratGram: p.weight,
        Stok: p.stock,
        GambarURL: p.img,
        Status: 'Aktif',
        ShopeeURL: p.shopeeUrl,
        WhatsApp: p.whatsapp,
        Kategori: 'Produk Unggulan Desa',
        UpdatedAt: formatTimestamp_(new Date())
      });
      countProd++;
    });
  }

  const shKonten = ss.getSheetByName(CONFIG.SHEETS.KONTEN);
  if (shKonten && Object.keys(ext.content).length) {
    const existingKeys = new Set();
    if (shKonten.getLastRow() >= 2) {
      getSheetObjects_(shKonten).forEach(r => {
        if (normMitraId_(r.DesaID) === CONFIG.DEFAULT_MITRA_ID && r.Key) {
          existingKeys.add(String(r.Key).trim().toLowerCase());
        }
      });
    }
    Object.keys(ext.content).forEach(k => {
      if (existingKeys.has(k)) return;
      appendObjectRow_(shKonten, {
        DesaID: CONFIG.DEFAULT_MITRA_ID,
        NamaDesa: CONFIG.DEFAULT_DESA_NAME,
        Key: k,
        HTML: ext.content[k],
        UpdatedAt: formatTimestamp_(new Date())
      });
      countKonten++;
    });
  }

  return 'Sinkronisasi Desa Genjahan: +' + countProd + ' produk baru, +' + countKonten + ' konten CMS.';
}

function getOrCreateFolder_(folderName, propKey) {
  const props = PropertiesService.getScriptProperties();
  const savedId = props.getProperty(propKey);
  if (savedId) {
    try {
      const f = DriveApp.getFolderById(savedId);
      if (!f.isTrashed()) return f;
    } catch (e) {}
  }
  const iter = DriveApp.getFoldersByName(folderName);
  const folder = iter.hasNext() ? iter.next() : DriveApp.createFolder(folderName);
  props.setProperty(propKey, folder.getId());
  return folder;
}

function setupFindimarHubDatabase() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const ss = getSS_();
    const logs = [
      migrateProfilDesaSheet_(ss),
      migrateProdukSheet_(ss),
      migrateMitraSheet_(ss),
      migrateKontenSheet_(ss),
      migratePengaturanSheet_(ss),
      migratePesananSheets_(ss),
      setupTarifEstimasi_(ss, false),
      migrateQrisSheet_(ss)
    ];
    SpreadsheetApp.flush();
    return { ok: true, message: logs.join('\n') };
  } finally {
    lock.releaseLock();
  }
}

function migrateProfilDesaSheet_(ss) {
  const headers = [
    'DesaID', 'Slug', 'NamaDesa', 'Kategori', 'Lokasi', 'Kabupaten', 'Provinsi',
    'Tipe', 'DeskripsiUmum', 'PotensiDesa', 'LinkGambarCover', 'LinkGambarProfil',
    'WhatsAppAdmin', 'EmailAdmin', 'AlamatOrigin', 'KodePosOrigin', 'Status', 'UpdatedAt'
  ];
  const sheet = getOrCreateSheet_(ss, CONFIG.SHEETS.PROFIL_DESA, headers);
  const { map } = ensureColumns_(sheet, headers);

  if (sheet.getLastRow() < 2) {
    appendObjectRow_(sheet, {
      DesaID: CONFIG.DEFAULT_MITRA_ID,
      Slug: 'genjahan',
      NamaDesa: CONFIG.DEFAULT_DESA_NAME,
      Kategori: 'Desa Wisata & UMKM',
      Lokasi: 'Ponjong, Gunungkidul, DIY',
      Kabupaten: CONFIG.DEFAULT_KABUPATEN,
      Provinsi: CONFIG.DEFAULT_PROVINSI,
      Tipe: 'commerce',
      DeskripsiUmum: 'Dari akar lokal, tumbuh potensi dan cerita yang membawa desa melangkah lebih jauh.',
      PotensiDesa: 'Pertanian, Olahan Pangan Lokal, UMKM, Desa Wisata',
      LinkGambarCover: CONFIG.DEFAULT_HERO_COVER,
      LinkGambarProfil: '',
      WhatsAppAdmin: '62895363042778',
      EmailAdmin: '',
      AlamatOrigin: CONFIG.DEFAULT_ORIGIN_ADDRESS,
      KodePosOrigin: '55892',
      Status: 'Aktif',
      UpdatedAt: formatTimestamp_(new Date())
    });
    return 'ProfilDesa: data default Desa Genjahan dibuat.';
  }

  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
  for (let i = 0; i < rows.length; i++) {
    let nama = String(rows[i][map['NamaDesa']] || '').trim();
    if (!nama) continue;
    if (nama.toLowerCase() === 'genjahan') {
      nama = CONFIG.DEFAULT_DESA_NAME;
      rows[i][map['NamaDesa']] = nama;
    }
    const cleanSlug = slugify_(nama.replace(/^desa\s+/i, '')) || 'genjahan';
    rows[i][map['DesaID']] = normMitraId_(rows[i][map['DesaID']] || ('desa-' + cleanSlug));
    if (!rows[i][map['Slug']]) rows[i][map['Slug']] = cleanSlug;
    if (!rows[i][map['Kategori']]) rows[i][map['Kategori']] = 'Desa Wisata & UMKM';
    if (!rows[i][map['Tipe']]) rows[i][map['Tipe']] = 'commerce';
    if (!rows[i][map['Lokasi']]) {
      const kab = String(rows[i][map['Kabupaten']] || CONFIG.DEFAULT_KABUPATEN).trim();
      const prov = String(rows[i][map['Provinsi']] || '').trim();
      rows[i][map['Lokasi']] = [kab, prov].filter(Boolean).join(', ');
    }
    const curCover = String(rows[i][map['LinkGambarCover']] || '').trim();
    if (!curCover || /placehold\.co/i.test(curCover)) {
      rows[i][map['LinkGambarCover']] = CONFIG.DEFAULT_HERO_COVER;
    }
    if (!rows[i][map['Status']]) rows[i][map['Status']] = 'Aktif';
    if (!rows[i][map['UpdatedAt']]) rows[i][map['UpdatedAt']] = formatTimestamp_(new Date());
  }
  sheet.getRange(2, 1, rows.length, sheet.getLastColumn()).setValues(rows);
  return 'ProfilDesa: ' + rows.length + ' mitra dirapikan.';
}

function migrateProdukSheet_(ss) {
  const headers = [
    'ID', 'DesaID', 'NamaDesa', 'NamaProduk', 'Harga', 'Varian',
    'BeratGram', 'Stok', 'PanjangCm', 'LebarCm', 'TinggiCm',
    'GambarURL', 'Status', 'ShopeeURL', 'WhatsApp', 'Deskripsi', 'Kategori', 'UpdatedAt', 'VarianJSON'
  ];
  const sheet = getOrCreateSheet_(ss, CONFIG.SHEETS.PRODUK, headers);
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    ensureColumns_(sheet, headers);
    return 'Produk: header siap.';
  }

  const allValues = sheet.getRange(1, 1, lastRow, sheet.getLastColumn()).getValues();
  const rawHeaders = allValues[0].map(h => String(h || '').trim());
  const alreadyMigrated = rawHeaders.indexOf('DesaID') !== -1 && rawHeaders.indexOf('Varian') !== -1;

  if (alreadyMigrated) {
    const { map } = ensureColumns_(sheet, headers);
    const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
    for (let i = 0; i < rows.length; i++) {
      if (!rows[i][map['ID']] && !rows[i][map['NamaProduk']]) continue;
      if (!rows[i][map['ID']]) rows[i][map['ID']] = generateId_('PRD');
      rows[i][map['DesaID']] = normMitraId_(rows[i][map['DesaID']] || CONFIG.DEFAULT_MITRA_ID);
      if (!rows[i][map['NamaDesa']]) rows[i][map['NamaDesa']] = CONFIG.DEFAULT_DESA_NAME;
      if (!rows[i][map['Status']]) rows[i][map['Status']] = 'Aktif';
      if (!rows[i][map['BeratGram']]) rows[i][map['BeratGram']] = 250;
    }
    sheet.getRange(2, 1, rows.length, sheet.getLastColumn()).setValues(rows);
    return 'Produk: ' + rows.length + ' produk terverifikasi.';
  }

  const oldMap = {};
  rawHeaders.forEach((h, idx) => { if (h) oldMap[h] = idx; });
  const newRows = [];

  for (let i = 1; i < allValues.length; i++) {
    const r = allValues[i];
    if (!r.some(c => String(c || '').trim() !== '')) continue;
    const col1Str = String(r[1] || '').trim();
    const col2Num = parseNumber_(r[2]);
    const isShifted = col1Str !== '' && col2Num > 0 && !String(r[2]).match(/[a-zA-Z]{3,}/);

    if (isShifted) {
      newRows.push([
        String(r[0] || '').trim() || generateId_('PRD'),
        CONFIG.DEFAULT_MITRA_ID,
        CONFIG.DEFAULT_DESA_NAME,
        col1Str, col2Num, String(r[3] || '').trim(),
        parseNumber_(r[4]) || 250, parseNumber_(r[5]) || 0,
        parseNumber_(r[6]) || 0, parseNumber_(r[7]) || 0, parseNumber_(r[8]) || 0,
        String(r[9] || '').trim(), String(r[10] || 'Aktif').trim() || 'Aktif',
        String(r[11] || '').trim(), String(r[12] || '').trim(),
        '', 'UMKM Desa', formatTimestamp_(new Date())
      ]);
    } else {
      const namaDesa = String(r[oldMap['NamaDesa']] || CONFIG.DEFAULT_DESA_NAME).trim();
      const slug = slugify_(namaDesa.replace(/^desa\s+/i, '')) || 'genjahan';
      newRows.push([
        String(r[oldMap['ID']] || '').trim() || generateId_('PRD'),
        'desa-' + slug,
        namaDesa.toLowerCase() === 'genjahan' ? CONFIG.DEFAULT_DESA_NAME : namaDesa,
        String(r[oldMap['NamaProduk']] || '').trim(),
        parseNumber_(r[oldMap['Harga']]), '', 250, 10, 0, 0, 0,
        String(r[oldMap['LinkGambar']] || '').trim(), 'Aktif',
        String(r[oldMap['ShopeeURL']] || r[oldMap['LinkShopee']] || '').trim(),
        String(r[oldMap['WhatsApp']] || r[oldMap['LinkWA']] || '').trim(),
        '', 'UMKM Desa', formatTimestamp_(new Date())
      ]);
    }
  }

  newRows.forEach(r => { while (r.length < headers.length) r.push(''); });
  sheet.clearContents();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  formatHeaderRow_(sheet, headers.length);
  if (newRows.length) sheet.getRange(2, 1, newRows.length, headers.length).setValues(newRows);
  return 'Produk: ' + newRows.length + ' produk dimigrasi.';
}

function migrateMitraSheet_(ss) {
  const headers = ['Username', 'Password', 'DesaID', 'NamaDesa', 'Role', 'PasswordHash', 'PasswordSalt', 'Aktif', 'UpdatedAt'];
  const sheet = getOrCreateSheet_(ss, CONFIG.SHEETS.MITRA, headers);
  const lastRow = sheet.getLastRow();

  if (lastRow < 2) {
    const salt = generateSalt_();
    appendObjectRow_(sheet, {
      Username: 'superadmin', Password: '', DesaID: 'pusat', NamaDesa: 'Pusat',
      Role: 'SUPERADMIN', PasswordHash: hashPassword_('findimar123', salt),
      PasswordSalt: salt, Aktif: 'TRUE', UpdatedAt: formatTimestamp_(new Date())
    });
    return 'Mitra: akun default superadmin dibuat. SEGERA ganti password default (lihat petunjuk di kolom Password sheet Mitra).';
  }

  const allValues = sheet.getRange(1, 1, lastRow, sheet.getLastColumn()).getValues();
  const rawHeaders = allValues[0].map(h => String(h || '').trim());
  const alreadyMigrated = rawHeaders.indexOf('DesaID') !== -1;

  if (alreadyMigrated) {
    const { map } = ensureColumns_(sheet, headers);
    const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
    for (let i = 0; i < rows.length; i++) {
      if (!String(rows[i][map['Username']] || '').trim()) continue;
      if (!rows[i][map['Aktif']]) rows[i][map['Aktif']] = 'TRUE';
      const role = String(rows[i][map['Role']] || '').toUpperCase();
      rows[i][map['DesaID']] = role === 'SUPERADMIN' ? 'pusat' : normMitraId_(rows[i][map['DesaID']] || CONFIG.DEFAULT_MITRA_ID);
      const plain = String(rows[i][map['Password']] || '').trim();
      if (plain) {
        const salt = generateSalt_();
        rows[i][map['PasswordHash']] = hashPassword_(plain, salt);
        rows[i][map['PasswordSalt']] = salt;
        rows[i][map['Password']] = '';
      }
    }
    sheet.getRange(2, 1, rows.length, sheet.getLastColumn()).setValues(rows);
    return 'Mitra: ' + rows.length + ' akun terverifikasi.';
  }

  const isHex64 = val => /^[a-f0-9]{64}$/i.test(String(val || '').trim());
  const newRows = [];
  for (let i = 1; i < allValues.length; i++) {
    const r = allValues[i];
    const username = String(r[0] || '').trim();
    if (!username) continue;

    let plainPass = '', namaDesa = '', roleRaw = '', passHash = '', passSalt = '';
    if (isHex64(r[3])) {
      namaDesa = String(r[1] || '').trim(); roleRaw = String(r[2] || '').trim();
      passHash = String(r[3] || '').trim(); passSalt = String(r[4] || '').trim();
    } else {
      plainPass = String(r[1] || '').trim(); namaDesa = String(r[2] || '').trim();
      roleRaw = String(r[3] || '').trim(); passHash = String(r[4] || '').trim(); passSalt = String(r[5] || '').trim();
    }

    if (plainPass) {
      const newSalt = generateSalt_();
      passHash = hashPassword_(plainPass, newSalt);
      passSalt = newSalt;
      plainPass = '';
    }

    const isSuper = username.toLowerCase() === 'superadmin' || namaDesa.toLowerCase() === 'pusat' || roleRaw.toLowerCase() === 'superadmin';
    const role = isSuper ? 'SUPERADMIN' : 'ADMIN_DESA';
    const slug = slugify_(namaDesa.replace(/^desa\s+/i, '')) || 'genjahan';
    const desaId = isSuper ? 'pusat' : ('desa-' + slug);
    const cleanNama = isSuper ? 'Pusat' : (slug === 'genjahan' ? CONFIG.DEFAULT_DESA_NAME : (namaDesa || CONFIG.DEFAULT_DESA_NAME));

    newRows.push([username, '', desaId, cleanNama, role, passHash, passSalt, 'TRUE', formatTimestamp_(new Date())]);
  }

  sheet.clearContents();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  formatHeaderRow_(sheet, headers.length);
  if (newRows.length) sheet.getRange(2, 1, newRows.length, headers.length).setValues(newRows);
  return 'Mitra: ' + newRows.length + ' akun dimigrasi.';
}

function migrateKontenSheet_(ss) {
  const headers = ['DesaID', 'NamaDesa', 'Key', 'HTML', 'UpdatedAt'];
  const sheet = getOrCreateSheet_(ss, CONFIG.SHEETS.KONTEN, headers);
  const { map } = ensureColumns_(sheet, headers);
  if (sheet.getLastRow() >= 2) {
    const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
    for (let i = 0; i < rows.length; i++) {
      if (!rows[i][map['Key']]) continue;
      rows[i][map['DesaID']] = normMitraId_(rows[i][map['DesaID']] || CONFIG.DEFAULT_MITRA_ID);
      if (!rows[i][map['NamaDesa']]) rows[i][map['NamaDesa']] = CONFIG.DEFAULT_DESA_NAME;
      if (!rows[i][map['UpdatedAt']]) rows[i][map['UpdatedAt']] = formatTimestamp_(new Date());
    }
    sheet.getRange(2, 1, rows.length, sheet.getLastColumn()).setValues(rows);
  }
  return 'Konten: siap.';
}

function migratePengaturanSheet_(ss) {
  const headers = ['Kunci', 'Nilai'];
  const sheet = getOrCreateSheet_(ss, CONFIG.SHEETS.PENGATURAN, headers);
  ensureColumns_(sheet, headers);
  const existing = getPengaturanMap_internal_(sheet);
  const defaults = {
    LogoURL: '',
    TentangFindimar: 'Findimar Ecosystem adalah sebuah ekosistem yang bertujuan untuk meningkatkan literasi dalam bidang finansial (keuangan), marketing (pemasaran), dan produk.',
    FokusFindimar: 'Saat ini Findimar Ecosystem berfokus pada pemberdayaan UMKM di Daerah Istimewa Yogyakarta dan desa-desa mitra binaan untuk mengangkat potensi lokal.',
    AREdukasiTitle: 'Edukasi Interaktif Augmented Reality (AR)',
    AREdukasiDesc: 'Halaman ini merupakan media edukasi interaktif Findimar Ecosystem berbasis teknologi Augmented Reality. Pilih dan arahkan kamera perangkat Anda pada gambar marker di bawah ini setelah menekan tombol Mulai Scan untuk mempelajari informasi secara visual 3D.',
    ARItemsJSON: '[]'
  };
  Object.keys(defaults).forEach(k => {
    if (existing[k] === undefined) sheet.appendRow([k, defaults[k]]);
  });
  return 'Pengaturan: siap.';
}

function migratePesananSheets_(ss) {
  const pesananHeaders = [
    'OrderID', 'Tanggal', 'DesaID', 'NamaDesa', 'NamaPembeli', 'Telepon', 'Email',
    'Alamat', 'Kecamatan', 'Kota', 'Provinsi', 'KodePos',
    'Subtotal', 'Ongkir', 'Total', 'Kurir', 'Layanan', 'KodeLayanan',
    'StatusPembayaran', 'StatusPesanan', 'MidtransToken', 'PaymentURL',
    'BiteshipOrderID', 'TrackingID', 'Resi', 'StatusPengiriman', 'ItemsJSON', 'StockDikurangi'
  ];
  const pesananWebHeaders = [
    'OrderID', 'Tanggal', 'DesaID', 'NamaDesa', 'NamaPelanggan', 'HP', 'Email',
    'Alamat', 'Kecamatan', 'Kota', 'Provinsi', 'KodePos',
    'Subtotal', 'OngkirEstimasi', 'TotalEstimasi', 'Kurir', 'Layanan',
    'StatusPembayaran', 'StatusPesanan', 'ItemsJSON'
  ];
  const detailHeaders = ['DetailID', 'OrderID', 'DesaID', 'ProductID', 'NamaProduk', 'Varian', 'Qty', 'HargaSatuan', 'Subtotal', 'BeratGram'];

  const shP = getOrCreateSheet_(ss, CONFIG.SHEETS.PESANAN, pesananHeaders);
  const shW = getOrCreateSheet_(ss, CONFIG.SHEETS.PESANAN_WEB, pesananWebHeaders);
  const shD = getOrCreateSheet_(ss, CONFIG.SHEETS.DETAIL_PESANAN, detailHeaders);
  ensureColumns_(shP, pesananHeaders);
  ensureColumns_(shW, pesananWebHeaders);
  ensureColumns_(shD, detailHeaders);
  return 'Pesanan, PesananWeb, DetailPesanan: siap.';
}

function setupTarifEstimasi_(ss, forceReset) {
  const headers = ['Provinsi', 'Zona', 'JNE_REG_per_kg', 'JNT_EZ_per_kg', 'BatasBawah_per_kg', 'BatasAtas_per_kg', 'Status'];
  const sheet = getOrCreateSheet_(ss, CONFIG.SHEETS.TARIF_ESTIMASI, headers);
  if (sheet.getLastRow() >= 2 && !forceReset) return 'TarifEstimasi: sudah tersedia.';
  sheet.clearContents();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  formatHeaderRow_(sheet, headers.length);
  sheet.getRange(2, 1, DEFAULT_TARIF_ESTIMASI_.length, headers.length).setValues(DEFAULT_TARIF_ESTIMASI_);
  return 'TarifEstimasi: 38 provinsi diisi.';
}

function migrateQrisSheet_(ss) {
  const headers = ['MitraID', 'AccountName', 'AccountNumber', 'ImageFileId', 'ImageUrl', 'UpdatedAt'];
  const sheet = getOrCreateSheet_(ss, CONFIG.SHEETS.QRIS, headers);
  ensureColumns_(sheet, headers);
  return 'QRIS: siap.';
}

// ============================================================================
// 2. WEB APP ENTRYPOINT (doGet)
// ============================================================================

// ============================================================================
// 2A. API JSON UNTUK WEBSITE DI LUAR GOOGLE (NETLIFY / GITHUB PAGES)
// Website mengirim POST berisi {"fn": "namaFungsi", "args": [...]}.
// Hanya fungsi di daftar ini yang boleh dipanggil dari luar.
// ============================================================================
function apiTable_() {
  return {
    // Publik
    getHubBootstrap: getHubBootstrap,
    getWilayahProvinces: getWilayahProvinces,
    getWilayahRegencies: getWilayahRegencies,
    getWilayahDistricts: getWilayahDistricts,
    getWilayahVillages: getWilayahVillages,
    getShippingRates: getShippingRates,
    createOrderAndPayment: createOrderAndPayment,
    submitPaymentNotice: submitPaymentNotice,
    trackOrderStatus: trackOrderStatus,
    loginMitra: loginMitra,
    logoutMitra: logoutMitra,
    // Admin (setiap fungsi ini memeriksa token login sendiri)
    saveMitraProfile: saveMitraProfile,
    updateDesaAppearance: updateDesaAppearance,
    saveContent: saveContent,
    saveProduct: saveProduct,
    deleteProductPermanently: deleteProductPermanently,
    getAdminOrders: getAdminOrders,
    verifyOrderPayment: verifyOrderPayment,
    getSalesReport: getSalesReport,
    generateSalesReportPdf: generateSalesReportPdf,
    getAdminQrisConfig: getAdminQrisConfig,
    saveAdminQrisConfig: saveAdminQrisConfig,
    saveArEducationText: saveArEducationText,
    saveArSlotItem: saveArSlotItem,
    deleteArSlotItem: deleteArSlotItem,
    saveHubMenuSettings: saveHubMenuSettings,
    uploadHubTeamPhoto: uploadHubTeamPhoto
  };
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const fn = String(body.fn || '');
    const args = Array.isArray(body.args) ? body.args : [];
    const table = apiTable_();
    if (!Object.prototype.hasOwnProperty.call(table, fn)) {
      return jsonOut_({ ok: false, error: 'Fungsi tidak dikenal: ' + fn });
    }
    const result = table[fn].apply(null, args);
    return jsonOut_({ ok: true, result: result === undefined ? null : result });
  } catch (err) {
    return jsonOut_({ ok: false, error: String((err && err.message) || err) });
  }
}

function doGet(e) {
  const params = (e && e.parameter) ? e.parameter : {};
  // Cek koneksi API: buka URL_WEB_APP?api=ping di browser
  if (params.api === 'ping') {
    return jsonOut_({ ok: true, result: { app: CONFIG.APP_NAME, time: formatTimestamp_(new Date()) } });
  }
  const template = createHtmlTemplate_();
  const initialMitra = normMitraId_(params.mitra || params.desa || '');
  template.initialMitra = initialMitra;
  template.initialDesaSlug = initialMitra;

  return template.evaluate()
    .setTitle(CONFIG.APP_NAME)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function createHtmlTemplate_() {
  const candidates = ['index', 'Index', 'Indek1', 'indek1'];
  for (let i = 0; i < candidates.length; i++) {
    try {
      return HtmlService.createTemplateFromFile(candidates[i]);
    } catch (e) {}
  }
  throw new Error('File HTML tidak ditemukan. Pastikan ada file HTML bernama "index" di proyek Apps Script.');
}

// ============================================================================
// 3. BOOTSTRAP & KATALOG PUBLIK (SLIDE HERO BANNER + PROFIL BG TERPISAH)
// ============================================================================

function parseHeroCoverList_(rawCover) {
  const list = String(rawCover || '')
    .split(/[\n|]+|,\s*(?=https?:\/\/)/i)
    .map(s => s.trim())
    .filter(s => s && !/placehold\.co/i.test(s));
  return list.length ? list : [CONFIG.DEFAULT_HERO_COVER];
}

function getHubBootstrap() {
  try {
    const ss = getSS_();
    const settings = getPengaturanMap_internal_(ss.getSheetByName(CONFIG.SHEETS.PENGATURAN));
    const extDesa = readExternalDesaDataCached_();

    const shMitra = ss.getSheetByName(CONFIG.SHEETS.PROFIL_DESA);
    const mitraList = (shMitra ? getSheetObjects_(shMitra) : [])
      .filter(m => String(m.NamaDesa || '').trim() && String(m.Status || 'Aktif').toLowerCase() !== 'nonaktif')
      .map(m => {
        const id = normMitraId_(m.DesaID || ('desa-' + slugify_(m.NamaDesa)));
        const lokasi = String(m.Lokasi || '').trim() || [m.Kabupaten, m.Provinsi].filter(Boolean).join(', ');
        const covers = parseHeroCoverList_(m.LinkGambarCover);
        const rawProfilBg = String(m.LinkGambarProfil || '').trim();
        const profilBg = (!rawProfilBg || /placehold\.co/i.test(rawProfilBg)) ? '' : rawProfilBg;
        return {
          id: id,
          nama: String(m.NamaDesa || '').trim(),
          kategori: String(m.Kategori || 'Desa Wisata & UMKM').trim(),
          lokasi: lokasi,
          deskripsi: String(m.DeskripsiUmum || '').trim(),
          potensi: String(m.PotensiDesa || '').trim(),
          cover: covers[0],
          covers: covers,
          profilBg: profilBg,
          tipe: String(m.Tipe || 'commerce').trim().toLowerCase(),
          wa: String(m.WhatsAppAdmin || '').trim()
        };
      });

    const shProd = ss.getSheetByName(CONFIG.SHEETS.PRODUK);
    const hubProducts = (shProd ? getSheetObjects_(shProd) : [])
      .filter(p => String(p.NamaProduk || '').trim() && String(p.Status || 'Aktif').toLowerCase() !== 'nonaktif')
      .map(p => {
        // Stok per ukuran; total stok produk = jumlah stok semua ukuran
        const variantOptions = getServerProductOptions_(p);
        const stock = totalStockFromOptions_(variantOptions);
        return {
          id: String(p.ID || '').trim(),
          mitraId: normMitraId_(p.DesaID || CONFIG.DEFAULT_MITRA_ID),
          name: String(p.NamaProduk || '').trim(),
          price: parseNumber_(p.Harga),
          variants: String(p.Varian || '').trim(),
          weight: parseNumber_(p.BeratGram) || 250,
          stock: stock,
          variantOptions: variantOptions,
          img: String(p.GambarURL || p.LinkGambar || '').trim(),
          shopeeUrl: String(p.ShopeeURL || p.LinkShopee || '').trim(),
          whatsapp: String(p.WhatsApp || p.LinkWA || '').trim()
        };
      })
      .filter(p => p.id);

    const seenProdIds = new Set(hubProducts.map(p => p.id));
    const seenProdNames = new Set(hubProducts.filter(p => p.mitraId === CONFIG.DEFAULT_MITRA_ID).map(p => p.name.toLowerCase()));
    extDesa.products.forEach(ep => {
      if (!seenProdIds.has(ep.id) && !seenProdNames.has(ep.name.toLowerCase())) {
        hubProducts.push(ep);
      }
    });

    const shKonten = ss.getSheetByName(CONFIG.SHEETS.KONTEN);
    const contentByMitra = {};
    if (shKonten) {
      getSheetObjects_(shKonten).forEach(r => {
        const mId = normMitraId_(r.DesaID || CONFIG.DEFAULT_MITRA_ID);
        const key = String(r.Key || '').trim().toLowerCase();
        if (!key) return;
        if (!contentByMitra[mId]) contentByMitra[mId] = {};
        contentByMitra[mId][key] = String(r.HTML || '');
      });
    }

    if (Object.keys(extDesa.content).length) {
      if (!contentByMitra[CONFIG.DEFAULT_MITRA_ID]) contentByMitra[CONFIG.DEFAULT_MITRA_ID] = {};
      Object.keys(extDesa.content).forEach(k => {
        if (!contentByMitra[CONFIG.DEFAULT_MITRA_ID][k]) {
          contentByMitra[CONFIG.DEFAULT_MITRA_ID][k] = extDesa.content[k];
        }
      });
    }

    return {
      success: true,
      settings: settings,
      mitraList: mitraList,
      products: hubProducts,
      contentByMitra: contentByMitra
    };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  }
}

// ============================================================================
// 4. WILAYAH INDONESIA (wilayah.id + CacheService + Fallback)
// ============================================================================

function fetchWilayahJson_(cacheKey, url) {
  const cache = CacheService.getScriptCache();
  const cached = cache.get(cacheKey);
  if (cached) return JSON.parse(cached);

  const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) throw new Error('Gagal memuat data wilayah.');
  const json = JSON.parse(res.getContentText() || '{}');
  const data = Array.isArray(json.data) ? json.data : [];
  try { cache.put(cacheKey, JSON.stringify(data), 21600); } catch (e) {}
  return data;
}

function getWilayahProvinces() {
  try {
    const data = fetchWilayahJson_('WIL_PROV', 'https://wilayah.id/api/provinces.json');
    return { success: true, data: data };
  } catch (err) {
    const fallback = DEFAULT_TARIF_ESTIMASI_.map((r, i) => ({ code: String(i + 1), name: r[0] }));
    return { success: true, data: fallback };
  }
}

function getWilayahRegencies(provCode) {
  try {
    const code = String(provCode || '').replace(/[^0-9.]/g, '');
    if (!code) return { success: true, data: [] };
    const data = fetchWilayahJson_('WIL_REG_' + code, 'https://wilayah.id/api/regencies/' + code + '.json');
    return { success: true, data: data };
  } catch (err) {
    return { success: true, data: [{ code: String(provCode) + '.01', name: 'Kota/Kabupaten Utama' }] };
  }
}

function getWilayahDistricts(regCode) {
  try {
    const code = String(regCode || '').replace(/[^0-9.]/g, '');
    if (!code) return { success: true, data: [] };
    const data = fetchWilayahJson_('WIL_DIST_' + code, 'https://wilayah.id/api/districts/' + code + '.json');
    return { success: true, data: data };
  } catch (err) {
    return { success: true, data: [{ code: String(regCode) + '.01', name: 'Kecamatan Tujuan' }] };
  }
}

function getWilayahVillages(distCode) {
  try {
    const code = String(distCode || '').replace(/[^0-9.]/g, '');
    if (!code) return { success: true, data: [] };
    const data = fetchWilayahJson_('WIL_VILL_' + code, 'https://wilayah.id/api/villages/' + code + '.json');
    return { success: true, data: data };
  } catch (err) {
    return { success: true, data: [] };
  }
}

// ============================================================================
// 5. ESTIMASI ONGKIR, CHECKOUT QRIS & LACAK PESANAN
// ============================================================================

function getTarifList_() {
  const ss = getSS_();
  const sh = ss.getSheetByName(CONFIG.SHEETS.TARIF_ESTIMASI);
  if (!sh || sh.getLastRow() < 2) {
    return DEFAULT_TARIF_ESTIMASI_.map(r => ({
      Provinsi: r[0], Zona: r[1], JNE_REG_per_kg: r[2], JNT_EZ_per_kg: r[3]
    }));
  }
  return getSheetObjects_(sh).map(r => ({
    Provinsi: String(r.Provinsi || '').trim(),
    Zona: String(r.Zona || '').trim(),
    JNE_REG_per_kg: parseNumber_(r.JNE_REG_per_kg),
    JNT_EZ_per_kg: parseNumber_(r.JNT_EZ_per_kg)
  })).filter(r => r.Provinsi);
}

function matchProvinceTarif_(provName) {
  const list = getTarifList_();
  let p = String(provName || '').toLowerCase().trim()
    .replace(/^provinsi\s+/, '')
    .replace(/^di\s+yogyakarta$/, 'daerah istimewa yogyakarta')
    .replace(/^d\.?i\.?\s+yogyakarta$/, 'daerah istimewa yogyakarta')
    .replace(/^kep\.?\s+/, 'kepulauan ')
    .replace(/^bangka belitung$/, 'kepulauan bangka belitung');

  let found = list.find(t => t.Provinsi.toLowerCase() === p);
  if (!found) found = list.find(t => t.Provinsi.toLowerCase().indexOf(p) !== -1 || p.indexOf(t.Provinsi.toLowerCase()) !== -1);
  return found || { Provinsi: provName || 'Nasional', JNE_REG_per_kg: 22000, JNT_EZ_per_kg: 20000 };
}

function getAllCombinedProductsMap_() {
  const ss = getSS_();
  const prodMap = {};
  const extDesa = readExternalDesaDataCached_();
  extDesa.products.forEach(p => {
    prodMap[p.id] = {
      ID: p.id, DesaID: p.mitraId, NamaDesa: CONFIG.DEFAULT_DESA_NAME,
      NamaProduk: p.name, Harga: p.price, Varian: p.variants, BeratGram: p.weight, Stok: p.stock
    };
  });
  const shProd = ss.getSheetByName(CONFIG.SHEETS.PRODUK);
  if (shProd) {
    getSheetObjects_(shProd).forEach(p => {
      const id = String(p.ID || '').trim();
      if (id) prodMap[id] = p;
    });
  }
  return prodMap;
}

function getShippingRates(items, distCode, prov, city, dist) {
  try {
    if (!Array.isArray(items) || !items.length) {
      return { success: false, pesan: 'Keranjang belanja kosong.' };
    }
    const prodMap = getAllCombinedProductsMap_();

    let totalBerat = 0;
    items.forEach(it => {
      const p = prodMap[String(it.id || '').trim()];
      // Pakai berat varian yang dipilih pembeli (divalidasi terhadap data produk)
      const opt = p ? findServerOption_(p, it.variant, it.weight) : null;
      const w = opt ? (opt.weight || 250) : 250;
      totalBerat += w * Math.max(1, Math.floor(parseNumber_(it.qty)));
    });

    const kg = Math.max(1, Math.ceil(totalBerat / 1000));
    const tarif = matchProvinceTarif_(prov);
    const jnePrice = (tarif.JNE_REG_per_kg || 20000) * kg;
    const jntPrice = (tarif.JNT_EZ_per_kg || 18000) * kg;

    const choices = [
      { id: 'JNE_REG', courier: 'JNE', service: 'REG Estimasi (' + kg + ' kg)', price: jnePrice },
      { id: 'JNT_EZ', courier: 'J&T', service: 'EZ Estimasi (' + kg + ' kg)', price: jntPrice },
      { id: 'AMBIL_LOKAL', courier: 'Ambil Langsung', service: 'Di Sekretariat / BUMDes Desa', price: 0 }
    ];

    const quoteId = 'QT-' + Utilities.getUuid().slice(0, 8).toUpperCase();
    CacheService.getScriptCache().put('QUOTE_' + quoteId, JSON.stringify({ choices: choices, kg: kg }), 3600);

    return { success: true, quoteId: quoteId, choices: choices };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  }
}

function createOrderAndPayment(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const customer = (payload && payload.customer) ? payload.customer : {};
    const reqItems = (payload && Array.isArray(payload.items)) ? payload.items : [];
    if (!reqItems.length) return { success: false, pesan: 'Keranjang belanja kosong.' };
    if (!customer.name || !customer.phone || !customer.address) {
      return { success: false, pesan: 'Data penerima belum lengkap.' };
    }

    const quoteRaw = CacheService.getScriptCache().get('QUOTE_' + (payload.quoteId || ''));
    if (!quoteRaw) return { success: false, pesan: 'Estimasi ongkir kedaluwarsa. Klik Hitung Estimasi Ongkir lagi.' };
    const quote = JSON.parse(quoteRaw);
    const chosenRate = (quote.choices || []).find(c => c.id === payload.rateId);
    if (!chosenRate) return { success: false, pesan: 'Pilihan kurir tidak valid.' };

    const ss = getSS_();
    const prodMap = getAllCombinedProductsMap_();

    let subtotal = 0;
    let mitraId = CONFIG.DEFAULT_MITRA_ID;
    let namaDesa = CONFIG.DEFAULT_DESA_NAME;
    const verifiedItems = [];
    const qtyPerProduk = {};

    for (let i = 0; i < reqItems.length; i++) {
      const it = reqItems[i];
      const p = prodMap[String(it.id || '').trim()];
      if (!p) return { success: false, pesan: 'Produk tidak ditemukan: ' + it.id };
      const qty = Math.max(1, Math.floor(parseNumber_(it.qty)));
      const pid = String(p.ID).trim();
      const itemMitra = normMitraId_(p.DesaID || CONFIG.DEFAULT_MITRA_ID);
      if (i === 0) {
        mitraId = itemMitra;
        namaDesa = String(p.NamaDesa || CONFIG.DEFAULT_DESA_NAME).trim();
      } else if (itemMitra !== mitraId) {
        return { success: false, pesan: 'Satu pesanan hanya boleh berisi produk dari satu desa mitra.' };
      }

      // Harga, berat & stok diambil dari data server sesuai varian yang dipilih (bukan dari browser)
      const opt = findServerOption_(p, it.variant, it.weight);

      // Cek stok PER UKURAN: stok 0 berarti habis. Semua rasa dengan berat yang sama dijumlahkan.
      const stok = Number(opt.stock) || 0;
      const stokKey = pid + '|' + opt.weight;
      qtyPerProduk[stokKey] = (qtyPerProduk[stokKey] || 0) + qty;
      const labelUkuran = '"' + p.NamaProduk + '" ukuran ' + opt.weight + ' gram';
      if (stok <= 0) {
        return { success: false, pesan: 'Stok ' + labelUkuran + ' sedang habis.' };
      }
      if (qtyPerProduk[stokKey] > stok) {
        return { success: false, pesan: 'Stok ' + labelUkuran + ' tersisa ' + stok + '.' };
      }
      const price = opt.price;
      const itemSub = price * qty;
      subtotal += itemSub;
      verifiedItems.push({
        id: pid,
        mitraId: mitraId,
        name: String(p.NamaProduk).trim(),
        variant: opt.flavor,
        weight: opt.weight,
        price: price,
        quantity: qty,
        subtotal: itemSub,
        beratGram: opt.weight * qty
      });
    }

    const ongkir = parseNumber_(chosenRate.price);
    const total = subtotal + ongkir;
    const prefix = slugify_(namaDesa.replace(/^desa\s+/i, '')).slice(0, 3).toUpperCase() || 'FDM';
    const orderId = prefix + '-' + Utilities.getUuid().slice(0, 8).toUpperCase();
    const nowStr = formatTimestamp_(new Date());
    const itemsJson = JSON.stringify(verifiedItems);

    const shPesanan = ss.getSheetByName(CONFIG.SHEETS.PESANAN);
    if (shPesanan) {
      appendObjectRow_(shPesanan, {
        OrderID: orderId, Tanggal: nowStr, DesaID: mitraId, NamaDesa: namaDesa,
        NamaPembeli: customer.name, Telepon: customer.phone, Email: customer.email || '',
        Alamat: customer.address, Kecamatan: customer.district || '', Kota: customer.city || '',
        Provinsi: customer.province || '', KodePos: customer.postalCode || '',
        Subtotal: subtotal, Ongkir: ongkir, Total: total,
        Kurir: chosenRate.courier, Layanan: chosenRate.service, KodeLayanan: chosenRate.id,
        StatusPembayaran: 'Menunggu Pembayaran QRIS', StatusPesanan: 'Pesanan Dibuat',
        StatusPengiriman: 'Belum Dikirim', ItemsJSON: itemsJson, StockDikurangi: 'FALSE'
      });
    }

    const shWeb = ss.getSheetByName(CONFIG.SHEETS.PESANAN_WEB);
    if (shWeb) {
      appendObjectRow_(shWeb, {
        OrderID: orderId, Tanggal: nowStr, DesaID: mitraId, NamaDesa: namaDesa,
        NamaPelanggan: customer.name, HP: customer.phone, Email: customer.email || '',
        Alamat: customer.address, Kecamatan: customer.district || '', Kota: customer.city || '',
        Provinsi: customer.province || '', KodePos: customer.postalCode || '',
        Subtotal: subtotal, OngkirEstimasi: ongkir, TotalEstimasi: total,
        Kurir: chosenRate.courier, Layanan: chosenRate.service,
        StatusPembayaran: 'Menunggu Pembayaran QRIS', StatusPesanan: 'Pesanan Dibuat', ItemsJSON: itemsJson
      });
    }

    const shDet = ss.getSheetByName(CONFIG.SHEETS.DETAIL_PESANAN);
    if (shDet) {
      verifiedItems.forEach((it, idx) => {
        appendObjectRow_(shDet, {
          DetailID: orderId + '-' + (idx + 1), OrderID: orderId, DesaID: mitraId,
          ProductID: it.id, NamaProduk: it.name, Varian: it.variant + ' / ' + it.weight + ' gram',
          Qty: it.quantity, HargaSatuan: it.price, Subtotal: it.subtotal, BeratGram: it.beratGram
        });
      });
    }

    const qris = readQrisConfig_(mitraId);
    return {
      success: true,
      orderId: orderId,
      total: total,
      paymentConfig: qris
    };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  } finally {
    lock.releaseLock();
  }
}

function submitPaymentNotice(orderId, phone) {
  try {
    const ss = getSS_();
    const targetId = String(orderId || '').trim().toUpperCase();
    const targetPhone = normPhone_(phone);
    if (!targetId) return { success: false, pesan: 'Order ID tidak valid.' };

    const updated = updateOrderByFilter_(ss, targetId, targetPhone, {
      StatusPembayaran: 'Menunggu Verifikasi Admin',
      StatusPesanan: 'Konfirmasi Bayar Dikirim'
    });
    if (!updated) return { success: false, pesan: 'Pesanan tidak ditemukan atau nomor HP tidak cocok.' };
    return { success: true, pesan: 'Konfirmasi pembayaran terkirim. Admin desa akan segera memverifikasi.' };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  }
}

function trackOrderStatus(orderId, phone) {
  try {
    const idClean = String(orderId || '').trim().toUpperCase();
    const phClean = normPhone_(phone);
    if (!idClean || !phClean) return { success: false, pesan: 'Masukkan Nomor Pesanan dan Nomor HP.' };

    const ss = getSS_();
    let found = null;
    const shP = ss.getSheetByName(CONFIG.SHEETS.PESANAN);
    if (shP) {
      found = getSheetObjects_(shP).find(r =>
        String(r.OrderID || '').trim().toUpperCase() === idClean &&
        normPhone_(r.Telepon) === phClean
      );
    }
    if (!found) {
      const shW = ss.getSheetByName(CONFIG.SHEETS.PESANAN_WEB);
      if (shW) {
        found = getSheetObjects_(shW).find(r =>
          String(r.OrderID || '').trim().toUpperCase() === idClean &&
          normPhone_(r.HP) === phClean
        );
      }
    }
    if (!found) return { success: false, pesan: 'Pesanan tidak ditemukan. Cek kembali Nomor Pesanan & Nomor HP.' };

    return {
      success: true,
      order: {
        orderId: String(found.OrderID || ''),
        date: formatDateDisplay_(found.Tanggal),
        name: String(found.NamaPembeli || found.NamaPelanggan || ''),
        courier: [found.Kurir, found.Layanan].filter(Boolean).join(' '),
        total: parseNumber_(found.Total || found.TotalEstimasi),
        paymentStatus: String(found.StatusPembayaran || '-'),
        orderStatus: String(found.StatusPesanan || '-')
      }
    };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  }
}

// ============================================================================
// 6. AUTENTIKASI ADMIN (SUPERADMIN & ADMIN DESA)
// ============================================================================

function loginMitra(username, password) {
  try {
    const uname = String(username || '').trim();
    const pass = String(password || '');
    if (!uname || !pass) return { success: false, pesan: 'Username dan password wajib diisi.' };

    const ss = getSS_();
    const sheet = ss.getSheetByName(CONFIG.SHEETS.MITRA);
    if (!sheet || sheet.getLastRow() < 2) {
      return { success: false, pesan: 'Data akun Mitra belum ada. Jalankan jalankanSetupOtomatis terlebih dahulu.' };
    }

    const { map } = getHeaderMap_(sheet);
    const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();

    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      const rowUser = String(r[map['Username']] || '').trim();
      if (rowUser.toLowerCase() !== uname.toLowerCase()) continue;

      const aktif = String(map['Aktif'] !== undefined ? r[map['Aktif']] : 'TRUE').trim().toUpperCase();
      if (aktif === 'FALSE' || aktif === 'NONAKTIF' || aktif === '0') {
        return { success: false, pesan: 'Akun sedang dinonaktifkan.' };
      }

      const legacyPlain = map['Password'] !== undefined ? String(r[map['Password']] || '') : '';
      const storedHash = map['PasswordHash'] !== undefined ? String(r[map['PasswordHash']] || '').trim() : '';
      const storedSalt = map['PasswordSalt'] !== undefined ? String(r[map['PasswordSalt']] || '').trim() : '';

      if (!verifyPassword_(pass, storedHash, storedSalt, legacyPlain)) {
        return { success: false, pesan: 'Password salah.' };
      }

      const roleRaw = String(r[map['Role']] || 'ADMIN_DESA').trim().toUpperCase();
      const isSuper = roleRaw === 'SUPERADMIN' || rowUser.toLowerCase() === 'superadmin';
      const mitraId = isSuper ? 'pusat' : normMitraId_(r[map['DesaID']] || CONFIG.DEFAULT_MITRA_ID);
      const desa = isSuper ? 'Pusat' : String(r[map['NamaDesa']] || CONFIG.DEFAULT_DESA_NAME).trim();

      const token = Utilities.getUuid() + '-' + generateSalt_().slice(0, 12);
      const sessionUser = { username: rowUser, isSuper: isSuper, role: isSuper ? 'SUPERADMIN' : 'ADMIN_DESA', mitraId: mitraId, desa: desa };
      CacheService.getScriptCache().put('SESSION_' + token, JSON.stringify(sessionUser), CONFIG.SESSION_TTL_SECONDS);

      return {
        success: true,
        token: token,
        isSuper: isSuper,
        desa: desa,
        mitraId: mitraId
      };
    }

    return { success: false, pesan: 'Username tidak ditemukan.' };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  }
}

function logoutMitra(token) {
  if (token) CacheService.getScriptCache().remove('SESSION_' + token);
  return { success: true };
}

function requireAuth_(token, superOnly) {
  const raw = token ? CacheService.getScriptCache().get('SESSION_' + token) : null;
  if (!raw) throw new Error('Sesi habis. Silakan login ulang.');
  const user = JSON.parse(raw);
  if (superOnly && !user.isSuper) throw new Error('Fitur ini khusus Super Admin.');
  return user;
}

// ============================================================================
// 7. DASHBOARD ADMIN CRUD
// ============================================================================

function saveMitraProfile(token, data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    requireAuth_(token, true);
    const nama = String(data.nama || '').trim();
    if (!nama) return { success: false, pesan: 'Nama desa / mitra wajib diisi.' };

    const slug = slugify_(nama.replace(/^desa\s+/i, '')) || 'mitra';
    const mitraId = normMitraId_(data.id || ('desa-' + slug));
    const ss = getSS_();
    const sheet = ss.getSheetByName(CONFIG.SHEETS.PROFIL_DESA);
    const { map } = ensureColumns_(sheet, ['DesaID', 'Slug', 'NamaDesa', 'Kategori', 'Lokasi', 'Tipe', 'WhatsAppAdmin', 'LinkGambarCover', 'LinkGambarProfil', 'PotensiDesa', 'DeskripsiUmum', 'Status', 'UpdatedAt']);

    const record = {
      DesaID: mitraId,
      Slug: slug,
      NamaDesa: nama,
      Kategori: String(data.kategori || 'Desa Wisata & UMKM').trim(),
      Lokasi: String(data.lokasi || '').trim(),
      Tipe: String(data.tipe || 'commerce').trim().toLowerCase(),
      WhatsAppAdmin: String(data.wa || '').trim(),
      LinkGambarCover: String(data.cover || CONFIG.DEFAULT_HERO_COVER).trim(),
      LinkGambarProfil: String(data.profilBg || '').trim(),
      PotensiDesa: String(data.potensi || '').trim(),
      DeskripsiUmum: String(data.deskripsi || '').trim(),
      Status: 'Aktif',
      UpdatedAt: formatTimestamp_(new Date())
    };

    let foundRow = -1;
    if (sheet.getLastRow() >= 2) {
      const ids = sheet.getRange(2, map['DesaID'] + 1, sheet.getLastRow() - 1, 1).getValues();
      for (let i = 0; i < ids.length; i++) {
        if (normMitraId_(ids[i][0]) === mitraId) { foundRow = i + 2; break; }
      }
    }
    if (foundRow > 0) updateObjectRow_(sheet, foundRow, record);
    else appendObjectRow_(sheet, record);

    return { success: true, pesan: 'Profil mitra "' + nama + '" berhasil disimpan.' };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  } finally {
    lock.releaseLock();
  }
}

function updateDesaAppearance(token, payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const user = requireAuth_(token, false);
    const targetMitra = user.isSuper ? normMitraId_(payload.mitraId || CONFIG.DEFAULT_MITRA_ID) : user.mitraId;
    const ss = getSS_();
    const sheet = ss.getSheetByName(CONFIG.SHEETS.PROFIL_DESA);
    const { map } = ensureColumns_(sheet, ['DesaID', 'LinkGambarCover', 'LinkGambarProfil', 'PotensiDesa', 'WhatsAppAdmin', 'DeskripsiUmum', 'UpdatedAt']);

    if (sheet.getLastRow() < 2) return { success: false, pesan: 'Profil desa tidak ditemukan.' };
    const ids = sheet.getRange(2, map['DesaID'] + 1, sheet.getLastRow() - 1, 1).getValues();
    for (let i = 0; i < ids.length; i++) {
      if (normMitraId_(ids[i][0]) === targetMitra) {
        updateObjectRow_(sheet, i + 2, {
          LinkGambarCover: String(payload.cover || CONFIG.DEFAULT_HERO_COVER).trim(),
          LinkGambarProfil: String(payload.profilBg || '').trim(),
          PotensiDesa: String(payload.potensi || '').trim(),
          WhatsAppAdmin: String(payload.wa || '').trim(),
          DeskripsiUmum: String(payload.deskripsi || '').trim(),
          UpdatedAt: formatTimestamp_(new Date())
        });
        return { success: true, pesan: 'Slide Hero Banner & Background Profil Desa berhasil diperbarui.' };
      }
    }
    return { success: false, pesan: 'Data desa tidak ditemukan.' };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  } finally {
    lock.releaseLock();
  }
}

function saveContent(token, mitraId, key, html) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const user = requireAuth_(token, false);
    const targetMitra = user.isSuper ? normMitraId_(mitraId || CONFIG.DEFAULT_MITRA_ID) : user.mitraId;
    const keyClean = String(key || '').trim().toLowerCase();
    if (!keyClean) return { success: false, pesan: 'Key konten kosong.' };

    const ss = getSS_();
    const sheet = ss.getSheetByName(CONFIG.SHEETS.KONTEN);
    const { map } = getHeaderMap_(sheet);
    let foundRow = -1;

    if (sheet.getLastRow() >= 2) {
      const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
      for (let i = 0; i < rows.length; i++) {
        if (normMitraId_(rows[i][map['DesaID']]) === targetMitra &&
            String(rows[i][map['Key']]).trim().toLowerCase() === keyClean) {
          foundRow = i + 2; break;
        }
      }
    }

    const record = {
      DesaID: targetMitra,
      NamaDesa: getMitraNameById_(ss, targetMitra),
      Key: keyClean,
      HTML: String(html || ''),
      UpdatedAt: formatTimestamp_(new Date())
    };
    if (foundRow > 0) updateObjectRow_(sheet, foundRow, record);
    else appendObjectRow_(sheet, record);

    return { success: true, pesan: 'Konten berhasil disimpan.' };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  } finally {
    lock.releaseLock();
  }
}

function saveProduct(token, d) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const user = requireAuth_(token, false);
    const targetMitra = user.isSuper ? normMitraId_(d.mitraId || CONFIG.DEFAULT_MITRA_ID) : user.mitraId;
    const name = String(d.name || '').trim();
    if (!name) return { success: false, pesan: 'Nama produk wajib diisi.' };

    const ss = getSS_();
    const sheet = ss.getSheetByName(CONFIG.SHEETS.PRODUK);
    // Pastikan kolom VarianJSON ada (untuk sheet lama yang belum dimigrasi)
    const { map } = ensureColumns_(sheet, ['ID', 'DesaID', 'NamaDesa', 'NamaProduk', 'Harga', 'Varian', 'BeratGram', 'Stok', 'GambarURL', 'Status', 'ShopeeURL', 'WhatsApp', 'UpdatedAt', 'VarianJSON']);
    const id = String(d.id || '').trim() || generateId_('PRD');

    let options = sanitizeVariantOptions_(d.variantOptions);
    if (!options.length) {
      options.push({
        flavor: String(d.variants || 'Original').split(',')[0].trim() || 'Original',
        weight: Math.round(parseNumber_(d.weight)) || 250,
        price: Math.round(parseNumber_(d.price)),
        stock: Math.max(0, Math.floor(parseNumber_(d.stock)))
      });
    }
    options = normalizeWeightStocks_(options, parseNumber_(d.stock));
    const flavors = options.map(o => o.flavor).filter((f, i, a) => a.indexOf(f) === i);

    const record = {
      ID: id,
      DesaID: targetMitra,
      NamaDesa: getMitraNameById_(ss, targetMitra),
      NamaProduk: name,
      Harga: options[0].price,
      Varian: flavors.join(', '),
      BeratGram: options[0].weight,
      Stok: totalStockFromOptions_(options), // total semua ukuran (untuk ringkasan)
      GambarURL: String(d.img || '').trim(),
      Status: 'Aktif',
      ShopeeURL: String(d.shopeeUrl || '').trim(),
      WhatsApp: String(d.whatsapp || '').trim(),
      VarianJSON: JSON.stringify(options),
      UpdatedAt: formatTimestamp_(new Date())
    };

    let foundRow = -1;
    if (sheet.getLastRow() >= 2 && d.id) {
      const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
      for (let i = 0; i < rows.length; i++) {
        if (String(rows[i][map['ID']] || '').trim() === id) {
          if (!user.isSuper && normMitraId_(rows[i][map['DesaID']]) !== user.mitraId) {
            return { success: false, pesan: 'Anda tidak berhak mengubah produk desa lain.' };
          }
          foundRow = i + 2; break;
        }
      }
    }

    if (foundRow > 0) updateObjectRow_(sheet, foundRow, record);
    else appendObjectRow_(sheet, record);
    SpreadsheetApp.flush();

    const ukuran = options.map(o => o.weight).filter((w, i, a) => a.indexOf(w) === i);
    return {
      success: true,
      pesan: 'Produk berhasil disimpan: ' + ukuran.map(w => {
        const o = options.find(x => x.weight === w);
        return w + ' g (stok ' + o.stock + ')';
      }).join(', ') + '. [v3]'
    };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  } finally {
    lock.releaseLock();
  }
}

function deleteProductPermanently(token, id) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const user = requireAuth_(token, false);
    const ss = getSS_();
    const sheet = ss.getSheetByName(CONFIG.SHEETS.PRODUK);
    const { map } = getHeaderMap_(sheet);
    if (sheet.getLastRow() < 2) return { success: false, pesan: 'Data produk kosong.' };

    const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
    for (let i = 0; i < rows.length; i++) {
      if (String(rows[i][map['ID']] || '').trim() === String(id || '').trim()) {
        if (!user.isSuper && normMitraId_(rows[i][map['DesaID']]) !== user.mitraId) {
          return { success: false, pesan: 'Tidak berhak menghapus produk desa lain.' };
        }
        sheet.deleteRow(i + 2);
        return { success: true, pesan: 'Produk berhasil dihapus permanen.' };
      }
    }
    return { success: false, pesan: 'Produk tidak ditemukan.' };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  } finally {
    lock.releaseLock();
  }
}

function getAdminOrders(token, mitraId) {
  try {
    const user = requireAuth_(token, false);
    const targetMitra = user.isSuper ? normMitraId_(mitraId || '') : user.mitraId;
    const ss = getSS_();
    const mapOrders = {};

    const shW = ss.getSheetByName(CONFIG.SHEETS.PESANAN_WEB);
    if (shW) {
      getSheetObjects_(shW).forEach(r => {
        if (!r.OrderID) return;
        mapOrders[r.OrderID] = {
          orderId: String(r.OrderID),
          mitraId: normMitraId_(r.DesaID || CONFIG.DEFAULT_MITRA_ID),
          date: formatDateDisplay_(r.Tanggal),
          name: String(r.NamaPelanggan || ''),
          phone: String(r.HP || ''),
          total: parseNumber_(r.TotalEstimasi),
          subtotal: parseNumber_(r.Subtotal),
          address: [r.Alamat, r.Kecamatan, r.Kota, r.Provinsi, r.KodePos].filter(Boolean).join(', '),
          paymentStatus: String(r.StatusPembayaran || 'Menunggu Pembayaran'),
          itemsJson: String(r.ItemsJSON || '[]'),
          rawDate: r.Tanggal
        };
      });
    }

    const shP = ss.getSheetByName(CONFIG.SHEETS.PESANAN);
    if (shP) {
      getSheetObjects_(shP).forEach(r => {
        if (!r.OrderID) return;
        mapOrders[r.OrderID] = {
          orderId: String(r.OrderID),
          mitraId: normMitraId_(r.DesaID || CONFIG.DEFAULT_MITRA_ID),
          date: formatDateDisplay_(r.Tanggal),
          name: String(r.NamaPembeli || ''),
          phone: String(r.Telepon || ''),
          total: parseNumber_(r.Total),
          subtotal: parseNumber_(r.Subtotal),
          address: [r.Alamat, r.Kecamatan, r.Kota, r.Provinsi, r.KodePos].filter(Boolean).join(', '),
          paymentStatus: String(r.StatusPembayaran || 'Menunggu Pembayaran'),
          itemsJson: String(r.ItemsJSON || '[]'),
          rawDate: r.Tanggal
        };
      });
    }

    let orders = Object.keys(mapOrders).map(k => mapOrders[k]);
    if (targetMitra) orders = orders.filter(o => o.mitraId === targetMitra);
    orders.reverse();

    return { success: true, orders: orders };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  }
}

function verifyOrderPayment(token, orderId) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const user = requireAuth_(token, false);
    const ss = getSS_();
    const targetId = String(orderId || '').trim().toUpperCase();
    let updated = false;

    const shP = ss.getSheetByName(CONFIG.SHEETS.PESANAN);
    if (shP && shP.getLastRow() >= 2) {
      const { map } = getHeaderMap_(shP);
      const rows = shP.getRange(2, 1, shP.getLastRow() - 1, shP.getLastColumn()).getValues();
      for (let i = 0; i < rows.length; i++) {
        if (String(rows[i][map['OrderID']] || '').trim().toUpperCase() !== targetId) continue;
        if (!user.isSuper && normMitraId_(rows[i][map['DesaID']]) !== user.mitraId) {
          return { success: false, pesan: 'Tidak berhak memverifikasi pesanan desa lain.' };
        }
        const patch = { StatusPembayaran: 'Lunas', StatusPesanan: 'Diproses' };
        const sudahKurang = String(rows[i][map['StockDikurangi']] || '').toUpperCase() === 'TRUE';
        if (!sudahKurang) {
          try {
            kurangiStokDariItems_(ss, JSON.parse(rows[i][map['ItemsJSON']] || '[]'));
            patch.StockDikurangi = 'TRUE';
          } catch (e) {}
        }
        updateObjectRow_(shP, i + 2, patch);
        updated = true;
        break;
      }
    }

    const shW = ss.getSheetByName(CONFIG.SHEETS.PESANAN_WEB);
    if (shW && shW.getLastRow() >= 2) {
      const { map } = getHeaderMap_(shW);
      const rows = shW.getRange(2, 1, shW.getLastRow() - 1, shW.getLastColumn()).getValues();
      for (let i = 0; i < rows.length; i++) {
        if (String(rows[i][map['OrderID']] || '').trim().toUpperCase() !== targetId) continue;
        if (!user.isSuper && normMitraId_(rows[i][map['DesaID']]) !== user.mitraId) {
          return { success: false, pesan: 'Tidak berhak memverifikasi pesanan desa lain.' };
        }
        updateObjectRow_(shW, i + 2, { StatusPembayaran: 'Lunas', StatusPesanan: 'Diproses' });
        updated = true;
        break;
      }
    }

    return updated
      ? { success: true, pesan: 'Pesanan ' + targetId + ' ditandai Lunas dan stok diperbarui.' }
      : { success: false, pesan: 'Pesanan tidak ditemukan.' };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  } finally {
    lock.releaseLock();
  }
}

function getSalesReport(token, monthStr, mitraId) {
  try {
    const ordRes = getAdminOrders(token, mitraId);
    if (!ordRes.success) return ordRes;

    const targetYm = String(monthStr || '').trim();
    const paid = ordRes.orders.filter(o => {
      const isLunas = String(o.paymentStatus || '').toLowerCase() === 'lunas';
      if (!isLunas) return false;
      if (!targetYm) return true;
      return extractYearMonth_(o.rawDate || o.date) === targetYm;
    });

    let unitCount = 0;
    let revenue = 0;
    paid.forEach(o => {
      revenue += parseNumber_(o.subtotal || o.total);
      try {
        const items = JSON.parse(o.itemsJson || '[]');
        items.forEach(it => { unitCount += Math.max(0, parseNumber_(it.quantity || it.qty)); });
      } catch (e) {}
    });

    return {
      success: true,
      orderCount: paid.length,
      unitCount: unitCount,
      revenue: revenue,
      orders: paid
    };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  }
}

function generateSalesReportPdf(token, monthStr, mitraId) {
  try {
    const user = requireAuth_(token, false);
    const targetMitra = user.isSuper ? normMitraId_(mitraId || CONFIG.DEFAULT_MITRA_ID) : user.mitraId;
    const rep = getSalesReport(token, monthStr, targetMitra);
    if (!rep.success) return rep;

    const namaMitra = getMitraNameById_(getSS_(), targetMitra);
    const rpFmt = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
    const h = escHtml_;
    const rowsHtml = (rep.orders || []).map((o, idx) =>
      '<tr><td>' + (idx + 1) + '</td><td>' + h(o.orderId) + '</td><td>' + h(o.date) + '</td><td>' + h(o.name) + '</td><td style="text-align:right">' + rpFmt(o.subtotal || o.total) + '</td></tr>'
    ).join('') || '<tr><td colspan="5" style="text-align:center">Belum ada transaksi lunas pada periode ini.</td></tr>';

    const html = '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>' +
      'body{font-family:Arial,sans-serif;font-size:12px;color:#1f3b24;padding:20px}' +
      'h1{color:#1e4d2b;margin-bottom:4px} table{width:100%;border-collapse:collapse;margin-top:16px}' +
      'th,td{border:1px solid #ccc;padding:8px;text-align:left} th{background:#1e4d2b;color:#fff}' +
      '</style></head><body>' +
      '<h1>Laporan Penjualan Bulanan — ' + h(namaMitra) + '</h1>' +
      '<p>Periode: <b>' + h(monthStr || 'Semua') + '</b> • Dicetak: ' + formatTimestamp_(new Date()) + '</p>' +
      '<p>Transaksi Lunas: <b>' + rep.orderCount + '</b> | Unit Terjual: <b>' + rep.unitCount + '</b> | Omzet Produk: <b>' + rpFmt(rep.revenue) + '</b></p>' +
      '<table><thead><tr><th>No</th><th>Order ID</th><th>Tanggal</th><th>Pembeli</th><th>Omzet</th></tr></thead><tbody>' + rowsHtml + '</tbody></table>' +
      '</body></html>';

    const pdfBlob = Utilities.newBlob(html, 'text/html', 'Laporan_' + targetMitra + '_' + (monthStr || 'all') + '.html')
      .getAs('application/pdf');
    pdfBlob.setName('Laporan_Findimar_' + targetMitra + '_' + (monthStr || 'all') + '.pdf');

    const folder = getOrCreateFolder_(CONFIG.REPORT_FOLDER_NAME, 'REPORT_FOLDER_ID');
    const file = folder.createFile(pdfBlob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

    return { success: true, url: file.getUrl() };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  }
}

function getAdminQrisConfig(token, mitraId) {
  try {
    const user = requireAuth_(token, false);
    const targetMitra = user.isSuper ? normMitraId_(mitraId || CONFIG.DEFAULT_MITRA_ID) : user.mitraId;
    const cfg = readQrisConfig_(targetMitra);
    return {
      success: true,
      accountName: cfg.accountName,
      accountNumber: cfg.accountNumber,
      imageUrl: cfg.imageUrl,
      imageDataUrl: cfg.imageDataUrl
    };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  }
}

function saveAdminQrisConfig(token, payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const user = requireAuth_(token, false);
    const targetMitra = user.isSuper ? normMitraId_(payload.mitraId || CONFIG.DEFAULT_MITRA_ID) : user.mitraId;
    const accountName = String(payload.accountName || '').trim();
    if (!accountName) return { success: false, pesan: 'Nama Merchant QRIS wajib diisi.' };

    const ss = getSS_();
    const sheet = getOrCreateSheet_(ss, CONFIG.SHEETS.QRIS, ['MitraID', 'AccountName', 'AccountNumber', 'ImageFileId', 'ImageUrl', 'UpdatedAt']);
    const existing = readQrisConfig_(targetMitra);

    let fileId = existing.imageFileId || '';
    let imageUrl = existing.imageUrl || '';

    if (payload.dataUrl) {
      const m = String(payload.dataUrl).match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      if (m) {
        const mime = m[1];
        const ext = mime.split('/')[1] || 'png';
        const bytes = Utilities.base64Decode(m[2]);
        const blob = Utilities.newBlob(bytes, mime, 'QRIS_' + targetMitra + '_' + Date.now() + '.' + ext);
        const folder = getOrCreateFolder_(CONFIG.ASSET_FOLDER_NAME, 'ASSET_FOLDER_ID');
        const file = folder.createFile(blob);
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        fileId = file.getId();
        imageUrl = 'https://drive.google.com/thumbnail?id=' + fileId + '&sz=w1000';
      }
    }

    const record = {
      MitraID: targetMitra,
      AccountName: accountName,
      AccountNumber: String(payload.accountNumber || '').trim(),
      ImageFileId: fileId,
      ImageUrl: imageUrl,
      UpdatedAt: formatTimestamp_(new Date())
    };

    const { map } = getHeaderMap_(sheet);
    let foundRow = -1;
    if (sheet.getLastRow() >= 2) {
      const ids = sheet.getRange(2, map['MitraID'] + 1, sheet.getLastRow() - 1, 1).getValues();
      for (let i = 0; i < ids.length; i++) {
        if (normMitraId_(ids[i][0]) === targetMitra) { foundRow = i + 2; break; }
      }
    }
    if (foundRow > 0) updateObjectRow_(sheet, foundRow, record);
    else appendObjectRow_(sheet, record);

    return { success: true, pesan: 'Pengaturan QRIS berhasil disimpan.' };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  } finally {
    lock.releaseLock();
  }
}

function readQrisConfig_(mitraId) {
  const ss = getSS_();
  const sheet = ss.getSheetByName(CONFIG.SHEETS.QRIS);
  const def = { accountName: getMitraNameById_(ss, mitraId), accountNumber: '', imageFileId: '', imageUrl: '', imageDataUrl: '' };
  if (!sheet || sheet.getLastRow() < 2) return def;

  const found = getSheetObjects_(sheet).find(r => normMitraId_(r.MitraID) === normMitraId_(mitraId));
  if (!found) return def;

  const fileId = String(found.ImageFileId || '').trim();
  let dataUrl = '';
  if (fileId) {
    try {
      const blob = DriveApp.getFileById(fileId).getBlob();
      if (blob.getBytes().length < 500000) {
        dataUrl = 'data:' + blob.getContentType() + ';base64,' + Utilities.base64Encode(blob.getBytes());
      }
    } catch (e) {}
  }

  return {
    accountName: String(found.AccountName || def.accountName),
    accountNumber: String(found.AccountNumber || ''),
    imageFileId: fileId,
    imageUrl: String(found.ImageUrl || ''),
    imageDataUrl: dataUrl
  };
}


// ============================================================================
// 7B. PENGATURAN & UPLOAD GAMBAR AUGMENTED REALITY (AR) — KHUSUS SUPER ADMIN
// ============================================================================

function upsertPengaturanKey_(sheet, key, value) {
  const kClean = String(key || '').trim();
  if (!kClean) return;
  if (sheet.getLastRow() >= 2) {
    const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).getValues();
    for (let i = 0; i < rows.length; i++) {
      if (String(rows[i][0] || '').trim() === kClean) {
        sheet.getRange(i + 2, 2).setValue(value);
        return;
      }
    }
  }
  sheet.appendRow([kClean, value]);
}

function saveArEducationText(token, payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    requireAuth_(token, true);
    const ss = getSS_();
    const sheet = getOrCreateSheet_(ss, CONFIG.SHEETS.PENGATURAN, ['Kunci', 'Nilai']);
    const title = String((payload && payload.title) || '').trim();
    const desc = String((payload && payload.desc) || '').trim();

    upsertPengaturanKey_(sheet, 'AREdukasiTitle', title);
    upsertPengaturanKey_(sheet, 'AREdukasiDesc', desc);
    SpreadsheetApp.flush();

    return { success: true, pesan: 'Teks informasi edukasi Augmented Reality berhasil disimpan.' };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  } finally {
    lock.releaseLock();
  }
}

function saveArSlotItem(token, payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    requireAuth_(token, true);
    const slot = Math.max(1, parseInt(payload && payload.slot, 10) || 1);
    const itemId = String((payload && payload.id) || '').trim() || ('AR-' + Date.now());
    const title = String((payload && payload.title) || '').trim();
    let imageUrl = String((payload && payload.imageUrl) || '').trim();
    let fileId = String((payload && payload.fileId) || '').trim();

    if (payload && payload.dataUrl) {
      const m = String(payload.dataUrl).match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      if (m) {
        const mime = m[1];
        const ext = (mime.split('/')[1] || 'png').replace(/[^a-z0-9]/gi, '');
        const bytes = Utilities.base64Decode(m[2]);
        const blob = Utilities.newBlob(bytes, mime, 'AR_Slot_' + slot + '_' + Date.now() + '.' + ext);
        const folder = getOrCreateFolder_(CONFIG.ASSET_FOLDER_NAME, 'ASSET_FOLDER_ID');
        const file = folder.createFile(blob);
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        fileId = file.getId();
        imageUrl = 'https://drive.google.com/thumbnail?id=' + fileId + '&sz=w1000';
      }
    }

    if (!imageUrl) {
      return { success: false, pesan: 'Pilih file gambar untuk diupload atau masukkan URL gambar terlebih dahulu.' };
    }

    const ss = getSS_();
    const sheet = getOrCreateSheet_(ss, CONFIG.SHEETS.PENGATURAN, ['Kunci', 'Nilai']);
    const cfg = getPengaturanMap_internal_(sheet);
    let list = [];
    try { list = JSON.parse(cfg.ARItemsJSON || '[]'); } catch (e) { list = []; }
    if (!Array.isArray(list)) list = [];

    let idx = list.findIndex(x => x.id && String(x.id) === itemId);
    if (idx < 0) idx = list.findIndex(x => Number(x.slot) === slot);

    const itemObj = {
      id: itemId,
      slot: slot,
      title: title,
      img: imageUrl,
      fileId: fileId,
      updatedAt: formatTimestamp_(new Date())
    };
    if (idx >= 0) list[idx] = itemObj;
    else list.push(itemObj);

    list.sort((a, b) => Number(a.slot) - Number(b.slot));
    upsertPengaturanKey_(sheet, 'ARItemsJSON', JSON.stringify(list));
    SpreadsheetApp.flush();

    return { success: true, pesan: 'Gambar Kotak AR #' + slot + ' berhasil disimpan.', items: list };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  } finally {
    lock.releaseLock();
  }
}

function deleteArSlotItem(token, slotOrId) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    requireAuth_(token, true);
    const targetStr = String(slotOrId || '').trim();
    const targetNum = parseInt(targetStr, 10);

    const ss = getSS_();
    const sheet = getOrCreateSheet_(ss, CONFIG.SHEETS.PENGATURAN, ['Kunci', 'Nilai']);
    const cfg = getPengaturanMap_internal_(sheet);
    let list = [];
    try { list = JSON.parse(cfg.ARItemsJSON || '[]'); } catch (e) { list = []; }
    if (!Array.isArray(list)) list = [];

    list = list.filter(x => {
      if (x.id && String(x.id) === targetStr) return false;
      if (!isNaN(targetNum) && Number(x.slot) === targetNum) return false;
      return true;
    });

    list.sort((a, b) => Number(a.slot) - Number(b.slot));
    list = list.map((item, idx) => Object.assign({}, item, { slot: idx + 1 }));

    upsertPengaturanKey_(sheet, 'ARItemsJSON', JSON.stringify(list));
    SpreadsheetApp.flush();

    return { success: true, pesan: 'Kotak AR berhasil dihapus.', items: list };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  } finally {
    lock.releaseLock();
  }
}

// ============================================================================
// 8. HELPER UTILITIES
// ============================================================================

function getMitraNameById_(ss, mitraId) {
  const sh = ss.getSheetByName(CONFIG.SHEETS.PROFIL_DESA);
  if (!sh) return CONFIG.DEFAULT_DESA_NAME;
  const f = getSheetObjects_(sh).find(m => normMitraId_(m.DesaID) === normMitraId_(mitraId));
  return f ? String(f.NamaDesa || CONFIG.DEFAULT_DESA_NAME) : CONFIG.DEFAULT_DESA_NAME;
}

function updateOrderByFilter_(ss, targetId, targetPhone, patch) {
  let ok = false;
  [
    { name: CONFIG.SHEETS.PESANAN, phoneCol: 'Telepon' },
    { name: CONFIG.SHEETS.PESANAN_WEB, phoneCol: 'HP' }
  ].forEach(cfg => {
    const sh = ss.getSheetByName(cfg.name);
    if (!sh || sh.getLastRow() < 2) return;
    const { map } = getHeaderMap_(sh);
    const rows = sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).getValues();
    for (let i = 0; i < rows.length; i++) {
      if (String(rows[i][map['OrderID']] || '').trim().toUpperCase() !== targetId) continue;
      if (targetPhone && normPhone_(rows[i][map[cfg.phoneCol]]) !== targetPhone) continue;
      updateObjectRow_(sh, i + 2, patch);
      ok = true;
      break;
    }
  });
  return ok;
}

function kurangiStokDariItems_(ss, items) {
  if (!Array.isArray(items) || !items.length) return;
  const sheet = ss.getSheetByName(CONFIG.SHEETS.PRODUK);
  if (!sheet || sheet.getLastRow() < 2) return;
  const { map } = getHeaderMap_(sheet);
  if (map['ID'] === undefined || map['Stok'] === undefined) return;

  const hasJson = map['VarianJSON'] !== undefined;
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
  items.forEach(it => {
    const qty = Math.max(0, parseNumber_(it.quantity || it.qty));
    for (let i = 0; i < rows.length; i++) {
      if (String(rows[i][map['ID']] || '').trim() !== String(it.id || '').trim()) continue;

      let opts = [];
      if (hasJson) {
        try { opts = sanitizeVariantOptions_(JSON.parse(String(rows[i][map['VarianJSON']] || '[]'))); } catch (e) { opts = []; }
      }

      if (opts.length) {
        // Kurangi stok ukuran yang dibeli (berlaku untuk semua rasa dengan berat itu)
        opts = normalizeWeightStocks_(opts, parseNumber_(rows[i][map['Stok']]));
        const rowObj = { VarianJSON: JSON.stringify(opts), Stok: rows[i][map['Stok']] };
        const target = findServerOption_(rowObj, it.variant, it.weight);
        opts = opts.map(o => o.weight === target.weight ? Object.assign({}, o, { stock: Math.max(0, o.stock - qty) }) : o);
        const total = totalStockFromOptions_(opts);
        const json = JSON.stringify(opts);
        sheet.getRange(i + 2, map['VarianJSON'] + 1).setValue(json);
        sheet.getRange(i + 2, map['Stok'] + 1).setValue(total);
        rows[i][map['VarianJSON']] = json; // agar item berikutnya dari produk yang sama ikut terhitung
        rows[i][map['Stok']] = total;
      } else {
        const next = Math.max(0, parseNumber_(rows[i][map['Stok']]) - qty);
        sheet.getRange(i + 2, map['Stok'] + 1).setValue(next);
        rows[i][map['Stok']] = next;
      }
      break;
    }
  });
}

function getOrCreateSheet_(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    if (headers && headers.length) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      formatHeaderRow_(sheet, headers.length);
    }
  }
  return sheet;
}

function ensureColumns_(sheet, requiredHeaders) {
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, requiredHeaders.length).setValues([requiredHeaders]);
    formatHeaderRow_(sheet, requiredHeaders.length);
    return getHeaderMap_(sheet);
  }
  const existing = sheet.getRange(1, 1, 1, Math.max(1, sheet.getLastColumn())).getValues()[0].map(h => String(h || '').trim());
  const missing = requiredHeaders.filter(h => existing.indexOf(h) === -1);
  if (missing.length) {
    sheet.getRange(1, existing.length + 1, 1, missing.length).setValues([missing]);
    formatHeaderRow_(sheet, existing.length + missing.length);
  }
  return getHeaderMap_(sheet);
}

function getHeaderMap_(sheet) {
  const headers = sheet.getRange(1, 1, 1, Math.max(1, sheet.getLastColumn())).getValues()[0].map(h => String(h || '').trim());
  const map = {};
  headers.forEach((h, i) => { if (h) map[h] = i; });
  return { headers: headers, map: map };
}

function getSheetObjects_(sheet) {
  if (!sheet || sheet.getLastRow() < 2) return [];
  const values = sheet.getRange(1, 1, sheet.getLastRow(), sheet.getLastColumn()).getValues();
  const headers = values[0].map(h => String(h || '').trim());
  const out = [];
  for (let i = 1; i < values.length; i++) {
    if (!values[i].some(c => String(c || '').trim() !== '')) continue;
    const obj = {};
    for (let c = 0; c < headers.length; c++) if (headers[c]) obj[headers[c]] = values[i][c];
    out.push(obj);
  }
  return out;
}

function appendObjectRow_(sheet, obj) {
  const { headers } = getHeaderMap_(sheet);
  sheet.appendRow(headers.map(h => (obj[h] !== undefined ? obj[h] : '')));
}

function updateObjectRow_(sheet, rowIndex, obj) {
  const { headers } = getHeaderMap_(sheet);
  const current = sheet.getRange(rowIndex, 1, 1, headers.length).getValues()[0];
  sheet.getRange(rowIndex, 1, 1, headers.length).setValues([headers.map((h, i) => (obj[h] !== undefined ? obj[h] : current[i]))]);
}

function formatHeaderRow_(sheet, colCount) {
  const range = sheet.getRange(1, 1, 1, colCount);
  range.setFontWeight('bold').setBackground('#1e4d2b').setFontColor('#ffffff');
  sheet.setFrozenRows(1);
}

function getPengaturanMap_internal_(sheet) {
  const map = {};
  if (!sheet || sheet.getLastRow() < 2) return map;
  sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).getValues().forEach(r => {
    const k = String(r[0] || '').trim();
    if (k) map[k] = r[1];
  });
  return map;
}

function normMitraId_(val) {
  return String(val || '').trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
}

function escHtml_(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function normPhone_(val) {
  return String(val || '').replace(/\D/g, '').replace(/^62/, '0');
}

function slugify_(text) {
  return String(text || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function parseNumber_(val) {
  if (typeof val === 'number' && !isNaN(val)) return val;
  const cleaned = String(val || '').replace(/[^0-9,-]/g, '').replace(/,/g, '.');
  const parsed = Number(cleaned);
  return isNaN(parsed) ? 0 : parsed;
}

function generateSalt_() {
  return Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 16);
}

function sha256Hex_(input) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(input), Utilities.Charset.UTF_8)
    .map(b => ('0' + ((b < 0 ? b + 256 : b).toString(16))).slice(-2)).join('');
}

function hashPassword_(plain, salt) {
  return sha256Hex_(String(salt) + ':' + String(plain));
}

function verifyPassword_(plain, storedHash, storedSalt, legacyPlain) {
  if (legacyPlain && String(plain) === String(legacyPlain)) return true;
  if (!storedHash) return false;
  const h = String(storedHash).toLowerCase();
  return [
    sha256Hex_(storedSalt + ':' + plain),
    sha256Hex_(plain + ':' + storedSalt),
    sha256Hex_(storedSalt + plain),
    sha256Hex_(plain + storedSalt),
    sha256Hex_(plain)
  ].indexOf(h) !== -1;
}

function generateId_(prefix) {
  return String(prefix || 'ID') + '-' + Date.now();
}

function formatTimestamp_(date) {
  return Utilities.formatDate(date || new Date(), CONFIG.TIMEZONE, 'dd/MM/yyyy HH:mm:ss');
}

function formatDateDisplay_(val) {
  if (val instanceof Date) return formatTimestamp_(val);
  return String(val || '');
}

function extractYearMonth_(val) {
  if (val instanceof Date) return Utilities.formatDate(val, CONFIG.TIMEZONE, 'yyyy-MM');
  const s = String(val || '').trim();
  let m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  if (m) return m[3] + '-' + m[2];
  m = s.match(/^(\d{4})-(\d{2})/);
  if (m) return m[1] + '-' + m[2];
  return '';
}


// ============================================================================
// TAMBAHAN: SIMPAN PENGATURAN MENU HUB (KHUSUS SUPER ADMIN)
// Tempel blok ini di PALING BAWAH Kode.gs (setelah kode yang sudah ada).
// Data disimpan di sheet "Pengaturan" dengan Kunci: HubMenuEditJSON
// ============================================================================
function saveHubMenuSettings(token, data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    requireAuth_(token, true);
    const PAGES = ['page-hub-home', 'page-materi', 'page-mitra-list', 'page-kolaborasi', 'page-track-order', 'page-ar'];
    const obj = (data && typeof data === 'object') ? data : {};
    const str = (v, max) => String(v == null ? '' : v).trim().slice(0, max);
    const clean = { labels: {}, hidden: [], texts: {}, links: {}, photos: {} };

    const labels = obj.labels || {};
    Object.keys(labels).forEach(k => {
      const v = str(labels[k], 40);
      if (PAGES.indexOf(k) !== -1 && v) clean.labels[k] = v;
    });
    (Array.isArray(obj.hidden) ? obj.hidden : []).forEach(k => {
      if (PAGES.indexOf(k) !== -1 && clean.hidden.indexOf(k) === -1) clean.hidden.push(k);
    });
    if (clean.hidden.length >= PAGES.length) return { success: false, pesan: 'Minimal satu menu harus ditampilkan.' };

    const texts = obj.texts || {};
    Object.keys(texts).forEach(k => {
      const v = str(texts[k], 5000);
      if (/^[a-z][a-z0-9-]{1,60}$/.test(k) && v) clean.texts[k] = v;
    });
    const links = obj.links || {};
    Object.keys(links).forEach(k => {
      const v = str(links[k], 1000);
      if (/^[a-z][a-z0-9-]{1,60}$/.test(k) && /^(https?:\/\/|mailto:)/i.test(v)) clean.links[k] = v;
    });
    const photos = obj.photos || {};
    Object.keys(photos).forEach(k => {
      const v = str(photos[k], 1000);
      if (/^team[0-9]{1,2}$/.test(k) && /^https:\/\//i.test(v)) clean.photos[k] = v;
    });

    const value = JSON.stringify(clean);
    const sheet = getOrCreateSheet_(getSS_(), CONFIG.SHEETS.PENGATURAN, ['Kunci', 'Nilai']);
    upsertPengaturanKey_(sheet, 'HubMenuEditJSON', value);
    SpreadsheetApp.flush();
    return { success: true, pesan: 'Pengaturan menu hub berhasil disimpan.', value: value };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  } finally {
    lock.releaseLock();
  }
}

// ============================================================================
// TAMBAHAN: UPLOAD FOTO TIM FINDIMAR (KHUSUS SUPER ADMIN)
// Foto disimpan di folder Drive "Findimar Hub Assets" (sama seperti gambar AR).
// ============================================================================
function uploadHubTeamPhoto(token, payload) {
  try {
    requireAuth_(token, true);
    const slot = Math.max(1, Math.min(99, parseInt(payload && payload.slot, 10) || 1));
    const m = String((payload && payload.dataUrl) || '').match(/^data:(image\/(?:png|jpe?g|webp|gif));base64,(.+)$/);
    if (!m) return { success: false, pesan: 'File harus berupa gambar (JPG/PNG/WEBP).' };
    if (m[2].length > 4000000) return { success: false, pesan: 'Ukuran gambar terlalu besar.' };
    const ext = m[1].split('/')[1].replace('jpeg', 'jpg');
    const blob = Utilities.newBlob(Utilities.base64Decode(m[2]), m[1], 'TIM_' + slot + '_' + Date.now() + '.' + ext);
    const folder = getOrCreateFolder_(CONFIG.ASSET_FOLDER_NAME, 'ASSET_FOLDER_ID');
    const file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return { success: true, url: 'https://drive.google.com/thumbnail?id=' + file.getId() + '&sz=w500' };
  } catch (err) {
    return { success: false, pesan: String(err.message || err) };
  }
}
