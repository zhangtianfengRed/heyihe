System.register("chunks:///_virtual/level.js", ["./cjs-loader.mjs", "./minimal.js"], function (e, t) {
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
        var l,
            c = n("protobufjs/minimal"),
            u = c.Reader,
            p = c.Writer,
            d = c.util,
            h = c.roots.default || (c.roots.default = {});
        h.level = ((l = {}).StartLevelRequest = function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return e.prototype.userId = "", e.prototype.lvl = 0, e.prototype.allowLockedLevel = !1, e.prototype.game = "", e.prototype.platform = "", e.prototype.ver = "", e.prototype.allowCyclicLevel = !1, e.create = function (t) {
            return new e(t);
          }, e.encode = function (e, t) {
            return t || (t = p.create()), null != e.userId && Object.hasOwnProperty.call(e, "userId") && t.uint32(10).string(e.userId), null != e.lvl && Object.hasOwnProperty.call(e, "lvl") && t.uint32(16).int32(e.lvl), null != e.allowLockedLevel && Object.hasOwnProperty.call(e, "allowLockedLevel") && t.uint32(24).bool(e.allowLockedLevel), null != e.game && Object.hasOwnProperty.call(e, "game") && t.uint32(34).string(e.game), null != e.platform && Object.hasOwnProperty.call(e, "platform") && t.uint32(42).string(e.platform), null != e.ver && Object.hasOwnProperty.call(e, s("0x3")) && t.uint32(50).string(e.ver), null != e.allowCyclicLevel && Object.hasOwnProperty.call(e, "allowCyclicLevel") && t.uint32(56).bool(e.allowCyclicLevel), t;
          }, e.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, e.decode = function (e, t, n) {
            r._(e, u) || (e = u.create(e));

            for (var i = void 0 === t ? e.len : e.pos + t, o = new h.level.StartLevelRequest(); e.pos < i;) {
              var a = e.uint32();
              if (a === n) break;

              switch (a >>> 3) {
                case 1:
                  o.userId = e.string();
                  break;

                case 2:
                  o.lvl = e.int32();
                  break;

                case 3:
                  o.allowLockedLevel = e.bool();
                  break;

                case 4:
                  o.game = e.string();
                  break;

                case 5:
                  o.platform = e.string();
                  break;

                case 6:
                  o.ver = e.string();
                  break;

                case 7:
                  o.allowCyclicLevel = e.bool();
                  break;

                default:
                  e.skipType(7 & a);
              }
            }

            return o;
          }, e.decodeDelimited = function (e) {
            return r._(e, u) || (e = new u(e)), this.decode(e, e.uint32());
          }, e.verify = function (e) {
            return "object" != typeof e || null === e ? "object expected" : null != e.userId && e.hasOwnProperty("userId") && !d.isString(e.userId) ? "userId: string expected" : null != e.lvl && e.hasOwnProperty("lvl") && !d.isInteger(e.lvl) ? "lvl: integer expected" : null != e.allowLockedLevel && e.hasOwnProperty("allowLockedLevel") && "boolean" != typeof e.allowLockedLevel ? "allowLockedLevel: boolean expected" : null != e.game && e.hasOwnProperty("game") && !d.isString(e.game) ? "game: string expected" : null != e.platform && e.hasOwnProperty("platform") && !d.isString(e.platform) ? "platform: string expected" : null != e.ver && e.hasOwnProperty("ver") && !d.isString(e.ver) ? "ver: string expected" : null != e.allowCyclicLevel && e.hasOwnProperty("allowCyclicLevel") && "boolean" != typeof e.allowCyclicLevel ? "allowCyclicLevel: boolean expected" : null;
          }, e.fromObject = function (e) {
            if (r._(e, h.level.StartLevelRequest)) return e;
            var t = new h.level.StartLevelRequest();
            return null != e.userId && (t.userId = String(e.userId)), null != e.lvl && (t.lvl = 0 | e.lvl), null != e.allowLockedLevel && (t.allowLockedLevel = !!e.allowLockedLevel), null != e.game && (t.game = String(e.game)), null != e.platform && (t.platform = String(e.platform)), null != e.ver && (t.ver = String(e.ver)), null != e.allowCyclicLevel && (t.allowCyclicLevel = !!e.allowCyclicLevel), t;
          }, e.toObject = function (e, t) {
            t || (t = {});
            var n = {};
            return t.defaults && (n.userId = "", n.lvl = 0, n.allowLockedLevel = !1, n.game = "", n.platform = "", n.ver = "", n.allowCyclicLevel = !1), null != e.userId && e.hasOwnProperty("userId") && (n.userId = e.userId), null != e.lvl && e.hasOwnProperty("lvl") && (n.lvl = e.lvl), null != e.allowLockedLevel && e.hasOwnProperty("allowLockedLevel") && (n.allowLockedLevel = e.allowLockedLevel), null != e.game && e.hasOwnProperty("game") && (n.game = e.game), null != e.platform && e.hasOwnProperty("platform") && (n.platform = e.platform), null != e.ver && e.hasOwnProperty("ver") && (n.ver = e.ver), null != e.allowCyclicLevel && e.hasOwnProperty("allowCyclicLevel") && (n.allowCyclicLevel = e.allowCyclicLevel), n;
          }, e.prototype.toJSON = function () {
            return this.constructor.toObject(this, c.util.toJSONOptions);
          }, e.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/level.StartLevelRequest";
          }, e;
        }(), l.StartLevelResponse = function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return e.prototype.errcode = 0, e.prototype.errmsg = "", e.prototype.data = null, e.create = function (t) {
            return new e(t);
          }, e.encode = function (e, t) {
            return t || (t = p.create()), null != e.errcode && Object.hasOwnProperty.call(e, "errcode") && t.uint32(8).int32(e.errcode), null != e.errmsg && Object.hasOwnProperty.call(e, "errmsg") && t.uint32(18).string(e.errmsg), null != e.data && Object.hasOwnProperty.call(e, "data") && h.level.StartLevelData.encode(e.data, t.uint32(26).fork()).ldelim(), t;
          }, e.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, e.decode = function (e, t, n) {
            r._(e, u) || (e = u.create(e));

            for (var i = void 0 === t ? e.len : e.pos + t, o = new h.level.StartLevelResponse(); e.pos < i;) {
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
                  o.data = h.level.StartLevelData.decode(e, e.uint32());
                  break;

                default:
                  e.skipType(7 & a);
              }
            }

            return o;
          }, e.decodeDelimited = function (e) {
            return r._(e, u) || (e = new u(e)), this.decode(e, e.uint32());
          }, e.verify = function (e) {
            if ("object" != typeof e || null === e) return "object expected";
            if (null != e.errcode && e.hasOwnProperty("errcode") && !d.isInteger(e.errcode)) return "errcode: integer expected";
            if (null != e.errmsg && e.hasOwnProperty("errmsg") && !d.isString(e.errmsg)) return "errmsg: string expected";

            if (null != e.data && e.hasOwnProperty("data")) {
              var t = h.level.StartLevelData.verify(e.data);
              if (t) return "data." + t;
            }

            return null;
          }, e.fromObject = function (e) {
            if (r._(e, h.level.StartLevelResponse)) return e;
            var t = new h.level.StartLevelResponse();

            if (null != e.errcode && (t.errcode = 0 | e.errcode), null != e.errmsg && (t.errmsg = String(e.errmsg)), null != e.data) {
              if ("object" != typeof e.data) throw TypeError(".level.StartLevelResponse.data: object expected");
              t.data = h.level.StartLevelData.fromObject(e.data);
            }

            return t;
          }, e.toObject = function (e, t) {
            t || (t = {});
            var n = {};
            return t.defaults && (n.errcode = 0, n.errmsg = "", n.data = null), null != e.errcode && e.hasOwnProperty("errcode") && (n.errcode = e.errcode), null != e.errmsg && e.hasOwnProperty("errmsg") && (n.errmsg = e.errmsg), null != e.data && e.hasOwnProperty("data") && (n.data = h.level.StartLevelData.toObject(e.data, t)), n;
          }, e.prototype.toJSON = function () {
            return this.constructor.toObject(this, c.util.toJSONOptions);
          }, e.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/level.StartLevelResponse";
          }, e;
        }(), l.StartLevelData = function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return e.prototype.lvl = 0, e.prototype.level = d.newBuffer([]), e.prototype.totalLvl = 0, e.prototype.nextLvl = 0, e.prototype.nextLevel = d.newBuffer([]), e.prototype.energy = 0, e.prototype.energyUpdateAt = d.Long ? d.Long.fromBits(0, 0, !1) : 0, e.prototype.serverTime = d.Long ? d.Long.fromBits(0, 0, !1) : 0, e.create = function (t) {
            return new e(t);
          }, e.encode = function (e, t) {
            return t || (t = p.create()), null != e.lvl && Object.hasOwnProperty.call(e, "lvl") && t.uint32(8).int32(e.lvl), null != e.level && Object.hasOwnProperty.call(e, "level") && t.uint32(18).bytes(e.level), null != e.totalLvl && Object.hasOwnProperty.call(e, "totalLvl") && t.uint32(24).int32(e.totalLvl), null != e.nextLvl && Object.hasOwnProperty.call(e, "nextLvl") && t.uint32(32).int32(e.nextLvl), null != e.nextLevel && Object.hasOwnProperty.call(e, "nextLevel") && t.uint32(42).bytes(e.nextLevel), null != e.energy && Object.hasOwnProperty.call(e, "energy") && t.uint32(48).int32(e.energy), null != e.energyUpdateAt && Object.hasOwnProperty.call(e, "energyUpdateAt") && t.uint32(56).int64(e.energyUpdateAt), null != e.serverTime && Object.hasOwnProperty.call(e, "serverTime") && t.uint32(64).int64(e.serverTime), t;
          }, e.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, e.decode = function (e, t, n) {
            r._(e, u) || (e = u.create(e));

            for (var i = void 0 === t ? e.len : e.pos + t, o = new h.level.StartLevelData(); e.pos < i;) {
              var a = e.uint32();
              if (a === n) break;

              switch (a >>> 3) {
                case 1:
                  o.lvl = e.int32();
                  break;

                case 2:
                  o.level = e.bytes();
                  break;

                case 3:
                  o.totalLvl = e.int32();
                  break;

                case 4:
                  o.nextLvl = e.int32();
                  break;

                case 5:
                  o.nextLevel = e.bytes();
                  break;

                case 6:
                  o.energy = e.int32();
                  break;

                case 7:
                  o.energyUpdateAt = e.int64();
                  break;

                case 8:
                  o.serverTime = e.int64();
                  break;

                default:
                  e.skipType(7 & a);
              }
            }

            return o;
          }, e.decodeDelimited = function (e) {
            return r._(e, u) || (e = new u(e)), this.decode(e, e.uint32());
          }, e.verify = function (e) {
            return "object" != typeof e || null === e ? "object expected" : null != e.lvl && e.hasOwnProperty("lvl") && !d.isInteger(e.lvl) ? "lvl: integer expected" : null != e.level && e.hasOwnProperty("level") && !(e.level && "number" == typeof e.level.length || d.isString(e.level)) ? "level: buffer expected" : null != e.totalLvl && e.hasOwnProperty("totalLvl") && !d.isInteger(e.totalLvl) ? "totalLvl: integer expected" : null != e.nextLvl && e.hasOwnProperty("nextLvl") && !d.isInteger(e.nextLvl) ? "nextLvl: integer expected" : null != e.nextLevel && e.hasOwnProperty("nextLevel") && !(e.nextLevel && "number" == typeof e.nextLevel.length || d.isString(e.nextLevel)) ? "nextLevel: buffer expected" : null != e.energy && e.hasOwnProperty("energy") && !d.isInteger(e.energy) ? "energy: integer expected" : null != e.energyUpdateAt && e.hasOwnProperty("energyUpdateAt") && !(d.isInteger(e.energyUpdateAt) || e.energyUpdateAt && d.isInteger(e.energyUpdateAt.low) && d.isInteger(e.energyUpdateAt.high)) ? "energyUpdateAt: integer|Long expected" : null != e.serverTime && e.hasOwnProperty("serverTime") && !(d.isInteger(e.serverTime) || e.serverTime && d.isInteger(e.serverTime.low) && d.isInteger(e.serverTime.high)) ? "serverTime: integer|Long expected" : null;
          }, e.fromObject = function (e) {
            if (r._(e, h.level.StartLevelData)) return e;
            var t = new h.level.StartLevelData();
            return null != e.lvl && (t.lvl = 0 | e.lvl), null != e.level && ("string" == typeof e.level ? d.base64.decode(e.level, t.level = d.newBuffer(d.base64.length(e.level)), 0) : e.level.length >= 0 && (t.level = e.level)), null != e.totalLvl && (t.totalLvl = 0 | e.totalLvl), null != e.nextLvl && (t.nextLvl = 0 | e.nextLvl), null != e.nextLevel && ("string" == typeof e.nextLevel ? d.base64.decode(e.nextLevel, t.nextLevel = d.newBuffer(d.base64.length(e.nextLevel)), 0) : e.nextLevel.length >= 0 && (t.nextLevel = e.nextLevel)), null != e.energy && (t.energy = 0 | e.energy), null != e.energyUpdateAt && (d.Long ? (t.energyUpdateAt = d.Long.fromValue(e.energyUpdateAt)).unsigned = !1 : "string" == typeof e.energyUpdateAt ? t.energyUpdateAt = parseInt(e.energyUpdateAt, 10) : "number" == typeof e.energyUpdateAt ? t.energyUpdateAt = e.energyUpdateAt : "object" == typeof e.energyUpdateAt && (t.energyUpdateAt = new d.LongBits(e.energyUpdateAt.low >>> 0, e.energyUpdateAt.high >>> 0).toNumber())), null != e.serverTime && (d.Long ? (t.serverTime = d.Long.fromValue(e.serverTime)).unsigned = !1 : "string" == typeof e.serverTime ? t.serverTime = parseInt(e.serverTime, 10) : "number" == typeof e.serverTime ? t.serverTime = e.serverTime : "object" == typeof e.serverTime && (t.serverTime = new d.LongBits(e.serverTime.low >>> 0, e.serverTime.high >>> 0).toNumber())), t;
          }, e.toObject = function (e, t) {
            t || (t = {});
            var n = {};

            if (t.defaults) {
              if (n.lvl = 0, t.bytes === String ? n.level = "" : (n.level = [], t.bytes !== Array && (n.level = d.newBuffer(n.level))), n.totalLvl = 0, n.nextLvl = 0, t.bytes === String ? n.nextLevel = "" : (n.nextLevel = [], t.bytes !== Array && (n.nextLevel = d.newBuffer(n.nextLevel))), n.energy = 0, d.Long) {
                var r = new d.Long(0, 0, !1);
                n.energyUpdateAt = t.longs === String ? r.toString() : t.longs === Number ? r.toNumber() : r;
              } else n.energyUpdateAt = t.longs === String ? "0" : 0;

              d.Long ? (r = new d.Long(0, 0, !1), n.serverTime = t.longs === String ? r.toString() : t.longs === Number ? r.toNumber() : r) : n.serverTime = t.longs === String ? "0" : 0;
            }

            return null != e.lvl && e.hasOwnProperty("lvl") && (n.lvl = e.lvl), null != e.level && e.hasOwnProperty("level") && (n.level = t.bytes === String ? d.base64.encode(e.level, 0, e.level.length) : t.bytes === Array ? Array.prototype.slice.call(e.level) : e.level), null != e.totalLvl && e.hasOwnProperty("totalLvl") && (n.totalLvl = e.totalLvl), null != e.nextLvl && e.hasOwnProperty("nextLvl") && (n.nextLvl = e.nextLvl), null != e.nextLevel && e.hasOwnProperty("nextLevel") && (n.nextLevel = t.bytes === String ? d.base64.encode(e.nextLevel, 0, e.nextLevel.length) : t.bytes === Array ? Array.prototype.slice.call(e.nextLevel) : e.nextLevel), null != e.energy && e.hasOwnProperty("energy") && (n.energy = e.energy), null != e.energyUpdateAt && e.hasOwnProperty("energyUpdateAt") && ("number" == typeof e.energyUpdateAt ? n.energyUpdateAt = t.longs === String ? String(e.energyUpdateAt) : e.energyUpdateAt : n.energyUpdateAt = t.longs === String ? d.Long.prototype.toString.call(e.energyUpdateAt) : t.longs === Number ? new d.LongBits(e.energyUpdateAt.low >>> 0, e.energyUpdateAt.high >>> 0).toNumber() : e.energyUpdateAt), null != e.serverTime && e.hasOwnProperty("serverTime") && ("number" == typeof e.serverTime ? n.serverTime = t.longs === String ? String(e.serverTime) : e.serverTime : n.serverTime = t.longs === String ? d.Long.prototype.toString.call(e.serverTime) : t.longs === Number ? new d.LongBits(e.serverTime.low >>> 0, e.serverTime.high >>> 0).toNumber() : e.serverTime), n;
          }, e.prototype.toJSON = function () {
            return this.constructor.toObject(this, c.util.toJSONOptions);
          }, e.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/level.StartLevelData";
          }, e;
        }(), l.CompleteLevelRequest = function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return e.prototype.userId = "", e.prototype.lvl = 0, e.prototype.isWin = !1, e.prototype.allowLockedLevel = !1, e.prototype.game = "", e.prototype.platform = "", e.prototype.ver = "", e.prototype.allowCyclicLevel = !1, e.create = function (t) {
            return new e(t);
          }, e.encode = function (e, t) {
            return t || (t = p.create()), null != e.userId && Object.hasOwnProperty.call(e, "userId") && t.uint32(10).string(e.userId), null != e.lvl && Object.hasOwnProperty.call(e, "lvl") && t.uint32(16).int32(e.lvl), null != e.isWin && Object.hasOwnProperty.call(e, "isWin") && t.uint32(24).bool(e.isWin), null != e.allowLockedLevel && Object.hasOwnProperty.call(e, "allowLockedLevel") && t.uint32(32).bool(e.allowLockedLevel), null != e.game && Object.hasOwnProperty.call(e, "game") && t.uint32(42).string(e.game), null != e.platform && Object.hasOwnProperty.call(e, "platform") && t.uint32(50).string(e.platform), null != e.ver && Object.hasOwnProperty.call(e, "ver") && t.uint32(58).string(e.ver), null != e.allowCyclicLevel && Object.hasOwnProperty.call(e, "allowCyclicLevel") && t.uint32(64).bool(e.allowCyclicLevel), t;
          }, e.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, e.decode = function (e, t, n) {
            r._(e, u) || (e = u.create(e));

            for (var i = void 0 === t ? e.len : e.pos + t, o = new h.level.CompleteLevelRequest(); e.pos < i;) {
              var a = e.uint32();
              if (a === n) break;

              switch (a >>> 3) {
                case 1:
                  o.userId = e.string();
                  break;

                case 2:
                  o.lvl = e.int32();
                  break;

                case 3:
                  o.isWin = e.bool();
                  break;

                case 4:
                  o.allowLockedLevel = e.bool();
                  break;

                case 5:
                  o.game = e.string();
                  break;

                case 6:
                  o.platform = e.string();
                  break;

                case 7:
                  o.ver = e.string();
                  break;

                case 8:
                  o.allowCyclicLevel = e.bool();
                  break;

                default:
                  e.skipType(7 & a);
              }
            }

            return o;
          }, e.decodeDelimited = function (e) {
            return r._(e, u) || (e = new u(e)), this.decode(e, e.uint32());
          }, e.verify = function (e) {
            return "object" != typeof e || null === e ? "object expected" : null != e.userId && e.hasOwnProperty("userId") && !d.isString(e.userId) ? "userId: string expected" : null != e.lvl && e.hasOwnProperty("lvl") && !d.isInteger(e.lvl) ? "lvl: integer expected" : null != e.isWin && e.hasOwnProperty("isWin") && "boolean" != typeof e.isWin ? "isWin: boolean expected" : null != e.allowLockedLevel && e.hasOwnProperty("allowLockedLevel") && "boolean" != typeof e.allowLockedLevel ? "allowLockedLevel: boolean expected" : null != e.game && e.hasOwnProperty("game") && !d.isString(e.game) ? "game: string expected" : null != e.platform && e.hasOwnProperty("platform") && !d.isString(e.platform) ? "platform: string expected" : null != e.ver && e.hasOwnProperty("ver") && !d.isString(e.ver) ? "ver: string expected" : null != e.allowCyclicLevel && e.hasOwnProperty("allowCyclicLevel") && "boolean" != typeof e.allowCyclicLevel ? "allowCyclicLevel: boolean expected" : null;
          }, e.fromObject = function (e) {
            if (r._(e, h.level.CompleteLevelRequest)) return e;
            var t = new h.level.CompleteLevelRequest();
            return null != e.userId && (t.userId = String(e.userId)), null != e.lvl && (t.lvl = 0 | e.lvl), null != e.isWin && (t.isWin = !!e.isWin), null != e.allowLockedLevel && (t.allowLockedLevel = !!e.allowLockedLevel), null != e.game && (t.game = String(e.game)), null != e.platform && (t.platform = String(e.platform)), null != e.ver && (t.ver = String(e.ver)), null != e.allowCyclicLevel && (t.allowCyclicLevel = !!e.allowCyclicLevel), t;
          }, e.toObject = function (e, t) {
            t || (t = {});
            var n = {};
            return t.defaults && (n.userId = "", n.lvl = 0, n.isWin = !1, n.allowLockedLevel = !1, n.game = "", n.platform = "", n.ver = "", n.allowCyclicLevel = !1), null != e.userId && e.hasOwnProperty("userId") && (n.userId = e.userId), null != e.lvl && e.hasOwnProperty("lvl") && (n.lvl = e.lvl), null != e.isWin && e.hasOwnProperty("isWin") && (n.isWin = e.isWin), null != e.allowLockedLevel && e.hasOwnProperty("allowLockedLevel") && (n.allowLockedLevel = e.allowLockedLevel), null != e.game && e.hasOwnProperty("game") && (n.game = e.game), null != e.platform && e.hasOwnProperty("platform") && (n.platform = e.platform), null != e.ver && e.hasOwnProperty("ver") && (n.ver = e.ver), null != e.allowCyclicLevel && e.hasOwnProperty("allowCyclicLevel") && (n.allowCyclicLevel = e.allowCyclicLevel), n;
          }, e.prototype.toJSON = function () {
            return this.constructor.toObject(this, c.util.toJSONOptions);
          }, e.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/level.CompleteLevelRequest";
          }, e;
        }(), l.CompleteLevelResponse = function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return e.prototype.errcode = 0, e.prototype.errmsg = "", e.prototype.currentLevel = 0, e.prototype.totalLvl = 0, e.prototype.energy = 0, e.prototype.energyUpdateAt = d.Long ? d.Long.fromBits(0, 0, !1) : 0, e.create = function (t) {
            return new e(t);
          }, e.encode = function (e, t) {
            return t || (t = p.create()), null != e.errcode && Object.hasOwnProperty.call(e, "errcode") && t.uint32(8).int32(e.errcode), null != e.errmsg && Object.hasOwnProperty.call(e, "errmsg") && t.uint32(18).string(e.errmsg), null != e.currentLevel && Object.hasOwnProperty.call(e, "currentLevel") && t.uint32(24).int32(e.currentLevel), null != e.totalLvl && Object.hasOwnProperty.call(e, "totalLvl") && t.uint32(32).int32(e.totalLvl), null != e.energy && Object.hasOwnProperty.call(e, "energy") && t.uint32(40).int32(e.energy), null != e.energyUpdateAt && Object.hasOwnProperty.call(e, "energyUpdateAt") && t.uint32(48).int64(e.energyUpdateAt), t;
          }, e.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, e.decode = function (e, t, n) {
            r._(e, u) || (e = u.create(e));

            for (var i = void 0 === t ? e.len : e.pos + t, o = new h.level.CompleteLevelResponse(); e.pos < i;) {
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
                  o.currentLevel = e.int32();
                  break;

                case 4:
                  o.totalLvl = e.int32();
                  break;

                case 5:
                  o.energy = e.int32();
                  break;

                case 6:
                  o.energyUpdateAt = e.int64();
                  break;

                default:
                  e.skipType(7 & a);
              }
            }

            return o;
          }, e.decodeDelimited = function (e) {
            return r._(e, u) || (e = new u(e)), this.decode(e, e.uint32());
          }, e.verify = function (e) {
            return "object" != typeof e || null === e ? "object expected" : null != e.errcode && e.hasOwnProperty("errcode") && !d.isInteger(e.errcode) ? "errcode: integer expected" : null != e.errmsg && e.hasOwnProperty("errmsg") && !d.isString(e.errmsg) ? "errmsg: string expected" : null != e.currentLevel && e.hasOwnProperty("currentLevel") && !d.isInteger(e.currentLevel) ? "currentLevel: integer expected" : null != e.totalLvl && e.hasOwnProperty("totalLvl") && !d.isInteger(e.totalLvl) ? "totalLvl: integer expected" : null != e.energy && e.hasOwnProperty("energy") && !d.isInteger(e.energy) ? "energy: integer expected" : null != e.energyUpdateAt && e.hasOwnProperty("energyUpdateAt") && !(d.isInteger(e.energyUpdateAt) || e.energyUpdateAt && d.isInteger(e.energyUpdateAt.low) && d.isInteger(e.energyUpdateAt.high)) ? "energyUpdateAt: integer|Long expected" : null;
          }, e.fromObject = function (e) {
            if (r._(e, h.level.CompleteLevelResponse)) return e;
            var t = new h.level.CompleteLevelResponse();
            return null != e.errcode && (t.errcode = 0 | e.errcode), null != e.errmsg && (t.errmsg = String(e.errmsg)), null != e.currentLevel && (t.currentLevel = 0 | e.currentLevel), null != e.totalLvl && (t.totalLvl = 0 | e.totalLvl), null != e.energy && (t.energy = 0 | e.energy), null != e.energyUpdateAt && (d.Long ? (t.energyUpdateAt = d.Long.fromValue(e.energyUpdateAt)).unsigned = !1 : "string" == typeof e.energyUpdateAt ? t.energyUpdateAt = parseInt(e.energyUpdateAt, 10) : "number" == typeof e.energyUpdateAt ? t.energyUpdateAt = e.energyUpdateAt : "object" == typeof e.energyUpdateAt && (t.energyUpdateAt = new d.LongBits(e.energyUpdateAt.low >>> 0, e.energyUpdateAt[s("0xa")] >>> 0).toNumber())), t;
          }, e.toObject = function (e, t) {
            t || (t = {});
            var n = {};

            if (t.defaults) {
              if (n.errcode = 0, n.errmsg = "", n.currentLevel = 0, n.totalLvl = 0, n.energy = 0, d.Long) {
                var r = new d.Long(0, 0, !1);
                n.energyUpdateAt = t.longs === String ? r.toString() : t.longs === Number ? r.toNumber() : r;
              } else n.energyUpdateAt = t.longs === String ? "0" : 0;
            }

            return null != e.errcode && e.hasOwnProperty("errcode") && (n.errcode = e.errcode), null != e.errmsg && e.hasOwnProperty("errmsg") && (n.errmsg = e.errmsg), null != e.currentLevel && e.hasOwnProperty("currentLevel") && (n.currentLevel = e.currentLevel), null != e.totalLvl && e.hasOwnProperty("totalLvl") && (n.totalLvl = e.totalLvl), null != e.energy && e.hasOwnProperty("energy") && (n.energy = e.energy), null != e.energyUpdateAt && e.hasOwnProperty("energyUpdateAt") && ("number" == typeof e.energyUpdateAt ? n.energyUpdateAt = t.longs === String ? String(e.energyUpdateAt) : e.energyUpdateAt : n.energyUpdateAt = t.longs === String ? d.Long.prototype.toString.call(e.energyUpdateAt) : t.longs === Number ? new d.LongBits(e.energyUpdateAt.low >>> 0, e.energyUpdateAt.high >>> 0).toNumber() : e.energyUpdateAt), n;
          }, e.prototype.toJSON = function () {
            return this.constructor.toObject(this, c.util.toJSONOptions);
          }, e.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/level.CompleteLevelResponse";
          }, e;
        }(), l.SetPlayerLevelRequest = function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return e.prototype.userId = "", e.prototype.game = "", e.prototype.platform = "", e.prototype.ver = "", e.prototype.lvl = 0, e.create = function (t) {
            return new e(t);
          }, e.encode = function (e, t) {
            return t || (t = p.create()), null != e.userId && Object.hasOwnProperty.call(e, "userId") && t.uint32(10).string(e.userId), null != e.game && Object.hasOwnProperty.call(e, "game") && t.uint32(18).string(e.game), null != e.platform && Object.hasOwnProperty.call(e, "platform") && t.uint32(26).string(e.platform), null != e.ver && Object.hasOwnProperty.call(e, "ver") && t.uint32(34).string(e.ver), null != e.lvl && Object.hasOwnProperty.call(e, "lvl") && t.uint32(40).int32(e.lvl), t;
          }, e.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, e.decode = function (e, t, n) {
            r._(e, u) || (e = u.create(e));

            for (var i = void 0 === t ? e.len : e.pos + t, o = new h.level.SetPlayerLevelRequest(); e.pos < i;) {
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
                  o.lvl = e.int32();
                  break;

                default:
                  e.skipType(7 & a);
              }
            }

            return o;
          }, e.decodeDelimited = function (e) {
            return r._(e, u) || (e = new u(e)), this.decode(e, e.uint32());
          }, e.verify = function (e) {
            return "object" != typeof e || null === e ? "object expected" : null != e.userId && e.hasOwnProperty("userId") && !d.isString(e.userId) ? "userId: string expected" : null != e.game && e.hasOwnProperty("game") && !d.isString(e.game) ? "game: string expected" : null != e.platform && e.hasOwnProperty("platform") && !d.isString(e.platform) ? "platform: string expected" : null != e.ver && e.hasOwnProperty("ver") && !d.isString(e.ver) ? "ver: string expected" : null != e.lvl && e.hasOwnProperty("lvl") && !d.isInteger(e.lvl) ? "lvl: integer expected" : null;
          }, e.fromObject = function (e) {
            if (r._(e, h.level.SetPlayerLevelRequest)) return e;
            var t = new h.level.SetPlayerLevelRequest();
            return null != e.userId && (t.userId = String(e.userId)), null != e.game && (t.game = String(e.game)), null != e.platform && (t.platform = String(e.platform)), null != e.ver && (t.ver = String(e.ver)), null != e.lvl && (t.lvl = 0 | e.lvl), t;
          }, e.toObject = function (e, t) {
            t || (t = {});
            var n = {};
            return t.defaults && (n.userId = "", n.game = "", n.platform = "", n.ver = "", n.lvl = 0), null != e.userId && e.hasOwnProperty("userId") && (n.userId = e.userId), null != e.game && e.hasOwnProperty("game") && (n.game = e.game), null != e.platform && e.hasOwnProperty("platform") && (n.platform = e.platform), null != e.ver && e.hasOwnProperty("ver") && (n.ver = e.ver), null != e.lvl && e.hasOwnProperty("lvl") && (n.lvl = e.lvl), n;
          }, e.prototype.toJSON = function () {
            return this.constructor.toObject(this, c.util.toJSONOptions);
          }, e.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/level.SetPlayerLevelRequest";
          }, e;
        }(), l.SetPlayerLevelResponse = function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return e.prototype.errcode = 0, e.prototype.errmsg = "", e.prototype.currentLevel = 0, e.prototype.level = d.newBuffer([]), e.prototype.totalLvl = 0, e.create = function (t) {
            return new e(t);
          }, e.encode = function (e, t) {
            return t || (t = p.create()), null != e.errcode && Object.hasOwnProperty.call(e, "errcode") && t.uint32(8).int32(e.errcode), null != e.errmsg && Object.hasOwnProperty.call(e, "errmsg") && t.uint32(18).string(e.errmsg), null != e.currentLevel && Object.hasOwnProperty.call(e, "currentLevel") && t.uint32(24).int32(e.currentLevel), null != e.level && Object.hasOwnProperty.call(e, "level") && t.uint32(34).bytes(e.level), null != e.totalLvl && Object.hasOwnProperty.call(e, "totalLvl") && t.uint32(40).int32(e.totalLvl), t;
          }, e.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, e.decode = function (e, t, n) {
            r._(e, u) || (e = u.create(e));

            for (var i = void 0 === t ? e.len : e.pos + t, o = new h.level.SetPlayerLevelResponse(); e.pos < i;) {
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
                  o.currentLevel = e.int32();
                  break;

                case 4:
                  o.level = e.bytes();
                  break;

                case 5:
                  o.totalLvl = e.int32();
                  break;

                default:
                  e.skipType(7 & a);
              }
            }

            return o;
          }, e.decodeDelimited = function (e) {
            return r._(e, u) || (e = new u(e)), this.decode(e, e.uint32());
          }, e.verify = function (e) {
            return "object" != typeof e || null === e ? "object expected" : null != e.errcode && e.hasOwnProperty("errcode") && !d.isInteger(e.errcode) ? "errcode: integer expected" : null != e.errmsg && e.hasOwnProperty("errmsg") && !d.isString(e.errmsg) ? "errmsg: string expected" : null != e.currentLevel && e.hasOwnProperty("currentLevel") && !d.isInteger(e.currentLevel) ? "currentLevel: integer expected" : null != e.level && e.hasOwnProperty("level") && !(e.level && "number" == typeof e.level.length || d.isString(e.level)) ? "level: buffer expected" : null != e.totalLvl && e.hasOwnProperty("totalLvl") && !d.isInteger(e.totalLvl) ? "totalLvl: integer expected" : null;
          }, e.fromObject = function (e) {
            if (r._(e, h.level.SetPlayerLevelResponse)) return e;
            var t = new h.level.SetPlayerLevelResponse();
            return null != e.errcode && (t.errcode = 0 | e.errcode), null != e.errmsg && (t.errmsg = String(e.errmsg)), null != e.currentLevel && (t.currentLevel = 0 | e.currentLevel), null != e.level && ("string" == typeof e.level ? d.base64.decode(e.level, t.level = d.newBuffer(d.base64.length(e.level)), 0) : e.level.length >= 0 && (t.level = e.level)), null != e.totalLvl && (t.totalLvl = 0 | e.totalLvl), t;
          }, e.toObject = function (e, t) {
            t || (t = {});
            var n = {};
            return t.defaults && (n.errcode = 0, n.errmsg = "", n.currentLevel = 0, t.bytes === String ? n.level = "" : (n.level = [], t.bytes !== Array && (n.level = d.newBuffer(n.level))), n.totalLvl = 0), null != e.errcode && e.hasOwnProperty("errcode") && (n.errcode = e.errcode), null != e.errmsg && e.hasOwnProperty("errmsg") && (n.errmsg = e.errmsg), null != e.currentLevel && e.hasOwnProperty("currentLevel") && (n.currentLevel = e.currentLevel), null != e.level && e.hasOwnProperty("level") && (n.level = t.bytes === String ? d.base64.encode(e.level, 0, e.level.length) : t.bytes === Array ? Array.prototype.slice.call(e.level) : e.level), null != e.totalLvl && e.hasOwnProperty("totalLvl") && (n.totalLvl = e.totalLvl), n;
          }, e.prototype.toJSON = function () {
            return this.constructor.toObject(this, c.util.toJSONOptions);
          }, e.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/level.SetPlayerLevelResponse";
          }, e;
        }(), l.AdEnergyRequest = function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return e.prototype.userId = "", e.prototype.game = "", e.prototype.platform = "", e.prototype.ver = "", e.create = function (t) {
            return new e(t);
          }, e.encode = function (e, t) {
            return t || (t = p.create()), null != e.userId && Object.hasOwnProperty.call(e, "userId") && t.uint32(10).string(e.userId), null != e.game && Object.hasOwnProperty.call(e, "game") && t.uint32(18).string(e.game), null != e.platform && Object.hasOwnProperty.call(e, "platform") && t.uint32(26).string(e.platform), null != e.ver && Object.hasOwnProperty.call(e, "ver") && t.uint32(34).string(e.ver), t;
          }, e.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, e.decode = function (e, t, n) {
            r._(e, u) || (e = u.create(e));

            for (var i = void 0 === t ? e.len : e.pos + t, o = new h.level.AdEnergyRequest(); e.pos < i;) {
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

                default:
                  e.skipType(7 & a);
              }
            }

            return o;
          }, e.decodeDelimited = function (e) {
            return r._(e, u) || (e = new u(e)), this.decode(e, e.uint32());
          }, e.verify = function (e) {
            return "object" != typeof e || null === e ? "object expected" : null != e.userId && e.hasOwnProperty("userId") && !d.isString(e.userId) ? "userId: string expected" : null != e.game && e.hasOwnProperty("game") && !d.isString(e.game) ? "game: string expected" : null != e.platform && e.hasOwnProperty("platform") && !d.isString(e.platform) ? "platform: string expected" : null != e.ver && e.hasOwnProperty("ver") && !d.isString(e.ver) ? "ver: string expected" : null;
          }, e.fromObject = function (e) {
            if (r._(e, h.level.AdEnergyRequest)) return e;
            var t = new h.level.AdEnergyRequest();
            return null != e.userId && (t.userId = String(e.userId)), null != e.game && (t.game = String(e.game)), null != e.platform && (t.platform = String(e.platform)), null != e.ver && (t.ver = String(e.ver)), t;
          }, e.toObject = function (e, t) {
            t || (t = {});
            var n = {};
            return t.defaults && (n.userId = "", n.game = "", n.platform = "", n.ver = ""), null != e.userId && e.hasOwnProperty("userId") && (n.userId = e.userId), null != e.game && e.hasOwnProperty("game") && (n.game = e.game), null != e.platform && e.hasOwnProperty("platform") && (n.platform = e.platform), null != e.ver && e.hasOwnProperty("ver") && (n.ver = e.ver), n;
          }, e.prototype.toJSON = function () {
            return this.constructor.toObject(this, c.util.toJSONOptions);
          }, e.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/level.AdEnergyRequest";
          }, e;
        }(), l.AdEnergyResponse = function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return e.prototype.errcode = 0, e.prototype.errmsg = "", e.prototype.data = null, e.create = function (t) {
            return new e(t);
          }, e.encode = function (e, t) {
            return t || (t = p.create()), null != e.errcode && Object.hasOwnProperty.call(e, "errcode") && t.uint32(8).int32(e.errcode), null != e.errmsg && Object.hasOwnProperty.call(e, "errmsg") && t.uint32(18).string(e.errmsg), null != e.data && Object.hasOwnProperty.call(e, "data") && h.level.AdEnergyData.encode(e.data, t.uint32(26).fork()).ldelim(), t;
          }, e.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, e.decode = function (e, t, n) {
            r._(e, u) || (e = u.create(e));

            for (var i = void 0 === t ? e.len : e.pos + t, o = new h.level.AdEnergyResponse(); e.pos < i;) {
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
                  o.data = h.level.AdEnergyData.decode(e, e.uint32());
                  break;

                default:
                  e.skipType(7 & a);
              }
            }

            return o;
          }, e.decodeDelimited = function (e) {
            return r._(e, u) || (e = new u(e)), this.decode(e, e.uint32());
          }, e.verify = function (e) {
            if ("object" != typeof e || null === e) return "object expected";
            if (null != e.errcode && e.hasOwnProperty("errcode") && !d.isInteger(e.errcode)) return s("0x0");
            if (null != e.errmsg && e.hasOwnProperty("errmsg") && !d.isString(e.errmsg)) return "errmsg: string expected";

            if (null != e.data && e.hasOwnProperty("data")) {
              var t = h.level.AdEnergyData.verify(e.data);
              if (t) return "data." + t;
            }

            return null;
          }, e.fromObject = function (e) {
            if (r._(e, h.level.AdEnergyResponse)) return e;
            var t = new h.level.AdEnergyResponse();

            if (null != e.errcode && (t.errcode = 0 | e.errcode), null != e.errmsg && (t.errmsg = String(e.errmsg)), null != e.data) {
              if ("object" != typeof e.data) throw TypeError(".level.AdEnergyResponse.data: object expected");
              t.data = h.level.AdEnergyData.fromObject(e.data);
            }

            return t;
          }, e.toObject = function (e, t) {
            t || (t = {});
            var n = {};
            return t.defaults && (n.errcode = 0, n.errmsg = "", n.data = null), null != e.errcode && e.hasOwnProperty("errcode") && (n.errcode = e.errcode), null != e.errmsg && e.hasOwnProperty("errmsg") && (n.errmsg = e.errmsg), null != e.data && e.hasOwnProperty("data") && (n.data = h.level.AdEnergyData.toObject(e.data, t)), n;
          }, e.prototype.toJSON = function () {
            return this.constructor.toObject(this, c.util.toJSONOptions);
          }, e.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/level.AdEnergyResponse";
          }, e;
        }(), l.AdEnergyData = function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return e.prototype.energy = 0, e.prototype.energyUpdateAt = d.Long ? d.Long.fromBits(0, 0, !1) : 0, e.create = function (t) {
            return new e(t);
          }, e.encode = function (e, t) {
            return t || (t = p.create()), null != e.energy && Object.hasOwnProperty.call(e, "energy") && t.uint32(8).int32(e.energy), null != e.energyUpdateAt && Object.hasOwnProperty.call(e, "energyUpdateAt") && t.uint32(16).int64(e.energyUpdateAt), t;
          }, e.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, e.decode = function (e, t, n) {
            r._(e, u) || (e = u.create(e));

            for (var i = void 0 === t ? e.len : e.pos + t, o = new h.level.AdEnergyData(); e.pos < i;) {
              var a = e.uint32();
              if (a === n) break;

              switch (a >>> 3) {
                case 1:
                  o.energy = e.int32();
                  break;

                case 2:
                  o.energyUpdateAt = e.int64();
                  break;

                default:
                  e.skipType(7 & a);
              }
            }

            return o;
          }, e.decodeDelimited = function (e) {
            return r._(e, u) || (e = new u(e)), this.decode(e, e.uint32());
          }, e.verify = function (e) {
            return "object" != typeof e || null === e ? "object expected" : null != e.energy && e.hasOwnProperty("energy") && !d.isInteger(e.energy) ? "energy: integer expected" : null != e.energyUpdateAt && e.hasOwnProperty("energyUpdateAt") && !(d.isInteger(e.energyUpdateAt) || e.energyUpdateAt && d.isInteger(e.energyUpdateAt.low) && d.isInteger(e.energyUpdateAt.high)) ? "energyUpdateAt: integer|Long expected" : null;
          }, e.fromObject = function (e) {
            if (r._(e, h.level.AdEnergyData)) return e;
            var t = new h.level.AdEnergyData();
            return null != e.energy && (t.energy = 0 | e.energy), null != e.energyUpdateAt && (d.Long ? (t.energyUpdateAt = d.Long.fromValue(e.energyUpdateAt)).unsigned = !1 : "string" == typeof e.energyUpdateAt ? t.energyUpdateAt = parseInt(e.energyUpdateAt, 10) : "number" == typeof e.energyUpdateAt ? t.energyUpdateAt = e.energyUpdateAt : "object" == typeof e.energyUpdateAt && (t.energyUpdateAt = new d.LongBits(e.energyUpdateAt.low >>> 0, e.energyUpdateAt.high >>> 0).toNumber())), t;
          }, e.toObject = function (e, t) {
            t || (t = {});
            var n = {};

            if (t.defaults) {
              if (n.energy = 0, d.Long) {
                var r = new d.Long(0, 0, !1);
                n.energyUpdateAt = t.longs === String ? r.toString() : t.longs === Number ? r.toNumber() : r;
              } else n.energyUpdateAt = t.longs === String ? "0" : 0;
            }

            return null != e.energy && e.hasOwnProperty("energy") && (n.energy = e.energy), null != e.energyUpdateAt && e.hasOwnProperty("energyUpdateAt") && ("number" == typeof e.energyUpdateAt ? n.energyUpdateAt = t.longs === String ? String(e.energyUpdateAt) : e.energyUpdateAt : n.energyUpdateAt = t.longs === String ? d.Long.prototype.toString.call(e.energyUpdateAt) : t.longs === Number ? new d.LongBits(e.energyUpdateAt.low >>> 0, e.energyUpdateAt.high >>> 0).toNumber() : e.energyUpdateAt), n;
          }, e.prototype.toJSON = function () {
            return this.constructor.toObject(this, c.util.toJSONOptions);
          }, e.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/level.AdEnergyData";
          }, e;
        }(), l), i.exports = h, e("default", i.exports);
      }, function () {
        return {
          "protobufjs/minimal": i
        };
      });
    }
  };
});
