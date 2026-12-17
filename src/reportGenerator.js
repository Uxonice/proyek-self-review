const {
  STORE_NAME,
  TAX_RATE,
  HIGH_VALUE_ORDER_THRESHOLD,
  GOLD_REVENUE_THRESHOLD,
  SILVER_REVENUE_THRESHOLD,
} = require('./config');

/**
 * Menentukan kategori tier pendapatan toko berdasarkan total omzet.
 * @param {number} totalRevenue - Total pendapatan penjualan.
 * @returns {string} Label tier (GOLD, SILVER, atau BRONZE).
 */
function classifyRevenueTier(totalRevenue) {
  if (totalRevenue >= GOLD_REVENUE_THRESHOLD) {
    return 'GOLD';
  }
  if (totalRevenue >= SILVER_REVENUE_THRESHOLD) {
    return 'SILVER';
  }
  return 'BRONZE';
}

/**
 * Menghasilkan ringkasan laporan penjualan termasuk omzet, pajak, rata-rata, dan tier.
 * @param {Array<{ok: boolean, subtotal: number, tax?: number, total: number, status: string}>} orders
 * @returns {object} Objek ringkasan penjualan terstruktur.
 */
function generateSalesSummary(orders) {
  if (!Array.isArray(orders) || orders.length === 0) {
    return {
      store: STORE_NAME,
      count: 0,
      revenue: 0,
      tax: 0,
      average: 0,
      confirmedCount: 0,
      highValueCount: 0,
      tier: 'NONE',
    };
  }

  const validOrders = orders.filter((order) => order && order.ok === true);
  const totalRevenue = validOrders.reduce((sum, order) => sum + order.total, 0);
  const totalTax = validOrders.reduce((sum, order) => {
    const orderTax =
      order.tax !== undefined && order.tax !== null
        ? order.tax
        : Math.round(order.subtotal * TAX_RATE);
    return sum + orderTax;
  }, 0);
  const confirmedCount = validOrders.filter((order) => order.status === 'CONFIRMED').length;
  const highValueCount = validOrders.filter(
    (order) => order.total >= HIGH_VALUE_ORDER_THRESHOLD,
  ).length;

  return {
    store: STORE_NAME,
    count: orders.length,
    revenue: totalRevenue,
    tax: totalTax,
    average: Math.round(totalRevenue / orders.length),
    confirmedCount,
    highValueCount,
    tier: classifyRevenueTier(totalRevenue),
  };
}

module.exports = { generateSalesSummary, classifyRevenueTier };
