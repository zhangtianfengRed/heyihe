System.register("chunks:///_virtual/longbits.js", ["./cjs-loader.mjs"], function (e, r) {
  var i;
  return {
    setters: [function (t) {
      i = t.default;
    }],
    execute: function () {
      var n = e("__cjsMetaURL", r.meta.url);
      i.define(n, function (e, r, i, n, o) {
        function s(t, e) {
          this.lo = t >>> 0, this.hi = e >>> 0;
        }

        i.exports = s;
        var u,
            h = s.zero = new s(0, 0);
        h.toNumber = function () {
          return 0;
        }, h.zzEncode = h.zzDecode = function () {
          return this;
        }, h.length = function () {
          return 1;
        };
        var f = s.zeroHash = "\0\0\0\0\0\0\0\0";
        s.fromNumber = function (t) {
          if (0 === t) return h;
          var e = t < 0;
          e && (t = -t);
          var r = t >>> 0,
              i = (t - r) / 4294967296 >>> 0;
          return e && (i = ~i >>> 0, r = ~r >>> 0, ++r > 4294967295 && (r = 0, ++i > 4294967295 && (i = 0))), new s(r, i);
        }, s.from = function (e) {
          if ("number" == typeof e) return s.fromNumber(e);

          if ("string" == typeof e || t._(e, String)) {
            if (!u) return s.fromNumber(parseInt(e, 10));
            e = u.fromString(e);
          }

          return e.low || e.high ? new s(e.low >>> 0, e.high >>> 0) : h;
        }, s.prototype.toNumber = function (t) {
          if (!t && this.hi >>> 31) {
            var e = 1 + ~this.lo >>> 0,
                r = ~this.hi >>> 0;
            return e || (r = r + 1 >>> 0), -(e + 4294967296 * r);
          }

          return this.lo + 4294967296 * this.hi;
        }, s.prototype.toLong = function (t) {
          return u ? new u(0 | this.lo, 0 | this.hi, !!t) : {
            low: 0 | this.lo,
            high: 0 | this.hi,
            unsigned: !!t
          };
        };
        var a = String.prototype.charCodeAt;
        s.fromHash = function (t) {
          return t === f ? h : new s((a.call(t, 0) | a.call(t, 1) << 8 | a.call(t, 2) << 16 | a.call(t, 3) << 24) >>> 0, (a.call(t, 4) | a.call(t, 5) << 8 | a.call(t, 6) << 16 | a.call(t, 7) << 24) >>> 0);
        }, s.prototype.toHash = function () {
          return String.fromCharCode(255 & this.lo, this.lo >>> 8 & 255, this.lo >>> 16 & 255, this.lo >>> 24, 255 & this.hi, this.hi >>> 8 & 255, this.hi >>> 16 & 255, this.hi >>> 24);
        }, s.prototype.zzEncode = function () {
          var t = this.hi >> 31;
          return this.hi = ((this.hi << 1 | this.lo >>> 31) ^ t) >>> 0, this.lo = (this.lo << 1 ^ t) >>> 0, this;
        }, s.prototype.zzDecode = function () {
          var t = -(1 & this.lo);
          return this.lo = ((this.lo >>> 1 | this.hi << 31) ^ t) >>> 0, this.hi = (this.hi >>> 1 ^ t) >>> 0, this;
        }, s.prototype.length = function () {
          var t = this.lo,
              e = (this.lo >>> 28 | this.hi << 4) >>> 0,
              r = this.hi >>> 24;
          return 0 === r ? 0 === e ? t < 16384 ? t < 128 ? 1 : 2 : t < 2097152 ? 3 : 4 : e < 16384 ? e < 128 ? 5 : 6 : e < 2097152 ? 7 : 8 : r < 128 ? 9 : 10;
        }, s._configure = function (t) {
          u = t;
        }, i.exports;
      }, {});
    }
  };
});
