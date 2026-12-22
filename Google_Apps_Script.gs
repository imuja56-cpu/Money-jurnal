/**
 * Money Journal v2 — Google Apps Script
 * PENTING: ganti ACCESS_TOKEN dengan token acak pribadi minimal 20 karakter.
 * Deploy sebagai Web App: Execute as Me; akses Anyone (dibutuhkan oleh aplikasi statis).
 * Jangan bagikan URL /exec atau token. Token di aplikasi web statis bukan autentikasi kuat.
 */
const ACCESS_TOKEN = 'GANTI_DENGAN_TOKEN_ACAK_MINIMAL_20_KARAKTER';

const SPECS = {
  transaksi: {sheet:'Transaksi', header:['ID','Tanggal','Jenis','Kategori','Jumlah','Keterangan'], row:x=>[x.id,x.date,x.type,x.category,x.amount,x.note||'']},
  tabungan: {sheet:'Tabungan', header:['ID','Tanggal','Aktivitas','Jumlah','Keterangan'], row:x=>[x.id,x.date,x.type,x.amount,x.note||'']},
  utang: {sheet:'Utang', header:['ID','Nama Utang','Jumlah Awal','Sudah Dibayar','Jatuh Tempo'], row:x=>[x.id,x.name,x.amount,x.paid,x.due||'']}
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (!ACCESS_TOKEN || ACCESS_TOKEN.indexOf('GANTI_') === 0 || data.secret !== ACCESS_TOKEN) {
      throw new Error('Token tidak valid.');
    }
    const spec = SPECS[data.kind];
    if (!spec) throw new Error('Jenis data tidak dikenal.');
    const record = data.record || {};
    if (!record.id) throw new Error('ID catatan wajib diisi.');
    lock.waitLock(20000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(spec.sheet) || ss.insertSheet(spec.sheet);
    ensureHeader_(sh, spec.header);
    const last = sh.getLastRow();
    const ids = last > 1 ? sh.getRange(2, 1, last - 1, 1).getValues().flat() : [];
    const idx = ids.findIndex(v => String(v) === String(record.id));

    if (data.action === 'delete') {
      if (idx >= 0) sh.deleteRow(idx + 2);
      return output_({ok:true, action:'delete', found:idx >= 0});
    }
    if (data.action !== 'upsert') throw new Error('Aksi tidak dikenal.');
    const row = spec.row(record);
    if (idx >= 0) sh.getRange(idx + 2, 1, 1, row.length).setValues([row]);
    else sh.appendRow(row);
    sh.setFrozenRows(1);
    return output_({ok:true, action:'upsert', updated:idx >= 0});
  } catch (err) {
    return output_({ok:false, error:String(err)});
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function ensureHeader_(sh, header) {
  if (sh.getLastRow() === 0) {
    sh.appendRow(header);
    sh.setFrozenRows(1);
  }
}

function output_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
