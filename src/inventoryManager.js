const { MAX_STOCK_LIMIT, LOW_STOCK_THRESHOLD } = require('./config');

/**
 * Menerapkan satu operasi perubahan stok terhadap entri inventaris yang ditemukan.
 * @param {{id: string, qty: number}} stockItem - Entri stok hasil kloning.
 * @param {number} delta - Perubahan jumlah stok (positif untuk masuk, negatif untuk keluar).
 * @returns {{updated: boolean, error: string|null}} Status pembaruan item.
 */
function applySingleStockDelta(stockItem, delta) {
  const nextQuantity = stockItem.qty + delta;
  if (nextQuantity < 0) {
    return { updated: false, error: `insufficient stock for ${stockItem.id}` };
  }

  stockItem.qty = Math.min(nextQuantity, MAX_STOCK_LIMIT);
  return { updated: true, error: null };
}

/**
 * Memperbarui stok barang secara batch tanpa memutasi objek inventaris asli,
 * mencatat daftar stok rendah, serta mengumpulkan pesan kesalahan validasi.
 * @param {Array<{id: string, qty: number}>} inventory - Daftar stok awal.
 * @param {Array<{id: string, delta: number}>} updates - Daftar perubahan stok.
 * @returns {object} Ringkasan hasil pembaruan stok batch.
 */
function updateStockBatch(inventory, updates) {
  if (!Array.isArray(inventory) || !Array.isArray(updates)) {
    return { updated: 0, lowStock: [], errors: ['invalid input'], totalSku: 0, hasErrors: true };
  }

  // Kloning inventaris ke Map O(1) agar input pemanggil tidak termutasi langsung
  const stockMap = new Map(inventory.map((item) => [item.id, { ...item }]));
  const errors = [];
  const lowStockSet = new Set();
  let updatedCount = 0;

  for (const update of updates) {
    const stockItem = stockMap.get(update.id);
    if (!stockItem) {
      errors.push(`not found: ${update.id}`);
      continue;
    }

    const result = applySingleStockDelta(stockItem, update.delta);
    if (result.updated) {
      updatedCount += 1;
    } else if (result.error) {
      errors.push(result.error);
    }

    if (stockItem.qty <= LOW_STOCK_THRESHOLD) {
      lowStockSet.add(stockItem.id);
    }
  }

  return {
    updated: updatedCount,
    lowStock: Array.from(lowStockSet),
    errors,
    totalSku: stockMap.size,
    hasErrors: errors.length > 0,
    inventory: Array.from(stockMap.values()),
  };
}

module.exports = { updateStockBatch, applySingleStockDelta };
