System.register("chunks:///_virtual/rpc.js", ["./cjs-loader.mjs", "./service.js"], function (t, e) {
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
        t.Service = e("./rpc/service"), r.exports;
      }, function () {
        return {
          "./rpc/service": i
        };
      });
    }
  };
});
