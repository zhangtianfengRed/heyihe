System.register("chunks:///_virtual/message.mjs_cjs=&original=.js", ["./message.js", "./cjs-loader.mjs"], function (e, t) {
  var n, r;
  return {
    setters: [function (t) {
      n = t.__cjsMetaURL;
      var r = {};
      r.__cjsMetaURL = t.__cjsMetaURL, r.default = t.default, e(r);
    }, function (e) {
      r = e.default;
    }],
    execute: function () {
      n || r.throwInvalidWrapper("./message.js", t.meta.url), r.require(n);
    }
  };
});
