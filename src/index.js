const { processOrder } = require('./orderProcessor');
const { updateStockBatch } = require('./inventoryManager');
const { generateSalesSummary } = require('./reportGenerator');

module.exports = {
  processOrder,
  updateStockBatch,
  generateSalesSummary,
};
