System.register("chunks:///_virtual/pool.js", ["./cjs-loader.mjs"], function (t, e) {
  var r;
  return {
    setters: [function (t) {
      r = t.default;
    }],
    execute: function () {
      var i = t("__cjsMetaURL", e.meta.url);
      r.define(i, function (t, e, r, i, n) {
        r.exports = function (t, e, r) {
          var i = r || 8192,
              n = i >>> 1,
              o = null,
              s = i;
          return function (r) {
            if (r < 1 || r > n) return t(r);
            s + r > i && (o = t(i), s = 0);
            var u = e.call(o, s, s += r);
            return 7 & s && (s = 1 + (7 | s)), u;
          };
        }, r.exports;
      }, {});
    }
  };
});
