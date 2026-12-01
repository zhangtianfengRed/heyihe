System.register("chunks:///_virtual/reader_buffer.js", ["./cjs-loader.mjs", "./reader.js", "./minimal2.js"], function (t, e) {
  var r, i, n;
  return {
    setters: [function (t) {
      r = t.default;
    }, function (t) {
      i = t.__cjsMetaURL;
    }, function (t) {
      n = t.__cjsMetaURL;
    }],
    execute: function () {
      var o = t("__cjsMetaURL", e.meta.url);
      r.define(o, function (t, e, r, i, n) {
        r.exports = u;
        var o = e("./reader");
        u.prototype = Object.create(o.prototype, {
          constructor: {
            value: u,
            writable: !0,
            enumerable: !1,
            configurable: !0
          }
        });
        var s = e("./util/minimal");

        function u(t) {
          o.call(this, t);
        }

        u._configure = function () {
          s.Buffer && (u.prototype._slice = s.Buffer.prototype.slice);
        }, u.prototype.raw = function (t, e) {
          return this._slice.call(this.buf, t, e);
        }, u.prototype.string = function () {
          var t = this.size(),
              e = this.pos,
              r = this.pos + t;
          if (r > this.len) throw RangeError("index out of range: " + this.pos + " + " + t + " > " + this.len);
          return this.pos = r, this.buf.utf8Slice ? this.buf.utf8Slice(e, r) : this.buf.toString("utf-8", e, r);
        }, u._configure(), r.exports;
      }, function () {
        return {
          "./reader": i,
          "./util/minimal": n
        };
      });
    }
  };
});
