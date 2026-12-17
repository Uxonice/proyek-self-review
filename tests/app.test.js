const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { processOrder, updateStockBatch, generateSalesSummary } = require('../src');

describe('Proyek Self-Review - Core Business Logic Tests', () => {
  it('processOrder menghitung pesanan VIP dengan bebas ongkir dan PPN 11%', () => {
    const res = processOrder(
      { name: 'Ahmad', verified: true },
      [{ p: 200000, q: 2 }],
      '',
      true
    );
    assert.equal(res.ok, true);
    assert.equal(res.subtotal, 400000);
    assert.equal(res.discount, 60000);
    assert.equal(res.shipping, 0);
    assert.equal(res.tax, 37400);
    assert.equal(res.total, 377400);
    assert.equal(res.status, 'CONFIRMED');
  });

  it('processOrder mengembalikan ok=false untuk keranjang kosong', () => {
    const res = processOrder({ name: 'Budi', verified: false }, [], '', false);
    assert.equal(res.ok, false);
    assert.equal(res.total, 0);
  });

  it('updateStockBatch memperbarui stok, menandai stok rendah, dan menolak stok negatif', () => {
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
});
