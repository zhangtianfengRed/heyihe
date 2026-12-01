System.register("chunks:///_virtual/index-minimal.js", ["./cjs-loader.mjs", "./writer.js", "./writer_buffer.js", "./reader.js", "./reader_buffer.js", "./minimal2.js", "./rpc.js", "./roots.js"], function (t, e) {
  var r, i, n, o, s, u, h, f;
  return {
    setters: [function (t) {
      r = t.default;
    }, function (t) {
      i = t.__cjsMetaURL;
    }, function (t) {
      n = t.__cjsMetaURL;
    }, function (t) {
      o = t.__cjsMetaURL;
    }, function (t) {
      s = t.__cjsMetaURL;
    }, function (t) {
      u = t.__cjsMetaURL;
    }, function (t) {
      h = t.__cjsMetaURL;
    }, function (t) {
      f = t.__cjsMetaURL;
    }],
    execute: function () {
      var a = t("__cjsMetaURL", e.meta.url);
      r.define(a, function (t, e, r, i, n) {
        function o() {
          t.util.LongBits._configure(t.util.Long), t.Writer._configure(t.BufferWriter), t.Reader._configure(t.BufferReader);
        }

        t.build = "minimal", t.Writer = e("./writer"), t.BufferWriter = e("./writer_buffer"), t.Reader = e("./reader"), t.BufferReader = e("./reader_buffer"), t.util = e("./util/minimal"), t.rpc = e("./rpc"), t.roots = e("./roots"), t.configure = o, o(), r.exports, r.exports.build, r.exports.Writer, r.exports.BufferWriter, r.exports.Reader, r.exports.BufferReader, r.exports.util, r.exports.rpc, r.exports.roots, r.exports.configure;
      }, function () {
        return {
          "./writer": i,
          "./writer_buffer": n,
          "./reader": o,
          "./reader_buffer": s,
          "./util/minimal": u,
          "./rpc": h,
          "./roots": f
        };
      });
    }
  };
});
