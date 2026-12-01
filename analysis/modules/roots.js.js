System.register("chunks:///_virtual/roots.js", ["./cjs-loader.mjs"], function (t, e) {
  var r;
  return {
    setters: [function (t) {
      r = t.default;
    }],
    execute: function () {
      var i = t("__cjsMetaURL", e.meta.url);
      r.define(i, function (t, e, r, i, n) {
        r.exports = Object.create(null), r.exports;
      }, {});
    }
  };
});
