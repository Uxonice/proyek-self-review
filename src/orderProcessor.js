const {
  TAX_RATE,
  VIP_DISCOUNT_RATE,
  BULK_DISCOUNT_RATE,
  COUPON_DISCOUNT_RATE,
  BULK_ORDER_THRESHOLD,
  FREE_SHIPPING_THRESHOLD,
  DEFAULT_SHIPPING_COST,
  VALID_COUPON_CODE,
} = require('./config');

/**
 * Menghitung subtotal pesanan dari item yang memiliki harga dan kuantitas valid.
 * @param {Array<{p: number, q: number}>} items - Daftar item belanja.
 * @returns {number} Nilai subtotal pesanan.
 */
function calculateSubtotal(items) {
  return items.reduce((sum, item) => {
    const isValidItem = item && item.p > 0 && item.q > 0;
    return isValidItem ? sum + item.p * item.q : sum;
  }, 0);
}

/**
 * Menghitung besaran diskon berdasarkan status VIP, ambang belanja, atau kupon.
 * @param {number} subtotal - Subtotal pesanan.
 * @param {string} couponCode - Kode kupon promo.
 * @param {boolean} isVip - Penanda apakah pelanggan berstatus VIP.
 * @returns {number} Nilai diskon yang diterapkan.
 */
function calculateDiscount(subtotal, couponCode, isVip) {
  if (isVip === true) {
    return subtotal * VIP_DISCOUNT_RATE;
  }
  if (subtotal >= BULK_ORDER_THRESHOLD) {
    return subtotal * BULK_DISCOUNT_RATE;
  }
  if (couponCode === VALID_COUPON_CODE) {
    return subtotal * COUPON_DISCOUNT_RATE;
  }
  return 0;
}

/**
 * Menentukan status pesanan berdasarkan total pembayaran dan verifikasi akun.
 * @param {number} grandTotal - Total akhir pesanan.
 * @param {{name?: string, verified?: boolean}|null} customer - Data pelanggan.
 * @returns {string} Status pesanan (CONFIRMED, REVIEW, atau PENDING).
 */
function determineOrderStatus(grandTotal, customer) {
  if (grandTotal <= 0) {
    return 'PENDING';
  }
  return customer && customer.verified === true ? 'CONFIRMED' : 'REVIEW';
}

/**
 * Memproses pesanan pelanggan termasuk diskon, biaya kirim, PPN 11%, dan status akhir.
 * @param {{name?: string, verified?: boolean}|null} customer - Data pelanggan.
 * @param {Array<{p: number, q: number}>} items - Daftar item pesanan.
 * @param {string} couponCode - Kode kupon opsional.
 * @param {boolean} isVip - Penanda keanggotaan VIP.
 * @returns {object} Ringkasan hasil pemrosesan pesanan.
 */
function processOrder(customer, items, couponCode, isVip) {
  if (!Array.isArray(items) || items.length === 0) {
    return { ok: false, msg: 'empty', total: 0 };
  }

  const subtotal = calculateSubtotal(items);
  const discount = calculateDiscount(subtotal, couponCode, isVip);
  const discountedAmount = subtotal - discount;
  const shippingCost = discountedAmount >= FREE_SHIPPING_THRESHOLD ? 0 : DEFAULT_SHIPPING_COST;
  const taxAmount = Math.round(discountedAmount * TAX_RATE);
  const grandTotal = Math.round(discountedAmount + taxAmount + shippingCost);

  return {
    ok: true,
    customer: customer && customer.name ? customer.name : 'Guest',
    subtotal,
    discount: Math.round(discount),
    tax: taxAmount,
    shipping: shippingCost,
    total: grandTotal,
    status: determineOrderStatus(grandTotal, customer),
  };
}

module.exports = {
  processOrder,
  calculateSubtotal,
  calculateDiscount,
  determineOrderStatus,
};
