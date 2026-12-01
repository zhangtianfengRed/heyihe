System.register("chunks:///_virtual/float.js", ["./cjs-loader.mjs"], function (t, e) {
  var r;
  return {
    setters: [function (t) {
      r = t.default;
    }],
    execute: function () {
      var i = t("__cjsMetaURL", e.meta.url);
      r.define(i, function (t, e, r, i, n) {
        function o(t) {
          return "undefined" != typeof Float32Array ? function () {
            var e = new Float32Array([-0]),
                r = new Uint8Array(e.buffer),
                i = 128 === r[3];

            function n(t, i, n) {
              e[0] = t, i[n] = r[0], i[n + 1] = r[1], i[n + 2] = r[2], i[n + 3] = r[3];
            }

            function o(t, i, n) {
              e[0] = t, i[n] = r[3], i[n + 1] = r[2], i[n + 2] = r[1], i[n + 3] = r[0];
            }

            function s(t, i) {
              return r[0] = t[i], r[1] = t[i + 1], r[2] = t[i + 2], r[3] = t[i + 3], e[0];
            }

            function u(t, i) {
              return r[3] = t[i], r[2] = t[i + 1], r[1] = t[i + 2], r[0] = t[i + 3], e[0];
            }

            t.writeFloatLE = i ? n : o, t.writeFloatBE = i ? o : n, t.readFloatLE = i ? s : u, t.readFloatBE = i ? u : s;
          }() : function () {
            function e(t, e, r, i) {
              var n = e < 0 ? 1 : 0;
              if (n && (e = -e), 0 === e) t(1 / e > 0 ? 0 : 2147483648, r, i);else if (isNaN(e)) t(2143289344, r, i);else if (e > 34028234663852886e22) t((n << 31 | 2139095040) >>> 0, r, i);else if (e < 11754943508222875e-54) t((n << 31 | Math.round(e / 1401298464324817e-60)) >>> 0, r, i);else {
                var o = Math.floor(Math.log(e) / Math.LN2);
                t((n << 31 | o + 127 << 23 | 8388607 & Math.round(e * Math.pow(2, -o) * 8388608)) >>> 0, r, i);
              }
            }

            function r(t, e, r) {
              var i = t(e, r),
                  n = 2 * (i >> 31) + 1,
                  o = i >>> 23 & 255,
                  s = 8388607 & i;
              return 255 === o ? s ? NaN : 1 / 0 * n : 0 === o ? 1401298464324817e-60 * n * s : n * Math.pow(2, o - 150) * (s + 8388608);
            }

            t.writeFloatLE = e.bind(null, s), t.writeFloatBE = e.bind(null, u), t.readFloatLE = r.bind(null, h), t.readFloatBE = r.bind(null, f);
          }(), "undefined" != typeof Float64Array ? function () {
            var e = new Float64Array([-0]),
                r = new Uint8Array(e.buffer),
                i = 128 === r[7];

            function n(t, i, n) {
              e[0] = t, i[n] = r[0], i[n + 1] = r[1], i[n + 2] = r[2], i[n + 3] = r[3], i[n + 4] = r[4], i[n + 5] = r[5], i[n + 6] = r[6], i[n + 7] = r[7];
            }

            function o(t, i, n) {
              e[0] = t, i[n] = r[7], i[n + 1] = r[6], i[n + 2] = r[5], i[n + 3] = r[4], i[n + 4] = r[3], i[n + 5] = r[2], i[n + 6] = r[1], i[n + 7] = r[0];
            }

            function s(t, i) {
              return r[0] = t[i], r[1] = t[i + 1], r[2] = t[i + 2], r[3] = t[i + 3], r[4] = t[i + 4], r[5] = t[i + 5], r[6] = t[i + 6], r[7] = t[i + 7], e[0];
            }

            function u(t, i) {
              return r[7] = t[i], r[6] = t[i + 1], r[5] = t[i + 2], r[4] = t[i + 3], r[3] = t[i + 4], r[2] = t[i + 5], r[1] = t[i + 6], r[0] = t[i + 7], e[0];
            }

            t.writeDoubleLE = i ? n : o, t.writeDoubleBE = i ? o : n, t.readDoubleLE = i ? s : u, t.readDoubleBE = i ? u : s;
          }() : function () {
            function e(t, e, r, i, n, o) {
              var s,
                  u = i < 0 ? 1 : 0;
              if (u && (i = -i), 0 === i) t(0, n, o + e), t(1 / i > 0 ? 0 : 2147483648, n, o + r);else if (isNaN(i)) t(0, n, o + e), t(2146959360, n, o + r);else if (i > 17976931348623157e292) t(0, n, o + e), t((u << 31 | 2146435072) >>> 0, n, o + r);else if (i < 22250738585072014e-324) t((s = i / 5e-324) >>> 0, n, o + e), t((u << 31 | s / 4294967296) >>> 0, n, o + r);else {
                var h = Math.floor(Math.log(i) / Math.LN2);
                1024 === h && (h = 1023), t(4503599627370496 * (s = i * Math.pow(2, -h)) >>> 0, n, o + e), t((u << 31 | h + 1023 << 20 | 1048576 * s & 1048575) >>> 0, n, o + r);
              }
            }

            function r(t, e, r, i, n) {
              var o = t(i, n + e),
                  s = t(i, n + r),
                  u = 2 * (s >> 31) + 1,
                  h = s >>> 20 & 2047,
                  f = 4294967296 * (1048575 & s) + o;
              return 2047 === h ? f ? NaN : 1 / 0 * u : 0 === h ? 5e-324 * u * f : u * Math.pow(2, h - 1075) * (f + 4503599627370496);
            }

            t.writeDoubleLE = e.bind(null, s, 0, 4), t.writeDoubleBE = e.bind(null, u, 4, 0), t.readDoubleLE = r.bind(null, h, 0, 4), t.readDoubleBE = r.bind(null, f, 4, 0);
          }(), t;
        }

        function s(t, e, r) {
          e[r] = 255 & t, e[r + 1] = t >>> 8 & 255, e[r + 2] = t >>> 16 & 255, e[r + 3] = t >>> 24;
        }

        function u(t, e, r) {
          e[r] = t >>> 24, e[r + 1] = t >>> 16 & 255, e[r + 2] = t >>> 8 & 255, e[r + 3] = 255 & t;
        }

        function h(t, e) {
          return (t[e] | t[e + 1] << 8 | t[e + 2] << 16 | t[e + 3] << 24) >>> 0;
        }

        function f(t, e) {
          return (t[e] << 24 | t[e + 1] << 16 | t[e + 2] << 8 | t[e + 3]) >>> 0;
        }

        r.exports = o(o), r.exports, r.exports.writeFloatLE, r.exports.writeFloatBE, r.exports.readFloatLE, r.exports.readFloatBE, r.exports.writeDoubleLE, r.exports.writeDoubleBE, r.exports.readDoubleLE, r.exports.readDoubleBE;
      }, {});
    }
  };
});
