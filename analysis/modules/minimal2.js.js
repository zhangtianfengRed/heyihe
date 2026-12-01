System.register("chunks:///_virtual/minimal2.js", ["./cjs-loader.mjs", "./aspromise.js", "./base64.js", "./eventemitter.js", "./float.js", "./utf8.js", "./pool.js", "./longbits.js", "./index.js"], function (e, r) {
  var i, n, o, s, u, h, f, a, l;
  return {
    setters: [function (t) {
      i = t.default;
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
    }, function (t) {
      a = t.__cjsMetaURL;
    }, function (t) {
      l = t.__cjsMetaURL;
    }],
    execute: function () {
      var c = e("__cjsMetaURL", r.meta.url);
      i.define(c, function (e, r, i, n, o) {
        function s(t) {
          return "__proto__" === t || "prototype" === t || "constructor" === t;
        }

        function u(t) {
          var e = "boolean" == typeof arguments[arguments.length - 1],
              r = e ? arguments.length - 1 : arguments.length;
          e = e && arguments[arguments.length - 1];

          for (var i = 1; i < r; ++i) {
            var n = arguments[i];
            if (n) for (var o = Object.keys(n), u = 0; u < o.length; ++u) s(o[u]) || e && Object.prototype.hasOwnProperty.call(t, o[u]) && void 0 !== t[o[u]] || (t[o[u]] = n[o[u]]);
          }

          return t;
        }

        function h(e) {
          function r(e, i) {
            if (!t._(this, r)) return new r(e, i);
            Object.defineProperty(this, "message", {
              get: function () {
                return e;
              }
            }), Error.captureStackTrace ? Error.captureStackTrace(this, r) : Object.defineProperty(this, "stack", {
              value: Error().stack || ""
            }), i && u(this, i);
          }

          return r.prototype = Object.create(Error.prototype, {
            constructor: {
              value: r,
              writable: !0,
              enumerable: !1,
              configurable: !0
            },
            name: {
              get: function () {
                return e;
              },
              set: void 0,
              enumerable: !1,
              configurable: !0
            },
            toString: {
              value: function () {
                return this.name + ": " + this.message;
              },
              writable: !0,
              enumerable: !1,
              configurable: !0
            }
          }), r;
        }

        e.asPromise = r("./aspromise"), e.base64 = r("./base64"), e.EventEmitter = r("./eventemitter"), e.float = r("./float"), e.utf8 = r("./utf8"), e.pool = r("./pool"), e.LongBits = r("./longbits"), e.isUnsafeProperty = s, e.isNode = !!("undefined" != typeof global && global && global.process && global.process.versions && global.process.versions.node), e.global = e.isNode && global || "undefined" != typeof window && window || "undefined" != typeof self && self || "undefined" != typeof globalThis && globalThis || this, e.emptyArray = Object.freeze ? Object.freeze([]) : [], e.emptyObject = Object.freeze ? Object.freeze({}) : {}, e.isInteger = Number.isInteger || function (t) {
          return "number" == typeof t && isFinite(t) && Math.floor(t) === t;
        }, e.isString = function (e) {
          return "string" == typeof e || t._(e, String);
        }, e.isObject = function (t) {
          return t && "object" == typeof t;
        }, e.isset = e.isSet = function (t, e) {
          var r = t[e];
          return !(null == r || !Object.hasOwnProperty.call(t, e)) && ("object" != typeof r || (Array.isArray(r) ? r.length : Object.keys(r).length) > 0);
        }, e.Buffer = function () {
          try {
            var t = e.global.Buffer;
            return t.prototype.utf8Write || e.isNode ? t : null;
          } catch (t) {
            return null;
          }
        }(), e.newBuffer = function (t) {
          var r = e.Buffer;
          return "number" == typeof t ? r ? r.allocUnsafe(t) : new Uint8Array(t) : r ? r.from(t) : new Uint8Array(t);
        }, e.rawField = function (t, r, i) {
          var n = [],
              o = t << 3 | r;

          for (o >>>= 0; o > 127;) n.push(127 & o | 128), o >>>= 7;

          n.push(o);

          for (var s = 0; s < i.length; ++s) n.push(i[s]);

          return e.newBuffer(n);
        }, e.Array = Uint8Array, e.Long = e.global.dcodeIO && e.global.dcodeIO.Long || e.global.Long || function () {
          try {
            var t = r("long");
            return t && t.isLong ? t : null;
          } catch (t) {
            return null;
          }
        }(), e.key2Re = /^(?:true|false|0|1)$/, e.key32Re = /^-?(?:0|[1-9][0-9]*)$/, e.key64Re = /^(?:[\x00-\xff]{8}|-?(?:0|[1-9][0-9]*))$/, e.longToHash = function (t) {
          return t ? e.LongBits.from(t).toHash() : e.LongBits.zeroHash;
        }, e.longFromHash = function (t, r) {
          var i = e.LongBits.fromHash(t);
          return e.Long ? e.Long.fromBits(i.lo, i.hi, r) : i.toNumber(!!r);
        }, e.longFromKey = function (t, r) {
          return e.key64Re.test(t) && !e.key32Re.test(t) ? e.longFromHash(t, r) : t;
        }, e.boolFromKey = function (t) {
          return "true" === t || "1" === t;
        }, e.merge = u, e.nestingLimit = 32, e.recursionLimit = 100, e.makeProp = function (t, e, r) {
          Object.prototype.hasOwnProperty.call(t, e) || Object.defineProperty(t, e, {
            enumerable: void 0 === r || r,
            configurable: !0,
            writable: !0
          });
        }, e.lcFirst = function (t) {
          return t.charAt(0).toLowerCase() + t.substring(1);
        }, e.newError = h, e.ProtocolError = h("ProtocolError"), e.oneOfGetter = function (t) {
          for (var e = {}, r = 0; r < t.length; ++r) e[t[r]] = 1;

          return function () {
            for (var t = Object.keys(this), r = t.length - 1; r > -1; --r) if (1 === e[t[r]] && void 0 !== this[t[r]] && null !== this[t[r]]) return t[r];
          };
        }, e.oneOfSetter = function (t) {
          return function (e) {
            for (var r = 0; r < t.length; ++r) t[r] !== e && delete this[t[r]];
          };
        }, e.toJSONOptions = {
          longs: String,
          enums: String,
          bytes: String,
          json: !0
        }, i.exports;
      }, function () {
        return {
          "./aspromise": n,
          "./base64": o,
          "./eventemitter": s,
          "./float": u,
          "./utf8": h,
          "./pool": f,
          "./longbits": a,
          long: l
        };
      });
    }
  };
});
