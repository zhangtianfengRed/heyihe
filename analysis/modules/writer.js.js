System.register("chunks:///_virtual/writer.js", ["./cjs-loader.mjs", "./minimal2.js"], function (t, e) {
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
        r.exports = a;
        var o,
            s = e("./util/minimal"),
            u = s.LongBits,
            h = s.base64,
            f = s.utf8;

        function a() {
          this.pos = 0, this.buf = this.constructor.alloc(a.initialBufferSize), this.view = null, this.states = null;
        }

        a.initialBufferSize = 128, Object.defineProperty(a.prototype, "len", {
          configurable: !0,
          enumerable: !0,
          get: function () {
            return this.pos;
          }
        });

        var l = function () {
          return s.Buffer ? function () {
            return (a.create = function () {
              return new o();
            })();
          } : function () {
            return new a();
          };
        };

        function c(t) {
          return t < 128 ? 1 : t < 16384 ? 2 : t < 2097152 ? 3 : t < 268435456 ? 4 : 5;
        }

        function p(t, e, r) {
          for (; t > 127;) e[r++] = 127 & t | 128, t >>>= 7;

          return e[r] = t, r + 1;
        }

        function g(t, e, r) {
          for (var i = t.lo, n = t.hi; n;) e[r++] = 127 & i | 128, i = (i >>> 7 | n << 25) >>> 0, n >>>= 7;

          for (; i > 127;) e[r++] = 127 & i | 128, i >>>= 7;

          return e[r] = i, r + 1;
        }

        function d(t, e, r) {
          e[r] = 255 & t, e[r + 1] = t >>> 8 & 255, e[r + 2] = t >>> 16 & 255, e[r + 3] = t >>> 24;
        }

        function v(t, e, r) {
          var i = t.view;
          if (i || e < r) return i;
          var n = t.buf;
          return t.view = new DataView(n.buffer, n.byteOffset, n.byteLength);
        }

        a.create = l(), a.alloc = function (t) {
          return new Uint8Array(t);
        }, a.alloc = s.pool(a.alloc, Uint8Array.prototype.subarray), a.prototype._reserve = function (t) {
          var e = this.pos + t;

          if (e > this.buf.length) {
            var r = this.buf.length << 1;
            r < e && (r = e);
            var i = this.constructor.alloc(r);
            i.set(this.buf.subarray(0, this.pos), 0), this.buf = i, this.view = null;
          }
        }, a.prototype.uint32 = function (t) {
          t >>>= 0, this._reserve(5);
          var e = this.pos;
          return this.pos = p(t, this.buf, e), this;
        }, a.prototype.int32 = function (t) {
          return (t |= 0) < 0 ? (this._reserve(10), g(u.fromNumber(t), this.buf, this.pos), this.pos += 10, this) : this.uint32(t);
        }, a.prototype.sint32 = function (t) {
          return this.uint32((t << 1 ^ t >> 31) >>> 0);
        }, a.prototype.uint64 = function (t) {
          var e = u.from(t);

          this._reserve(10);

          var r = this.pos;
          return this.pos = g(e, this.buf, r), this;
        }, a.prototype.int64 = a.prototype.uint64, a.prototype.sint64 = function (t) {
          var e = u.from(t).zzEncode();

          this._reserve(10);

          var r = this.pos;
          return this.pos = g(e, this.buf, r), this;
        }, a.prototype.bool = function (t) {
          return this._reserve(1), this.buf[this.pos++] = t ? 1 : 0, this;
        }, a.prototype.fixed32 = function (t) {
          return this._reserve(4), d(t >>> 0, this.buf, this.pos), this.pos += 4, this;
        }, a.prototype.sfixed32 = a.prototype.fixed32, a.prototype.fixed64 = function (t) {
          var e = u.from(t);
          return this._reserve(8), d(e.lo, this.buf, this.pos), d(e.hi, this.buf, this.pos + 4), this.pos += 8, this;
        }, a.prototype.sfixed64 = a.prototype.fixed64, a.prototype.float = function (t) {
          return this._reserve(4), s.float.writeFloatLE(t, this.buf, this.pos), this.pos += 4, this;
        }, a.prototype.double = function (t) {
          return this._reserve(8), s.float.writeDoubleLE(t, this.buf, this.pos), this.pos += 8, this;
        }, a.prototype.bytes = function (t) {
          var e = t.length >>> 0;
          if (!e) return this._reserve(1), this.buf[this.pos++] = 0, this;

          if (s.isString(t)) {
            var r = a.alloc(e = h.length(t));
            h.decode(t, r, 0), t = r;
          }

          return this.uint32(e), this._reserve(e), this.buf.set(t, this.pos), this.pos += e, this;
        }, a.prototype.raw = function (t) {
          var e = t.length >>> 0;
          return e && (this._reserve(e), this.buf.set(t, this.pos), this.pos += e), this;
        }, a.prototype._delim = function (t, e) {
          var r = c(e);
          return r > 1 && this.buf.copyWithin(t + r, t + 1, t + 1 + e), p(e, this.buf, t), this.pos = t + r + e, this;
        }, a.prototype.string = function (t) {
          var e = t.length;
          if (!e) return this._reserve(1), this.buf[this.pos++] = 0, this;

          if (e < 128) {
            this._reserve(3 * e + 5);

            var r = this.pos;
            return this._delim(r, f.write(t, this.buf, r + 1));
          }

          var i = f.length(t);
          return this.uint32(i), this._reserve(i), i === t.length ? function (t, e, r) {
            for (var i = 0; i < t.length;) e[r++] = t.charCodeAt(i++);
          }(t, this.buf, this.pos) : f.write(t, this.buf, this.pos), this.pos += i, this;
        }, a.prototype.uint32s = function (t) {
          var e = t.length;

          this._reserve(5 * e + 5);

          for (var r = this.buf, i = this.pos, n = i + 1, o = 0; o < e; ++o) n = p(t[o] >>> 0, r, n);

          return this._delim(i, n - i - 1);
        }, a.prototype.int32s = function (t) {
          var e = t.length;

          this._reserve(10 * e + 5);

          for (var r, i = this.buf, n = this.pos, o = n + 1, s = 0; s < e; ++s) o = (r = 0 | t[s]) < 0 ? g(u.fromNumber(r), i, o) : p(r, i, o);

          return this._delim(n, o - n - 1);
        }, a.prototype.sint32s = function (t) {
          var e = t.length;

          this._reserve(5 * e + 5);

          for (var r = this.buf, i = this.pos, n = i + 1, o = 0; o < e; ++o) n = p((t[o] << 1 ^ t[o] >> 31) >>> 0, r, n);

          return this._delim(i, n - i - 1);
        }, a.prototype.uint64s = function (t) {
          var e = t.length;

          this._reserve(10 * e + 5);

          for (var r = this.buf, i = this.pos, n = i + 1, o = 0; o < e; ++o) n = g(u.from(t[o]), r, n);

          return this._delim(i, n - i - 1);
        }, a.prototype.int64s = a.prototype.uint64s, a.prototype.sint64s = function (t) {
          var e = t.length;

          this._reserve(10 * e + 5);

          for (var r = this.buf, i = this.pos, n = i + 1, o = 0; o < e; ++o) n = g(u.from(t[o]).zzEncode(), r, n);

          return this._delim(i, n - i - 1);
        }, a.prototype.bools = function (t) {
          var e = t.length;
          this.uint32(e), this._reserve(e);

          for (var r = this.buf, i = this.pos, n = 0; n < e; ++n) r[i++] = t[n] ? 1 : 0;

          return this.pos += e, this;
        }, a.prototype.fixed32s = function (t) {
          var e = t.length,
              r = 4 * e;
          this.uint32(r), this._reserve(r);
          var i,
              n = this.pos,
              o = v(this, e, 128);
          if (o) for (i = 0; i < e; ++i) o.setUint32(n, t[i] >>> 0, !0), n += 4;else {
            var s = this.buf;

            for (i = 0; i < e; ++i) d(t[i] >>> 0, s, n), n += 4;
          }
          return this.pos += r, this;
        }, a.prototype.sfixed32s = a.prototype.fixed32s, a.prototype.fixed64s = function (t) {
          var e = t.length,
              r = 8 * e;
          this.uint32(r), this._reserve(r);
          var i,
              n,
              o = this.pos,
              s = v(this, e, 128);
          if (s) for (i = 0; i < e; ++i) n = u.from(t[i]), s.setUint32(o, n.lo, !0), s.setUint32(o + 4, n.hi, !0), o += 8;else {
            var h = this.buf;

            for (i = 0; i < e; ++i) d((n = u.from(t[i])).lo, h, o), d(n.hi, h, o + 4), o += 8;
          }
          return this.pos += r, this;
        }, a.prototype.sfixed64s = a.prototype.fixed64s, a.prototype.floats = function (t) {
          var e = t.length,
              r = 4 * e;
          this.uint32(r), this._reserve(r);
          var i,
              n = this.pos,
              o = v(this, e, 16);
          if (o) for (i = 0; i < e; ++i) o.setFloat32(n, t[i], !0), n += 4;else {
            var u = this.buf;

            for (i = 0; i < e; ++i) s.float.writeFloatLE(t[i], u, n), n += 4;
          }
          return this.pos += r, this;
        }, a.prototype.doubles = function (t) {
          var e = t.length,
              r = 8 * e;
          this.uint32(r), this._reserve(r);
          var i,
              n = this.pos,
              o = v(this, e, 16);
          if (o) for (i = 0; i < e; ++i) o.setFloat64(n, t[i], !0), n += 8;else {
            var u = this.buf;

            for (i = 0; i < e; ++i) s.float.writeDoubleLE(t[i], u, n), n += 8;
          }
          return this.pos += r, this;
        }, a.prototype.fork = function () {
          return this._reserve(1), (this.states || (this.states = [])).push(this.pos), this.pos += 1, this;
        }, a.prototype.reset = function () {
          var t = this.states;
          return t && t.length ? this.pos = t.pop() : this.pos = 0, this;
        }, a.prototype.ldelim = function () {
          var t,
              e,
              r = this.states;

          if (r && r.length) {
            var i = r.pop();
            (e = c(t = this.pos - i - 1)) > 1 ? (this._reserve(e - 1), this.buf.copyWithin(i + e, i + 1, i + 1 + t), this.pos += e - 1, p(t, this.buf, i)) : this.buf[i] = t;
          } else e = c(t = this.pos), this._reserve(e), this.buf.copyWithin(e, 0, t), p(t, this.buf, 0), this.pos += e;

          return this;
        }, a.prototype.finish = function (t) {
          if (t) return this.buf.subarray(0, this.pos);
          var e = this.constructor.alloc(this.pos);
          return e.set(this.buf.subarray(0, this.pos), 0), e;
        }, a.prototype.finishInto = function (t, e) {
          return void 0 === e && (e = 0), t.set(this.buf.subarray(0, this.pos), e), t;
        }, a._configure = function (t) {
          o = t, a.create = l(), o._configure();
        }, r.exports;
      }, function () {
        return {
          "./util/minimal": i
        };
      });
    }
  };
});
