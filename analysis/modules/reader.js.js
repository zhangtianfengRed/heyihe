System.register("chunks:///_virtual/reader.js", ["./cjs-loader.mjs", "./minimal2.js"], function (e, r) {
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
        i.exports = l;
        var s,
            u = r("./util/minimal"),
            h = u.LongBits,
            f = u.utf8;

        function a(t, e) {
          return RangeError("index out of range: " + t.pos + " + " + (e || 1) + " > " + t.len);
        }

        function l(t) {
          this.buf = t, this.pos = 0, this.len = t.length, this.view = null, this.discardUnknown = l.discardUnknown;
        }

        function c(e) {
          if (Array.isArray(e) && (e = new Uint8Array(e)), t._(e, Uint8Array)) return new l(e);
          throw Error("illegal buffer");
        }

        var p = function () {
          return u.Buffer ? function (t) {
            return (l.create = function (t) {
              return u.Buffer.isBuffer(t) ? new s(t) : c(t);
            })(t);
          } : c;
        };

        function g(t) {
          for (var e = 0, r = 0; r < 4 && !(t.pos >= t.len); ++r) {
            var i = t.buf[t.pos++];
            if (e = (e | (127 & i) << 7 * r) >>> 0, i < 128) return e;
          }

          throw a(t);
        }

        function d() {
          var t = new h(0, 0),
              e = 0;

          if (!(this.len - this.pos > 4)) {
            for (; e < 4 && !(this.pos >= this.len); ++e) if (t.lo = (t.lo | (127 & this.buf[this.pos]) << 7 * e) >>> 0, this.buf[this.pos++] < 128) return t;

            throw a(this);
          }

          for (; e < 4; ++e) if (t.lo = (t.lo | (127 & this.buf[this.pos]) << 7 * e) >>> 0, this.buf[this.pos++] < 128) return t;

          if (t.lo = (t.lo | (127 & this.buf[this.pos]) << 28) >>> 0, t.hi = (t.hi | (127 & this.buf[this.pos]) >> 4) >>> 0, this.buf[this.pos++] < 128) return t;

          if (e = 0, this.len - this.pos > 4) {
            for (; e < 5; ++e) if (t.hi = (t.hi | (127 & this.buf[this.pos]) << 7 * e + 3) >>> 0, this.buf[this.pos++] < 128) return t;
          } else for (; e < 5; ++e) {
            if (this.pos >= this.len) throw a(this);
            if (t.hi = (t.hi | (127 & this.buf[this.pos]) << 7 * e + 3) >>> 0, this.buf[this.pos++] < 128) return t;
          }

          throw Error("invalid varint encoding");
        }

        function v(t, e) {
          return (t[e - 4] | t[e - 3] << 8 | t[e - 2] << 16 | t[e - 1] << 24) >>> 0;
        }

        function b() {
          if (this.pos + 8 > this.len) throw a(this, 8);
          return new h(v(this.buf, this.pos += 4), v(this.buf, this.pos += 4));
        }

        function y(t, e, r) {
          var i = t.view;
          if (i || e < r) return i;
          var n = t.buf;
          return t.view = new DataView(n.buffer, n.byteOffset, n.byteLength);
        }

        l.create = p(), l.prototype.raw = function (t, e) {
          return this.buf.subarray(t, e);
        }, l.prototype.uint32 = function () {
          if (this.len - this.pos < 5) {
            if (this.pos >= this.len) throw a(this);
            if (this.buf[this.pos] >= 128) return g(this);
          }

          var t = this.buf,
              e = this.pos,
              r = (127 & t[e]) >>> 0;
          if (t[e++] < 128 || (r = (r | (127 & t[e]) << 7) >>> 0, t[e++] < 128) || (r = (r | (127 & t[e]) << 14) >>> 0, t[e++] < 128) || (r = (r | (127 & t[e]) << 21) >>> 0, t[e++] < 128) || (r = (r | (15 & t[e]) << 28) >>> 0, t[e++] < 128)) return this.pos = e, r;

          for (var i = 0; i < 5; ++i) {
            if (e >= this.len) throw this.pos = e, a(this);
            if (t[e++] < 128) return this.pos = e, r;
          }

          throw this.pos = e, Error("invalid varint encoding");
        }, l.prototype.tag = function () {
          if (this.len - this.pos < 5) {
            if (this.pos >= this.len) throw a(this);
            if (this.buf[this.pos] >= 128) return g(this);
          }

          var t = this.buf,
              e = this.pos,
              r = (127 & t[e]) >>> 0;
          if (t[e++] < 128 || (r = (r | (127 & t[e]) << 7) >>> 0, t[e++] < 128) || (r = (r | (127 & t[e]) << 14) >>> 0, t[e++] < 128) || (r = (r | (127 & t[e]) << 21) >>> 0, t[e++] < 128)) return this.pos = e, r;
          if (r = (r | (15 & t[e]) << 28) >>> 0, t[e] < 128 && 0 == (112 & t[e])) return this.pos = e + 1, r;
          throw this.pos = e + 1, Error("invalid tag encoding");
        }, l.prototype.size = function () {
          if (this.len - this.pos < 5) {
            if (this.pos >= this.len) throw a(this);
            if (this.buf[this.pos] >= 128) return g(this);
          }

          var t = this.buf,
              e = this.pos,
              r = (127 & t[e]) >>> 0;
          if (t[e++] < 128 || (r = (r | (127 & t[e]) << 7) >>> 0, t[e++] < 128) || (r = (r | (127 & t[e]) << 14) >>> 0, t[e++] < 128) || (r = (r | (127 & t[e]) << 21) >>> 0, t[e++] < 128)) return this.pos = e, r;
          if (this.pos = e + 1, t[e] > 7) throw Error("invalid length encoding");
          return (r | t[e] << 28) >>> 0;
        }, l.prototype.int32 = function () {
          return 0 | this.uint32();
        }, l.prototype.sint32 = function () {
          var t = this.uint32();
          return t >>> 1 ^ -(1 & t) | 0;
        }, l.prototype.bool = function () {
          for (var t, e = !1, r = 0; r < 10; ++r) {
            if (this.pos >= this.len) throw a(this);
            if (127 & (t = this.buf[this.pos++]) && (e = !0), t < 128) return e;
          }

          throw Error("invalid varint encoding");
        }, l.prototype.fixed32 = function () {
          if (this.pos + 4 > this.len) throw a(this, 4);
          return v(this.buf, this.pos += 4);
        }, l.prototype.sfixed32 = function () {
          if (this.pos + 4 > this.len) throw a(this, 4);
          return 0 | v(this.buf, this.pos += 4);
        }, l.prototype.float = function () {
          if (this.pos + 4 > this.len) throw a(this, 4);
          var t = u.float.readFloatLE(this.buf, this.pos);
          return this.pos += 4, t;
        }, l.prototype.double = function () {
          if (this.pos + 8 > this.len) throw a(this, 4);
          var t = u.float.readDoubleLE(this.buf, this.pos);
          return this.pos += 8, t;
        }, l.prototype.uint32s = function (t) {
          void 0 === t && (t = []);
          var e,
              r = this.size() + this.pos,
              i = this.len,
              n = this.buf,
              o = this.pos;
          if (r > i) throw a(this, r - this.pos);

          for (this.len = r; o < r;) (e = n[o++]) < 128 ? t.push(e) : (this.pos = o - 1, t.push(this.uint32()), o = this.pos);

          if (this.pos = o, o !== r) throw RangeError("index out of range");
          return this.len = i, t;
        }, l.prototype.int32s = function (t) {
          void 0 === t && (t = []);
          var e,
              r = this.size() + this.pos,
              i = this.len,
              n = this.buf,
              o = this.pos;
          if (r > i) throw a(this, r - this.pos);

          for (this.len = r; o < r;) (e = n[o++]) < 128 ? t.push(e) : (this.pos = o - 1, t.push(this.int32()), o = this.pos);

          if (this.pos = o, o !== r) throw RangeError("index out of range");
          return this.len = i, t;
        }, l.prototype.sint32s = function (t) {
          void 0 === t && (t = []);
          var e = this.size() + this.pos,
              r = this.len;
          if (e > r) throw a(this, e - this.pos);

          for (this.len = e; this.pos < e;) t.push(this.sint32());

          if (this.pos !== e) throw RangeError("index out of range");
          return this.len = r, t;
        }, l.prototype.bools = function (t) {
          void 0 === t && (t = []);
          var e,
              r = this.size() + this.pos,
              i = this.len,
              n = this.buf,
              o = this.pos;
          if (r > i) throw a(this, r - this.pos);

          for (this.len = r; o < r;) (e = n[o++]) < 128 ? t.push(0 !== e) : (this.pos = o - 1, t.push(this.bool()), o = this.pos);

          if (this.pos = o, o !== r) throw RangeError("index out of range");
          return this.len = i, t;
        }, l.prototype.fixed32s = function (t) {
          void 0 === t && (t = []);
          var e = this.size(),
              r = this.pos + e;
          if (r > this.len) throw a(this, e);
          var i = e >>> 2,
              n = t.length,
              o = this.pos;
          t.length = n + i;
          var s = y(this, i, 128);
          if (s) for (var u = 0; u < i; ++u, o += 4) t[n++] = s.getUint32(o, !0);else for (var h = this.buf, f = 0; f < i; ++f, o += 4) t[n++] = v(h, o + 4);
          if (this.pos = o, o !== r) throw a(this, 4);
          return t;
        }, l.prototype.sfixed32s = function (t) {
          void 0 === t && (t = []);
          var e = this.size(),
              r = this.pos + e;
          if (r > this.len) throw a(this, e);
          var i = e >>> 2,
              n = t.length,
              o = this.pos;
          t.length = n + i;
          var s = y(this, i, 128);
          if (s) for (var u = 0; u < i; ++u, o += 4) t[n++] = s.getInt32(o, !0);else for (var h = this.buf, f = 0; f < i; ++f, o += 4) t[n++] = 0 | v(h, o + 4);
          if (this.pos = o, o !== r) throw a(this, 4);
          return t;
        }, l.prototype.floats = function (t) {
          void 0 === t && (t = []);
          var e = this.size(),
              r = this.pos + e;
          if (r > this.len) throw a(this, e);
          var i = e >>> 2,
              n = t.length,
              o = this.pos;
          t.length = n + i;
          var s = y(this, i, 8);
          if (s) for (var h = 0; h < i; ++h, o += 4) t[n++] = s.getFloat32(o, !0);else for (var f = this.buf, l = 0; l < i; ++l, o += 4) t[n++] = u.float.readFloatLE(f, o);
          if (this.pos = o, o !== r) throw a(this, 4);
          return t;
        }, l.prototype.doubles = function (t) {
          void 0 === t && (t = []);
          var e = this.size(),
              r = this.pos + e;
          if (r > this.len) throw a(this, e);
          var i = e >>> 3,
              n = t.length,
              o = this.pos;
          t.length = n + i;
          var s = y(this, i, 8);
          if (s) for (var h = 0; h < i; ++h, o += 8) t[n++] = s.getFloat64(o, !0);else for (var f = this.buf, l = 0; l < i; ++l, o += 8) t[n++] = u.float.readDoubleLE(f, o);
          if (this.pos = o, o !== r) throw a(this, 8);
          return t;
        }, l.prototype.uint64s = function (t) {
          void 0 === t && (t = []);
          var e = this.size() + this.pos,
              r = this.len;
          if (e > r) throw a(this, e - this.pos);

          for (this.len = e; this.pos < e;) t.push(this.uint64());

          if (this.pos !== e) throw RangeError("index out of range");
          return this.len = r, t;
        }, l.prototype.int64s = function (t) {
          void 0 === t && (t = []);
          var e = this.size() + this.pos,
              r = this.len;
          if (e > r) throw a(this, e - this.pos);

          for (this.len = e; this.pos < e;) t.push(this.int64());

          if (this.pos !== e) throw RangeError("index out of range");
          return this.len = r, t;
        }, l.prototype.sint64s = function (t) {
          void 0 === t && (t = []);
          var e = this.size() + this.pos,
              r = this.len;
          if (e > r) throw a(this, e - this.pos);

          for (this.len = e; this.pos < e;) t.push(this.sint64());

          if (this.pos !== e) throw RangeError("index out of range");
          return this.len = r, t;
        }, l.prototype.fixed64s = function (t) {
          void 0 === t && (t = []);
          var e = this.size(),
              r = this.pos + e,
              i = t.length;
          if (r > this.len) throw a(this, e);
          var n = e >>> 3;
          t.length = i + n;

          for (var o = 0; o < n; ++o) t[i++] = this.fixed64();

          if (this.pos !== r) throw a(this, 8);
          return t;
        }, l.prototype.sfixed64s = function (t) {
          void 0 === t && (t = []);
          var e = this.size(),
              r = this.pos + e,
              i = t.length;
          if (r > this.len) throw a(this, e);
          var n = e >>> 3;
          t.length = i + n;

          for (var o = 0; o < n; ++o) t[i++] = this.sfixed64();

          if (this.pos !== r) throw a(this, 8);
          return t;
        }, l.prototype.bytes = function () {
          var t = this.size(),
              e = this.pos,
              r = this.pos + t;
          if (r > this.len) throw a(this, t);
          return this.pos = r, this.raw(e, r);
        }, l.prototype.string = function () {
          var t = this.size(),
              e = this.pos,
              r = this.pos + t;
          if (r > this.len) throw a(this, t);
          return this.pos = r, f.read(this.buf, e, r);
        }, l.prototype.stringVerify = function () {
          var t = this.size(),
              e = this.pos,
              r = this.pos + t;
          if (r > this.len) throw a(this, t);
          return this.pos = r, f.readStrict(this.buf, e, r);
        }, l.prototype.skip = function (t) {
          if ("number" == typeof t) {
            if (this.pos + t > this.len) throw a(this, t);
            this.pos += t;
          } else do if (this.pos >= this.len) throw a(this); while (128 & this.buf[this.pos++]);

          return this;
        }, l.recursionLimit = u.recursionLimit, l.discardUnknown = !0, l.prototype.skipType = function (t, e, r) {
          if (void 0 === e && (e = 0), e > l.recursionLimit) throw Error("max depth exceeded");
          if (0 === r) throw Error("illegal tag: field number 0");

          switch (t) {
            case 0:
              this.skip();
              break;

            case 1:
              this.skip(8);
              break;

            case 2:
              this.skip(this.size());
              break;

            case 3:
              for (;;) {
                var i = this.tag(),
                    n = i >>> 3;
                if (t = 7 & i, !n) throw Error("illegal tag: field number 0");

                if (4 === t) {
                  if (void 0 !== r && n !== r) throw Error("invalid end group tag");
                  break;
                }

                this.skipType(t, e + 1, n);
              }

              break;

            case 5:
              this.skip(4);
              break;

            default:
              throw Error("invalid wire type " + t + " at offset " + this.pos);
          }

          return this;
        }, l._configure = function (t) {
          s = t, l.create = p(), s._configure();
          var e = u.Long ? "toLong" : "toNumber";
          u.merge(l.prototype, {
            int64: function () {
              return d.call(this)[e](!1);
            },
            uint64: function () {
              return d.call(this)[e](!0);
            },
            sint64: function () {
              return d.call(this).zzDecode()[e](!1);
            },
            fixed64: function () {
              return b.call(this)[e](!0);
            },
            sfixed64: function () {
              return b.call(this)[e](!1);
            }
          });
        }, i.exports;
      }, function () {
        return {
          "./util/minimal": n
        };
      });
    }
  };
});
