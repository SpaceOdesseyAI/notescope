#!/usr/bin/env node
/**
 * IAP flow gate — runs the real utils/plan.js and utils/iap.js against a stubbed
 * uni runtime and asserts the Apple order: getProvider → requestProduct →
 * requestPayment → receipt → finishTransaction, plus the restore path.
 *
 *   node tools/verify-iap-flow.mjs        # every scenario
 *   node tools/verify-iap-flow.mjs C      # one scenario
 *
 * plan.js caches the plan and iap.js caches the channel and Apple's product
 * list, so each scenario gets its own process; without that, scenario A's
 * product list answers every later question.
 *
 * The device branch lives inside // #ifdef APP-PLUS, which node reads as a
 * comment — the APP path is what executes here. This proves call order and
 * state only; only a real sandbox tap proves Apple accepts the product id.
 */
import { execFileSync } from "node:child_process";

const R = new URL("..", import.meta.url).pathname.replace(/\/$/, "");
const PRODUCTS = [
  { productid: "NoteScope.week.pro", title: "Weekly", price: 6.99 },
  { productid: "NoteScope.year.pro", title: "Yearly", price: 39.99 },
];

const store = new Map();
const calls = [];
let scenario = { hasChannel: true, products: PRODUCTS };

globalThis.uni = {
  getStorageSync: (k) => store.get(k) || "",
  setStorageSync: (k, v) => store.set(k, v),
  getProvider: (o) => {
    calls.push("getProvider");
    if (!scenario.hasChannel) {
      o.fail && o.fail({ errCode: "-3", message: "no channel" });
      return;
    }
    o.success({
      provider: ["appleiap"],
      providers: [
        {
          id: "appleiap",
          name: "苹果应用内支付",
          requestProduct: (ids, s, f) => {
            calls.push("requestProduct:" + ids.join(","));
            if (scenario.productFail) return f({ code: "1", message: "products request failed" });
            s(scenario.products);
          },
          restoreCompletedTransactions: (opts, s, f) => {
            calls.push("restoreCompletedTransactions:" + JSON.stringify(opts));
            s(scenario.transactions || []);
          },
          finishTransaction: (t, s, f) => {
            calls.push("finishTransaction:" + t.transactionIdentifier);
            s({});
          },
        },
      ],
    });
  },
  requestPayment: (o) => {
    calls.push("requestPayment:" + JSON.stringify(o.orderInfo));
    if (scenario.payFail) return o.fail({ errCode: "1", errMsg: "Payment_appleiap:订单的ID不存在" });
    o.success({
      transactionIdentifier: "TX-" + o.orderInfo.productid,
      transactionState: "1",
      transactionReceipt: "BASE64-RECEIPT-FOR-" + o.orderInfo.productid,
      payment: { productid: o.orderInfo.productid, username: o.orderInfo.username, quantity: "1" },
    });
  },
  request: (o) => {
    calls.push("identify:" + JSON.stringify({ plan: o.data.plan, receipt: String(o.data.receipt_data).slice(0, 24) }));
    o.success({
      statusCode: 200,
      data: {
        ok: true, country: "US", denomination: "20", seal_color: "blue", series_year: "2013",
        star_note: false, confidence: 0.99,
        usage: { plan: "trial", remaining: 9, total: 10 },
      },
    });
  },
};

let failed = 0;
let checks = 0;
function ok(name, cond, extra) {
  checks++;
  console.log((cond ? "ok   " : "FAIL ") + name + (extra ? "  · " + extra : ""));
  if (!cond) failed++;
}

const modules = {};
async function load(next) {
  scenario = Object.assign({ hasChannel: true, products: PRODUCTS }, next);
  store.clear();
  calls.length = 0;
  if (!modules.plan) {
    modules.plan = await import(R + "/utils/plan.js");
    modules.iap = await import(R + "/utils/iap.js");
    modules.identify = await import(R + "/utils/identify.js");
  }
  return modules;
}

const scenarios = {
  A: "purchase: documented order, Object orderInfo, receipt kept, order closed",
  B: "Apple serves other product ids → no trial, no payment sheet",
  C: "Apple serves an empty catalogue → the current device state",
  D: "StoreKit rejects the payment → error surfaced verbatim",
  E: "package without the appleiap channel → no silent trial",
  F: "restore: product id maps to tier, every order closed",
  G: "restore with nothing purchased",
  H: "restore of a product we no longer sell",
};

async function run(which) {
  const m = await load(which === "A" ? null : {});
  const { plan, iap } = m;

  if (which === "A") {
    const res = await plan.startTrial("weekly");
    ok("A1 trial activated", res.ok === true && res.preview === false, JSON.stringify(res));
    ok("A2 order = getProvider → requestProduct → requestPayment",
      calls.join("|").indexOf("getProvider|requestProduct:NoteScope.week.pro,NoteScope.year.pro|requestPayment:") === 0,
      calls.join(" | "));
    ok("A3 orderInfo is the documented Object, manualFinishTransaction true",
      calls.some((c) => c.indexOf('"manualFinishTransaction":true') > 0 && c.indexOf('"productid":"NoteScope.week.pro"') > 0));
    ok("A4 order closed", calls.indexOf("finishTransaction:TX-NoteScope.week.pro") >= 0);
    ok("A5 receipt stored for the backend", iap.getReceiptData() === "BASE64-RECEIPT-FOR-NoteScope.week.pro");
    ok("A6 plan state", plan.getPlan().status === "trial" && plan.getPlan().tier === "weekly");
    ok("A7 trial allowance reads 10/day", plan.trialLimit() === 10, "trialLimit=" + plan.trialLimit());
    ok("A8 free allowance still 3 total", plan.freeLimit() === 3, "freeLimit=" + plan.freeLimit());
    calls.length = 0;
    await m.identify.identifyPhoto({ frontDataUrl: "data:image/jpeg;base64,AA", planStatus: plan.getPlan().status });
    ok("A9 trial call carries the receipt", calls.some((c) => c.indexOf('"receipt":"BASE64-RECEIPT-FOR') > 0), calls.join(" | "));
    calls.length = 0;
    await m.identify.identifyPhoto({ frontDataUrl: "data:image/jpeg;base64,AA", planStatus: "free" });
    ok("A10 free call carries none", calls.some((c) => c.indexOf('"receipt":""') > 0), calls.join(" | "));
    return;
  }

  if (which === "B") {
    await load({ products: [{ productid: "something.else", title: "Other", price: 1 }] });
    const res = await plan.startTrial("weekly");
    ok("B1 trial NOT granted", res.ok === false && plan.getPlan().status === "free", JSON.stringify(res));
    ok("B2 names the missing product id", /NoteScope\.week\.pro is not among them/.test(res.error || ""), res.error);
    ok("B3 never reached requestPayment", !calls.some((c) => c.startsWith("requestPayment")));
    return;
  }

  if (which === "C") {
    await load({ products: [] });
    const res = await plan.startTrial("yearly");
    ok("C1 blocked, with the product count from Apple", res.ok === false && /Apple served 0 product\(s\)/.test(res.error), res.error);
    ok("C2 trial not granted", plan.getPlan().status === "free");
    return;
  }

  if (which === "D") {
    await load({ payFail: true });
    const res = await plan.startTrial("weekly");
    ok("D1 StoreKit error forwarded verbatim", res.ok === false && /订单的ID不存在/.test(res.error), res.error);
    ok("D2 trial not granted", plan.getPlan().status === "free");
    ok("D3 no receipt written", iap.getReceiptData() === "");
    return;
  }

  if (which === "E") {
    await load({ hasChannel: false });
    const res = await plan.startTrial("weekly");
    ok("E1 reported instead of handing out a free trial", res.ok === false && /no channel/.test(res.error), res.error);
    ok("E2 plan still free", plan.getPlan().status === "free");
    return;
  }

  if (which === "F") {
    await load({
      transactions: [
        { transactionIdentifier: "T1", transactionState: "1", transactionReceipt: "RCV-Y", payment: { productid: "NoteScope.year.pro" } },
        { transactionIdentifier: "T2", transactionState: "2", payment: { productid: "NoteScope.week.pro" } },
      ],
    });
    const r = await plan.restorePurchases();
    ok("F1 restored as paid/yearly", r.ok === true && r.status === "paid" && r.tier === "yearly", JSON.stringify(r));
    ok("F2 restore never calls requestPayment", !calls.some((c) => c.startsWith("requestPayment")));
    ok("F3 both transactions finished", calls.filter((c) => c.startsWith("finishTransaction")).length === 2, calls.join(" | "));
    ok("F4 receipt taken from the paid one", iap.getReceiptData() === "RCV-Y");
    ok("F5 not filtered by client_id, so a reinstall can still restore",
      calls.indexOf('restoreCompletedTransactions:{"manualFinishTransaction":true}') >= 0, calls.join(" | "));
    return;
  }

  if (which === "G") {
    await load({ transactions: [] });
    const r = await plan.restorePurchases();
    ok("G1 honest none", r.ok === false && r.none === true, JSON.stringify(r));
    ok("G2 plan untouched", plan.getPlan().status === "free");
    return;
  }

  if (which === "H") {
    await load({
      transactions: [
        { transactionIdentifier: "T9", transactionState: "1", transactionReceipt: "RCV-Z", payment: { productid: "legacy.one.time" } },
      ],
    });
    const r = await plan.restorePurchases();
    ok("H1 not granted, order still closed",
      r.ok === false && r.unknownProduct === true && calls.indexOf("finishTransaction:T9") >= 0, JSON.stringify(r));
    return;
  }

  throw new Error("unknown scenario " + which);
}

const wanted = process.argv[2];
if (wanted) {
  await run(wanted);
  console.log("    " + scenarios[wanted]);
  process.exit(failed ? 1 : 0);
}

let bad = 0;
for (const name of Object.keys(scenarios)) {
  console.log("—— " + name);
  try {
    execFileSync(process.execPath, [process.argv[1], name], { stdio: "inherit" });
  } catch (e) {
    bad++;
  }
}
console.log(
  bad
    ? "FAIL  " + bad + "/" + Object.keys(scenarios).length + " IAP scenarios broken — do not ship this build"
    : "OK    " + Object.keys(scenarios).length + "/" + Object.keys(scenarios).length + " IAP scenarios pass"
);
process.exit(bad ? 1 : 0);
