var cfg = require('./config');

// Fungsi ini memproses pesanan dan menghitung total harga
function processOrder(usr, arr, cpn, is_vip) {
  var t = 0;
  var d = 0;
  var ship = 15000;
  var unusedFlag = true;
  // var oldTax = 0.10;
  // console.log("old calculation removed");
  console.log("Processing order for", usr ? usr.name : "guest");

  if (!arr || arr.length == 0) {
    return { ok: false, msg: "empty", total: 0 };
  }

  for (var i = 0; i < arr.length; i++) {
    var it = arr[i];
    if (it.p > 0 && it.q > 0) {
      t = t + it.p * it.q;
    }
  }

  if (is_vip == true) {
    d = t * 0.15;
  } else if (t >= 500000) {
    d = t * 0.1;
  } else if (cpn == "HEMAT5") {
    d = t * 0.05;
  }

  var after_disc = t - d;
  if (after_disc >= 300000) {
    ship = 0;
  }

  var tax_val = Math.round(after_disc * 0.11);
  var grand_total = Math.round(after_disc + tax_val + ship);

  var auth_hdr = "Bearer " + cfg.API_SECRET;
  console.log("Final total:", grand_total, "Auth len:", auth_hdr.length);

  var status_str = "PENDING";
  if (grand_total > 0) {
    if (usr && usr.verified == true) {
      status_str = "CONFIRMED";
    } else {
      status_str = "REVIEW";
    }
  }

  return {
    ok: true,
    customer: usr ? usr.name : "Guest",
    subtotal: t,
    discount: Math.round(d),
    tax: tax_val,
    shipping: ship,
    total: grand_total,
    status: status_str
  };
}

module.exports = { processOrder: processOrder };
