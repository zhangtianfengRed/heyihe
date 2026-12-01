System.register("chunks:///_virtual/aspromise.js", ["./cjs-loader.mjs"], function (t, e) {
  var r;
  return {
    setters: [function (t) {
      r = t.default;
    }],
    execute: function () {
      var i = t("__cjsMetaURL", e.meta.url);
      r.define(i, function (t, e, r, i, n) {
        r.exports = function (t, e) {
          for (var r = Array(arguments.length - 1), i = 0, n = 2, o = !0; n < arguments.length;) r[i++] = arguments[n++];

          return new Promise(function (n, s) {
            r[i] = function (t) {
              if (o) {
                if (o = !1, t) s(t);else {
                  for (var e = Array(arguments.length - 1), r = 0; r < e.length;) e[r++] = arguments[r];

                  n.apply(null, e);
                }
              }
            };

            try {
              t.apply(e || null, r);
            } catch (t) {
              o && (o = !1, s(t));
            }
          });
        }, r.exports;
      }, {});
    }
  };
});
