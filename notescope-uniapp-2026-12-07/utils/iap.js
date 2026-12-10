/**
 * Apple IAP channel (App platform only).
 *
 * DCloud's documented order is getProvider -> requestProduct -> requestPayment
 * -> verify receipt -> finishTransaction. `requestProduct` is not a nicety: in
 * the packaged runtime it forwards straight to the native `requestOrder:`
 * (an SKProductsRequest), which is what teaches StoreKit the product id.
 * Skipping it is the shape of `Payment_appleiap:订单的ID不存在` on device.
 */
import { IAP_PRODUCT_IDS } from "./config.js";

const PRODUCT_IDS = [IAP_PRODUCT_IDS.weekly, IAP_PRODUCT_IDS.yearly];
const RECEIPT_KEY = "notescope-iap-receipt";

/** transactionState values, per the IAP channel contract. */
export const IAP_STATE = {
  purchasing: "0",
  purchased: "1",
  failed: "2",
  restored: "3",
  deferred: "4",
};

let channel = null;
let catalogue = null;

function describeError(err) {
  if (!err) return "unknown IAP error";
  const code = err.errCode != null ? err.errCode : err.code;
  const message = err.errMsg || err.message || "";
  return (message || "IAP failed") + (code != null && code !== "" ? " [errCode " + code + "]" : "");
}

function getIapChannel() {
  if (channel) return Promise.resolve(channel);
  return new Promise(function (resolve, reject) {
    uni.getProvider({
      service: "payment",
      success: function (res) {
        const found = (res && res.providers ? res.providers : []).filter(function (p) {
          return p && p.id === "appleiap";
        })[0];
        if (!found) {
          reject("this package has no appleiap channel");
          return;
        }
        channel = found;
        resolve(found);
      },
      fail: function (err) {
        reject(describeError(err));
      },
    });
  });
}

/** Ask Apple which of our product ids it actually serves, and keep the list. */
function loadProducts(force) {
  if (catalogue && !force) return Promise.resolve(catalogue);
  return getIapChannel().then(function (ch) {
    return new Promise(function (resolve, reject) {
      ch.requestProduct(PRODUCT_IDS, function (res) {
        catalogue = Array.isArray(res) ? res : [];
        resolve(catalogue);
      }, function (err) {
        reject(describeError(err));
      });
    });
  });
}

/**
 * Buy / start a trial of one tier. Resolves { channel, transaction } only when
 * Apple both serves the product and reports a paid transaction; the caller owns
 * finishTransaction, so an order interrupted by a crash is still handed back by
 * restorePurchases().
 */
export function purchase(tier, username) {
  const productid = IAP_PRODUCT_IDS[tier];
  if (!productid) return Promise.reject("unknown plan tier: " + tier);
  return Promise.all([getIapChannel(), loadProducts()]).then(function (settled) {
    const ch = settled[0];
    const list = settled[1];
    const served = list.filter(function (p) {
      return p && p.productid === productid;
    }).length > 0;
    if (!served) {
      return Promise.reject(
        "Apple served " + list.length + " product(s) for this app" +
          (list.length ? ": " + list.map(function (p) { return p.productid; }).join(", ") : "") +
          " — " + productid + " is not among them"
      );
    }
    return new Promise(function (resolve, reject) {
      uni.requestPayment({
        provider: "appleiap",
        orderInfo: {
          productid: productid,
          username: username || "",
          quantity: 1,
          manualFinishTransaction: true,
        },
        success: function (transaction) {
          if (transaction && transaction.transactionState && transaction.transactionState !== IAP_STATE.purchased) {
            reject("transaction state " + transaction.transactionState);
            return;
          }
          resolve({ channel: ch, transaction: transaction });
        },
        fail: function (err) {
          reject(describeError(err));
        },
      });
    });
  });
}

/**
 * Apple's paid-but-unclosed transactions for this account.
 * Deliberately unfiltered by username: client_id is regenerated on reinstall,
 * and restoring after a reinstall is exactly what this call is for.
 */
export function restorePurchases() {
  return getIapChannel().then(function (ch) {
    return new Promise(function (resolve, reject) {
      ch.restoreCompletedTransactions({ manualFinishTransaction: true }, function (res) {
        resolve({ channel: ch, transactions: Array.isArray(res) ? res : [] });
      }, function (err) {
        reject(describeError(err));
      });
    });
  });
}

/**
 * Close one Apple order. A failed finishTransaction must not look like a failed
 * purchase — the entitlement is already paid for — so it reports, never rejects.
 */
export function finishTransaction(order) {
  if (!order || !order.channel || !order.transaction) return Promise.resolve(false);
  return new Promise(function (resolve) {
    order.channel.finishTransaction(order.transaction, function () {
      resolve(true);
    }, function (err) {
      console.log("[iap] finishTransaction failed: " + describeError(err));
      resolve(false);
    });
  });
}

export function tierForProductid(productid) {
  if (productid === IAP_PRODUCT_IDS.weekly) return "weekly";
  if (productid === IAP_PRODUCT_IDS.yearly) return "yearly";
  return null;
}

/**
 * Store the Apple receipt for the backend's verifyReceipt call.
 * Kept out of the X-Receipt-Data header on purpose: a receipt is tens of KB and
 * nginx's default large_client_header_buffers would reject it before the app
 * ever got an answer.
 */
export function saveReceipt(transaction) {
  const data = transaction && transaction.transactionReceipt;
  if (!data) return;
  try {
    uni.setStorageSync(RECEIPT_KEY, JSON.stringify({
      data: data,
      productid: (transaction.payment && transaction.payment.productid) || "",
      at: Date.now(),
    }));
  } catch (e) {
    console.log("[iap] receipt not stored: " + String(e && e.message ? e.message : e));
  }
}

export function getReceiptData() {
  try {
    const raw = uni.getStorageSync(RECEIPT_KEY);
    if (!raw) return "";
    const saved = JSON.parse(raw);
    return saved && typeof saved.data === "string" ? saved.data : "";
  } catch (e) {
    return "";
  }
}
