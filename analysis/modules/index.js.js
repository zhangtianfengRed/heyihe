System.register("chunks:///_virtual/index.js", ["./cjs-loader.mjs"], function (t, r) {
  var i;
  return {
    setters: [function (t) {
      i = t.default;
    }],
    execute: function () {
      var n = t("__cjsMetaURL", r.meta.url);
      i.define(n, function (t, r, i, n, o) {
        (function (e, r) {
          var n;

          function o(t) {
            return t.default || t;
          }

          "function" == typeof define && define.amd ? define([], function () {
            var t = {};
            return r(t), o(t);
          }) : "object" == typeof t ? (r(t), "object" == typeof i && (i.exports = o(t))) : (r(n = {}), e.Long = o(n));
        })("undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : this, function (t) {
          Object.defineProperty(t, "__esModule", {
            value: !0
          }), t.default = void 0; /**
                                  * @license
                                  * Copyright 2009 The Closure Library Authors
                                  * Copyright 2020 Daniel Wirtz / The long.js Authors.
                                  *
                                  * Licensed under the Apache License, Version 2.0 (the "License");
                                  * you may not use this file except in compliance with the License.
                                  * You may obtain a copy of the License at
                                  *
                                  *     http://www.apache.org/licenses/LICENSE-2.0
                                  *
                                  * Unless required by applicable law or agreed to in writing, software
                                  * distributed under the License is distributed on an "AS IS" BASIS,
                                  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
                                  * See the License for the specific language governing permissions and
                                  * limitations under the License.
                                  *
                                  * SPDX-License-Identifier: Apache-2.0
                                  */
          var r = null;

          try {
            r = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 13, 2, 96, 0, 1, 127, 96, 4, 127, 127, 127, 127, 1, 127, 3, 7, 6, 0, 1, 1, 1, 1, 1, 6, 6, 1, 127, 1, 65, 0, 11, 7, 50, 6, 3, 109, 117, 108, 0, 1, 5, 100, 105, 118, 95, 115, 0, 2, 5, 100, 105, 118, 95, 117, 0, 3, 5, 114, 101, 109, 95, 115, 0, 4, 5, 114, 101, 109, 95, 117, 0, 5, 8, 103, 101, 116, 95, 104, 105, 103, 104, 0, 0, 10, 191, 1, 6, 4, 0, 35, 0, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 126, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 127, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 128, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 129, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 130, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11])), {}).exports;
          } catch (t) {}

          function i(t, e, r) {
            this.low = 0 | t, this.high = 0 | e, this.unsigned = !!r;
          }

          function n(t) {
            return !0 === (t && t.__isLong__);
          }

          function o(t) {
            var e = Math.clz32(t & -t);
            return t ? 31 - e : e;
          }

          i.prototype.__isLong__, Object.defineProperty(i.prototype, "__isLong__", {
            value: !0
          }), i.isLong = n;
          var s = {},
              u = {};

          function h(t, e) {
            var r, i, n;
            return e ? (n = 0 <= (t >>>= 0) && t < 256) && (i = u[t]) ? i : (r = a(t, 0, !0), n && (u[t] = r), r) : (n = -128 <= (t |= 0) && t < 128) && (i = s[t]) ? i : (r = a(t, t < 0 ? -1 : 0, !1), n && (s[t] = r), r);
          }

          function f(t, e) {
            if (isNaN(t)) return e ? m : y;

            if (e) {
              if (t < 0) return m;
              if (t >= d) return E;
            } else {
              if (t <= -v) return L;
              if (t + 1 >= v) return x;
            }

            return t < 0 ? f(-t, e).neg() : a(t % g | 0, t / g | 0, e);
          }

          function a(t, e, r) {
            return new i(t, e, r);
          }

          i.fromInt = h, i.fromNumber = f, i.fromBits = a;
          var l = Math.pow;

          function c(t, e, r) {
            if (0 === t.length) throw Error("empty string");
            if ("number" == typeof e ? (r = e, e = !1) : e = !!e, "NaN" === t || "Infinity" === t || "+Infinity" === t || "-Infinity" === t) return e ? m : y;
            if ((r = r || 10) < 2 || 36 < r) throw RangeError("radix");
            if ((i = t.indexOf("-")) > 0) throw Error("interior hyphen");
            if (0 === i) return c(t.substring(1), e, r).neg();

            for (var i, n = f(l(r, 8)), o = y, s = 0; s < t.length; s += 8) {
              var u = Math.min(8, t.length - s),
                  h = parseInt(t.substring(s, s + u), r);

              if (u < 8) {
                var a = f(l(r, u));
                o = o.mul(a).add(f(h));
              } else o = (o = o.mul(n)).add(f(h));
            }

            return o.unsigned = e, o;
          }

          function p(t, e) {
            return "number" == typeof t ? f(t, e) : "string" == typeof t ? c(t, e) : a(t.low, t.high, "boolean" == typeof e ? e : t.unsigned);
          }

          i.fromString = c, i.fromValue = p;
          var g = 4294967296,
              d = 18446744073709552e3,
              v = 18446744073709552e3 / 2,
              b = h(16777216),
              y = h(0);
          i.ZERO = y;
          var m = h(0, !0);
          i.UZERO = m;
          var w = h(1);
          i.ONE = w;

          var _ = h(1, !0);

          i.UONE = _;
          var j = h(-1);
          i.NEG_ONE = j;
          var x = a(-1, 2147483647, !1);
          i.MAX_VALUE = x;
          var E = a(-1, -1, !0);
          i.MAX_UNSIGNED_VALUE = E;
          var L = a(0, -2147483648, !1);
          i.MIN_VALUE = L;
          var M = i.prototype;
          M.toInt = function () {
            return this.unsigned ? this.low >>> 0 : this.low;
          }, M.toNumber = function () {
            return this.unsigned ? (this.high >>> 0) * g + (this.low >>> 0) : this.high * g + (this.low >>> 0);
          }, M.toString = function (t) {
            if ((t = t || 10) < 2 || 36 < t) throw RangeError("radix");
            if (this.isZero()) return "0";

            if (this.isNegative()) {
              if (this.eq(L)) {
                var e = f(t),
                    r = this.div(e),
                    i = r.mul(e).sub(this);
                return r.toString(t) + i.toInt().toString(t);
              }

              return "-" + this.neg().toString(t);
            }

            for (var n = f(l(t, 6), this.unsigned), o = this, s = "";;) {
              var u = o.div(n),
                  h = (o.sub(u.mul(n)).toInt() >>> 0).toString(t);
              if ((o = u).isZero()) return h + s;

              for (; h.length < 6;) h = "0" + h;

              s = "" + h + s;
            }
          }, M.getHighBits = function () {
            return this.high;
          }, M.getHighBitsUnsigned = function () {
            return this.high >>> 0;
          }, M.getLowBits = function () {
            return this.low;
          }, M.getLowBitsUnsigned = function () {
            return this.low >>> 0;
          }, M.getNumBitsAbs = function () {
            if (this.isNegative()) return this.eq(L) ? 64 : this.neg().getNumBitsAbs();

            for (var t = 0 != this.high ? this.high : this.low, e = 31; e > 0 && 0 == (t & 1 << e); e--);

            return 0 != this.high ? e + 33 : e + 1;
          }, M.isSafeInteger = function () {
            var t = this.high >> 21;
            return !t || !this.unsigned && -1 === t && !(0 === this.low && -2097152 === this.high);
          }, M.isZero = function () {
            return 0 === this.high && 0 === this.low;
          }, M.eqz = M.isZero, M.isNegative = function () {
            return !this.unsigned && this.high < 0;
          }, M.isPositive = function () {
            return this.unsigned || this.high >= 0;
          }, M.isOdd = function () {
            return 1 == (1 & this.low);
          }, M.isEven = function () {
            return 0 == (1 & this.low);
          }, M.equals = function (t) {
            return n(t) || (t = p(t)), (this.unsigned === t.unsigned || this.high >>> 31 != 1 || t.high >>> 31 != 1) && this.high === t.high && this.low === t.low;
          }, M.eq = M.equals, M.notEquals = function (t) {
            return !this.eq(t);
          }, M.neq = M.notEquals, M.ne = M.notEquals, M.lessThan = function (t) {
            return 0 > this.comp(t);
          }, M.lt = M.lessThan, M.lessThanOrEqual = function (t) {
            return 0 >= this.comp(t);
          }, M.lte = M.lessThanOrEqual, M.le = M.lessThanOrEqual, M.greaterThan = function (t) {
            return this.comp(t) > 0;
          }, M.gt = M.greaterThan, M.greaterThanOrEqual = function (t) {
            return this.comp(t) >= 0;
          }, M.gte = M.greaterThanOrEqual, M.ge = M.greaterThanOrEqual, M.compare = function (t) {
            if (n(t) || (t = p(t)), this.eq(t)) return 0;
            var e = this.isNegative(),
                r = t.isNegative();
            return e && !r ? -1 : !e && r ? 1 : this.unsigned ? t.high >>> 0 > this.high >>> 0 || t.high === this.high && t.low >>> 0 > this.low >>> 0 ? -1 : 1 : this.sub(t).isNegative() ? -1 : 1;
          }, M.comp = M.compare, M.negate = function () {
            return !this.unsigned && this.eq(L) ? L : this.not().add(w);
          }, M.neg = M.negate, M.add = function (t) {
            n(t) || (t = p(t));
            var e,
                r,
                i,
                o,
                s = this.high >>> 16,
                u = 65535 & this.high,
                h = this.low >>> 16,
                f = 65535 & this.low,
                l = t.high >>> 16,
                c = 65535 & t.high,
                g = t.low >>> 16;
            return o = 0 + (((i = 0 + ((e = 0 + ((r = 0 + (f + (65535 & t.low))) >>> 16) + (h + g)) >>> 16) + (u + c)) >>> 16) + (s + l)), a((e &= 65535) << 16 | (r &= 65535), (o &= 65535) << 16 | (i &= 65535), this.unsigned);
          }, M.subtract = function (t) {
            return n(t) || (t = p(t)), this.add(t.neg());
          }, M.sub = M.subtract, M.multiply = function (t) {
            if (this.isZero()) return this;
            if (n(t) || (t = p(t)), r) return a(r.mul(this.low, this.high, t.low, t.high), r.get_high(), this.unsigned);
            if (t.isZero()) return this.unsigned ? m : y;
            if (this.eq(L)) return t.isOdd() ? L : y;
            if (t.eq(L)) return this.isOdd() ? L : y;
            if (this.isNegative()) return t.isNegative() ? this.neg().mul(t.neg()) : this.neg().mul(t).neg();
            if (t.isNegative()) return this.mul(t.neg()).neg();
            if (this.lt(b) && t.lt(b)) return f(this.toNumber() * t.toNumber(), this.unsigned);
            var e,
                i,
                o,
                s = this.high >>> 16,
                u = 65535 & this.high,
                h = this.low >>> 16,
                l = 65535 & this.low,
                c = t.high >>> 16,
                g = 65535 & t.high,
                d = t.low >>> 16,
                v = 65535 & t.low,
                w = 0;
            return o = 0 + ((e = 0 + ((i = 0 + l * v) >>> 16) + h * v) >>> 16), e &= 65535, o += (e += l * d) >>> 16, w += (o += u * v) >>> 16, o &= 65535, w += (o += h * d) >>> 16, o &= 65535, w += ((o += l * g) >>> 16) + (s * v + u * d + h * g + l * c), a((e &= 65535) << 16 | (i &= 65535), (w &= 65535) << 16 | (o &= 65535), this.unsigned);
          }, M.mul = M.multiply, M.divide = function (t) {
            if (n(t) || (t = p(t)), t.isZero()) throw Error("division by zero");
            if (r) return this.unsigned || -2147483648 !== this.high || -1 !== t.low || -1 !== t.high ? a((this.unsigned ? r.div_u : r.div_s)(this.low, this.high, t.low, t.high), r.get_high(), this.unsigned) : this;
            if (this.isZero()) return this.unsigned ? m : y;

            if (this.unsigned) {
              if (t.unsigned || (t = t.toUnsigned()), t.gt(this)) return m;
              if (t.gt(this.shru(1))) return _;
              o = m;
            } else {
              if (this.eq(L)) return t.eq(w) || t.eq(j) ? L : t.eq(L) ? w : (e = this.shr(1).div(t).shl(1)).eq(y) ? t.isNegative() ? w : j : (i = this.sub(t.mul(e)), o = e.add(i.div(t)));
              if (t.eq(L)) return this.unsigned ? m : y;
              if (this.isNegative()) return t.isNegative() ? this.neg().div(t.neg()) : this.neg().div(t).neg();
              if (t.isNegative()) return this.div(t.neg()).neg();
              o = y;
            }

            for (i = this; i.gte(t);) {
              e = Math.max(1, Math.floor(i.toNumber() / t.toNumber()));

              for (var e, i, o, s = Math.ceil(Math.log(e) / Math.LN2), u = s <= 48 ? 1 : l(2, s - 48), h = f(e), c = h.mul(t); c.isNegative() || c.gt(i);) c = (h = f(e -= u, this.unsigned)).mul(t);

              h.isZero() && (h = w), o = o.add(h), i = i.sub(c);
            }

            return o;
          }, M.div = M.divide, M.modulo = function (t) {
            return n(t) || (t = p(t)), r ? a((this.unsigned ? r.rem_u : r.rem_s)(this.low, this.high, t.low, t.high), r.get_high(), this.unsigned) : this.sub(this.div(t).mul(t));
          }, M.mod = M.modulo, M.rem = M.modulo, M.not = function () {
            return a(~this.low, ~this.high, this.unsigned);
          }, M.countLeadingZeros = function () {
            return this.high ? Math.clz32(this.high) : Math.clz32(this.low) + 32;
          }, M.clz = M.countLeadingZeros, M.countTrailingZeros = function () {
            return this.low ? o(this.low) : o(this.high) + 32;
          }, M.ctz = M.countTrailingZeros, M.and = function (t) {
            return n(t) || (t = p(t)), a(this.low & t.low, this.high & t.high, this.unsigned);
          }, M.or = function (t) {
            return n(t) || (t = p(t)), a(this.low | t.low, this.high | t.high, this.unsigned);
          }, M.xor = function (t) {
            return n(t) || (t = p(t)), a(this.low ^ t.low, this.high ^ t.high, this.unsigned);
          }, M.shiftLeft = function (t) {
            return n(t) && (t = t.toInt()), 0 == (t &= 63) ? this : t < 32 ? a(this.low << t, this.high << t | this.low >>> 32 - t, this.unsigned) : a(0, this.low << t - 32, this.unsigned);
          }, M.shl = M.shiftLeft, M.shiftRight = function (t) {
            return n(t) && (t = t.toInt()), 0 == (t &= 63) ? this : t < 32 ? a(this.low >>> t | this.high << 32 - t, this.high >> t, this.unsigned) : a(this.high >> t - 32, this.high >= 0 ? 0 : -1, this.unsigned);
          }, M.shr = M.shiftRight, M.shiftRightUnsigned = function (t) {
            return n(t) && (t = t.toInt()), 0 == (t &= 63) ? this : t < 32 ? a(this.low >>> t | this.high << 32 - t, this.high >>> t, this.unsigned) : a(32 === t ? this.high : this.high >>> t - 32, 0, this.unsigned);
          }, M.shru = M.shiftRightUnsigned, M.shr_u = M.shiftRightUnsigned, M.rotateLeft = function (t) {
            var e;
            return n(t) && (t = t.toInt()), 0 == (t &= 63) ? this : 32 === t ? a(this.high, this.low, this.unsigned) : t < 32 ? (e = 32 - t, a(this.low << t | this.high >>> e, this.high << t | this.low >>> e, this.unsigned)) : (e = 32 - (t -= 32), a(this.high << t | this.low >>> e, this.low << t | this.high >>> e, this.unsigned));
          }, M.rotl = M.rotateLeft, M.rotateRight = function (t) {
            var e;
            return n(t) && (t = t.toInt()), 0 == (t &= 63) ? this : 32 === t ? a(this.high, this.low, this.unsigned) : t < 32 ? (e = 32 - t, a(this.high << e | this.low >>> t, this.low << e | this.high >>> t, this.unsigned)) : (e = 32 - (t -= 32), a(this.low << e | this.high >>> t, this.high << e | this.low >>> t, this.unsigned));
          }, M.rotr = M.rotateRight, M.toSigned = function () {
            return this.unsigned ? a(this.low, this.high, !1) : this;
          }, M.toUnsigned = function () {
            return this.unsigned ? this : a(this.low, this.high, !0);
          }, M.toBytes = function (t) {
            return t ? this.toBytesLE() : this.toBytesBE();
          }, M.toBytesLE = function () {
            var t = this.high,
                e = this.low;
            return [255 & e, e >>> 8 & 255, e >>> 16 & 255, e >>> 24, 255 & t, t >>> 8 & 255, t >>> 16 & 255, t >>> 24];
          }, M.toBytesBE = function () {
            var t = this.high,
                e = this.low;
            return [t >>> 24, t >>> 16 & 255, t >>> 8 & 255, 255 & t, e >>> 24, e >>> 16 & 255, e >>> 8 & 255, 255 & e];
          }, i.fromBytes = function (t, e, r) {
            return r ? i.fromBytesLE(t, e) : i.fromBytesBE(t, e);
          }, i.fromBytesLE = function (t, e) {
            return new i(t[0] | t[1] << 8 | t[2] << 16 | t[3] << 24, t[4] | t[5] << 8 | t[6] << 16 | t[7] << 24, e);
          }, i.fromBytesBE = function (t, e) {
            return new i(t[4] << 24 | t[5] << 16 | t[6] << 8 | t[7], t[0] << 24 | t[1] << 16 | t[2] << 8 | t[3], e);
          }, "function" == typeof BigInt && (i.fromBigInt = function (t, e) {
            return a(Number(BigInt.asIntN(32, t)), Number(BigInt.asIntN(32, t >> BigInt(32))), e);
          }, i.fromValue = function (t, r) {
            return "bigint" == (void 0 === t ? "undefined" : e._(t)) ? i.fromBigInt(t, r) : p(t, r);
          }, M.toBigInt = function () {
            var t = BigInt(this.low >>> 0);
            return BigInt(this.unsigned ? this.high >>> 0 : this.high) << BigInt(32) | t;
          }), t.default = i;
        }), i.exports;
      }, {});
    }
  };
});
