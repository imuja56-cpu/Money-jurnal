# Money Journal v2

Aplikasi pencatat keuangan pribadi berbasis web/PWA berbahasa Indonesia.

## Fitur
- Quick Entry satu kolom dengan pembacaan nominal, jenis, dan kategori yang ketat; hasil harus dikonfirmasi sebelum disimpan.
- Dashboard, riwayat transaksi, tabungan, utang, grafik, dan laporan.
- Edit dan hapus catatan.
- Ekspor CSV dengan periode 7 hari, 30 hari, 3 bulan, 1 tahun, atau rentang tanggal khusus; jenis ringkasan, transaksi, atau lengkap.
- Ekspor/impor JSON untuk cadangan dan pemulihan.
- Integrasi Google Sheets dengan ID-based upsert/delete dan antrean sinkronisasi lokal.

## Menjalankan
Buka `index.html` di browser atau host seluruh isi folder pada HTTPS agar PWA/service worker aktif. Untuk Google Sheets, ikuti `PANDUAN_GOOGLE_SPREADSHEET.txt`.

## Catatan
Data utama disimpan di localStorage browser. Buat cadangan JSON secara rutin. Quick Entry sengaja menolak input yang tidak jelas; kategori atau jenis yang tidak dikenali tidak akan ditebak. Sinkronisasi melalui mode no-cors tidak dapat membaca konfirmasi server, sehingga penerimaan data harus diperiksa di Google Sheets.
