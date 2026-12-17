const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { processOrder, updateStockBatch, generateSalesSummary } = require('../src');

describe('Proyek Self-Review - Core Business Logic Tests', () => {
  it('processOrder menghitung pesanan VIP dengan bebas ongkir dan PPN 11%', () => {
    const res = processOrder({ name: 'Ahmad', verified: true }, [{ p: 200000, q: 2 }], '', true);
    assert.equal(res.ok, true);
    assert.equal(res.subtotal, 400000);
    assert.equal(res.discount, 60000);
    assert.equal(res.shipping, 0);
    assert.equal(res.tax, 37400);
    assert.equal(res.total, 377400);
    assert.equal(res.status, 'CONFIRMED');
  });

  it('processOrder menerapkan kupon HEMAT5 dan biaya kirim standar untuk pesanan reguler', () => {
    const res = processOrder(
      { name: 'Siti', verified: false },
      [{ p: 100000, q: 1 }],
      'HEMAT5',
      false,
    );
    assert.equal(res.ok, true);
    assert.equal(res.discount, 5000);
    assert.equal(res.shipping, 15000);
    assert.equal(res.tax, 10450);
    assert.equal(res.total, 120450);
    assert.equal(res.status, 'REVIEW');
  });

  it('processOrder mengembalikan ok=false untuk keranjang kosong', () => {
    const res = processOrder({ name: 'Budi', verified: false }, [], '', false);
    assert.equal(res.ok, false);
    assert.equal(res.total, 0);
  });

  it('updateStockBatch memperbarui stok tanpa memutasi input asli dan menolak stok negatif', () => {
    const inventory = [
      { id: 'BK-01', qty: 10 },
      { id: 'BK-02', qty: 3 },
    ];
    const result = updateStockBatch(inventory, [
      { id: 'BK-01', delta: -6 },
      { id: 'BK-02', delta: -5 },
      { id: 'BK-99', delta: 2 },
    ]);
    assert.equal(result.updated, 1);
    assert.deepEqual(result.lowStock, ['BK-01', 'BK-02']);
    assert.equal(result.hasErrors, true);
    assert.equal(result.errors.length, 2);
    // Pastikan array inventaris asli tidak termutasi
    assert.equal(inventory[0].qty, 10);
  });

  it('updateStockBatch membatasi stok maksimum pada 1000 unit', () => {
    const result = updateStockBatch([{ id: 'BK-03', qty: 950 }], [{ id: 'BK-03', delta: 200 }]);
    assert.equal(result.updated, 1);
    assert.equal(result.inventory[0].qty, 1000);
    assert.equal(result.hasErrors, false);
  });

  it('generateSalesSummary menghitung agregat penjualan dan tier dengan benar', () => {
    const summary = generateSalesSummary([
      { ok: true, subtotal: 1000000, tax: 110000, total: 1110000, status: 'CONFIRMED' },
      { ok: true, subtotal: 200000, tax: 22000, total: 222000, status: 'REVIEW' },
    ]);
    assert.equal(summary.count, 2);
    assert.equal(summary.revenue, 1332000);
    assert.equal(summary.tax, 132000);
    assert.equal(summary.confirmedCount, 1);
    assert.equal(summary.highValueCount, 1);
    assert.equal(summary.tier, 'SILVER');
  });

  it('generateSalesSummary mengembalikan tier NONE untuk daftar pesanan kosong', () => {
    const summary = generateSalesSummary([]);
    assert.equal(summary.count, 0);
    assert.equal(summary.tier, 'NONE');
  });
});
