System.register("chunks:///_virtual/utf8.js", ["./cjs-loader.mjs"], function (t, e) {
  var r;
  return {
    setters: [function (t) {
      r = t.default;
    }],
    execute: function () {
      var i = t("__cjsMetaURL", e.meta.url);
      r.define(i, function (t, e, r, i, n) {
        var o,
            s = new TextDecoder("utf-8", {
          ignoreBOM: !0
        });

        try {
          o = new TextDecoder("utf-8", {
            fatal: !0,
            ignoreBOM: !0
          });
        } catch (t) {
          o = s;
        }

        function u(t, e, r, i) {
          var n = 0 === r && i === e.length ? e : e.subarray(r, i);
          return t.decode(n);
        }

        t.length = function (t) {
          for (var e = 0, r = 0, i = 0; i < t.length; ++i) (r = t.charCodeAt(i)) < 128 ? e += 1 : r < 2048 ? e += 2 : 55296 == (64512 & r) && 56320 == (64512 & t.charCodeAt(i + 1)) ? (++i, e += 4) : e += 3;

          return e;
        }, t.read = function (t, e, r) {
          if (r - e < 1) return "";
          if (r - e >= 64) return u(s, t, e, r);

          for (var i, n, o, h, f, a, l, c, p = "", g = e; g + 7 < r; g += 8) {
            if (128 & ((i = t[g]) | (n = t[g + 1]) | (o = t[g + 2]) | (h = t[g + 3]) | (f = t[g + 4]) | (a = t[g + 5]) | (l = t[g + 6]) | (c = t[g + 7]))) return p + u(s, t, g, r);
            p += String.fromCharCode(i, n, o, h, f, a, l, c);
          }

          for (; g < r; ++g) {
            if (128 & (i = t[g])) return p + u(s, t, g, r);
            p += String.fromCharCode(i);
          }

          return p;
        }, t.readStrict = function (t, e, r) {
          if (r - e < 1) return "";
          if (r - e >= 64) return u(o, t, e, r);

          for (var i, n, s, h, f, a, l, c, p = "", g = e; g + 7 < r; g += 8) {
            if (128 & ((i = t[g]) | (n = t[g + 1]) | (s = t[g + 2]) | (h = t[g + 3]) | (f = t[g + 4]) | (a = t[g + 5]) | (l = t[g + 6]) | (c = t[g + 7]))) return p + u(o, t, g, r);
            p += String.fromCharCode(i, n, s, h, f, a, l, c);
          }

          for (; g < r; ++g) {
            if (128 & (i = t[g])) return p + u(o, t, g, r);
            p += String.fromCharCode(i);
          }

          return p;
        }, t.write = function (t, e, r) {
          for (var i, n, o = r, s = 0; s < t.length; ++s) (i = t.charCodeAt(s)) < 128 ? e[r++] = i : (i < 2048 ? e[r++] = i >> 6 | 192 : (55296 == (64512 & i) && 56320 == (64512 & (n = t.charCodeAt(s + 1))) ? (i = 65536 + ((1023 & i) << 10) + (1023 & n), ++s, e[r++] = i >> 18 | 240, e[r++] = i >> 12 & 63 | 128) : e[r++] = i >> 12 | 224, e[r++] = i >> 6 & 63 | 128), e[r++] = 63 & i | 128);

          return r - o;
        }, r.exports;
      }, {});
    }
  };
});
