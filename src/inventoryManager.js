// Manajemen stok barang (baseline sebelum refactoring)
function updateStockBatch(inv, upd) {
  var cnt = 0;
  var low_list = [];
  var err_list = [];
  console.log("Starting batch stock update...");

  if (!inv || !upd) {
    return { updated: 0, lowStock: [], errors: ["invalid input"] };
  }

  for (var i = 0; i < upd.length; i++) {
    var u = upd[i];
    var found = false;
    for (var j = 0; j < inv.length; j++) {
      if (inv[j].id == u.id) {
        found = true;
        var next_qty = inv[j].qty + u.delta;
        if (next_qty < 0) {
          err_list.push("insufficient stock for " + u.id);
        } else if (next_qty > 1000) {
          inv[j].qty = 1000;
          cnt++;
        } else {
          inv[j].qty = next_qty;
          cnt++;
        }

        if (inv[j].qty <= 5) {
          low_list.push(inv[j].id);
        }
      }
    }
    if (found == false) {
      err_list.push("not found: " + u.id);
    }
  }

  // for (var k = 0; k < inv.length; k++) { console.log(inv[k]); }
  console.log("Updated items:", cnt);

  var summary_obj = {
    updated: cnt,
    lowStock: low_list,
    errors: err_list,
    totalSku: inv.length
  };

  if (err_list.length > 0) {
    summary_obj.hasErrors = true;
  } else {
    summary_obj.hasErrors = false;
  }

  return summary_obj;
}

module.exports = { updateStockBatch: updateStockBatch };
