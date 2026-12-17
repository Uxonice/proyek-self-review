# Proyek Self-Review & Pair Review (Minggu 14)

Proyek Node.js (~256 LOC) untuk Latihan Pair Review dan Tugas 2 Self-Review & Refactoring mata kuliah **Standarisasi Coding** (Ahmad Naufal Yusriyan ? NIM `E41251601`, Golongan E).

## Modul Utama
- `src/config.js` ? Konfigurasi aplikasi dan kredensial.
- `src/orderProcessor.js` ? Pemrosesan pesanan (`processOrder`).
- `src/inventoryManager.js` ? Pembaruan stok batch (`updateStockBatch`).
- `src/reportGenerator.js` ? Agregasi laporan penjualan (`generateSalesSummary`).

## Perintah Verifikasi
```bash
npm ci
npm run lint
npm run format:check
npm test
```
