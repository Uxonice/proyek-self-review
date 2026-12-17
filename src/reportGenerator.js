var cfg = require('./config');

// Generator ringkasan laporan penjualan (baseline sebelum refactoring)
function generateSalesSummary(orders) {
  var total_rev = 0;
  var total_tax = 0;
  var confirmed_cnt = 0;
  var high_val_cnt = 0;
  console.log("Generating report for", cfg.store_name);

  if (!orders || orders.length == 0) {
    return {
      store: cfg.store_name,
      count: 0,
      revenue: 0,
      tax: 0,
      average: 0,
      confirmedCount: 0,
      highValueCount: 0,
      tier: "NONE"
    };
  }

  for (var i = 0; i < orders.length; i++) {
    var o = orders[i];
    if (o && o.ok == true) {
      total_rev = total_rev + o.total;
      total_tax = total_tax + (o.tax != null ? o.tax : Math.round(o.subtotal * 0.11));
      if (o.status == "CONFIRMED") {
        confirmed_cnt++;
      }
      if (o.total >= 1000000) {
        high_val_cnt++;
      }
    }
  }

  var avg_val = Math.round(total_rev / orders.length);
  var tier_label = "BRONZE";
  if (total_rev >= 5000000) {
    tier_label = "GOLD";
  } else if (total_rev >= 1000000) {
    tier_label = "SILVER";
  }

  // console.log("Debug average:", avg_val);
  console.log("Report done, total_rev =", total_rev);

  return {
    store: cfg.store_name,
    count: orders.length,
    revenue: total_rev,
    tax: total_tax,
    average: avg_val,
    confirmedCount: confirmed_cnt,
    highValueCount: high_val_cnt,
    tier: tier_label
  };
}

module.exports = { generateSalesSummary: generateSalesSummary };
