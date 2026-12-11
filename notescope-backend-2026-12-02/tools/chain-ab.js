"use strict";
// Chain timing: same bytes through the deployed /identify endpoint, then a
// repeat (cache path) and a two-image request.
const fs = require("fs");

const URL_ = process.env.NS_URL || "http://127.0.0.1:3210/identify";
const CLIENT = "qoder-chain-1211";

function dataUrl(p) {
  return "data:image/jpeg;base64," + fs.readFileSync(p).toString("base64");
}
const red = dataUrl("/root/ns-latency/red1928.jpg");
const two = dataUrl("/root/ns-latency/two1976.jpg");
const silver = dataUrl("/root/ns-latency/silver1935.jpg");

async function post(label, payload) {
  const t0 = Date.now();
  try {
    const res = await fetch(URL_, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.assign({ client_id: CLIENT, plan: "free" }, payload)),
    });
    const data = await res.json().catch(() => ({}));
    console.log(
      label + " ms=" + (Date.now() - t0) + " http=" + res.status +
      " cached=" + !!data.cached + " grade=" + data.grade + " year=" + data.series_year +
      " conf=" + data.confidence + (data.error ? " err=" + String(data.error).slice(0, 80) : "")
    );
  } catch (e) {
    console.log(label + " ms=" + (Date.now() - t0) + " FAIL " + String(e.message).slice(0, 100));
  }
}

(async () => {
  await post("1-single-red1928      ", { image: red });
  await post("2-single-red1928-again", { image: red });
  await post("3-double-front-back   ", { image: two, back: silver });
  await post("4-double-again        ", { image: two, back: silver });
})();
