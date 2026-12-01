System.register("chunks:///_virtual/minimal.js", ["./cjs-loader.mjs", "./index-minimal.js"], function (t, e) {
  var r, i;
  return {
    setters: [function (t) {
      r = t.default;
    }, function (t) {
      i = t.__cjsMetaURL;
    }],
    execute: function () {
      var n = t("__cjsMetaURL", e.meta.url);
      r.define(n, function (t, e, r, i, n) {
        r.exports = e("./src/index-minimal"), r.exports;
      }, function () {
        return {
          "./src/index-minimal": i
        };
      });
    }
  };
});
