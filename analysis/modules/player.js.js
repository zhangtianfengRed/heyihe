System.register("chunks:///_virtual/player.js", ["./cjs-loader.mjs", "./minimal.js"], function (e, t) {
  var n, i;
  return {
    setters: [function (e) {
      n = e.default;
    }, function (e) {
      i = e.__cjsMetaURL;
    }],
    execute: function () {
      e("default", void 0);
      var o = e("__cjsMetaURL", t.meta.url);
      n.define(o, function (t, n, i, o, a) {
        var s,
            l = n("protobufjs/minimal"),
            c = l.Reader,
            u = l.Writer,
            p = l.util,
            d = l.roots.default || (l.roots.default = {});
        d.player = ((s = {}).RecordRequest = function () {
          var e;

          function t(e) {
            if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return t.prototype.userId = "", t.prototype.game = "", t.prototype.platform = "", t.prototype.ver = "", t.prototype.key = "", t.prototype.val = null, Object.defineProperty(t.prototype, "_val", {
            get: p.oneOfGetter(e = ["val"]),
            set: p.oneOfSetter(e)
          }), t.create = function (e) {
            return new t(e);
          }, t.encode = function (e, t) {
            return t || (t = u.create()), null != e.userId && Object.hasOwnProperty.call(e, "userId") && t.uint32(10).string(e.userId), null != e.game && Object.hasOwnProperty.call(e, "game") && t.uint32(18).string(e.game), null != e.platform && Object.hasOwnProperty.call(e, "platform") && t.uint32(26).string(e.platform), null != e.ver && Object.hasOwnProperty.call(e, "ver") && t.uint32(34).string(e.ver), null != e.key && Object.hasOwnProperty.call(e, "key") && t.uint32(42).string(e.key), null != e.val && Object.hasOwnProperty.call(e, "val") && t.uint32(48).int64(e.val), t;
          }, t.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, t.decode = function (e, t, n) {
            r._(e, c) || (e = c.create(e));

            for (var i = void 0 === t ? e.len : e.pos + t, o = new d.player.RecordRequest(); e.pos < i;) {
              var a = e.uint32();
              if (a === n) break;

              switch (a >>> 3) {
                case 1:
                  o.userId = e.string();
                  break;

                case 2:
                  o.game = e.string();
                  break;

                case 3:
                  o.platform = e.string();
                  break;

                case 4:
                  o.ver = e.string();
                  break;

                case 5:
                  o.key = e.string();
                  break;

                case 6:
                  o.val = e.int64();
                  break;

                default:
                  e.skipType(7 & a);
              }
            }

            return o;
          }, t.decodeDelimited = function (e) {
            return r._(e, c) || (e = new c(e)), this.decode(e, e.uint32());
          }, t.verify = function (e) {
            return "object" != typeof e || null === e ? "object expected" : null != e.userId && e.hasOwnProperty("userId") && !p.isString(e.userId) ? "userId: string expected" : null != e.game && e.hasOwnProperty("game") && !p.isString(e.game) ? "game: string expected" : null != e.platform && e.hasOwnProperty("platform") && !p.isString(e.platform) ? "platform: string expected" : null != e.ver && e.hasOwnProperty("ver") && !p.isString(e.ver) ? "ver: string expected" : null != e.key && e.hasOwnProperty("key") && !p.isString(e.key) ? "key: string expected" : null != e.val && e.hasOwnProperty("val") && !(p.isInteger(e.val) || e.val && p.isInteger(e.val.low) && p.isInteger(e.val.high)) ? "val: integer|Long expected" : null;
          }, t.fromObject = function (e) {
            if (r._(e, d.player.RecordRequest)) return e;
            var t = new d.player.RecordRequest();
            return null != e.userId && (t.userId = String(e.userId)), null != e.game && (t.game = String(e.game)), null != e.platform && (t.platform = String(e.platform)), null != e.ver && (t.ver = String(e.ver)), null != e.key && (t.key = String(e.key)), null != e.val && (p.Long ? (t.val = p.Long.fromValue(e.val)).unsigned = !1 : "string" == typeof e.val ? t.val = parseInt(e.val, 10) : "number" == typeof e.val ? t.val = e.val : "object" == typeof e.val && (t.val = new p.LongBits(e.val.low >>> 0, e.val.high >>> 0).toNumber())), t;
          }, t.toObject = function (e, t) {
            t || (t = {});
            var n = {};
            return t.defaults && (n.userId = "", n.game = "", n.platform = "", n.ver = "", n.key = ""), null != e.userId && e.hasOwnProperty("userId") && (n.userId = e.userId), null != e.game && e.hasOwnProperty("game") && (n.game = e.game), null != e.platform && e.hasOwnProperty("platform") && (n.platform = e.platform), null != e.ver && e.hasOwnProperty("ver") && (n.ver = e.ver), null != e.key && e.hasOwnProperty("key") && (n.key = e.key), null != e.val && e.hasOwnProperty("val") && ("number" == typeof e.val ? n.val = t.longs === String ? String(e.val) : e.val : n.val = t.longs === String ? p.Long.prototype.toString.call(e.val) : t.longs === Number ? new p.LongBits(e.val.low >>> 0, e.val.high >>> 0).toNumber() : e.val, t.oneofs && (n._val = "val")), n;
          }, t.prototype.toJSON = function () {
            return this.constructor.toObject(this, l.util.toJSONOptions);
          }, t.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/player.RecordRequest";
          }, t;
        }(), s.RecordResponse = function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return e.prototype.errcode = 0, e.prototype.errmsg = "", e.prototype.data = null, e.create = function (t) {
            return new e(t);
          }, e.encode = function (e, t) {
            return t || (t = u.create()), null != e.errcode && Object.hasOwnProperty.call(e, "errcode") && t.uint32(8).int32(e.errcode), null != e.errmsg && Object.hasOwnProperty.call(e, "errmsg") && t.uint32(18).string(e.errmsg), null != e.data && Object.hasOwnProperty.call(e, "data") && d.player.RecordData.encode(e.data, t.uint32(26).fork()).ldelim(), t;
          }, e.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, e.decode = function (e, t, n) {
            r._(e, c) || (e = c.create(e));

            for (var i = void 0 === t ? e.len : e.pos + t, o = new d.player.RecordResponse(); e.pos < i;) {
              var a = e.uint32();
              if (a === n) break;

              switch (a >>> 3) {
                case 1:
                  o.errcode = e.int32();
                  break;

                case 2:
                  o.errmsg = e.string();
                  break;

                case 3:
                  o.data = d.player.RecordData.decode(e, e.uint32());
                  break;

                default:
                  e.skipType(7 & a);
              }
            }

            return o;
          }, e.decodeDelimited = function (e) {
            return r._(e, c) || (e = new c(e)), this.decode(e, e.uint32());
          }, e.verify = function (e) {
            if ("object" != typeof e || null === e) return "object expected";
            if (null != e.errcode && e.hasOwnProperty("errcode") && !p.isInteger(e.errcode)) return "errcode: integer expected";
            if (null != e.errmsg && e.hasOwnProperty("errmsg") && !p.isString(e.errmsg)) return "errmsg: string expected";

            if (null != e.data && e.hasOwnProperty("data")) {
              var t = d.player.RecordData.verify(e.data);
              if (t) return "data." + t;
            }

            return null;
          }, e.fromObject = function (e) {
            if (r._(e, d.player.RecordResponse)) return e;
            var t = new d.player.RecordResponse();

            if (null != e.errcode && (t.errcode = 0 | e.errcode), null != e.errmsg && (t.errmsg = String(e.errmsg)), null != e.data) {
              if ("object" != typeof e.data) throw TypeError(".player.RecordResponse.data: object expected");
              t.data = d.player.RecordData.fromObject(e.data);
            }

            return t;
          }, e.toObject = function (e, t) {
            t || (t = {});
            var n = {};
            return t.defaults && (n.errcode = 0, n.errmsg = "", n.data = null), null != e.errcode && e.hasOwnProperty("errcode") && (n.errcode = e.errcode), null != e.errmsg && e.hasOwnProperty("errmsg") && (n.errmsg = e.errmsg), null != e.data && e.hasOwnProperty("data") && (n.data = d.player.RecordData.toObject(e.data, t)), n;
          }, e.prototype.toJSON = function () {
            return this.constructor.toObject(this, l.util.toJSONOptions);
          }, e.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/player.RecordResponse";
          }, e;
        }(), s.RecordData = function () {
          function e(e) {
            if (this.prop = {}, e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return e.prototype.prop = p.emptyObject, e.create = function (t) {
            return new e(t);
          }, e.encode = function (e, t) {
            if (t || (t = u.create()), null != e.prop && Object.hasOwnProperty.call(e, "prop")) for (var n = Object.keys(e.prop), r = 0; r < n.length; ++r) t.uint32(10).fork().uint32(10).string(n[r]).uint32(16).int64(e.prop[n[r]]).ldelim();
            return t;
          }, e.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, e.decode = function (e, t, n) {
            r._(e, c) || (e = c.create(e));

            for (var i, o, a = void 0 === t ? e.len : e.pos + t, s = new d.player.RecordData(); e.pos < a;) {
              var l = e.uint32();
              if (l === n) break;

              if (l >>> 3 == 1) {
                s.prop === p.emptyObject && (s.prop = {});
                var u = e.uint32() + e.pos;

                for (i = "", o = 0; e.pos < u;) {
                  var h = e.uint32();

                  switch (h >>> 3) {
                    case 1:
                      i = e.string();
                      break;

                    case 2:
                      o = e.int64();
                      break;

                    default:
                      e.skipType(7 & h);
                  }
                }

                s.prop[i] = o;
              } else e.skipType(7 & l);
            }

            return s;
          }, e.decodeDelimited = function (e) {
            return r._(e, c) || (e = new c(e)), this.decode(e, e.uint32());
          }, e.verify = function (e) {
            if ("object" != typeof e || null === e) return "object expected";

            if (null != e.prop && e.hasOwnProperty("prop")) {
              if (!p.isObject(e.prop)) return "prop: object expected";

              for (var t = Object.keys(e.prop), n = 0; n < t.length; ++n) if (!(p.isInteger(e.prop[t[n]]) || e.prop[t[n]] && p.isInteger(e.prop[t[n]].low) && p.isInteger(e.prop[t[n]].high))) return "prop: integer|Long{k:string} expected";
            }

            return null;
          }, e.fromObject = function (e) {
            if (r._(e, d.player.RecordData)) return e;
            var t = new d.player.RecordData();

            if (e.prop) {
              if ("object" != typeof e.prop) throw TypeError(".player.RecordData.prop: object expected");
              t.prop = {};

              for (var n = Object.keys(e.prop), i = 0; i < n.length; ++i) p.Long ? (t.prop[n[i]] = p.Long.fromValue(e.prop[n[i]])).unsigned = !1 : "string" == typeof e.prop[n[i]] ? t.prop[n[i]] = parseInt(e.prop[n[i]], 10) : "number" == typeof e.prop[n[i]] ? t.prop[n[i]] = e.prop[n[i]] : "object" == typeof e.prop[n[i]] && (t.prop[n[i]] = new p.LongBits(e.prop[n[i]].low >>> 0, e.prop[n[i]].high >>> 0).toNumber());
            }

            return t;
          }, e.toObject = function (e, t) {
            t || (t = {});
            var n,
                r = {};

            if ((t.objects || t.defaults) && (r.prop = {}), e.prop && (n = Object.keys(e.prop)).length) {
              r.prop = {};

              for (var i = 0; i < n.length; ++i) "number" == typeof e.prop[n[i]] ? r.prop[n[i]] = t.longs === String ? String(e.prop[n[i]]) : e.prop[n[i]] : r.prop[n[i]] = t.longs === String ? p.Long.prototype.toString.call(e.prop[n[i]]) : t.longs === Number ? new p.LongBits(e.prop[n[i]].low >>> 0, e.prop[n[i]].high >>> 0).toNumber() : e.prop[n[i]];
            }

            return r;
          }, e.prototype.toJSON = function () {
            return this.constructor.toObject(this, l.util.toJSONOptions);
          }, e.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/player.RecordData";
          }, e;
        }(), s), i.exports = d, e("default", i.exports);
      }, function () {
        return {
          "protobufjs/minimal": i
        };
      });
    }
  };
});
