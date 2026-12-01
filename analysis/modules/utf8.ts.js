System.register("chunks:///_virtual/utf8.ts", ["cc"], function () {
  var e;
  return {
    setters: [function (t) {
      e = t.cclegacy;
    }],
    execute: function () {
      e._RF.push({}, "c335eAZSR1Pi6lYW8Xbv2zw", "utf8", void 0), function () {
        function e(e, t, n) {
          void 0 === t && (t = !1), void 0 === n && (n = !1);

          for (var r = [], i = [], o = 0; o < e.length;) {
            var a = o,
                s = e[o],
                l = 0,
                c = 0;
            s < 128 ? (l = 1, c = s) : s >= 194 && s <= 223 ? (l = 2, c = 31 & s) : s >= 224 && s <= 239 ? (l = 3, c = 15 & s) : s >= 240 && s <= 244 && (l = 4, c = 7 & s);

            for (var u = 1; u < l && a + u < e.length; ++u) {
              var p = e[a + u];
              if (128 != (192 & p) || 1 === u && (224 === s && p < 160 || 237 === s && p >= 160 || 240 === s && p < 144 || 244 === s && p >= 144)) break;
              c = c << 6 | 63 & p;
            }

            if (l && u === l) o += l, (65279 !== c || n || 0 !== a) && (c <= 65535 ? i.push(c) : (c -= 65536, i.push(55296 + (c >> 10), 56320 + (1023 & c))));else {
              if (t) throw TypeError("Invalid UTF-8 at byte " + a);
              i.push(65533), o += l ? u : 1;
            }
            i.length >= 2048 && (r.push(String.fromCharCode.apply(null, i)), i.length = 0);
          }

          return i.length && r.push(String.fromCharCode.apply(null, i)), r.join("");
        }

        var t = function () {
          function t(e, t) {
            if (void 0 === e && (e = "utf-8"), void 0 === t && (t = {
              fatal: !1,
              ignoreBOM: !1
            }), !/^(utf-8|utf8)$/i.test(e)) throw RangeError("Only UTF-8 is supported");
            Object.assign(this, {
              encoding: "utf-8",
              fatal: !!t.fatal,
              ignoreBOM: !!t.ignoreBOM
            });
          }

          return t.prototype.decode = function (t, n) {
            if (void 0 === t && (t = null), void 0 === n && (n = {
              stream: !1
            }), n && n.stream) throw Error("Streaming UTF-8 decoding is not supported");
            return e(function (e) {
              if (null == e) return new Uint8Array(0);
              if (r._(e, ArrayBuffer)) return new Uint8Array(e);
              if (ArrayBuffer.isView(e)) return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
              throw TypeError("TextDecoder input must be an ArrayBuffer or a view");
            }(t), this.fatal, this.ignoreBOM);
          }, t;
        }(),
            n = "undefined" != typeof globalThis ? globalThis : window;

        Object.assign(n, {
          __jigsawUtf8: {
            decode: e
          }
        }), "function" != typeof n.TextDecoder && Object.assign(n, {
          TextDecoder: t
        });
      }(), e._RF.pop();
    }
  };
});
