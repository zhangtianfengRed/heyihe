System.register("chunks:///_virtual/service.js", ["./cjs-loader.mjs", "./minimal2.js"], function (e, r) {
  var i, n;
  return {
    setters: [function (t) {
      i = t.default;
    }, function (t) {
      n = t.__cjsMetaURL;
    }],
    execute: function () {
      var o = e("__cjsMetaURL", r.meta.url);
      i.define(o, function (e, r, i, n, o) {
        i.exports = u;
        var s = r("../util/minimal");

        function u(t, e, r) {
          if ("function" != typeof t) throw TypeError("rpcImpl must be a function");
          s.EventEmitter.call(this), this.rpcImpl = t, this.requestDelimited = !!e, this.responseDelimited = !!r;
        }

        u.prototype = Object.create(s.EventEmitter.prototype, {
          constructor: {
            value: u,
            writable: !0,
            enumerable: !1,
            configurable: !0
          }
        }), u.prototype.rpcCall = function e(r, i, n, o, u) {
          if (!o) throw TypeError("request must be specified");
          var h = this;
          if (!u) return s.asPromise(e, h, r, i, n, o);
          if (h.rpcImpl) try {
            return h.rpcImpl(r, i[h.requestDelimited ? "encodeDelimited" : "encode"](o).finish(), function (e, i) {
              if (e) return h.emit("error", e, r), u(e);

              if (null !== i) {
                if (!t._(i, n)) try {
                  i = n[h.responseDelimited ? "decodeDelimited" : "decode"](i);
                } catch (t) {
                  return h.emit("error", t, r), u(t);
                }
                return h.emit("data", i, r), u(null, i);
              }

              h.end(!0);
            });
          } catch (t) {
            return h.emit("error", t, r), void setTimeout(function () {
              u(t);
            }, 0);
          } else setTimeout(function () {
            u(Error("already ended"));
          }, 0);
        }, u.prototype.end = function (t) {
          return this.rpcImpl && (t || this.rpcImpl(null, null, null), this.rpcImpl = null, this.emit("end").off()), this;
        }, i.exports;
      }, function () {
        return {
          "../util/minimal": n
        };
      });
    }
  };
});
