/**
 * Minimal global `fetch` polyfill for Node < 18 (this host is CentOS 7 / glibc 2.17,
 * where the official Node 18 binary cannot run). Covers exactly what
 * server.js uses: method, headers, body (string), and res.ok/status/text()/json().
 *
 * On Node 18+ (where global fetch already exists) this file is a no-op, so the
 * service can stay launched with `node -r ./fetch-shim.js server.js` either way.
 */
const https = require("https");
const http = require("http");

if (typeof global.fetch !== "function") {
  global.fetch = function (input, init) {
    init = init || {};
    return new Promise(function (resolve, reject) {
      const target = String(input);
      const u = new URL(target);
      const lib = u.protocol === "http:" ? http : https;
      const opts = {
        method: init.method || "GET",
        hostname: u.hostname,
        port: u.port || (u.protocol === "http:" ? 80 : 443),
        path: u.pathname + (u.search || ""),
        headers: init.headers || {},
      };
      const req = lib.request(opts, function (res) {
        const chunks = [];
        res.on("data", function (c) { chunks.push(c); });
        res.on("end", function () {
          const body = Buffer.concat(chunks);
          const text = body.toString("utf8");
          resolve({
            ok: res.statusCode >= 200 && res.statusCode < 300,
            status: res.statusCode,
            statusText: res.statusMessage || "",
            headers: res.headers,
            text: function () { return Promise.resolve(text); },
            json: function () { return Promise.resolve(JSON.parse(text)); },
          });
        });
      });
      req.on("error", reject);
      if (init.body) req.write(init.body);
      req.end();
    });
  };
}
