/**
 * Konfigurasi aplikasi dan konstanta aturan bisnis terpusat (DRY).
 * Kredensial sensitif diambil dari environment variable, bukan hardcoded.
 */
const STORE_NAME = process.env.STORE_NAME || 'Toko Buku Polije';
const TAX_RATE = 0.11;
const VIP_DISCOUNT_RATE = 0.15;
const BULK_DISCOUNT_RATE = 0.1;
const COUPON_DISCOUNT_RATE = 0.05;
const BULK_ORDER_THRESHOLD = 500000;
const FREE_SHIPPING_THRESHOLD = 300000;
const DEFAULT_SHIPPING_COST = 15000;
const VALID_COUPON_CODE = 'HEMAT5';

const MAX_STOCK_LIMIT = 1000;
const LOW_STOCK_THRESHOLD = 5;

const HIGH_VALUE_ORDER_THRESHOLD = 1000000;
const GOLD_REVENUE_THRESHOLD = 5000000;
const SILVER_REVENUE_THRESHOLD = 1000000;

/**
 * Mengambil kunci API pembayaran dari environment variable.
 * @returns {string} Kunci API pembayaran atau string kosong jika belum disetel.
 */
function getPaymentApiKey() {
  return process.env.PAYMENT_API_KEY || '';
}

module.exports = {
  STORE_NAME,
  TAX_RATE,
  VIP_DISCOUNT_RATE,
  BULK_DISCOUNT_RATE,
  COUPON_DISCOUNT_RATE,
  BULK_ORDER_THRESHOLD,
  FREE_SHIPPING_THRESHOLD,
  DEFAULT_SHIPPING_COST,
  VALID_COUPON_CODE,
  MAX_STOCK_LIMIT,
  LOW_STOCK_THRESHOLD,
  HIGH_VALUE_ORDER_THRESHOLD,
  GOLD_REVENUE_THRESHOLD,
  SILVER_REVENUE_THRESHOLD,
  getPaymentApiKey,
};
