System.register("chunks:///_virtual/writer_buffer.js", ["./cjs-loader.mjs", "./writer.js", "./minimal2.js"], function (t, e) {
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
        r.exports = h;
        var o = e("./writer");
        h.prototype = Object.create(o.prototype, {
          constructor: {
            value: h,
            writable: !0,
            enumerable: !1,
            configurable: !0
          }
        });
        var s,
            u = e("./util/minimal");

        function h() {
          o.call(this);
        }

        h._configure = function () {
          h.alloc = u.Buffer && u.Buffer.allocUnsafe, s = u.Buffer && u.Buffer.prototype.utf8Write ? function (t, e, r) {
            return e.utf8Write(t, r);
          } : function (t, e, r) {
            return e.write(t, r);
          };
        }, h.prototype.bytes = function (t) {
          u.isString(t) && (t = u.Buffer.from(t, "base64"));
          var e = t.length >>> 0;
          return this.uint32(e), e && (this._reserve(e), this.buf.set(t, this.pos), this.pos += e), this;
        }, h.prototype.string = function (t) {
          var e = t.length;
          if (!e) return this._reserve(1), this.buf[this.pos++] = 0, this;

          if (e < 128) {
            this._reserve(3 * e + 5);

            var r = this.pos,
                i = this.buf;
            return this._delim(r, e < 40 ? u.utf8.write(t, i, r + 1) : s(t, i, r + 1));
          }

          var n = u.Buffer.byteLength(t);
          return this.uint32(n), this._reserve(n), s(t, this.buf, this.pos), this.pos += n, this;
        }, h._configure(), r.exports;
      }, function () {
        return {
          "./writer": i,
          "./util/minimal": n
        };
      });
    }
  };
});
