window.__heyiheRuntimeModules = window.__heyiheRuntimeModules || {};
// chunks:///_virtual/config.js
window.__heyiheRuntimeModules.registerModule009 = function (System, r) {
  "use strict";

  System.register("chunks:///_virtual/config.js", ["./cjs-loader.mjs", "./minimal.js"], function (e, t) {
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
          d.message = ((s = {}).ConfigFile = function () {
            function e(e) {
              if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
            }
            return e.prototype.name = "", e.prototype.content = p.newBuffer([]), e.create = function (t) {
              return new e(t);
            }, e.encode = function (e, t) {
              return t || (t = u.create()), null != e.name && Object.hasOwnProperty.call(e, "name") && t.uint32(10).string(e.name), null != e.content && Object.hasOwnProperty.call(e, "content") && t.uint32(18).bytes(e.content), t;
            }, e.encodeDelimited = function (e, t) {
              return this.encode(e, t).ldelim();
            }, e.decode = function (e, t, n) {
              r._(e, c) || (e = c.create(e));
              for (var i = void 0 === t ? e.len : e.pos + t, o = new d.message.ConfigFile(); e.pos < i;) {
                var a = e.uint32();
                if (a === n) break;
                switch (a >>> 3) {
                  case 1:
                    o.name = e.string();
                    break;
                  case 2:
                    o.content = e.bytes();
                    break;
                  default:
                    e.skipType(7 & a);
                }
              }
              return o;
            }, e.decodeDelimited = function (e) {
              return r._(e, c) || (e = new c(e)), this.decode(e, e.uint32());
            }, e.verify = function (e) {
              return "object" != typeof e || null === e ? "object expected" : null != e.name && e.hasOwnProperty("name") && !p.isString(e.name) ? "name: string expected" : null != e.content && e.hasOwnProperty("content") && !(e.content && "number" == typeof e.content.length || p.isString(e.content)) ? "content: buffer expected" : null;
            }, e.fromObject = function (e) {
              if (r._(e, d.message.ConfigFile)) return e;
              var t = new d.message.ConfigFile();
              return null != e.name && (t.name = String(e.name)), null != e.content && ("string" == typeof e.content ? p.base64.decode(e.content, t.content = p.newBuffer(p.base64.length(e.content)), 0) : e.content.length >= 0 && (t.content = e.content)), t;
            }, e.toObject = function (e, t) {
              t || (t = {});
              var n = {};
              return t.defaults && (n.name = "", t.bytes === String ? n.content = "" : (n.content = [], t.bytes !== Array && (n.content = p.newBuffer(n.content)))), null != e.name && e.hasOwnProperty("name") && (n.name = e.name), null != e.content && e.hasOwnProperty("content") && (n.content = t.bytes === String ? p.base64.encode(e.content, 0, e.content.length) : t.bytes === Array ? Array.prototype.slice.call(e.content) : e.content), n;
            }, e.prototype.toJSON = function () {
              return this.constructor.toObject(this, l.util.toJSONOptions);
            }, e.getTypeUrl = function (e) {
              return void 0 === e && (e = "type.googleapis.com"), e + "/message.ConfigFile";
            }, e;
          }(), s.ConfigResponse = function () {
            function e(e) {
              if (this.files = [], e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
            }
            return e.prototype.files = p.emptyArray, e.create = function (t) {
              return new e(t);
            }, e.encode = function (e, t) {
              if (t || (t = u.create()), null != e.files && e.files.length) for (var n = 0; n < e.files.length; ++n) d.message.ConfigFile.encode(e.files[n], t.uint32(10).fork()).ldelim();
              return t;
            }, e.encodeDelimited = function (e, t) {
              return this.encode(e, t).ldelim();
            }, e.decode = function (e, t, n) {
              r._(e, c) || (e = c.create(e));
              for (var i = void 0 === t ? e.len : e.pos + t, o = new d.message.ConfigResponse(); e.pos < i;) {
                var a = e.uint32();
                if (a === n) break;
                a >>> 3 == 1 ? (o.files && o.files.length || (o.files = []), o.files.push(d.message.ConfigFile.decode(e, e.uint32()))) : e.skipType(7 & a);
              }
              return o;
            }, e.decodeDelimited = function (e) {
              return r._(e, c) || (e = new c(e)), this.decode(e, e.uint32());
            }, e.verify = function (e) {
              if ("object" != typeof e || null === e) return "object expected";
              if (null != e.files && e.hasOwnProperty("files")) {
                if (!Array.isArray(e.files)) return "files: array expected";
                for (var t = 0; t < e.files.length; ++t) {
                  var n = d.message.ConfigFile.verify(e.files[t]);
                  if (n) return "files." + n;
                }
              }
              return null;
            }, e.fromObject = function (e) {
              if (r._(e, d.message.ConfigResponse)) return e;
              var t = new d.message.ConfigResponse();
              if (e.files) {
                if (!Array.isArray(e.files)) throw TypeError(".message.ConfigResponse.files: array expected");
                t.files = [];
                for (var n = 0; n < e.files.length; ++n) {
                  if ("object" != typeof e.files[n]) throw TypeError(".message.ConfigResponse.files: object expected");
                  t.files[n] = d.message.ConfigFile.fromObject(e.files[n]);
                }
              }
              return t;
            }, e.toObject = function (e, t) {
              t || (t = {});
              var n = {};
              if ((t.arrays || t.defaults) && (n.files = []), e.files && e.files.length) {
                n.files = [];
                for (var r = 0; r < e.files.length; ++r) n.files[r] = d.message.ConfigFile.toObject(e.files[r], t);
              }
              return n;
            }, e.prototype.toJSON = function () {
              return this.constructor.toObject(this, l.util.toJSONOptions);
            }, e.getTypeUrl = function (e) {
              return void 0 === e && (e = "type.googleapis.com"), e + "/message.ConfigResponse";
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
};

// chunks:///_virtual/config.mjs_cjs=&original=.js
window.__heyiheRuntimeModules.registerModule010 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/config.mjs_cjs=&original=.js", ["./config.js", "./cjs-loader.mjs"], function (e, t) {
    var n, r;
    return {
      setters: [function (t) {
        n = t.__cjsMetaURL;
        var r = {};
        r.__cjsMetaURL = t.__cjsMetaURL, r.default = t.default, e(r);
      }, function (e) {
        r = e.default;
      }],
      execute: function () {
        n || r.throwInvalidWrapper("./config.js", t.meta.url), r.require(n);
      }
    };
  });
};

// chunks:///_virtual/level.js
window.__heyiheRuntimeModules.registerModule019 = function (System, s, r) {
  "use strict";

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
};

// chunks:///_virtual/level.mjs_cjs=&original=.js
window.__heyiheRuntimeModules.registerModule020 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/level.mjs_cjs=&original=.js", ["./level.js", "./cjs-loader.mjs"], function (e, t) {
    var n, r;
    return {
      setters: [function (t) {
        n = t.__cjsMetaURL;
        var r = {};
        r.__cjsMetaURL = t.__cjsMetaURL, r.default = t.default, e(r);
      }, function (e) {
        r = e.default;
      }],
      execute: function () {
        n || r.throwInvalidWrapper("./level.js", t.meta.url), r.require(n);
      }
    };
  });
};

// chunks:///_virtual/message.js
window.__heyiheRuntimeModules.registerModule026 = function (System, r) {
  "use strict";

  System.register("chunks:///_virtual/message.js", ["./cjs-loader.mjs", "./minimal.js"], function (e, t) {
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
          d.message = ((s = {}).WSMessage = function () {
            function e(e) {
              if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
            }
            return e.prototype.toUid = "", e.prototype.fromUid = "", e.prototype.action = 0, e.prototype.data = "", e.prototype.rid = "", e.create = function (t) {
              return new e(t);
            }, e.encode = function (e, t) {
              return t || (t = u.create()), null != e.toUid && Object.hasOwnProperty.call(e, "toUid") && t.uint32(10).string(e.toUid), null != e.fromUid && Object.hasOwnProperty.call(e, "fromUid") && t.uint32(18).string(e.fromUid), null != e.action && Object.hasOwnProperty.call(e, "action") && t.uint32(24).int32(e.action), null != e.data && Object.hasOwnProperty.call(e, "data") && t.uint32(34).string(e.data), null != e.rid && Object.hasOwnProperty.call(e, "rid") && t.uint32(42).string(e.rid), t;
            }, e.encodeDelimited = function (e, t) {
              return this.encode(e, t).ldelim();
            }, e.decode = function (e, t, n) {
              r._(e, c) || (e = c.create(e));
              for (var i = void 0 === t ? e.len : e.pos + t, o = new d.message.WSMessage(); e.pos < i;) {
                var a = e.uint32();
                if (a === n) break;
                switch (a >>> 3) {
                  case 1:
                    o.toUid = e.string();
                    break;
                  case 2:
                    o.fromUid = e.string();
                    break;
                  case 3:
                    o.action = e.int32();
                    break;
                  case 4:
                    o.data = e.string();
                    break;
                  case 5:
                    o.rid = e.string();
                    break;
                  default:
                    e.skipType(7 & a);
                }
              }
              return o;
            }, e.decodeDelimited = function (e) {
              return r._(e, c) || (e = new c(e)), this.decode(e, e.uint32());
            }, e.verify = function (e) {
              return "object" != typeof e || null === e ? "object expected" : null != e.toUid && e.hasOwnProperty("toUid") && !p.isString(e.toUid) ? "toUid: string expected" : null != e.fromUid && e.hasOwnProperty("fromUid") && !p.isString(e.fromUid) ? "fromUid: string expected" : null != e.action && e.hasOwnProperty("action") && !p.isInteger(e.action) ? "action: integer expected" : null != e.data && e.hasOwnProperty("data") && !p.isString(e.data) ? "data: string expected" : null != e.rid && e.hasOwnProperty("rid") && !p.isString(e.rid) ? "rid: string expected" : null;
            }, e.fromObject = function (e) {
              if (r._(e, d.message.WSMessage)) return e;
              var t = new d.message.WSMessage();
              return null != e.toUid && (t.toUid = String(e.toUid)), null != e.fromUid && (t.fromUid = String(e.fromUid)), null != e.action && (t.action = 0 | e.action), null != e.data && (t.data = String(e.data)), null != e.rid && (t.rid = String(e.rid)), t;
            }, e.toObject = function (e, t) {
              t || (t = {});
              var n = {};
              return t.defaults && (n.toUid = "", n.fromUid = "", n.action = 0, n.data = "", n.rid = ""), null != e.toUid && e.hasOwnProperty("toUid") && (n.toUid = e.toUid), null != e.fromUid && e.hasOwnProperty("fromUid") && (n.fromUid = e.fromUid), null != e.action && e.hasOwnProperty("action") && (n.action = e.action), null != e.data && e.hasOwnProperty("data") && (n.data = e.data), null != e.rid && e.hasOwnProperty("rid") && (n.rid = e.rid), n;
            }, e.prototype.toJSON = function () {
              return this.constructor.toObject(this, l.util.toJSONOptions);
            }, e.getTypeUrl = function (e) {
              return void 0 === e && (e = "type.googleapis.com"), e + "/message.WSMessage";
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
};

// chunks:///_virtual/message.mjs_cjs=&original=.js
window.__heyiheRuntimeModules.registerModule027 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/message.mjs_cjs=&original=.js", ["./message.js", "./cjs-loader.mjs"], function (e, t) {
    var n, r;
    return {
      setters: [function (t) {
        n = t.__cjsMetaURL;
        var r = {};
        r.__cjsMetaURL = t.__cjsMetaURL, r.default = t.default, e(r);
      }, function (e) {
        r = e.default;
      }],
      execute: function () {
        n || r.throwInvalidWrapper("./message.js", t.meta.url), r.require(n);
      }
    };
  });
};

// chunks:///_virtual/player.js
window.__heyiheRuntimeModules.registerModule036 = function (System, r) {
  "use strict";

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
};

// chunks:///_virtual/player.mjs_cjs=&original=.js
window.__heyiheRuntimeModules.registerModule037 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/player.mjs_cjs=&original=.js", ["./player.js", "./cjs-loader.mjs"], function (e, t) {
    var n, r;
    return {
      setters: [function (t) {
        n = t.__cjsMetaURL;
        var r = {};
        r.__cjsMetaURL = t.__cjsMetaURL, r.default = t.default, e(r);
      }, function (e) {
        r = e.default;
      }],
      execute: function () {
        n || r.throwInvalidWrapper("./player.js", t.meta.url), r.require(n);
      }
    };
  });
};

// chunks:///_virtual/tdanalytics.mg.cocoscreator.min.js
window.__heyiheRuntimeModules.registerModule044 = function (System, i, r, s) {
  "use strict";

  System.register("chunks:///_virtual/tdanalytics.mg.cocoscreator.min.js", ["./cjs-loader.mjs"], function (e, t) {
    var n;
    return {
      setters: [function (e) {
        n = e.default;
      }],
      execute: function () {
        e("default", void 0);
        var o = e("__cjsMetaURL", t.meta.url);
        n.define(o, function (t, n, o, a, l) {
          function c(e) {
            return (c = "function" == typeof Symbol && "symbol" == i._(Symbol.iterator) ? function (e) {
              return void 0 === e ? "undefined" : i._(e);
            } : function (e) {
              return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : void 0 === e ? "undefined" : i._(e);
            })(e);
          }
          function u(e, t) {
            if (!r._(e, t)) throw TypeError("Cannot call a class as a function");
          }
          function p(e, t) {
            for (var n = 0; n < t.length; n++) {
              var r = t[n];
              r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
            }
          }
          function d(e, t, n) {
            return t && p(e.prototype, t), n && p(e, n), e;
          }
          var h = "3.0.1",
            f = {},
            g = Array.prototype,
            v = Object.prototype,
            m = g.slice,
            y = v.toString,
            b = Object.prototype.hasOwnProperty,
            _ = g.forEach,
            w = Array.isArray,
            S = {},
            k = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
          f[s("0x9")] = function (e, t, n) {
            if (null == e) return !1;
            if (_ && e.forEach === _) e.forEach(t, n);else if (e.length === +e.length) {
              for (var r = 0, i = e.length; r < i; r++) if (r in e && t.call(n, e[r], r, e) === S) return !1;
            } else for (var o in e) if (b.call(e, o) && t.call(n, e[o], o, e) === S) return !1;
          }, f.extend = function (e) {
            return f.each(m.call(arguments, 1), function (t) {
              for (var n in t) void 0 !== t[n] && (e[n] = t[n]);
            }), e;
          }, f.extend2Layers = function (e) {
            return f.each(m.call(arguments, 1), function (t) {
              for (var n in t) void 0 !== t[n] && (f.isObject(t[n]) && f.isObject(e[n]) ? f.extend(e[n], t[n]) : e[n] = t[n]);
            }), e;
          }, f.isArray = w || function (e) {
            return "[object Array]" === y.call(e);
          }, f.isFunction = function (e) {
            try {
              return "function" == typeof e;
            } catch (e) {
              return !1;
            }
          }, f.isPromise = function (e) {
            return "[object Promise]" === y.call(e) && null != e;
          }, f.isObject = function (e) {
            return "[object Object]" === y.call(e) && null != e;
          }, f.isEmptyObject = function (e) {
            if (f.isObject(e)) {
              for (var t in e) if (b.call(e, t)) return !1;
              return !0;
            }
            return !1;
          }, f.isUndefined = function (e) {
            return void 0 === e;
          }, f.isString = function (e) {
            return "[object String]" === y.call(e);
          }, f.isDate = function (e) {
            return "[object Date]" === y.call(e);
          }, f.isBoolean = function (e) {
            return "[object Boolean]" === y.call(e);
          }, f.isNumber = function (e) {
            return "[object Number]" === y.call(e) && /[\d\.]+/.test(String(e));
          }, f.isJSONString = function (e) {
            try {
              JSON.parse(e);
            } catch (e) {
              return !1;
            }
            return !0;
          }, f.decodeURIComponent = function (e) {
            var t = "";
            try {
              t = decodeURIComponent(e);
            } catch (n) {
              t = e;
            }
            return t;
          }, f.encodeURIComponent = function (e) {
            var t = "";
            try {
              t = encodeURIComponent(e);
            } catch (n) {
              t = e;
            }
            return t;
          }, f.utf8Encode = function (e) {
            for (var t, n = "", r = t = 0, i = (e = (e + "").replace(/\r\n/g, "\n").replace(/\r/g, "\n")).length, o = 0; o < i; o++) {
              var a = e.charCodeAt(o),
                s = null;
              a < 128 ? t++ : s = 127 < a && a < 2048 ? String.fromCharCode(a >> 6 | 192, 63 & a | 128) : String.fromCharCode(a >> 12 | 224, a >> 6 & 63 | 128, 63 & a | 128), null !== s && (r < t && (n += e.substring(r, t)), n += s, r = t = o + 1);
            }
            return r < t && (n += e.substring(r, e.length)), n;
          }, f.base64Encode = function (e) {
            var t,
              n,
              r,
              i,
              o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
              a = 0,
              s = 0,
              l = "",
              c = [];
            if (!e) return e;
            for (e = f.utf8Encode(e); t = (i = e.charCodeAt(a++) << 16 | e.charCodeAt(a++) << 8 | e.charCodeAt(a++)) >> 18 & 63, n = i >> 12 & 63, r = i >> 6 & 63, i &= 63, c[s++] = o.charAt(t) + o.charAt(n) + o.charAt(r) + o.charAt(i), a < e.length;);
            switch (l = c.join(""), e.length % 3) {
              case 1:
                l = l.slice(0, -2) + "==";
                break;
              case 2:
                l = l.slice(0, -1) + "=";
            }
            return l;
          }, f.encodeDates = function (e) {
            return f.each(e, function (t, n) {
              if (f.isDate(t)) e[n] = f.formatDate(t);else if (f.isObject(t)) e[n] = f.encodeDates(t);else if (f.isArray(t)) for (var r = 0; r < t.length; r++) f.isDate(t[r]) && (e[n][r] = f.formatDate(t[r]));
            }), e;
          }, f.formatDate = function (e) {
            var t;
            function n(e) {
              return e < 10 ? "0" + e : e;
            }
            return e.getFullYear() + "-" + n(e.getMonth() + 1) + "-" + n(e.getDate()) + " " + n(e.getHours()) + ":" + n(e.getMinutes()) + ":" + n(e.getSeconds()) + "." + ((t = e.getMilliseconds()) < 100 && 9 < t ? "0" + t : t < 10 ? "00" + t : t);
          }, f.searchObjDate = function (e) {
            try {
              (f.isObject(e) || f.isArray(e)) && f.each(e, function (t, n) {
                f.isObject(t) || f.isArray(t) ? f.searchObjDate(e[n]) : f.isDate(t) && (e[n] = f.formatDate(t));
              });
            } catch (e) {
              O.warn(e);
            }
          }, f.UUID = function () {
            var e = new Date().getTime();
            return String(Math.random()).replace(".", "").slice(1, 11) + "-" + e;
          }, f.UUIDv4 = function () {
            return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (e) {
              var t = 16 * Math.random() | 0;
              return ("x" === e ? t : 3 & t | 8).toString(16);
            });
          }, f.setMpPlatform = function (e) {
            f.mpPlatform = e;
          }, f.getMpPlatform = function () {
            return f.mpPlatform;
          }, f.createExtraHeaders = function () {
            return {
              "TA-Integration-Type": "MG",
              "TA-Integration-Version": h,
              "TA-Integration-Count": "1",
              "TA-Integration-Extra": f.getMpPlatform()
            };
          }, f.checkAppId = function (e) {
            return e.replace(/\s*/g, "");
          }, f.checkUrl = function (e) {
            return e = e.replace(/\s*/g, ""), f.url("basic", e);
          }, f.url = function () {
            function e() {
              return new RegExp(/(.*?)\.?([^.]*?)\.(com|net|org|biz|ws|in|me|co\.uk|co|org\.uk|ltd\.uk|plc\.uk|me\.uk|edu|mil|br\.com|cn\.com|eu\.com|hu\.com|no\.com|qc\.com|sa\.com|se\.com|se\.net|us\.com|uy\.com|ac|co\.ac|gv\.ac|or\.ac|ac\.ac|af|am|as|at|ac\.at|co\.at|gv\.at|or\.at|asn\.au|com\.au|edu\.au|org\.au|net\.au|id\.au|be|ac\.be|adm\.br|adv\.br|am\.br|arq\.br|art\.br|bio\.br|cng\.br|cnt\.br|com\.br|ecn\.br|eng\.br|esp\.br|etc\.br|eti\.br|fm\.br|fot\.br|fst\.br|g12\.br|gov\.br|ind\.br|inf\.br|jor\.br|lel\.br|med\.br|mil\.br|net\.br|nom\.br|ntr\.br|odo\.br|org\.br|ppg\.br|pro\.br|psc\.br|psi\.br|rec\.br|slg\.br|tmp\.br|tur\.br|tv\.br|vet\.br|zlg\.br|br|ab\.ca|bc\.ca|mb\.ca|nb\.ca|nf\.ca|ns\.ca|nt\.ca|on\.ca|pe\.ca|qc\.ca|sk\.ca|yk\.ca|ca|cc|ac\.cn|net\.cn|com\.cn|edu\.cn|gov\.cn|org\.cn|bj\.cn|sh\.cn|tj\.cn|cq\.cn|he\.cn|nm\.cn|ln\.cn|jl\.cn|hl\.cn|js\.cn|zj\.cn|ah\.cn|gd\.cn|gx\.cn|hi\.cn|sc\.cn|gz\.cn|yn\.cn|xz\.cn|sn\.cn|gs\.cn|qh\.cn|nx\.cn|xj\.cn|tw\.cn|hk\.cn|mo\.cn|cn|cx|cz|de|dk|fo|com\.ec|tm\.fr|com\.fr|asso\.fr|presse\.fr|fr|gf|gs|co\.il|net\.il|ac\.il|k12\.il|gov\.il|muni\.il|ac\.in|co\.in|org\.in|ernet\.in|gov\.in|net\.in|res\.in|is|it|ac\.jp|co\.jp|go\.jp|or\.jp|ne\.jp|ac\.kr|co\.kr|go\.kr|ne\.kr|nm\.kr|or\.kr|li|lt|lu|asso\.mc|tm\.mc|com\.mm|org\.mm|net\.mm|edu\.mm|gov\.mm|ms|nl|no|nu|pl|ro|org\.ro|store\.ro|tm\.ro|firm\.ro|www\.ro|arts\.ro|rec\.ro|info\.ro|nom\.ro|nt\.ro|se|si|com\.sg|org\.sg|net\.sg|gov\.sg|sk|st|tf|ac\.th|co\.th|go\.th|mi\.th|net\.th|or\.th|tm|to|com\.tr|edu\.tr|gov\.tr|k12\.tr|net\.tr|org\.tr|com\.tw|org\.tw|net\.tw|ac\.uk|uk\.com|uk\.net|gb\.com|gb\.net|vg|sh|kz|ch|info|ua|gov|name|pro|ie|hk|com\.hk|org\.hk|net\.hk|edu\.hk|us|tk|cd|by|ad|lv|eu\.lv|bz|es|jp|cl|ag|mobi|eu|co\.nz|org\.nz|net\.nz|maori\.nz|iwi\.nz|io|la|md|sc|sg|vc|tw|travel|my|se|tv|pt|com\.pt|edu\.pt|asia|fi|com\.ve|net\.ve|fi|org\.ve|web\.ve|info\.ve|co\.ve|tel|im|gr|ru|net\.ru|org\.ru|hr|com\.hr|ly|xyz)$/);
            }
            function t(e, t) {
              var n = e.charAt(0);
              return t = t.split(n), n === e ? t : t[(e = parseInt(e.substring(1), 10)) < 0 ? t.length + e : e - 1];
            }
            function n(e, t) {
              for (var n, r, i = e.charAt(0), o = t.split("&"), a = [], s = {}, l = e.substring(1), c = 0, u = o.length; c < u; c++) if ("" !== (a = (a = o[c].match(/(.*?)=(.*)/)) || [o[c], o[c], ""])[1].replace(/\s/g, "")) {
                if (a[2] = (r = a[2] || "", f.decodeURIComponent(r.replace(/\+/g, " "))), l === a[1]) return a[2];
                (n = a[1].match(/(.*)\[([0-9]+)\]/)) ? (s[n[1]] = s[n[1]] || [], s[n[1]][n[2]] = a[2]) : s[a[1]] = a[2];
              }
              return i === e ? s : s[l];
            }
            return function (r, i) {
              var o = {};
              if ("tld?" === r) return e();
              if (i = i || window.location.toString(), !r) return i;
              if (r = r.toString(), i.match(/^mailto:([^/].+)/)) a = i.match(/^mailto:([^/].+)/), o.protocol = "mailto", o.email = a[1];else {
                if (i.match(/(.*?)\/#!(.*)/) && (i = (a = i.match(/(.*?)\/#!(.*)/))[1] + a[2]), i.match(/(.*?)#(.*)/) && (a = i.match(/(.*?)#(.*)/), o.hash = a[2], i = a[1]), o.hash && r.match(/^#/)) return n(r, o.hash);
                if (i.match(/(.*?)\?(.*)/) && (a = i.match(/(.*?)\?(.*)/), o.query = a[2], i = a[1]), o.query && r.match(/^\?/)) return n(r, o.query);
                if (i.match(/(.*?):?\/\/(.*)/) && (a = i.match(/(.*?):?\/\/(.*)/), o.protocol = a[1].toLowerCase(), i = a[2]), i.match(/(.*?)(\/.*)/) && (a = i.match(/(.*?)(\/.*)/), o.path = a[2], i = a[1]), o.path = (o.path || "").replace(/^([^/])/, "/$1").replace(/\/$/, ""), r.match(/^[-0-9]+$/) && (r = r.replace(/^([^/])/, "/$1")), r.match(/^\//)) return t(r, o.path.substring(1));
                if ((a = (a = t("/-1", o.path.substring(1))) && a.match(/(.*?)\.(.*)/)) && (o.file = a[0], o.filename = a[1], o.fileext = a[2]), i.match(/(.*):([0-9]+)$/) && (a = i.match(/(.*):([0-9]+)$/), o.port = a[2], i = a[1]), i.match(/(.*?)@(.*)/) && (a = i.match(/(.*?)@(.*)/), o.auth = a[1], i = a[2]), o.auth && (a = o.auth.match(/(.*):(.*)/), o.user = a ? a[1] : o.auth, o.pass = a ? a[2] : void 0), o.hostname = i.toLowerCase(), "." === r.charAt(0)) return t(r, o.hostname);
                e() && (a = o.hostname.match(e())) && (o.tld = a[3], o.domain = a[2] ? a[2] + "." + a[3] : void 0, o.sub = a[1] || void 0);
                var a = o.port ? ":" + o.port : "";
                o.protocol = o.protocol || window.location.protocol.replace(":", ""), o.port = o.port || ("https" === o.protocol ? "443" : "80"), o.protocol = o.protocol || ("443" === o.port ? "https" : "http"), o.basic = o.protocol + "://" + o.hostname + a;
              }
              return r in o ? o[r] : "{}" === r ? o : "";
            };
          }(), f.createString = function (e) {
            for (var t = Math.random().toString(36).substr(2); t.length < e;) t += Math.random().toString(36).substr(2);
            return t.substr(0, e);
          }, f.createAesKey = function () {
            return f.createString(16);
          }, f.generateEncryptyData = function (e, t) {
            if (void 0 === t) return e;
            var n = t.publicKey,
              r = t.version;
            if (void 0 === n || void 0 === r || "undefined" == typeof CryptoJS || "undefined" == typeof JSEncrypt) return e;
            var i = f.createAesKey();
            try {
              var o = CryptoJS.enc.Utf8.parse(i),
                a = CryptoJS.enc.Utf8.parse(JSON.stringify(e)),
                s = f.isUndefined(CryptoJS.pad.Pkcs7) ? CryptoJS.pad.PKCS7 : CryptoJS.pad.Pkcs7;
              return o = CryptoJS.AES.encrypt(a, o, {
                mode: CryptoJS.mode.ECB,
                padding: s
              }).toString(), (s = new JSEncrypt()).setPublicKey(n), !1 === (s = s.encrypt(i)) ? (O.warn("Encryption failed, return the original data"), e) : {
                pkv: r,
                ekey: s,
                payload: o
              };
            } catch (e) {
              O.warn("Encryption failed, return the original data: " + e);
            }
            return e;
          }, f.getUtm = function () {
            var e = {};
            return f.each(k, function (t) {
              try {
                var n = f.getQueryParam(location.href, t);
                n.length && (e[t] = n);
              } catch (e) {
                O.warn("get utm fail: " + e);
              }
            }), JSON.stringify(e);
          }, f.getQueryParam = function (e, t) {
            return t = t.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]"), e = f.decodeURIComponent(e), null === (e = RegExp("[\\?&]" + t + "=([^&#]*)").exec(e)) || e && "string" != typeof e[1] && e[1].length ? "" : f.decodeURIComponent(e[1]);
          }, f.getUtmFromQuery = function (e) {
            var t = {};
            return f.each(k, function (n) {
              e[n] && (t[n] = e[n]);
            }), JSON.stringify(t);
          }, f.indexOf = function (e, t) {
            var n = e.indexOf;
            if (n) return n.call(e, t);
            for (var r = 0; r < e.length; r++) if (t === e[r]) return r;
            return -1;
          }, f.checkCalibration = function (e, t, n) {
            return e;
          };
          var O = "object" === c(O) ? O : {};
          O.info = function () {
            if ("object" === ("undefined" == typeof console ? "undefined" : c(console)) && console.log && O.enabled) try {
              return arguments[0] = "[ThinkingData] Info: ", console.log.apply(console, arguments);
            } catch (e) {
              console.log("[ThinkingData] Info: ");
            }
          }, O.warn = function () {
            if ("object" === ("undefined" == typeof console ? "undefined" : c(console)) && console.log && O.enabled) try {
              return arguments[0] = "[ThinkingData] Warning: " + arguments[0], console.warn.apply(console, arguments);
            } catch (e) {
              console.warn("[ThinkingData] Warning: " + arguments[0]);
            }
          };
          var L = function () {
              function e() {
                u(this, e), this.config = {
                  persistenceName: "thinkingdata",
                  persistenceNameOld: "thinkingdata_mg"
                };
              }
              return d(e, [{
                key: "getConfig",
                value: function () {
                  return this.config;
                }
              }, {
                key: "getStorage",
                value: function (e, t, n) {
                  if (e = localStorage.getItem(e), !t) return f.isJSONString(e) ? JSON.parse(e) : {};
                  n(f.isJSONString(e) ? JSON.parse(e) : {});
                }
              }, {
                key: "setStorage",
                value: function (e, t) {
                  localStorage.setItem(e, t);
                }
              }, {
                key: "removeStorage",
                value: function (e) {
                  localStorage.removeItem(e);
                }
              }, {
                key: "_setSystemProxy",
                value: function (e) {
                  this._sysCallback = e;
                }
              }, {
                key: "getSystemInfo",
                value: function (e) {
                  var t = {
                    mp_platform: "web",
                    system: this._getOs(),
                    screenWidth: window.screen.width,
                    screenHeight: window.screen.height,
                    systemLanguage: navigator.language
                  };
                  this._sysCallback && (t = f.extend(t, this._sysCallback(e))), e.success(t), e.complete();
                }
              }, {
                key: "_getOs",
                value: function () {
                  var e = navigator.userAgent;
                  return /Windows/i.test(e) ? /Phone/.test(e) || /WPDesktop/.test(e) ? "Windows Phone" : "Windows" : /(iPhone|iPad|iPod)/.test(e) ? "iOS" : /Android/.test(e) ? "Android" : /(BlackBerry|PlayBook|BB10)/i.test(e) ? "BlackBerry" : /Mac/i.test(e) ? "MacOS" : /Linux/.test(e) ? "Linux" : /CrOS/.test(e) ? "ChromeOS" : "";
                }
              }, {
                key: "getNetworkType",
                value: function (e) {
                  e.complete();
                }
              }, {
                key: "onNetworkStatusChange",
                value: function () {}
              }, {
                key: "request",
                value: function (e) {
                  var t = {},
                    n = new XMLHttpRequest();
                  if (n.open(e.method, e.url), e.header) for (var r in e.header) n.setRequestHeader(r, e.header[r]);
                  return n.onreadystatechange = function () {
                    4 === n.readyState && 200 === n.status ? (t.statusCode = 200, f.isJSONString(n.responseText) ? t.data = JSON.parse(n.responseText) : t.data = {
                      code: 0,
                      errorLevel: 0
                    }, e.success(t)) : 200 !== n.status && (t.errMsg = "network error", e.fail(t));
                  }, n.ontimeout = function () {
                    t.errMsg = "timeout", e.fail(t);
                  }, n.send(e.data), n;
                }
              }, {
                key: "initAutoTrackInstance",
                value: function (e, t) {
                  this.instance = e, this.autoTrack = t.autoTrack;
                  var n = this;
                  n.onPageShow(), n.autoTrack.appHide && n.instance.timeEvent("ta_page_hide"), "onvisibilitychange" in document && (document.onvisibilitychange = function () {
                    document.hidden ? n.onPageHide(!0) : (n.onPageShow(), n.autoTrack.appHide && n.instance.timeEvent("ta_page_hide"));
                  });
                }
              }, {
                key: "setGlobal",
                value: function (e, t) {
                  window[t] = e;
                }
              }, {
                key: "getAppOptions",
                value: function () {}
              }, {
                key: "showToast",
                value: function () {}
              }, {
                key: "onPageShow",
                value: function () {
                  var e;
                  this.autoTrack.appShow && (e = {}, f.extend(e, this.autoTrack.properties), f.isFunction(this.autoTrack.callback) && f.extend(e, this.autoTrack.callback("appShow")), this.instance._internalTrack("ta_page_show", e));
                }
              }, {
                key: "onPageHide",
                value: function (e) {
                  var t;
                  this.autoTrack.appHide && (t = {}, f.extend(t, this.autoTrack.properties), f.isFunction(this.autoTrack.callback) && f.extend(t, this.autoTrack.callback("appHide")), this.instance._internalTrack("ta_page_hide", t, new Date(), null, e));
                }
              }], [{
                key: "createInstance",
                value: function () {
                  return new e();
                }
              }]), e;
            }(),
            I = function () {
              function e(t, n) {
                u(this, e), this.taInstance = t, this.config = n || {}, this.referrer = "Directly open", this.config.isPlugin ? (t.App = function () {
                  App.apply(this, arguments);
                }, inension(t.Page)) : (t = App, App = this._initAppExtention(t), t = Page, Page = this._initPageExtension(t));
              }
              return d(e, [{
                key: "_initPageExtension",
                value: function (e) {
                  var t = this;
                  return function (n) {
                    var r = n.onShow,
                      i = n.onShareAppMessage;
                    return n.onShow = function (e) {
                      t.onPageShow(), "function" == typeof r && r.call(this, e);
                    }, "function" == typeof i && (n.onShareAppMessage = function (e) {
                      return e = i.call(this, e), t.onPageShare(e);
                    }), e(n);
                  };
                }
              }, {
                key: "_initAppExtention",
                value: function (e) {
                  var t = this;
                  return function (n) {
                    var r = n.onLaunch,
                      i = n.onShow,
                      o = n.onHide;
                    return n.onLaunch = function (e) {
                      t.onAppLaunch(e, this), "function" == typeof r && r.call(this, e);
                    }, n.onShow = function (e) {
                      t.onAppShow(e), "function" == typeof i && i.call(this, e);
                    }, n.onHide = function () {
                      t.onAppHide(), "function" == typeof o && o.call(this);
                    }, e(n);
                  };
                }
              }, {
                key: "onAppLaunch",
                value: function (e, t) {
                  this._setAutoTrackProperties(e), f.isUndefined(t) || (t[this.taInstance.name] = this.taInstance), this.config.appLaunch && (t = {}, e && e.path && (t["#url_path"] = this._getPath(e.path)), e && e.query && (t["#utm"] = f.getUtmFromQuery(e.query)), this.taInstance._internalTrack("ta_mp_launch", t));
                }
              }, {
                key: "onAppShow",
                value: function (e) {
                  var t;
                  this.config.appHide && this.taInstance.timeEvent("ta_mp_hide"), this._setAutoTrackProperties(e), this.config.appShow && (t = {}, e && e.path && (t["#url_path"] = this._getPath(e.path)), e && e.query && (t["#utm"] = f.getUtmFromQuery(e.query)), f.extend(t, this.config.properties), f.isFunction(this.config.callback) && f.extend(t, this.config.callback("appShow")), this.taInstance._internalTrack("ta_mp_show", t));
                }
              }, {
                key: "onAppHide",
                value: function () {
                  var e;
                  this.config.appHide && (e = {
                    "#url_path": this._getCurrentPath()
                  }, f.extend(e, this.config.properties), f.isFunction(this.config.callback) && f.extend(e, this.config.callback("appHide")), this.taInstance._internalTrack("ta_mp_hide", e));
                }
              }, {
                key: "_getCurrentPath",
                value: function () {
                  var e = "Not to get";
                  try {
                    var t = getCurrentPages();
                    e = t[t.length - 1].route;
                  } catch (e) {
                    O.info(e);
                  }
                  return e;
                }
              }, {
                key: "_setAutoTrackProperties",
                value: function (e) {
                  e = {
                    "#scene": e.scene
                  }, this.taInstance._setAutoTrackProperties(e);
                }
              }, {
                key: "_getPath",
                value: function (e) {
                  return "string" == typeof e ? e.replace(/^\//, "") : "Abnormal values";
                }
              }, {
                key: "onPageShare",
                value: function (e) {
                  return this.config.pageShare && this.taInstance._internalTrack("ta_mp_share", {
                    "#url_path": this._getCurrentPath()
                  }), f.isObject(e) ? e : {};
                }
              }, {
                key: "onPageShow",
                value: function () {
                  var e, t;
                  this.config.pageShow && (t = {
                    "#url_path": (e = this._getCurrentPath()) || "The system did not get a value",
                    "#referrer": this.referrer
                  }, this.referrer = e, this.taInstance._internalTrack("ta_mp_view", t));
                }
              }]), e;
            }(),
            P = function () {
              function e(t, n, r) {
                var i = this;
                u(this, e), this.taInstance = t, this.config = n || {}, n = r.getLaunchOptionsSync(), this._onShow(n), this.startTracked = !0, r.onShow(function (e) {
                  i._onShow(e);
                }), r.onHide(function () {
                  var e;
                  i.startTracked = !1, i.config.appHide && (e = {}, f.extend(e, i.config.properties), f.isFunction(i.config.callback) && f.extend(e, i.config.callback("appHide")), i.taInstance._internalTrack("ta_mg_hide", e));
                });
              }
              return d(e, [{
                key: "_onShow",
                value: function (e) {
                  this.startTracked || (this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), e && e.scene && this.taInstance._setAutoTrackProperties({
                    "#scene": e.scene
                  }), this.config.appShow && (e = {}, f.extend(e, this.config.properties), f.isFunction(this.config.callback) && f.extend(e, this.config.callback("appShow")), this.taInstance._internalTrack("ta_mg_show", e)));
                }
              }]), e;
            }(),
            C = function () {
              function e(t, n, r) {
                u(this, e), this.api = t, this.config = n, this._config = r;
              }
              return d(e, [{
                key: "getConfig",
                value: function () {
                  return this.config;
                }
              }, {
                key: "getStorage",
                value: function (e, t, n) {
                  if (!t) {
                    if ("dd_mp" === this._config.platform) {
                      var r = this.api.getStorageSync({
                        key: e
                      });
                      return f.isJSONString(r.data) ? JSON.parse(r.data) : {};
                    }
                    return r = this.api.getStorageSync(e), f.isJSONString(r) ? JSON.parse(r) : {};
                  }
                  this.api.getStorage({
                    key: e,
                    success: function (e) {
                      n(e = f.isJSONString(e.data) ? JSON.parse(e.data) : {});
                    },
                    fail: function () {
                      O.warn("getStorage faild"), n({});
                    }
                  });
                }
              }, {
                key: "setStorage",
                value: function (e, t) {
                  "ali_mp" === this._config.platform || "tb_mp" === this._config.platform || "dd_mp" === this._config.platform ? this.api.setStorageSync({
                    key: e,
                    data: t
                  }) : this.api.setStorageSync(e, t);
                }
              }, {
                key: "removeStorage",
                value: function (e) {
                  f.isFunction(this.api.removeStorage) ? this.api.removeStorage({
                    key: e
                  }) : f.isFunction(this.api.deleteStorage) && this.api.deleteStorage({
                    key: e
                  });
                }
              }, {
                key: "_getPlatform",
                value: function () {
                  return "";
                }
              }, {
                key: "getSystemInfo",
                value: function (e) {
                  var t = this._config.mpPlatform;
                  this.api.getSystemInfo({
                    success: function (n) {
                      f.isFunction(t) ? n.mp_platform = t(n) : n.mp_platform = t, e.success(n), "wechat" === t && e.complete();
                    },
                    complete: function () {
                      e.complete();
                    }
                  });
                }
              }, {
                key: "getNetworkType",
                value: function (e) {
                  f.isFunction(this.api.getNetworkType) ? this.api.getNetworkType({
                    success: function (t) {
                      e.success(t);
                    },
                    complete: function () {
                      e.complete();
                    }
                  }) : (e.success({}), e.complete());
                }
              }, {
                key: "onNetworkStatusChange",
                value: function (e) {
                  f.isFunction(this.api.onNetworkStatusChange) ? this.api.onNetworkStatusChange(e) : e({});
                }
              }, {
                key: "request",
                value: function (e) {
                  if ("ali_mp" !== this._config.platform && "dd_mp" !== this._config.platform) return this.api.request(e);
                  var t = f.extend({}, e);
                  return t.headers = e.header, t.success = function (t) {
                    t.statusCode = t.status, e.success(t);
                  }, t.fail = function (t) {
                    t.errMsg = t.errorMessage, e.fail(t);
                  }, "dd_mp" === this._config.platform ? this.api.httpRequest(t) : this.api.request(t);
                }
              }, {
                key: "initAutoTrackInstance",
                value: function (e, t) {
                  return f.isObject(t.autoTrack) && (t.autoTrack.isPlugin = t.is_plugin), new (this._config.mp ? I : P)(e, t.autoTrack, this.api);
                }
              }, {
                key: "setGlobal",
                value: function (e, t) {
                  this._config.mp ? O.warn("ThinkingAnalytics: we do not set global name for TA instance when you do not enable auto track.") : GameGlobal[t] = e;
                }
              }, {
                key: "getAppOptions",
                value: function (e) {
                  var t = {};
                  try {
                    t = this.api.getLaunchOptionsSync();
                  } catch (e) {
                    O.warn("Cannot get launch options.");
                  }
                  if (f.isFunction(e)) try {
                    this._config.mp ? this.api.onAppShow(e) : this.api.onShow(e);
                  } catch (e) {
                    O.warn("Cannot register onShow callback.");
                  }
                  return t;
                }
              }, {
                key: "showToast",
                value: function (e) {
                  var t;
                  f.isFunction(this.api.showToast) && (t = {
                    title: e
                  }, "dd_mp" !== this._config.platform && "ali_mp" !== this._config.platform || (t.content = e), this.api.showToast(t));
                }
              }], [{
                key: "createInstance",
                value: function () {
                  return this._createInstance("R_CURRENT_PLATFORM");
                }
              }, {
                key: "_createInstance",
                value: function (t) {
                  switch (t) {
                    case "wechat_mp":
                      return new e(wx, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_wechat"
                      }, {
                        mpPlatform: "wechat",
                        mp: !0,
                        platform: t
                      });
                    case "wechat_mg":
                      return new e(wx, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_wechat_game"
                      }, {
                        mpPlatform: "wechat",
                        platform: t
                      });
                    case "qq_mp":
                      return new e(qq, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_qq"
                      }, {
                        mpPlatform: "qq",
                        mp: !0,
                        platform: t
                      });
                    case "qq_mg":
                      return new e(qq, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_qq_game"
                      }, {
                        mpPlatform: "qq",
                        platform: t
                      });
                    case "baidu_mp":
                      return new e(swan, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_swan"
                      }, {
                        mpPlatform: function (e) {
                          return e.host;
                        },
                        mp: !0,
                        platform: t
                      });
                    case "baidu_mg":
                      return new e(swan, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_swan_game"
                      }, {
                        mpPlatform: function (e) {
                          return e.host;
                        },
                        platform: t
                      });
                    case "tt_mg":
                      return new e(tt, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_tt_game"
                      }, {
                        mpPlatform: function (e) {
                          return e.appName;
                        },
                        platform: t
                      });
                    case "tt_mp":
                      return new e(tt, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_tt"
                      }, {
                        mpPlatform: function (e) {
                          return e.appName;
                        },
                        mp: !0,
                        platform: t
                      });
                    case "ali_mp":
                      return new e(my, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_ali"
                      }, {
                        mpPlatform: function (e) {
                          return e.app;
                        },
                        mp: !0,
                        platform: t
                      });
                    case "dd_mp":
                      return new e(dd, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_dd"
                      }, {
                        mpPlatform: "dingding",
                        mp: !0,
                        platform: t
                      });
                    case "bl_mg":
                      return new e(bl, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_mg"
                      }, {
                        mpPlatform: "bilibili",
                        platform: t
                      });
                    case "kuaishou_mp":
                      return new e(ks, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_kuaishou"
                      }, {
                        mpPlatform: "kuaishou",
                        mp: !0,
                        platform: t
                      });
                    case "qh360_mg":
                      return new e(qh, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_qh360"
                      }, {
                        mpPlatform: "qh360",
                        platform: t
                      });
                    case "tb_mp":
                      return new e(my, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_tb"
                      }, {
                        mpPlatform: "tb",
                        mp: !0,
                        platform: t
                      });
                    case "jd_mp":
                      return new e(jd, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_jd"
                      }, {
                        mpPlatform: "jd",
                        mp: !0,
                        platform: t
                      });
                    case "qh360_mp":
                      return new e(qh, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_qh360"
                      }, {
                        mpPlatform: "qh360",
                        mp: !0,
                        platform: t
                      });
                    case "WEB":
                      return new L.createInstance();
                  }
                }
              }]), e;
            }(),
            T = function e(t, n) {
              var r = this;
              u(this, e), this.taInstance = t, this.config = n || {}, this.config.appShow && this.taInstance._internalTrack("ta_mg_show"), this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), qg.onShow(function () {
                var e;
                r.config.appHide && r.taInstance.timeEvent("ta_mg_hide"), r.config.appShow && (e = {}, f.extend(e, r.config.properties), f.isFunction(r.config.callback) && f.extend(e, r.config.callback("appShow")), r.taInstance._internalTrack("ta_mg_show"));
              }), qg.onHide(function () {
                var e;
                r.config.appHide && (e = {}, f.extend(e, r.config.properties), f.isFunction(r.config.callback) && f.extend(e, r.config.callback("appHide")), r.taInstance._internalTrack("ta_mg_hide"));
              });
            },
            A = function () {
              function e() {
                u(this, e), this.config = {
                  persistenceName: "thinkingdata",
                  persistenceNameOld: "thinkingdata_qg_vivo_game",
                  asyncPersistence: !0
                };
              }
              return d(e, [{
                key: "getConfig",
                value: function () {
                  return this.config || {};
                }
              }, {
                key: "getStorage",
                value: function (e, t, n) {
                  if (!t) return t = qg.getStorageSync({
                    key: e
                  }), f.isJSONString(t) ? JSON.parse(t) : {};
                  qg.getStorage({
                    key: e,
                    success: function (e) {
                      n(e = f.isJSONString(e) ? JSON.parse(e) : {});
                    },
                    fail: function () {
                      n({});
                    }
                  });
                }
              }, {
                key: "setStorage",
                value: function (e, t) {
                  qg.setStorage({
                    key: e,
                    value: t
                  });
                }
              }, {
                key: "removeStorage",
                value: function (e) {
                  qg.deleteStorage({
                    key: e
                  });
                }
              }, {
                key: "getSystemInfo",
                value: function (e) {
                  qg.getSystemInfo({
                    success: function (t) {
                      var n = [t.osType, t.osVersionName].join(" ");
                      t.brand = t.manufacturer, t.system = n, t.mp_platform = "vivo_qg", e.success(t);
                    },
                    complete: function () {
                      e.complete();
                    }
                  });
                }
              }, {
                key: "getNetworkType",
                value: function (e) {
                  qg.getNetworkType({
                    success: function (t) {
                      t.networkType = t.type, e.success(t);
                    },
                    complete: function () {
                      e.complete();
                    }
                  });
                }
              }, {
                key: "onNetworkStatusChange",
                value: function (e) {
                  qg.subscribeNetworkStatus({
                    callback: function (t) {
                      t.networkType = t.type, e(t);
                    }
                  });
                }
              }, {
                key: "request",
                value: function (e) {
                  return qg.request({
                    url: e.url,
                    data: e.data,
                    method: e.method,
                    header: e.header,
                    success: function (t) {
                      e.success(t);
                    },
                    fail: function (t) {
                      e.fail(t);
                    }
                  });
                }
              }, {
                key: "initAutoTrackInstance",
                value: function (e, t) {
                  return new T(e, t.autoTrack);
                }
              }, {
                key: "setGlobal",
                value: function (e, t) {
                  globalThis[t] = e;
                }
              }, {
                key: "getAppOptions",
                value: function () {
                  return {};
                }
              }, {
                key: "showToast",
                value: function (e) {
                  qg.showToast({
                    message: e,
                    duration: 0
                  });
                }
              }], [{
                key: "createInstance",
                value: function () {
                  return new e();
                }
              }]), e;
            }(),
            D = function e(t, n, r) {
              var i = this;
              u(this, e), this.taInstance = t, this.config = n || {}, this.config.appShow && (n = {}, f.extend(n, this.config.properties), f.isFunction(this.config.callback) && f.extend(n, this.config.callback("appShow")), this.taInstance._internalTrack("ta_mg_show", n)), this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), r.onShow(function () {
                var e;
                i.config.appHide && i.taInstance.timeEvent("ta_mg_hide"), i.config.appShow && (e = {}, f.extend(e, i.config.properties), f.isFunction(i.config.callback) && f.extend(e, i.config.callback("appShow")), i.taInstance._internalTrack("ta_mg_show", e));
              }), r.onHide(function () {
                var e;
                i.config.appHide && (e = {}, f.extend(e, i.config.properties), f.isFunction(i.config.callback) && f.extend(e, i.config.callback("appHide")), i.taInstance._internalTrack("ta_mg_hide", e));
              });
            },
            E = function () {
              function e(t, n, r) {
                u(this, e), this.api = t, this.config = n, this._config = r;
              }
              return d(e, [{
                key: "getConfig",
                value: function () {
                  return this.config || {};
                }
              }, {
                key: "getStorage",
                value: function (e, t, n) {
                  if (e = localStorage.getItem(e), !t) return f.isJSONString(e) ? JSON.parse(e) : {};
                  n(f.isJSONString(e) ? JSON.parse(e) : {});
                }
              }, {
                key: "setStorage",
                value: function (e, t) {
                  localStorage.setItem(e, t);
                }
              }, {
                key: "removeStorage",
                value: function (e) {
                  localStorage.removeItem(e);
                }
              }, {
                key: "getSystemInfo",
                value: function (e) {
                  var t = this._config.mpPlatform;
                  this.api.getSystemInfo({
                    success: function (n) {
                      n.mp_platform = t, e.success(n);
                    },
                    complete: function () {
                      e.complete();
                    }
                  });
                }
              }, {
                key: "getNetworkType",
                value: function (e) {
                  this.api.getNetworkType({
                    success: function (t) {
                      e.success(t);
                    },
                    complete: function () {
                      e.complete();
                    }
                  });
                }
              }, {
                key: "onNetworkStatusChange",
                value: function (e) {
                  this.api.onNetworkStatusChange({
                    callback: function (t) {
                      e(t);
                    }
                  });
                }
              }, {
                key: "request",
                value: function (e) {
                  var t = {},
                    n = new XMLHttpRequest();
                  if (n.open(e.method, e.url), e.header) for (var r in e.header) n.setRequestHeader(r, e.header[r]);
                  return n.onreadystatechange = function () {
                    4 === n.readyState && 200 === n.status ? (t.statusCode = 200, f.isJSONString(n.responseText) && (t.data = JSON.parse(n.responseText)), e.success(t)) : 200 !== n.status && (t.errMsg = "network error", e.fail(t));
                  }, n.ontimeout = function () {
                    t.errMsg = "timeout", e.fail(t);
                  }, n.send(e.data), n;
                }
              }, {
                key: "initAutoTrackInstance",
                value: function (e, t) {
                  return new D(e, t.autoTrack, this.api);
                }
              }, {
                key: "setGlobal",
                value: function (e, t) {
                  globalThis[t] = e;
                }
              }, {
                key: "getAppOptions",
                value: function () {
                  return this.api.getLaunchOptionsSync();
                }
              }, {
                key: "showToast",
                value: function (e) {
                  this.api.showToast({
                    title: e,
                    icon: "none",
                    duration: 2e3
                  });
                }
              }], [{
                key: "createInstance",
                value: function () {
                  return this._createInstance("R_CURRENT_PLATFORM");
                }
              }, {
                key: "_createInstance",
                value: function (t) {
                  switch (t) {
                    case "oppo":
                      return new e(qg, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_qg_oppo_game"
                      }, {
                        mpPlatform: "oppo_qg"
                      });
                    case "huawei":
                      return new e(hbs, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_qg_huawei_game"
                      }, {
                        mpPlatform: "huawei_qg"
                      });
                    case "mz":
                      return new e(qg, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_qg_mz_game"
                      }, {
                        mpPlatform: "mz"
                      });
                    case "xiaomi":
                      return new e(qg, {
                        persistenceName: "thinkingdata",
                        persistenceNameOld: "thinkingdata_qg"
                      }, {
                        mpPlatform: "xiaomi"
                      });
                  }
                }
              }]), e;
            }(),
            N = function () {
              function e() {
                u(this, e);
              }
              return d(e, null, [{
                key: "createInstance",
                value: function () {
                  var e = Object.freeze({
                    WECHAT_GAME: 104,
                    QQ_PLAY: 105,
                    BAIDU_GAME: 107,
                    VIVO_GAME: 108,
                    OPPO_GAME: 109,
                    HUAWEI_GAME: 110,
                    XIAOMI_GAME: 111,
                    BYTEDANCE_GAME: 117,
                    QTT_GAME: 116,
                    LINKSURE: 119,
                    WECHAT_MINI_GAME: "WECHAT_GAME",
                    BAIDU_MINI_GAME: "BAIDU_MINI_GAME",
                    XIAOMI_QUICK_GAME: "XIAOMI_QUICK_GAME",
                    OPPO_MINI_GAME: "OPPO_MINI_GAME",
                    VIVO_MINI_GAME: "VIVO_MINI_GAME",
                    HUAWEI_QUICK_GAME: "HUAWEI_QUICK_GAME",
                    BYTEDANCE_MINI_GAME: "BYTEDANCE_MINI_GAME",
                    QTT_MINI_GAME: "QTT_MINI_GAME",
                    LINKSURE_MINI_GAME: "LINKSURE_MINI_GAME"
                  });
                  if (cc.sys.platform === e.WECHAT_GAME || cc.sys.platform === e.WECHAT_MINI_GAME) return C._createInstance("wechat_mg");
                  if (cc.sys.platform === e.BAIDU_GAME || cc.sys.platform === e.BAIDU_MIN_GAME) return C._createInstance("baidu_mg");
                  if (cc.sys.platform === e.VIVO_GAME || cc.sys.platform === e.VIVO_MINI_GAME) return A.createInstance();
                  if (cc.sys.platform === e.QQ_PLAY) return C._createInstance("qq_mg");
                  if (cc.sys.platform === e.OPPO_GAME || cc.sys.platform === e.OPPO_MINI_GAME) return E._createInstance("oppo");
                  if (cc.sys.platform === e.HUAWEI_GAME || cc.sys.platform === e.HUAWEI_QUICK_GAME) return E._createInstance("huawei");
                  if (cc.sys.platform === e.XIAOMI_GAME || cc.sys.platform === e.XIAOMI_QUICK_GAME) return E._createInstance("xiaomi");
                  if (cc.sys.platform === e.BYTEDANCE_GAME || cc.sys.platform === e.BYTEDANCE_MINI_GAME) return C._createInstance("tt_mg");
                  var t = L.createInstance();
                  return t._sysCallback = function () {
                    return {
                      system: cc.sys.os.replace(" ", "") + " " + cc.sys.osVersion
                    };
                  }, t.getNetworkType = function (e) {
                    var t = {};
                    switch (cc.sys.getNetworkType()) {
                      case cc.sys.NetworkType.LAN:
                        t.networkType = "WIFI";
                        break;
                      case cc.sys.NetworkType.WWAN:
                        t.networkType = "WWAN";
                        break;
                      default:
                        t.networkType = "NONE";
                    }
                    e.success(t), e.complete();
                  }, t.getSystemInfo = function (e) {
                    var n = {
                      mp_platform: cc.sys.platform.toString(),
                      system: t._getOs(),
                      screenWidth: window.screen.width,
                      screenHeight: window.screen.height
                    };
                    t._sysCallback && (n = f.extend(n, t._sysCallback(e))), e.success(n), e.complete();
                  }, t;
                }
              }]), e;
            }(),
            x = function () {
              function e() {
                u(this, e);
              }
              return d(e, null, [{
                key: "_getCurrentPlatform",
                value: function () {
                  return this.currentPlatform || (this.currentPlatform = N.createInstance());
                }
              }, {
                key: "getConfig",
                value: function () {
                  return this._getCurrentPlatform().getConfig();
                }
              }, {
                key: "getStorage",
                value: function (e, t, n) {
                  return this._getCurrentPlatform().getStorage(e, t, n);
                }
              }, {
                key: "setStorage",
                value: function (e, t) {
                  return this._getCurrentPlatform().setStorage(e, t);
                }
              }, {
                key: "removeStorage",
                value: function (e) {
                  return this._getCurrentPlatform().removeStorage(e);
                }
              }, {
                key: "getSystemInfo",
                value: function (e) {
                  return this._getCurrentPlatform().getSystemInfo(e);
                }
              }, {
                key: "getNetworkType",
                value: function (e) {
                  return this._getCurrentPlatform().getNetworkType(e);
                }
              }, {
                key: "onNetworkStatusChange",
                value: function (e) {
                  this._getCurrentPlatform().onNetworkStatusChange(e);
                }
              }, {
                key: "request",
                value: function (e) {
                  return this._getCurrentPlatform().request(e);
                }
              }, {
                key: "initAutoTrackInstance",
                value: function (e, t) {
                  return this._getCurrentPlatform().initAutoTrackInstance(e, t);
                }
              }, {
                key: "setGlobal",
                value: function (e, t) {
                  e && t && this._getCurrentPlatform().setGlobal(e, t);
                }
              }, {
                key: "getAppOptions",
                value: function (e) {
                  return this._getCurrentPlatform().getAppOptions(e);
                }
              }, {
                key: "showDebugToast",
                value: function (e) {
                  this._getCurrentPlatform().showToast(e);
                }
              }]), e;
            }(),
            j = /^[a-zA-Z][a-zA-Z0-9_]{0,49}$/,
            R = function () {
              function e() {
                u(this, e);
              }
              return d(e, null, [{
                key: "stripProperties",
                value: function (e) {
                  return f.isObject(e) && f.each(e, function (e, t) {
                    f.isString(e) || f.isNumber(e) || f.isDate(e) || f.isBoolean(e) || f.isArray(e) || f.isObject(e) || O.warn("Your data -", t, e, "- format does not meet requirements and may not be stored correctly. Attribute values only support String, Number, Date, Boolean, Array, Object");
                  }), e;
                }
              }, {
                key: "_checkPropertiesKey",
                value: function (e) {
                  var t = !0;
                  return f.each(e, function (e, n) {
                    j.test(n) || (O.warn("Invalid KEY: " + n), t = !1);
                  }), t;
                }
              }, {
                key: "event",
                value: function (e) {
                  return !(!f.isString(e) || !j.test(e)) || (O.warn("Check the parameter format. The eventName must start with an English letter and contain no more than 50 characters including letters, digits, and underscores: " + e), !1);
                }
              }, {
                key: "propertyName",
                value: function (e) {
                  return !(!f.isString(e) || !j.test(e)) || (O.warn("Check the parameter format. PropertyName must start with a letter and contain letters, digits, and underscores (_). The value is a string of no more than 50 characters: " + e), !1);
                }
              }, {
                key: "properties",
                value: function (e) {
                  return this.stripProperties(e), !(e && (f.isObject(e) ? !this._checkPropertiesKey(e) && (O.warn("Check the parameter format. The properties key must start with a letter, contain digits, letters, and underscores (_), and contain a maximum of 50 characters"), 1) : (O.warn("properties can be none, but it must be an object"), 1)));
                }
              }, {
                key: "propertiesMust",
                value: function (e) {
                  return this.stripProperties(e), void 0 === e || !f.isObject(e) || f.isEmptyObject(e) ? (O.warn("properties must be an object with a value"), !1) : !!this._checkPropertiesKey(e) || (O.warn("Check the parameter format. The properties key must start with a letter, contain digits, letters, and underscores (_), and contain a maximum of 50 characters"), !1);
                }
              }, {
                key: "userId",
                value: function (e) {
                  return !(!f.isString(e) || !/^.{1,64}$/.test(e)) || (O.warn("The user ID must be a string of less than 64 characters and cannot be null"), !1);
                }
              }, {
                key: "userAddProperties",
                value: function (e) {
                  if (!this.propertiesMust(e)) return !1;
                  for (var t in e) if (!f.isNumber(e[t])) return O.warn("The attributes of userAdd need to be Number"), !1;
                  return !0;
                }
              }, {
                key: "userAppendProperties",
                value: function (e) {
                  if (!this.propertiesMust(e)) return !1;
                  for (var t in e) if (!f.isArray(e[t])) return O.warn("The attribute of userAppend must be Array"), !1;
                  return !0;
                }
              }]), e;
            }(),
            U = function () {
              function e(t, n, r, i, o) {
                u(this, e), this.data = t, this.serverUrl = n, this.callback = o, this.tryCount = f.isNumber(r) ? r : 1, this.timeout = f.isNumber(i) ? i : 3e3, this.taClassName = "HttpTask";
              }
              return d(e, [{
                key: "run",
                value: function () {
                  var e = this,
                    t = f.createExtraHeaders();
                  t["content-type"] = "application/json";
                  var n = x.request({
                      url: this.serverUrl,
                      method: "POST",
                      data: this.data,
                      header: t,
                      success: function (t) {
                        e.onSuccess(t), clearTimeout(r);
                      },
                      fail: function (t) {
                        e.onFailed(t), clearTimeout(r);
                      }
                    }),
                    r = setTimeout(function () {
                      (f.isObject(n) || f.isPromise(n)) && f.isFunction(n.abort) && n.abort();
                    }, this.timeout);
                }
              }, {
                key: "onSuccess",
                value: function (e) {
                  if (200 === e.statusCode) {
                    var t;
                    switch (e.data.code) {
                      case 0:
                        t = "success";
                        break;
                      case -1:
                        t = "invalid data";
                        break;
                      case -2:
                        t = "invalid APP ID";
                        break;
                      default:
                        t = "Unknown return code";
                    }
                    this.callback({
                      code: e.data.code,
                      msg: t
                    });
                  } else this.callback({
                    code: -3,
                    msg: e.statusCode
                  });
                }
              }, {
                key: "onFailed",
                value: function (e) {
                  0 < --this.tryCount ? this.run() : this.callback({
                    code: -3,
                    msg: e.errMsg
                  });
                }
              }]), e;
            }(),
            M = function () {
              function e(t, n, r, i, o, a, s) {
                u(this, e), this.data = t, this.serverDebugUrl = n, this.callback = s, this.tryCount = f.isNumber(r) ? r : 1, this.timeout = f.isNumber(i) ? i : 3e3, this.dryrun = o, this.deviceId = a, this.taClassName = "HttpTaskDebug";
              }
              return d(e, [{
                key: "run",
                value: function () {
                  var e = this,
                    t = "appid=" + this.data["#app_id"] + "&source=client&dryRun=" + this.dryrun + "&deviceId=" + this.deviceId + "&data=" + encodeURIComponent(JSON.stringify(this.data.data[0])),
                    n = f.createExtraHeaders();
                  n["content-type"] = "application/x-www-form-urlencoded";
                  var r = x.request({
                      url: this.serverDebugUrl,
                      method: "POST",
                      data: t,
                      header: n,
                      success: function (t) {
                        e.onSuccess(t), clearTimeout(i);
                      },
                      fail: function (t) {
                        e.onFailed(t), clearTimeout(i);
                      }
                    }),
                    i = setTimeout(function () {
                      (f.isObject(r) || f.isPromise(r)) && f.isFunction(r.abort) && r.abort();
                    }, this.timeout);
                }
              }, {
                key: "onSuccess",
                value: function (e) {
                  if (200 === e.statusCode) {
                    var t;
                    if (0 === e.data.errorLevel) t = "Verify data success.";else if (1 === e.data.errorLevel) {
                      for (var n = e.data.errorProperties, r = "", i = 0; i < n.length; i++) {
                        var o = n[i].errorReason;
                        r = r + " propertyName:" + n[i].propertyName + " errorReasons:" + o + "\n";
                      }
                      t = "Debug data error. errorLevel:" + e.data.errorLevel + " reason:" + r;
                    } else 2 !== e.data.errorLevel && -1 !== e.data.errorLevel || (t = "Debug data error. errorLevel:" + e.data.errorLevel + " reason:" + e.data.errorReasons);
                    O.info(t), this.callback({
                      code: e.data.errorLevel,
                      msg: t
                    });
                  } else this.callback({
                    code: -3,
                    msg: e.statusCode
                  });
                }
              }, {
                key: "onFailed",
                value: function (e) {
                  0 < --this.tryCount ? this.run() : this.callback({
                    code: -3,
                    msg: e.errMsg
                  });
                }
              }]), e;
            }(),
            F = new (function () {
              function e() {
                u(this, e), this.items = [], this.isRunning = !1, this.showDebug = !1;
              }
              return d(e, [{
                key: "enqueue",
                value: function (e, t, n, r) {
                  r = !(3 < arguments.length && void 0 !== r) || r;
                  var i = this;
                  t = "debug" === n.debugMode ? new M(e, t, n.maxRetries, n.sendTimeout, 0, n.deviceId, function (e) {
                    i.isRunning = !1, f.isFunction(n.callback) && n.callback(e), i._runNext(), !1 === i.showDebug && (0 !== e.code && 1 !== e.code && 2 !== e.code || (i.showDebug = !0, f.isFunction(x.showDebugToast) && x.showDebugToast("The current mode is Debug")));
                  }) : "debugOnly" === n.debugMode ? new M(e, t, n.maxRetries, n.sendTimeout, 1, n.deviceId, function (e) {
                    i.isRunning = !1, f.isFunction(n.callback) && n.callback(e), i._runNext(), !1 === i.showDebug && (0 !== e.code && 1 !== e.code && 2 !== e.code || (i.showDebug = !0, f.isFunction(x.showDebugToast) && x.showDebugToast("The current mode is debugOnly")));
                  }) : new U(JSON.stringify(e), t, n.maxRetries, n.sendTimeout, function (e) {
                    i.isRunning = !1, f.isFunction(n.callback) && n.callback(e), i._runNext();
                  }), !0 === r ? (this.items.push(t), this._runNext()) : t.run();
                }
              }, {
                key: "_dequeue",
                value: function () {
                  return this.items.shift();
                }
              }, {
                key: "_runNext",
                value: function () {
                  if (0 < this.items.length && !this.isRunning) {
                    if (this.isRunning = !0, s("0x5") !== this.items[0].taClassName) this._dequeue().run();else {
                      var e = this.items.splice(0, this.items.length),
                        t = e[0],
                        n = JSON.parse(t.data),
                        r = n["#app_id"],
                        i = [];
                      i.push(t.callback);
                      for (var o = 1; o < e.length; o++) {
                        var a = e[o],
                          l = JSON.parse(a.data);
                        l["#app_id"] === r && t.serverUrl === a.serverUrl ? (n.data = n.data.concat(l.data), i.push(a.callback)) : this.items.push(a);
                      }
                      var c = new Date().getTime();
                      n["#flush_time"] = c, new U(JSON.stringify(n), t.serverUrl, t.tryCount, t.timeout, function (e) {
                        for (var t in i) Object.hasOwnProperty.call(i, t) && (0, i[t])(e);
                      }).run();
                    }
                  }
                }
              }]), e;
            }())(),
            B = {
              name: "thinkingdata",
              is_plugin: !1,
              maxRetries: 3,
              sendTimeout: 3e3,
              enablePersistence: !0,
              asyncPersistence: !1,
              enableLog: !0,
              strict: !1,
              debugMode: "none",
              enableCalibrationTime: !1
            },
            q = {
              properties: {
                "#lib": "MG",
                "#lib_version": h
              },
              initDeviceId: function (e) {
                f.isString(e) && (this.properties["#device_id"] = e);
              },
              getSystemInfo: function (e) {
                var t = this;
                x.onNetworkStatusChange(function (e) {
                  t.properties["#network_type"] = e.networkType;
                }), x.getNetworkType({
                  success: function (e) {
                    t.properties["#network_type"] = e.networkType;
                  },
                  complete: function () {
                    x.getSystemInfo({
                      success: function (e) {
                        var n = e.system ? e.system.replace(/\s+/g, " ").split(" ") : [];
                        n = {
                          "#manufacturer": e.brand,
                          "#device_model": e.model,
                          "#screen_width": Number(e.screenWidth),
                          "#screen_height": Number(e.screenHeight),
                          "#os": n[0],
                          "#os_version": n[1],
                          "#mp_platform": e.mp_platform,
                          "#system_language": e.systemLanguage
                        }, f.extend(t.properties, n), f.setMpPlatform(e.mp_platform);
                      },
                      complete: function () {
                        e();
                      }
                    });
                  }
                });
              }
            },
            V = function () {
              function e(t, n) {
                var r = this;
                u(this, e), this.enabled = t.enablePersistence, this.enabled ? (t.isChildInstance ? (this.name = t.persistenceName + "_" + t.name, this.nameOld = t.persistenceNameOld + "_" + t.name) : (this.name = t.persistenceName, this.nameOld = t.persistenceNameOld), t.asyncPersistence ? (this._state = {}, x.getStorage(this.name, !0, function (e) {
                  f.isEmptyObject(e) ? x.getStorage(r.nameOld, !0, function (e) {
                    r._state = f.extend2Layers({}, e, r._state), r._init(t, n), r._save();
                  }) : (r._state = f.extend2Layers({}, e, r._state), r._init(t, n), r._save());
                })) : (this._state = x.getStorage(this.name) || {}, f.isEmptyObject(this._state) && (this._state = x.getStorage(this.nameOld) || {}), this._init(t, n))) : (this._state = {}, this._init(t, n));
              }
              return d(e, [{
                key: "_init",
                value: function (e, t) {
                  this.getDistinctId() || this.setDistinctId(f.UUID()), e.isChildInstance || (this.getDeviceId() || this._setDeviceId(f.UUID()), q.initDeviceId(this.getDeviceId())), this.initComplete = !0, "function" == typeof t && t(), this._save();
                }
              }, {
                key: "_save",
                value: function () {
                  this.enabled && this.initComplete && x.setStorage(this.name, JSON.stringify(this._state));
                }
              }, {
                key: "_set",
                value: function (e, t) {
                  var n,
                    r = this;
                  "string" == typeof e ? (n = {})[e] = t : "object" === c(e) && (n = e), f.each(n, function (e, t) {
                    r._state[t] = e;
                  }), this._save();
                }
              }, {
                key: "_get",
                value: function (e) {
                  return this._state[e];
                }
              }, {
                key: "setEventTimer",
                value: function (e, t) {
                  var n = this._state.event_timers || {};
                  n[e] = t, this._set("event_timers", n);
                }
              }, {
                key: "removeEventTimer",
                value: function (e) {
                  var t = (this._state.event_timers || {})[e];
                  return f.isUndefined(t) || (delete this._state.event_timers[e], this._save()), t;
                }
              }, {
                key: "getDeviceId",
                value: function () {
                  return this._state.device_id;
                }
              }, {
                key: "_setDeviceId",
                value: function (e) {
                  this.getDeviceId() ? O.warn("cannot modify the device id.") : this._set("device_id", e);
                }
              }, {
                key: "getDistinctId",
                value: function () {
                  return this._state.distinct_id;
                }
              }, {
                key: "setDistinctId",
                value: function (e) {
                  this._set("distinct_id", e);
                }
              }, {
                key: "getAccountId",
                value: function () {
                  return this._state.account_id;
                }
              }, {
                key: "setAccountId",
                value: function (e) {
                  this._set("account_id", e);
                }
              }, {
                key: "getSuperProperties",
                value: function () {
                  return this._state.props || {};
                }
              }, {
                key: "setSuperProperties",
                value: function (e, t) {
                  e = t ? e : f.extend(this.getSuperProperties(), e), this._set("props", e);
                }
              }]), e;
            }(),
            H = function () {
              function e(t, n) {
                u(this, e), this.config = t, this.ta = n, this.timer = null, this.batchConfig = f.extend({
                  size: 5,
                  interval: 5e3,
                  storageLimit: 200
                }, this.config.batchConfig), this.batchConfig.size < 1 && (this.batchConfig.size = 1), 30 < this.batchConfig.size && (this.batchConfig.size = 30), this.tabKey = "tab_tampsdk_" + this.config.appId, this.storageLimit = this.batchConfig.storageLimit, this.isRequest = !1, this.trackList = [], this.needFlush = !1;
              }
              return d(e, [{
                key: "batchInterval",
                value: function () {
                  var e = this;
                  e.timer = setTimeout(function () {
                    e.recycle(), e.send(), clearTimeout(e.timer), e.batchInterval();
                  }, this.batchConfig.interval);
                }
              }, {
                key: "add",
                value: function (e) {
                  if (this.isRequest) this.trackList.push(e);else {
                    var t = e,
                      n = "tampsdk_" + this.config.appId + "_" + String(f.UUID());
                    if (e = x.getStorage(this.tabKey), f.isArray(e) || (e = []), e.length <= this.storageLimit) e.push(n), x.setStorage(this.tabKey, JSON.stringify(e)), x.setStorage(n, JSON.stringify(t));else {
                      var r = e.splice(0, 20);
                      console.log("deleted events data:" + r), e.push(n), x.setStorage(this.tabKey, JSON.stringify(e)), x.setStorage(n, JSON.stringify(t)), t = {};
                      for (var i = [], o = 0; o < r.length; o++) {
                        var a = x.getStorage(r[o]);
                        i.push(a);
                      }
                      t.data = i, t["#app_id"] = this.config.appId, this.request(t, r);
                    }
                  }
                }
              }, {
                key: "flush",
                value: function () {
                  clearTimeout(this.timer), this.send(), this.batchInterval();
                }
              }, {
                key: "send",
                value: function () {
                  if (this.isRequest) this.needFlush = !0;else {
                    var e = x.getStorage(this.tabKey);
                    if (e && e.length) {
                      for (var t = {}, n = [], r = [], i = e.length < this.batchConfig.size ? e.length : this.batchConfig.size, o = 0; o < i; o++) {
                        var a = x.getStorage(e[o]);
                        n.push(a), r.push(e[o]);
                      }
                      t.data = n, t["#app_id"] = this.config.appId, this.request(t, r);
                    }
                  }
                }
              }, {
                key: "request",
                value: function (e, t) {
                  var n = this;
                  O.info("Flush data: " + JSON.stringify(e)), n.isRequest = !0, F.enqueue(e, this.ta.serverUrl, {
                    maxRetries: this.config.maxRetries,
                    sendTimeout: this.config.sendTimeout,
                    callback: function (e) {
                      0 === e.code && n.remove(t), n.isRequest = !1;
                      for (var r = 0; r < n.trackList.length; r++) n.add(n.trackList[r]);
                      n.trackList = [], n.needFlush && (n.needFlush = !1, n.flush());
                    },
                    debugMode: this.config.debugMode,
                    deviceId: this.ta.getDeviceId()
                  });
                }
              }, {
                key: "remove",
                value: function (e) {
                  var t = x.getStorage(this.tabKey);
                  if (t) {
                    for (var n = 0; n < e.length; n++) {
                      var r = f.indexOf(t, e[n]);
                      -1 < r && t.splice(r, 1), x.removeStorage(e[n]);
                    }
                    x.setStorage(this.tabKey, JSON.stringify(t));
                  }
                }
              }, {
                key: "recycle",
                value: function () {}
              }]), e;
            }(),
            J = function () {
              function e(t) {
                u(this, e), t.appId = t.appId ? f.checkAppId(t.appId) : f.checkAppId(t.appid), t.serverUrl = t.serverUrl ? f.checkUrl(t.serverUrl) : f.checkUrl(t.server_url);
                var n = f.extend({}, B, x.getConfig());
                f.isObject(t) ? this.config = f.extend(n, t) : this.config = n, this[s("0xb")](this.config);
              }
              return d(e, [{
                key: "_init",
                value: function (e) {
                  var t = this;
                  this.name = e.name, this.appId = e.appId || e.appid;
                  var n = e.serverUrl || e.server_url;
                  this.serverUrl = n + "/sync_xcx", this.serverDebugUrl = n + "/data_debug", this.configUrl = n + "/config", this.autoTrackProperties = {}, this._queue = [], this.updateConfig(this.configUrl, this.appId), e.isChildInstance ? this._state = {} : (O.enabled = e.enableLog, this.instances = [], this._state = {
                    getSystemInfo: !1,
                    initComplete: !1
                  }, x.setGlobal(this, this.name)), this.store = new V(e, function () {
                    t.config.asyncPersistence && f.isFunction(t.config.persistenceComplete) && t.config.persistenceComplete(t), t._updateState();
                  }), this.enabled = !f.isBoolean(this.store._get("ta_enabled")) || this.store._get("ta_enabled"), this.isOptOut = !!f.isBoolean(this.store._get("ta_isOptOut")) && this.store._get("ta_isOptOut"), !e.isChildInstance && e.autoTrack && (this.autoTrack = x.initAutoTrackInstance(this, e)), void 0 !== this.config.enableBatch && !1 !== this.config.enableBatch && (this.batchConsumer = new H(this.config, this), this.batchConsumer.batchInterval());
                }
              }, {
                key: "initSystemInfo",
                value: function () {
                  var e = this;
                  this.config.isChildInstance || q.getSystemInfo(function () {
                    e._updateState({
                      getSystemInfo: !0
                    });
                  });
                }
              }, {
                key: "updateConfig",
                value: function (e, t) {
                  var n = this,
                    r = f.createExtraHeaders();
                  r["content-type"] = "application/json";
                  var i = x.request({
                    url: e + "?appid=" + t,
                    method: "GET",
                    header: r,
                    success: function (e) {
                      f.isUndefined(e) || f.isUndefined(e.data) || (O.info("Get remote config success(" + t + ") :" + JSON.stringify(e.data)), f.isUndefined(e.data.data) || (n.config.syncBatchSize = e.data.data.sync_batch_size, n.config.syncInterval = e.data.data.sync_interval, n.config.disableEventList = e.data.data.disable_event_list, f.isUndefined(e.data.data.secret_key) || (e = e.data.data.secret_key, n.config.secretKey = {
                        publicKey: e.key,
                        version: e.version
                      })));
                    },
                    fail: function (e) {
                      O.info("Get remote config fail(" + t + ") :" + e.errMsg);
                    }
                  });
                  setTimeout(function () {
                    (f.isObject(i) || f.isPromise(i)) && f.isFunction(i.abort) && i.abort();
                  }, 3e3);
                }
              }, {
                key: "initInstance",
                value: function (t, n) {
                  if (this.config.isChildInstance) O.warn("initInstance() cannot be called on child instance");else {
                    if (f.isString(t) && t !== this.name && f.isUndefined(this[t])) return n = new e(f.extend({}, this.config, {
                      enablePersistence: !1,
                      isChildInstance: !0,
                      name: t
                    }, n)), this[t] = n, this.instances.push(t), this[t]._state = this._state, n;
                    O.warn("initInstance() failed due to the name is invalid: " + t);
                  }
                }
              }, {
                key: "lightInstance",
                value: function (e) {
                  return this[e];
                }
              }, {
                key: "_setAutoTrackProperties",
                value: function (e) {
                  f.extend(this.autoTrackProperties, e);
                }
              }, {
                key: "init",
                value: function () {
                  if (this.initSystemInfo(), this._state.initComplete) return !1;
                  this._updateState({
                    initComplete: !0
                  }), O.info("TDAnalytics SDK initialize success, AppId = " + this.config.appId + ", ServerUrl = " + this.config.serverUrl + ", Mode = " + this.config.model + ", DeviceId = " + this.getDeviceId() + ", Lib = MG, LibVersion = " + h);
                }
              }, {
                key: "_isReady",
                value: function () {
                  return this._state.getSystemInfo && this._state.initComplete && this.store.initComplete && this.getDeviceId();
                }
              }, {
                key: "_updateState",
                value: function (e) {
                  var t = this;
                  f.isObject(e) && f.extend(this._state, e), this._onStateChange(), f.each(this.instances, function (e) {
                    t[e]._onStateChange();
                  });
                }
              }, {
                key: "_onStateChange",
                value: function () {
                  var e = this;
                  this._isReady() && this._queue && 0 < this._queue.length && (f.each(this._queue, function (t) {
                    e[t[0]].apply(e, m.call(t[1]));
                  }), this._queue = []);
                }
              }, {
                key: "_hasDisabled",
                value: function () {
                  var e = !this.enabled || this.isOptOut;
                  return e && O.info("SDK is Pause or Stop!"), e;
                }
              }, {
                key: "_sendRequest",
                value: function (e, t, n) {
                  if (!this._hasDisabled()) {
                    if (f.isUndefined(this.config.disableEventList) || !this.config.disableEventList.includes(e.eventName)) {
                      t = f.isDate(t) ? t : new Date();
                      var r = {
                        data: [{
                          "#type": e.type,
                          "#time": f.formatDate(t),
                          "#distinct_id": this.store.getDistinctId()
                        }]
                      };
                      this.store.getAccountId() && (r.data[0]["#account_id"] = this.store.getAccountId()), "track" === e.type || "track_update" === e.type || "track_overwrite" === e.type ? (r.data[0]["#event_name"] = e.eventName, "track_update" === e.type || "track_overwrite" === e.type ? r.data[0]["#event_id"] = e.extraId : e.firstCheckId && (r.data[0]["#first_check_id"] = e.firstCheckId), r.data[0].properties = f.extend({
                        "#zone_offset": 0 - t.getTimezoneOffset() / 60
                      }, q.properties, this.autoTrackProperties, this.store.getSuperProperties(), this.dynamicProperties ? this.dynamicProperties() : {}), t = this.store.removeEventTimer(e.eventName), f.isUndefined(t) || (86400 < (i = parseFloat(((i = new Date().getTime() - t) / 1e3).toFixed(3))) ? i = 86400 : i < 0 && (i = 0), r.data[0].properties["#duration"] = i)) : r.data[0].properties = {}, f.isObject(e.properties) && !f.isEmptyObject(e.properties) && f.extend(r.data[0].properties, e.properties), f.searchObjDate(r.data[0]), 1 < this.config.maxRetries && (r.data[0]["#uuid"] = f.UUIDv4()), r["#app_id"] = this.appId, O.info("Tracking data, " + JSON.stringify(r, null, 4));
                      var i = "debug" === this.config.debugMode || "debugOnly" === this.config.debugMode ? this.serverDebugUrl : this.serverUrl;
                      if (f.isBoolean(this.config.enableEncrypt) && !0 === this.config.enableEncrypt && (r.data[0] = f.generateEncryptyData(r.data[0], this.config.secretKey)), this.batchConsumer && "none" === this.config.debugMode && !n) return this.batchConsumer.add(r.data[0]), void (f.isFunction(e.onComplete) && e.onComplete({
                        code: 0,
                        msg: "success"
                      }));
                      n ? (n = new FormData(), "debug" === this.config.debugMode || "debugOnly" === this.config.debugMode ? (n.append("source", "client"), n.append("appid", this.appId), n.append("dryRun", "debugOnly" === this.config.debugMode ? 1 : 0), n.append("deviceId", this.getDeviceId()), n.append("data", JSON.stringify(r.data[0])), navigator.sendBeacon(i, n)) : (n = new Date().getTime(), r["#flush_time"] = n, navigator.sendBeacon(i, JSON.stringify(r))), f.isFunction(e.onComplete) && e.onComplete({
                        statusCode: 200
                      })) : F.enqueue(r, i, {
                        maxRetries: this.config.maxRetries,
                        sendTimeout: this.config.sendTimeout,
                        callback: e.onComplete,
                        debugMode: this.config.debugMode,
                        deviceId: this.getDeviceId()
                      });
                    } else O.info("Disabled Event : " + e.eventName);
                  }
                }
              }, {
                key: "_isObjectParams",
                value: function (e) {
                  return f.isObject(e) && f.isFunction(e.onComplete);
                }
              }, {
                key: "track",
                value: function (e, t, n, r) {
                  var i;
                  this._hasDisabled() || (this._isObjectParams(e) && (e = (i = e).eventName, t = i.properties, n = i.time, r = i.onComplete), R.event(e) && R.properties(t) || !this.config.strict ? this._internalTrack(e, t, n, r) : f.isFunction(r) && r({
                    code: -1,
                    msg: "invalid parameters"
                  }));
                }
              }, {
                key: "trackUpdate",
                value: function (e) {
                  var t, n;
                  this._hasDisabled() || (e && e.eventId && (R.event(e.eventName) && R.properties(e.properties) || !this.config.strict) ? this._isReady() ? (t = f.checkCalibration(e.properties, e.time, this.config.enableCalibrationTime), n = f.isDate(e.time) ? e.time : new Date(), this._sendRequest({
                    type: "track_update",
                    eventName: e.eventName,
                    properties: t,
                    onComplete: e.onComplete,
                    extraId: e.eventId
                  }, n)) : this._queue.push(["trackUpdate", [e]]) : (O.warn("Invalide parameter for trackUpdate: you should pass an object contains eventId to trackUpdate()"), f.isFunction(e.onComplete) && e.onComplete({
                    code: -1,
                    msg: "invalid parameters"
                  })));
                }
              }, {
                key: "trackOverwrite",
                value: function (e) {
                  var t, n;
                  this._hasDisabled() || (e && e.eventId && (R.event(e.eventName) && R.properties(e.properties) || !this.config.strict) ? this._isReady() ? (t = f.checkCalibration(e.properties, e.time, this.config.enableCalibrationTime), n = f.isDate(e.time) ? e.time : new Date(), this._sendRequest({
                    type: "track_overwrite",
                    eventName: e.eventName,
                    properties: t,
                    onComplete: e.onComplete,
                    extraId: e.eventId
                  }, n)) : this._queue.push(["trackOverwrite", [e]]) : (O.warn("Invalide parameter for trackOverwrite: you should pass an object contains eventId to trackOverwrite()"), f.isFunction(e.onComplete) && e.onComplete({
                    code: -1,
                    msg: "invalid parameters"
                  })));
                }
              }, {
                key: "trackFirstEvent",
                value: function (e) {
                  var t, n;
                  this._hasDisabled() || (e && e.eventName && (R.event(e.eventName) && R.properties(e.properties) || !this.config.strict) ? this._isReady() ? (t = f.checkCalibration(e.properties, e.time, this.config.enableCalibrationTime), n = f.isDate(e.time) ? e.time : new Date(), this._sendRequest({
                    type: "track",
                    eventName: e.eventName,
                    properties: t,
                    onComplete: e.onComplete,
                    firstCheckId: e.firstCheckId || this.getDeviceId()
                  }, n)) : this._queue.push(["trackFirstEvent", [e]]) : (O.warn("Invalide parameter for trackFirstEvent: you should pass an object contains eventName to trackFirstEvent()"), f.isFunction(e.onComplete) && e.onComplete({
                    code: -1,
                    msg: "invalid parameters"
                  })));
                }
              }, {
                key: "_internalTrack",
                value: function (e, t, n, r, i) {
                  var o;
                  this._hasDisabled() || (o = f.checkCalibration(t, n, this.config.enableCalibrationTime), n = f.isDate(n) ? n : new Date(), this._isReady() ? this._sendRequest({
                    type: "track",
                    eventName: e,
                    properties: o,
                    onComplete: r
                  }, n, i) : this._queue.push(["_internalTrack", [e, t, n, r]]));
                }
              }, {
                key: "userSet",
                value: function (e, t, n) {
                  var r;
                  this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, n = r.onComplete), R.propertiesMust(e) || !this.config.strict ? (t = f.isDate(t) ? t : new Date(), this._isReady() ? this._sendRequest({
                    type: "user_set",
                    properties: e,
                    onComplete: n
                  }, t) : this._queue.push(["userSet", [e, t, n]])) : (O.warn("calling userSet failed due to invalid arguments"), f.isFunction(n) && n({
                    code: -1,
                    msg: "invalid parameters"
                  })));
                }
              }, {
                key: "userSetOnce",
                value: function (e, t, n) {
                  var r;
                  this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, n = r.onComplete), R.propertiesMust(e) || !this.config.strict ? (t = f.isDate(t) ? t : new Date(), this._isReady() ? this._sendRequest({
                    type: "user_setOnce",
                    properties: e,
                    onComplete: n
                  }, t) : this._queue.push(["userSetOnce", [e, t, n]])) : (O.warn("calling userSetOnce failed due to invalid arguments"), f.isFunction(n) && n({
                    code: -1,
                    msg: "invalid parameters"
                  })));
                }
              }, {
                key: "userUnset",
                value: function (e, t, n) {
                  var r;
                  this._hasDisabled() || (this._isObjectParams(r) && (e = r.property, t = r.time, n = r.onComplete), R.propertyName(e) || !this.config.strict ? (t = f.isDate(t) ? t : new Date(), this._isReady() ? ((r = {})[e] = 0, this._sendRequest({
                    type: "user_unset",
                    properties: r,
                    onComplete: n
                  }, t)) : this._queue.push(["userUnset", [e, n, t]])) : (O.warn("calling userUnset failed due to invalid arguments"), f.isFunction(n) && n({
                    code: -1,
                    msg: "invalid parameters"
                  })));
                }
              }, {
                key: "userDel",
                value: function (e, t) {
                  var n;
                  this._hasDisabled() || (this._isObjectParams(e) && (e = (n = e).time, t = n.onComplete), e = f.isDate(e) ? e : new Date(), this._isReady() ? this._sendRequest({
                    type: "user_del",
                    onComplete: t
                  }, e) : this._queue.push(["userDel", [e, t]]));
                }
              }, {
                key: "userAdd",
                value: function (e, t, n) {
                  var r;
                  this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, n = r.onComplete), R.userAddProperties(e) || !this.config.strict ? (t = f.isDate(t) ? t : new Date(), this._isReady() ? this._sendRequest({
                    type: "user_add",
                    properties: e,
                    onComplete: n
                  }, t) : this._queue.push(["userAdd", [e, t, n]])) : (O.warn("calling userAdd failed due to invalid arguments"), f.isFunction(n) && n({
                    code: -1,
                    msg: "invalid parameters"
                  })));
                }
              }, {
                key: "userAppend",
                value: function (e, t, n) {
                  var r;
                  this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, n = r.onComplete), R.userAppendProperties(e) || !this.config.strict ? (t = f.isDate(t) ? t : new Date(), this._isReady() ? this._sendRequest({
                    type: "user_append",
                    properties: e,
                    onComplete: n
                  }, t) : this._queue.push(["userAppend", [e, t, n]])) : (O.warn("calling userAppend failed due to invalid arguments"), f.isFunction(n) && n({
                    code: -1,
                    msg: "invalid parameters"
                  })));
                }
              }, {
                key: "userUniqAppend",
                value: function (e, t, n) {
                  var r;
                  this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, n = r.onComplete), R.userAppendProperties(e) || !this.config.strict ? (t = f.isDate(t) ? t : new Date(), this._isReady() ? this._sendRequest({
                    type: "user_uniq_append",
                    properties: e,
                    onComplete: n
                  }, t) : this._queue.push(["userUniqAppend", [e, t, n]])) : (O.warn("calling userAppend failed due to invalid arguments"), f.isFunction(n) && n({
                    code: -1,
                    msg: "invalid parameters"
                  })));
                }
              }, {
                key: "flush",
                value: function () {
                  this.batchConsumer && "none" === this.config.debugMode && this.batchConsumer.flush();
                }
              }, {
                key: "authorizeOpenID",
                value: function (e) {
                  this.identify(e);
                }
              }, {
                key: "identify",
                value: function (e) {
                  if (!this._hasDisabled()) {
                    if ("number" == typeof e) e = String(e);else if ("string" != typeof e) return !1;
                    this.store.setDistinctId(e), O.info("Setting distinct ID, DistinctId = " + e);
                  }
                }
              }, {
                key: "getDistinctId",
                value: function () {
                  return this.store.getDistinctId();
                }
              }, {
                key: "login",
                value: function (e) {
                  if (!this._hasDisabled()) {
                    if ("number" == typeof e) e = String(e);else if ("string" != typeof e) return !1;
                    this.store.setAccountId(e), O.info("Login SDK, AccountId = " + e);
                  }
                }
              }, {
                key: "getAccountId",
                value: function () {
                  return this.store.getAccountId();
                }
              }, {
                key: "logout",
                value: function () {
                  this._hasDisabled() || (this.store.setAccountId(null), O.info("Logout SDK"));
                }
              }, {
                key: "setSuperProperties",
                value: function (e) {
                  this._hasDisabled() || (R.propertiesMust(e) || !this.config.strict ? this.store.setSuperProperties(e) : O.warn("setSuperProperties parameter must be a valid property value"));
                }
              }, {
                key: "clearSuperProperties",
                value: function () {
                  this._hasDisabled() || this.store.setSuperProperties({}, !0);
                }
              }, {
                key: "unsetSuperProperty",
                value: function (e) {
                  var t;
                  this._hasDisabled() || f.isString(e) && (delete (t = this.getSuperProperties())[e], this.store.setSuperProperties(t, !0));
                }
              }, {
                key: "getSuperProperties",
                value: function () {
                  return this.store.getSuperProperties();
                }
              }, {
                key: "getPresetProperties",
                value: function () {
                  var e = q.properties,
                    t = {},
                    n = e["#os"];
                  t.os = f.isUndefined(n) ? "" : n, n = e["#screen_width"], t.screenWidth = f.isUndefined(n) ? 0 : n, n = e["#screen_height"], t.screenHeight = f.isUndefined(n) ? 0 : n, n = e["#network_type"], t.networkType = f.isUndefined(n) ? "" : n, n = e["#device_model"], t.deviceModel = f.isUndefined(n) ? "" : n, n = e["#os_version"], t.osVersion = f.isUndefined(n) ? "" : n, t.deviceId = this.getDeviceId();
                  var r = 0 - new Date().getTimezoneOffset() / 60;
                  return t.zoneOffset = r, e = e["#manufacturer"], t.manufacturer = f.isUndefined(e) ? "" : e, t.toEventPresetProperties = function () {
                    return {
                      "#device_model": t.deviceModel,
                      "#device_id": t.deviceId,
                      "#screen_width": t.screenWidth,
                      "#screen_height": t.screenHeight,
                      "#os": t.os,
                      "#os_version": t.osVersion,
                      "#network_type": t.networkType,
                      "#zone_offset": r,
                      "#manufacturer": t.manufacturer
                    };
                  }, t;
                }
              }, {
                key: "setDynamicSuperProperties",
                value: function (e) {
                  this._hasDisabled() || ("function" == typeof e ? R.properties(e()) || !this.config.strict ? this.dynamicProperties = e : O.warn("A dynamic public property must return a valid property value") : O.warn("setDynamicSuperProperties parameter must be a function type"));
                }
              }, {
                key: "timeEvent",
                value: function (e, t) {
                  this._hasDisabled() || (t = f.isDate(t) ? t : new Date(), this._isReady() ? R.event(e) || !this.config.strict ? this.store.setEventTimer(e, t.getTime()) : O.warn("calling timeEvent failed due to invalid eventName: " + e) : this._queue.push(["timeEvent", [e, t]]));
                }
              }, {
                key: "getDeviceId",
                value: function () {
                  return q.properties["#device_id"];
                }
              }, {
                key: "enableTracking",
                value: function (e) {
                  this.enabled = e, this.store._set("ta_enabled", e);
                }
              }, {
                key: "optOutTracking",
                value: function () {
                  this.store.setSuperProperties({}, !0), this.store.setDistinctId(f.UUID()), this.store.setAccountId(null), this._queue.splice(0, this._queue.length), this.isOptOut = !0, this.store._set("ta_isOptOut", !0);
                }
              }, {
                key: "optOutTrackingAndDeleteUser",
                value: function () {
                  var e = new Date();
                  this._sendRequest({
                    type: "user_del"
                  }, e), this.optOutTracking();
                }
              }, {
                key: "optInTracking",
                value: function () {
                  this.isOptOut = !1, this.store._set("ta_isOptOut", !1);
                }
              }, {
                key: "setTrackStatus",
                value: function (e) {
                  switch (e) {
                    case "PAUSE":
                      this.eventSaveOnly = !1, this.optInTracking(), this.enableTracking(!1);
                      break;
                    case "STOP":
                      this.eventSaveOnly = !1, this.optOutTracking(!0);
                      break;
                    case "SAVE_ONLY":
                      break;
                    default:
                      this.eventSaveOnly = !1, this.optInTracking(), this.enableTracking(!0);
                  }
                  O.info("Change Status to " + e);
                }
              }]), e;
            }(),
            G = {
              name: "thinkingdata",
              enableLog: !0,
              enableNative: !1
            },
            z = function () {
              function e(t) {
                u(this, e), t.appId = t.appId ? f.checkAppId(t.appId) : f.checkAppId(t.appid), t.serverUrl = t.serverUrl ? f.checkUrl(t.serverUrl) : f.checkUrl(t.server_url);
                var n = f.extend({}, G, x.getConfig());
                f.isObject(t) ? this.config = f.extend(n, t) : this.config = n, this._init(this.config);
              }
              return d(e, [{
                key: "_isNativePlatform",
                value: function () {
                  return !(!this._isIOS() && !this._isAndroid() || !this.config.enableNative);
                }
              }, {
                key: "_isIOS",
                value: function () {
                  return !(!cc.sys.isNative || "iOS" !== cc.sys.os);
                }
              }, {
                key: "_isAndroid",
                value: function () {
                  return !(!cc.sys.isNative || "Android" !== cc.sys.os);
                }
              }, {
                key: "_init",
                value: function (e) {
                  this.name = e.name, this.appId = e.appId || e.appid, this._isNativePlatform() ? (this.initInstanceForNative(e), this._readStorage(e)) : this.taJs = new ThinkingAnalyticsAPIForJS(e);
                }
              }, {
                key: "_readStorage",
                value: function (e) {
                  var t = this,
                    n = e.persistenceName,
                    r = e.persistenceNameOld;
                  e.isChildInstance && (n = e.persistenceName + "_" + e.name, r = e.persistenceNameOld + "_" + e.name), this._state = x.getStorage(n) || {}, f.isEmptyObject(this._state) && (this._state = x.getStorage(r) || {}), f.isEmptyObject(this._state) ? x.getStorage(n, !0, function (e) {
                    f.isEmptyObject(e) ? x.getStorage(r, !0, function (e) {
                      t._state = f.extend2Layers({}, e, t._state);
                    }) : t._state = f.extend2Layers({}, e, t._state), t._state.distinct_id && t.identifyForNative(t._state.distinct_id), t._state.account_id && t.loginForNative(t._state.account_id);
                  }) : (this._state.distinct_id && this.identifyForNative(this._state.distinct_id), this._state.account_id && this.loginForNative(this._state.account_id));
                }
              }, {
                key: "initInstance",
                value: function (e, t) {
                  return this._isNativePlatform() ? f.isUndefined(t) ? this[e] = new ThinkingAnalyticsAPI(this.config) : this[e] = new ThinkingAnalyticsAPI(t) : this[e] = this.taJs.initInstance(e, t), this[e];
                }
              }, {
                key: "lightInstance",
                value: function () {
                  return this._isNativePlatform() ? this.lightInstanceForNative(this.appId) : this;
                }
              }, {
                key: "init",
                value: function () {
                  if (this._isNativePlatform()) {
                    var e = this;
                    return window.__autoTrackCallback = function (t) {
                      return f.isFunction(e.config.autoTrack.callback) ? JSON.stringify(t = e.config.autoTrack.callback(t)) : "{}";
                    }, void this.startThinkingAnalyticsForNative(this.appId);
                  }
                  this.taJs.init();
                }
              }, {
                key: "track",
                value: function (e, t, n, r) {
                  this._isNativePlatform() ? this.trackForNative(e, t, n, this.appId) : this.taJs.track(e, t, n, r);
                }
              }, {
                key: "trackUpdate",
                value: function (e) {
                  this._isNativePlatform() ? this.trackUpdateForNative(e, this.appId) : this.taJs.trackUpdate(e);
                }
              }, {
                key: "trackOverwrite",
                value: function (e) {
                  this._isNativePlatform() ? this.trackOverwriteForNative(e, this.appId) : this.taJs.trackOverwrite(e);
                }
              }, {
                key: "trackFirstEvent",
                value: function (e) {
                  this._isNativePlatform() ? this.trackFirstEventForNative(e, this.appId) : this.taJs.trackFirstEvent(e);
                }
              }, {
                key: "userSet",
                value: function (e, t, n) {
                  this._isNativePlatform() ? this.userSetForNative(e, this.appId) : this.taJs.userSet(e, t, n);
                }
              }, {
                key: "userSetOnce",
                value: function (e, t, n) {
                  this._isNativePlatform() ? this.userSetOnceForNative(e, this.appId) : this.taJs.userSetOnce(e, t, n);
                }
              }, {
                key: "userUnset",
                value: function (e, t, n) {
                  this._isNativePlatform() ? this.userUnsetForNative(e, this.appId) : this.taJs.userUnset(e, t, n);
                }
              }, {
                key: "userDel",
                value: function (e, t) {
                  this._isNativePlatform() ? this.userDelForNative(this.appId) : this.taJs.userDel(e, t);
                }
              }, {
                key: "userAdd",
                value: function (e, t, n) {
                  this._isNativePlatform() ? this.userAddForNative(e, this.appId) : this.taJs.userAdd(e, t, n);
                }
              }, {
                key: "userAppend",
                value: function (e, t, n) {
                  this._isNativePlatform() ? this.userAppendForNative(e, this.appId) : this.taJs.userAppend(e, t, n);
                }
              }, {
                key: "userUniqAppend",
                value: function (e, t, n) {
                  this._isNativePlatform() ? this.userUniqAppendForNative(e, this.appId) : this.taJs.userUniqAppend(e, t, n);
                }
              }, {
                key: "flush",
                value: function () {
                  this._isNativePlatform() ? this.flushForNative(this.appId) : this.taJs.flush();
                }
              }, {
                key: "authorizeOpenID",
                value: function (e) {
                  this.identify(e);
                }
              }, {
                key: "identify",
                value: function (e) {
                  this._isNativePlatform() ? this.identifyForNative(e, this.appId) : this.taJs.identify(e);
                }
              }, {
                key: "getDistinctId",
                value: function () {
                  return this._isNativePlatform() ? this.getDistinctIdForNative(this.appId) : this.taJs.getDistinctId();
                }
              }, {
                key: "login",
                value: function (e) {
                  this._isNativePlatform() ? this.loginForNative(e, this.appId) : this.taJs.login(e);
                }
              }, {
                key: "getAccountId",
                value: function () {
                  return this._isNativePlatform() ? this.getAccountIdForNative(this.appId) : this.taJs.getAccountId();
                }
              }, {
                key: "logout",
                value: function () {
                  this._isNativePlatform() ? this.logoutForNative(this.appId) : this.taJs.logout();
                }
              }, {
                key: "setSuperProperties",
                value: function (e) {
                  this._isNativePlatform() ? this.setSuperPropertiesForNative(e, this.appId) : this.taJs.setSuperProperties(e);
                }
              }, {
                key: "clearSuperProperties",
                value: function () {
                  this._isNativePlatform() ? this.clearSuperPropertiesForNative(this.appId) : this.taJs.clearSuperProperties();
                }
              }, {
                key: "unsetSuperProperty",
                value: function (e) {
                  this._isNativePlatform() ? this.unsetSuperPropertyForNative(e, this.appId) : this.taJs.unsetSuperProperty(e);
                }
              }, {
                key: "getSuperProperties",
                value: function () {
                  return this._isNativePlatform() ? this.getSuperPropertiesForNative(this.appId) : this.taJs.getSuperProperties();
                }
              }, {
                key: "getPresetProperties",
                value: function () {
                  if (this._isNativePlatform()) {
                    var e = this.getPresetPropertiesForNative(this.appId),
                      t = {},
                      n = e["#os"];
                    t.os = f.isUndefined(n) ? "" : n, n = e["#screen_width"], t.screenWidth = f.isUndefined(n) ? 0 : n, n = e["#screen_height"], t.screenHeight = f.isUndefined(n) ? 0 : n, n = e["#network_type"], t.networkType = f.isUndefined(n) ? "" : n, n = e["#device_model"], t.deviceModel = f.isUndefined(n) ? "" : n, n = e["#os_version"], t.osVersion = f.isUndefined(n) ? "" : n, t.deviceId = this.getDeviceId();
                    var r = 0 - new Date().getTimezoneOffset() / 60;
                    return t.zoneOffset = r, e = e["#manufacturer"], t.manufacturer = f.isUndefined(e) ? "" : e, t.toEventPresetProperties = function () {
                      return {
                        "#device_model": t.deviceModel,
                        "#device_id": t.deviceId,
                        "#screen_width": t.screenWidth,
                        "#screen_height": t.screenHeight,
                        "#os": t.os,
                        "#os_version": t.osVersion,
                        "#network_type": t.networkType,
                        "#zone_offset": r,
                        "#manufacturer": t.manufacturer
                      };
                    }, t;
                  }
                  return this.taJs.getPresetProperties();
                }
              }, {
                key: "setDynamicSuperProperties",
                value: function (e) {
                  this._isNativePlatform() ? "function" == typeof e ? (this.dynamicProperties = e, window.__dynamicPropertiesForNative = function (t) {
                    return console.log("__dynamicPropertiesForNative: native msg: ", t), t = e(), JSON.stringify(t = f.encodeDates(t));
                  }, this.setDynamicSuperPropertiesForNative("__dynamicPropertiesForNative")) : logger.warn("setDynamicSuperProperties parameter must be a function type") : this.taJs.setDynamicSuperProperties(e);
                }
              }, {
                key: "timeEvent",
                value: function (e, t) {
                  return this._isNativePlatform() ? this.timeEventForNative(e, this.appId) : this.taJs.timeEvent(e, t);
                }
              }, {
                key: "getDeviceId",
                value: function () {
                  return this._isNativePlatform() ? this.getDeviceIdForNative(this.appId) : this.taJs.getDeviceId();
                }
              }, {
                key: "enableTracking",
                value: function (e) {
                  this._isNativePlatform() ? this.enableTrackingForNative(e, this.appId) : this.taJs.enableTracking(e);
                }
              }, {
                key: "optOutTracking",
                value: function () {
                  this._isNativePlatform() ? this.optOutTrackingForNative(this.appId) : this.taJs.optOutTracking();
                }
              }, {
                key: "optOutTrackingAndDeleteUser",
                value: function () {
                  this._isNativePlatform() ? this.optOutTrackingAndDeleteUserForNative(this.appId) : this.taJs.optOutTrackingAndDeleteUser();
                }
              }, {
                key: "optInTracking",
                value: function () {
                  this._isNativePlatform() ? this.optInTrackingForNative(this.appId) : this.taJs.optInTracking();
                }
              }, {
                key: "setTrackStatus",
                value: function (e) {
                  this._isNativePlatform() ? this.setTrackStatusForNative(e, this.appId) : this.taJs.setTrackStatus(e);
                }
              }, {
                key: "trackForNative",
                value: function (e, t, n, r) {
                  n = f.isDate(n) ? f.formatDate(n) : "", f.isUndefined(t) && (t = {}), t = f.extend(t, this[s("0x8")] ? this.dynamicProperties() : {}), t = f.encodeDates(t), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "track", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", e, JSON.stringify(t), n, r) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "track:properties:time:appId:", e, JSON.stringify(t), n, r);
                }
              }, {
                key: "trackUpdateForNative",
                value: function (e, t) {
                  e.properties = f.extend(f.isUndefined(e.properties) ? {} : e.properties, this.dynamicProperties ? this.dynamicProperties() : {}), e = f.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackUpdate", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackUpdate:appId:", JSON.stringify(e), t);
                }
              }, {
                key: "trackFirstEventForNative",
                value: function (e, t) {
                  e.properties = f.extend(f.isUndefined(e.properties) ? {} : e.properties, this.dynamicProperties ? this.dynamicProperties() : {}), e = f.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackFirstEvent", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackFirstEvent:appId:", JSON.stringify(e), t);
                }
              }, {
                key: "trackOverwriteForNative",
                value: function (e, t) {
                  e.properties = f.extend(f.isUndefined(e.properties) ? {} : e.properties, this.dynamicProperties ? this.dynamicProperties() : {}), e = f.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackOverwrite", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackOverwrite:appId:", JSON.stringify(e), t);
                }
              }, {
                key: "timeEventForNative",
                value: function (e, t) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "timeEvent", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "timeEvent:appId:", e, t);
                }
              }, {
                key: "loginForNative",
                value: function (e, t) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "login", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "login:appId:", e, t);
                }
              }, {
                key: "logoutForNative",
                value: function (e) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "logout", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "logout:", e);
                }
              }, {
                key: "setSuperPropertiesForNative",
                value: function (e, t) {
                  e = f.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setSuperProperties", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setSuperProperties:appId:", JSON.stringify(e), t);
                }
              }, {
                key: "getSuperPropertiesForNative",
                value: function (e) {
                  var t = "{}";
                  return this._isAndroid() ? t = jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getSuperProperties", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() && (t = jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getSuperProperties:", e)), JSON.parse(t);
                }
              }, {
                key: "unsetSuperPropertyForNative",
                value: function (e, t) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "unsetSuperProperty", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "unsetSuperProperty:appId:", e, t);
                }
              }, {
                key: "clearSuperPropertiesForNative",
                value: function (e) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "clearSuperProperties", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "clearSuperProperties:", e);
                }
              }, {
                key: "userSetForNative",
                value: function (e, t) {
                  e = f.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userSet", "(Ljava/lang/String;Ljava/lang/String;)V", JSON[s("0x2")](e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userSet:appId:", JSON.stringify(e), t);
                }
              }, {
                key: "userSetOnceForNative",
                value: function (e, t) {
                  e = f.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userSetOnce", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userSetOnce:appId:", JSON.stringify(e), t);
                }
              }, {
                key: "userAppendForNative",
                value: function (e, t) {
                  e = f.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userAppend", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userAppend:appId:", JSON.stringify(e), t);
                }
              }, {
                key: "userUniqAppendForNative",
                value: function (e, t) {
                  e = f.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userUniqAppend", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userUniqAppend:appId:", JSON.stringify(e), t);
                }
              }, {
                key: "userAddForNative",
                value: function (e, t) {
                  e = f.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userAdd", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userAdd:appId:", JSON.stringify(e), t);
                }
              }, {
                key: "userUnsetForNative",
                value: function (e, t) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userUnset", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userUnset:appId:", e, t);
                }
              }, {
                key: "userDelForNative",
                value: function (e) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userDel", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userDel:", e);
                }
              }, {
                key: "flushForNative",
                value: function (e) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "flush", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "flush:", e);
                }
              }, {
                key: "authorizeOpenIDForNative",
                value: function (e, t) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "authorizeOpenID", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "authorizeOpenID:appId:", e, t);
                }
              }, {
                key: "identifyForNative",
                value: function (e, t) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "identify", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "identify:appId:", e, t);
                }
              }, {
                key: "initInstanceForNative",
                value: function (e) {
                  this._isAndroid() ? (jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setCustomerLibInfo", "(Ljava/lang/String;Ljava/lang/String;)V", "MG", h), jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "initWithConfig", "(Ljava/lang/String;)V", JSON.stringify(e))) : this._isIOS() && (jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setCustomerLibInfoWithLibName:libVersion:", "MG", h), jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "initWithConfig:", JSON.stringify(e)));
                }
              }, {
                key: "lightInstanceForNative",
                value: function (e) {
                  return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "lightInstance", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "lightInstance:", e) : void 0;
                }
              }, {
                key: "startThinkingAnalyticsForNative",
                value: function (e) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "startThinkingAnalytics", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "startThinkingAnalytics:", e);
                }
              }, {
                key: "setDynamicSuperPropertiesForNative",
                value: function (e, t) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setDynamicSuperProperties", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setDynamicSuperProperties:appId:", e, t);
                }
              }, {
                key: "getDeviceIdForNative",
                value: function (e) {
                  return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getDeviceId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getDeviceId:", e) : void 0;
                }
              }, {
                key: "getDistinctIdForNative",
                value: function (e) {
                  return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getDistinctId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getDistinctId:", e) : void 0;
                }
              }, {
                key: "getAccountIdForNative",
                value: function (e) {
                  return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getAccountId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getAccountId:", e) : void 0;
                }
              }, {
                key: "getPresetPropertiesForNative",
                value: function (e) {
                  var t = "{}";
                  return this._isAndroid() ? t = jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getPresetProperties", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() && (t = jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getPresetProperties:", e)), JSON.parse(t);
                }
              }, {
                key: "enableTrackingForNative",
                value: function (e, t) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "enableTracking", "(Ljava/lang/String;Ljava/lang/String;)V", e.toString(), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "enableTracking:appId:", e.toString(), t);
                }
              }, {
                key: "optOutTrackingForNative",
                value: function (e) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "optOutTracking", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "optOutTracking:", e);
                }
              }, {
                key: "optOutTrackingAndDeleteUserForNative",
                value: function (e) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "optOutTrackingAndDeleteUser", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "optOutTrackingAndDeleteUser:", e);
                }
              }, {
                key: "optInTrackingForNative",
                value: function (e) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "optInTracking", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "optInTracking:", e);
                }
              }, {
                key: "setTrackStatusForNative",
                value: function (e, t) {
                  this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setTrackStatus", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setTrackStatus:appId:", e, t);
                }
              }]), e;
            }();
          window.ThinkingAnalyticsAPI = z, window.ThinkingAnalyticsAPIForJS = J;
          var W = function () {
            function e() {
              u(this, e);
            }
            return d(e, null, [{
              key: "_shareInstance",
              value: function (e) {
                return void 0 !== this._instanceMaps[e] ? this._instanceMaps[e] : void 0 !== this._defaultInstance ? this._defaultInstance : void 0;
              }
            }, {
              key: "init",
              value: function (e) {
                var t = new z(e);
                t.init(), void 0 !== t && (void 0 === this._defaultInstance && (this._defaultInstance = t, this._instanceMaps = {}), this._instanceMaps[e.appId] = t);
              }
            }, {
              key: "lightInstance",
              value: function (e) {
                return this._shareInstance(e).lightInstance();
              }
            }, {
              key: "track",
              value: function (e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).track(e.eventName, e.properties, e.time, e.onComplete);
              }
            }, {
              key: "trackFirst",
              value: function (e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).trackFirstEvent(e);
              }
            }, {
              key: "trackUpdate",
              value: function (e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).trackUpdate(e);
              }
            }, {
              key: "trackOverwrite",
              value: function (e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).trackOverwrite(e);
              }
            }, {
              key: "timeEvent",
              value: function (e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).timeEvent(e.eventName, e.time);
              }
            }, {
              key: "userSet",
              value: function (e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userSet(e.properties, e.time, e.onComplete);
              }
            }, {
              key: "userSetOnce",
              value: function (e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userSetOnce(e.properties, e.time, e.onComplete);
              }
            }, {
              key: "userUnset",
              value: function (e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userUnset(e.property, e.time, e.onComplete);
              }
            }, {
              key: "userAdd",
              value: function (e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userAdd(e.properties, e.time, e.onComplete);
              }
            }, {
              key: "userAppend",
              value: function (e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userAppend(e.properties, e.time, e.onComplete);
              }
            }, {
              key: "userUniqAppend",
              value: function (e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userUniqAppend(e.properties, e.time, e.onComplete);
              }
            }, {
              key: "userDelete",
              value: function (e, t) {
                e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).userDel(e.time, e.onComplete);
              }
            }, {
              key: "setSuperProperties",
              value: function (e, t) {
                t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).setSuperProperties(e);
              }
            }, {
              key: "unsetSuperProperty",
              value: function (e, t) {
                t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).unsetSuperProperty(e);
              }
            }, {
              key: "clearSuperProperties",
              value: function (e) {
                this._shareInstance(e).clearSuperProperties();
              }
            }, {
              key: "getSuperProperties",
              value: function (e) {
                return this._shareInstance(e).getSuperProperties();
              }
            }, {
              key: "setDynamicSuperProperties",
              value: function (e, t) {
                t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).setDynamicSuperProperties(e);
              }
            }, {
              key: "getPresetProperties",
              value: function (e) {
                return this._shareInstance(e).getPresetProperties();
              }
            }, {
              key: "login",
              value: function (e, t) {
                t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).login(e);
              }
            }, {
              key: "logout",
              value: function (e) {
                this._shareInstance(e).logout();
              }
            }, {
              key: "setDistinctId",
              value: function (e, t) {
                t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).identify(e);
              }
            }, {
              key: "getDistinctId",
              value: function (e) {
                return this._shareInstance(e).getDistinctId();
              }
            }, {
              key: "getSDKVersion",
              value: function () {
                return "1.0.0";
              }
            }, {
              key: "getDeviceId",
              value: function (e) {
                return this._shareInstance(e).getDeviceId();
              }
            }, {
              key: "flush",
              value: function (e) {
                this._shareInstance(e).flush();
              }
            }, {
              key: "setTrackStatus",
              value: function (e, t) {
                t = 1 < arguments.length && void 0 !== t ? t : "", this._shareInstance(t).setTrackStatus(e);
              }
            }, {
              key: "ThinkingDataAPI",
              value: function () {
                return z;
              }
            }]), e;
          }();
          window.TDAnalytics = W, o.exports = W, e("default", o.exports);
        }, {});
      }
    };
  });
};

// chunks:///_virtual/tdanalytics.mg.cocoscreator.min.mjs_cjs=&original=.js
window.__heyiheRuntimeModules.registerModule045 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/tdanalytics.mg.cocoscreator.min.mjs_cjs=&original=.js", ["./tdanalytics.mg.cocoscreator.min.js", "./cjs-loader.mjs"], function (e, t) {
    var n, r;
    return {
      setters: [function (t) {
        n = t.__cjsMetaURL;
        var r = {};
        r.__cjsMetaURL = t.__cjsMetaURL, r.default = t.default, e(r);
      }, function (e) {
        r = e.default;
      }],
      execute: function () {
        n || r.throwInvalidWrapper("./tdanalytics.mg.cocoscreator.min.js", t.meta.url), r.require(n);
      }
    };
  });
};

// chunks:///_virtual/aspromise.js
window.__heyiheRuntimeModules.registerModule058 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/aspromise.js", ["./cjs-loader.mjs"], function (t, e) {
    var r;
    return {
      setters: [function (t) {
        r = t.default;
      }],
      execute: function () {
        var i = t("__cjsMetaURL", e.meta.url);
        r.define(i, function (t, e, r, i, n) {
          r.exports = function (t, e) {
            for (var r = Array(arguments.length - 1), i = 0, n = 2, o = !0; n < arguments.length;) r[i++] = arguments[n++];
            return new Promise(function (n, s) {
              r[i] = function (t) {
                if (o) {
                  if (o = !1, t) s(t);else {
                    for (var e = Array(arguments.length - 1), r = 0; r < e.length;) e[r++] = arguments[r];
                    n.apply(null, e);
                  }
                }
              };
              try {
                t.apply(e || null, r);
              } catch (t) {
                o && (o = !1, s(t));
              }
            });
          }, r.exports;
        }, {});
      }
    };
  });
};

// chunks:///_virtual/base64.js
window.__heyiheRuntimeModules.registerModule059 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/base64.js", ["./cjs-loader.mjs"], function (t, e) {
    var r;
    return {
      setters: [function (t) {
        r = t.default;
      }],
      execute: function () {
        var i = t("__cjsMetaURL", e.meta.url);
        r.define(i, function (t, e, r, i, n) {
          t.length = function (t) {
            var e = t.length;
            if (!e) return 0;
            for (; e > 0 && "=" === t.charAt(e - 1);) --e;
            return Math.floor(3 * e / 4);
          };
          for (var o = Array(64), s = Array(123), u = 0; u < 64;) s[o[u] = u < 26 ? u + 65 : u < 52 ? u + 71 : u < 62 ? u - 4 : u - 59 | 43] = u++;
          s[45] = 62, s[95] = 63, t.encode = function (t, e, r) {
            for (var i, n = null, s = [], u = 0, h = 0; e < r;) {
              var f = t[e++];
              switch (h) {
                case 0:
                  s[u++] = o[f >> 2], i = (3 & f) << 4, h = 1;
                  break;
                case 1:
                  s[u++] = o[i | f >> 4], i = (15 & f) << 2, h = 2;
                  break;
                case 2:
                  s[u++] = o[i | f >> 6], s[u++] = o[63 & f], h = 0;
              }
              u > 8191 && ((n || (n = [])).push(String.fromCharCode.apply(String, s)), u = 0);
            }
            return h && (s[u++] = o[i], s[u++] = 61, 1 === h && (s[u++] = 61)), n ? (u && n.push(String.fromCharCode.apply(String, s.slice(0, u))), n.join("")) : String.fromCharCode.apply(String, s.slice(0, u));
          };
          var h = "invalid encoding";
          t.decode = function (t, e, r) {
            for (var i, n = r, o = 0, u = 0; u < t.length;) {
              var f = t.charCodeAt(u++);
              if (61 === f && o > 1) break;
              if (void 0 === (f = s[f])) throw Error(h);
              switch (o) {
                case 0:
                  i = f, o = 1;
                  break;
                case 1:
                  e[r++] = i << 2 | (48 & f) >> 4, i = f, o = 2;
                  break;
                case 2:
                  e[r++] = (15 & i) << 4 | (60 & f) >> 2, i = f, o = 3;
                  break;
                case 3:
                  e[r++] = (3 & i) << 6 | f, o = 0;
              }
            }
            if (1 === o) throw Error(h);
            return r - n;
          };
          var f = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/,
            a = /[-_]/,
            l = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2}(?:==)?|[A-Za-z0-9_-]{3}=?)?$/;
          t.test = function (t) {
            return f.test(t) || a.test(t) && l.test(t);
          }, r.exports;
        }, {});
      }
    };
  });
};

// chunks:///_virtual/cjs-loader.mjs
window.__heyiheRuntimeModules.registerModule060 = function (System, require) {
  "use strict";

  System.register("chunks:///_virtual/cjs-loader.mjs", [], function (t) {
    return {
      execute: function () {
        t("default", new (function () {
          function t() {
            this._registry = {}, this._moduleCache = {};
          }
          var e = t.prototype;
          return e.define = function (t, e, r) {
            this._registry[t] = {
              factory: e,
              resolveMap: r
            };
          }, e.require = function (t) {
            return this._require(t);
          }, e.throwInvalidWrapper = function (t, e) {
            throw Error("Module '" + t + "' imported from '" + e + "' is expected be an ESM-wrapped CommonJS module but it doesn't.");
          }, e._require = function (t, e) {
            var r = this._moduleCache[t];
            if (r) return r.exports;
            var i = {
              id: t,
              exports: {}
            };
            return this._moduleCache[t] = i, this._tryModuleLoad(i, t), i.exports;
          }, e._resolve = function (t, e) {
            return this._resolveFromInfos(t, e) || this._throwUnresolved(t, e);
          }, e._resolveFromInfos = function (t, e) {
            var r, i;
            return t in cjsInfos ? t : e && null != (r = null == (i = cjsInfos[e]) ? void 0 : i.resolveCache[t]) ? r : void 0;
          }, e._tryModuleLoad = function (t, e) {
            var r = !0;
            try {
              this._load(t, e), r = !1;
            } finally {
              r && delete this._moduleCache[e];
            }
          }, e._load = function (t, e) {
            var r = this._loadWrapper(e),
              i = r.factory,
              n = r.resolveMap,
              o = this._createRequire(t),
              s = n ? this._createRequireWithResolveMap("function" == typeof n ? n() : n, o) : o;
            i(t.exports, s, t);
          }, e._loadWrapper = function (t) {
            return t in this._registry ? this._registry[t] : this._loadHostProvidedModules(t);
          }, e._loadHostProvidedModules = function (t) {
            return {
              factory: function (e, r, i) {
                if ("undefined" == typeof require) throw Error("Current environment does not provide a require() for requiring '" + t + "'.");
                try {
                  i.exports = require(t);
                } catch (e) {
                  throw Error("Exception thrown when calling host defined require('" + t + "').", {
                    cause: e
                  });
                }
              }
            };
          }, e._createRequire = function (t) {
            var e = this;
            return function (r) {
              return e._require(r, t);
            };
          }, e._createRequireWithResolveMap = function (t, e) {
            return function (r) {
              var i = t[r];
              if (i) return e(i);
              throw Error("Unresolved specifier " + r);
            };
          }, e._throwUnresolved = function (t, e) {
            throw Error("Unable to resolve " + t + " from " + parent + ".");
          }, t;
        }())());
      }
    };
  });
};

// chunks:///_virtual/eventemitter.js
window.__heyiheRuntimeModules.registerModule062 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/eventemitter.js", ["./cjs-loader.mjs"], function (t, e) {
    var r;
    return {
      setters: [function (t) {
        r = t.default;
      }],
      execute: function () {
        var i = t("__cjsMetaURL", e.meta.url);
        r.define(i, function (t, e, r, i, n) {
          function o() {
            this._listeners = Object.create(null);
          }
          r.exports = o, o.prototype.on = function (t, e, r) {
            return (this._listeners[t] || (this._listeners[t] = [])).push({
              fn: e,
              ctx: r || this
            }), this;
          }, o.prototype.off = function (t, e) {
            if (void 0 === t) this._listeners = Object.create(null);else if (void 0 === e) this._listeners[t] = [];else {
              var r = this._listeners[t];
              if (!r) return this;
              for (var i = 0; i < r.length;) r[i].fn === e ? r.splice(i, 1) : ++i;
            }
            return this;
          }, o.prototype.emit = function (t) {
            var e = this._listeners[t];
            if (e) {
              for (var r = [], i = 1; i < arguments.length;) r.push(arguments[i++]);
              for (i = 0; i < e.length;) e[i].fn.apply(e[i++].ctx, r);
            }
            return this;
          }, r.exports;
        }, {});
      }
    };
  });
};

// chunks:///_virtual/float.js
window.__heyiheRuntimeModules.registerModule063 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/float.js", ["./cjs-loader.mjs"], function (t, e) {
    var r;
    return {
      setters: [function (t) {
        r = t.default;
      }],
      execute: function () {
        var i = t("__cjsMetaURL", e.meta.url);
        r.define(i, function (t, e, r, i, n) {
          function o(t) {
            return "undefined" != typeof Float32Array ? function () {
              var e = new Float32Array([-0]),
                r = new Uint8Array(e.buffer),
                i = 128 === r[3];
              function n(t, i, n) {
                e[0] = t, i[n] = r[0], i[n + 1] = r[1], i[n + 2] = r[2], i[n + 3] = r[3];
              }
              function o(t, i, n) {
                e[0] = t, i[n] = r[3], i[n + 1] = r[2], i[n + 2] = r[1], i[n + 3] = r[0];
              }
              function s(t, i) {
                return r[0] = t[i], r[1] = t[i + 1], r[2] = t[i + 2], r[3] = t[i + 3], e[0];
              }
              function u(t, i) {
                return r[3] = t[i], r[2] = t[i + 1], r[1] = t[i + 2], r[0] = t[i + 3], e[0];
              }
              t.writeFloatLE = i ? n : o, t.writeFloatBE = i ? o : n, t.readFloatLE = i ? s : u, t.readFloatBE = i ? u : s;
            }() : function () {
              function e(t, e, r, i) {
                var n = e < 0 ? 1 : 0;
                if (n && (e = -e), 0 === e) t(1 / e > 0 ? 0 : 2147483648, r, i);else if (isNaN(e)) t(2143289344, r, i);else if (e > 34028234663852886e22) t((n << 31 | 2139095040) >>> 0, r, i);else if (e < 11754943508222875e-54) t((n << 31 | Math.round(e / 1401298464324817e-60)) >>> 0, r, i);else {
                  var o = Math.floor(Math.log(e) / Math.LN2);
                  t((n << 31 | o + 127 << 23 | 8388607 & Math.round(e * Math.pow(2, -o) * 8388608)) >>> 0, r, i);
                }
              }
              function r(t, e, r) {
                var i = t(e, r),
                  n = 2 * (i >> 31) + 1,
                  o = i >>> 23 & 255,
                  s = 8388607 & i;
                return 255 === o ? s ? NaN : 1 / 0 * n : 0 === o ? 1401298464324817e-60 * n * s : n * Math.pow(2, o - 150) * (s + 8388608);
              }
              t.writeFloatLE = e.bind(null, s), t.writeFloatBE = e.bind(null, u), t.readFloatLE = r.bind(null, h), t.readFloatBE = r.bind(null, f);
            }(), "undefined" != typeof Float64Array ? function () {
              var e = new Float64Array([-0]),
                r = new Uint8Array(e.buffer),
                i = 128 === r[7];
              function n(t, i, n) {
                e[0] = t, i[n] = r[0], i[n + 1] = r[1], i[n + 2] = r[2], i[n + 3] = r[3], i[n + 4] = r[4], i[n + 5] = r[5], i[n + 6] = r[6], i[n + 7] = r[7];
              }
              function o(t, i, n) {
                e[0] = t, i[n] = r[7], i[n + 1] = r[6], i[n + 2] = r[5], i[n + 3] = r[4], i[n + 4] = r[3], i[n + 5] = r[2], i[n + 6] = r[1], i[n + 7] = r[0];
              }
              function s(t, i) {
                return r[0] = t[i], r[1] = t[i + 1], r[2] = t[i + 2], r[3] = t[i + 3], r[4] = t[i + 4], r[5] = t[i + 5], r[6] = t[i + 6], r[7] = t[i + 7], e[0];
              }
              function u(t, i) {
                return r[7] = t[i], r[6] = t[i + 1], r[5] = t[i + 2], r[4] = t[i + 3], r[3] = t[i + 4], r[2] = t[i + 5], r[1] = t[i + 6], r[0] = t[i + 7], e[0];
              }
              t.writeDoubleLE = i ? n : o, t.writeDoubleBE = i ? o : n, t.readDoubleLE = i ? s : u, t.readDoubleBE = i ? u : s;
            }() : function () {
              function e(t, e, r, i, n, o) {
                var s,
                  u = i < 0 ? 1 : 0;
                if (u && (i = -i), 0 === i) t(0, n, o + e), t(1 / i > 0 ? 0 : 2147483648, n, o + r);else if (isNaN(i)) t(0, n, o + e), t(2146959360, n, o + r);else if (i > 17976931348623157e292) t(0, n, o + e), t((u << 31 | 2146435072) >>> 0, n, o + r);else if (i < 22250738585072014e-324) t((s = i / 5e-324) >>> 0, n, o + e), t((u << 31 | s / 4294967296) >>> 0, n, o + r);else {
                  var h = Math.floor(Math.log(i) / Math.LN2);
                  1024 === h && (h = 1023), t(4503599627370496 * (s = i * Math.pow(2, -h)) >>> 0, n, o + e), t((u << 31 | h + 1023 << 20 | 1048576 * s & 1048575) >>> 0, n, o + r);
                }
              }
              function r(t, e, r, i, n) {
                var o = t(i, n + e),
                  s = t(i, n + r),
                  u = 2 * (s >> 31) + 1,
                  h = s >>> 20 & 2047,
                  f = 4294967296 * (1048575 & s) + o;
                return 2047 === h ? f ? NaN : 1 / 0 * u : 0 === h ? 5e-324 * u * f : u * Math.pow(2, h - 1075) * (f + 4503599627370496);
              }
              t.writeDoubleLE = e.bind(null, s, 0, 4), t.writeDoubleBE = e.bind(null, u, 4, 0), t.readDoubleLE = r.bind(null, h, 0, 4), t.readDoubleBE = r.bind(null, f, 4, 0);
            }(), t;
          }
          function s(t, e, r) {
            e[r] = 255 & t, e[r + 1] = t >>> 8 & 255, e[r + 2] = t >>> 16 & 255, e[r + 3] = t >>> 24;
          }
          function u(t, e, r) {
            e[r] = t >>> 24, e[r + 1] = t >>> 16 & 255, e[r + 2] = t >>> 8 & 255, e[r + 3] = 255 & t;
          }
          function h(t, e) {
            return (t[e] | t[e + 1] << 8 | t[e + 2] << 16 | t[e + 3] << 24) >>> 0;
          }
          function f(t, e) {
            return (t[e] << 24 | t[e + 1] << 16 | t[e + 2] << 8 | t[e + 3]) >>> 0;
          }
          r.exports = o(o), r.exports, r.exports.writeFloatLE, r.exports.writeFloatBE, r.exports.readFloatLE, r.exports.readFloatBE, r.exports.writeDoubleLE, r.exports.writeDoubleBE, r.exports.readDoubleLE, r.exports.readDoubleBE;
        }, {});
      }
    };
  });
};

// chunks:///_virtual/index-minimal.js
window.__heyiheRuntimeModules.registerModule064 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/index-minimal.js", ["./cjs-loader.mjs", "./writer.js", "./writer_buffer.js", "./reader.js", "./reader_buffer.js", "./minimal2.js", "./rpc.js", "./roots.js"], function (t, e) {
    var r, i, n, o, s, u, h, f;
    return {
      setters: [function (t) {
        r = t.default;
      }, function (t) {
        i = t.__cjsMetaURL;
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
      }],
      execute: function () {
        var a = t("__cjsMetaURL", e.meta.url);
        r.define(a, function (t, e, r, i, n) {
          function o() {
            t.util.LongBits._configure(t.util.Long), t.Writer._configure(t.BufferWriter), t.Reader._configure(t.BufferReader);
          }
          t.build = "minimal", t.Writer = e("./writer"), t.BufferWriter = e("./writer_buffer"), t.Reader = e("./reader"), t.BufferReader = e("./reader_buffer"), t.util = e("./util/minimal"), t.rpc = e("./rpc"), t.roots = e("./roots"), t.configure = o, o(), r.exports, r.exports.build, r.exports.Writer, r.exports.BufferWriter, r.exports.Reader, r.exports.BufferReader, r.exports.util, r.exports.rpc, r.exports.roots, r.exports.configure;
        }, function () {
          return {
            "./writer": i,
            "./writer_buffer": n,
            "./reader": o,
            "./reader_buffer": s,
            "./util/minimal": u,
            "./rpc": h,
            "./roots": f
          };
        });
      }
    };
  });
};

// chunks:///_virtual/index.js
window.__heyiheRuntimeModules.registerModule065 = function (System, define, e) {
  "use strict";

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
};

// chunks:///_virtual/longbits.js
window.__heyiheRuntimeModules.registerModule066 = function (System, t) {
  "use strict";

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
};

// chunks:///_virtual/minimal.js
window.__heyiheRuntimeModules.registerModule067 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/minimal.js", ["./cjs-loader.mjs", "./index-minimal.js"], function (t, e) {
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
          r.exports = e("./src/index-minimal"), r.exports;
        }, function () {
          return {
            "./src/index-minimal": i
          };
        });
      }
    };
  });
};

// chunks:///_virtual/minimal2.js
window.__heyiheRuntimeModules.registerModule068 = function (System, t) {
  "use strict";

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
};

// chunks:///_virtual/pool.js
window.__heyiheRuntimeModules.registerModule069 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/pool.js", ["./cjs-loader.mjs"], function (t, e) {
    var r;
    return {
      setters: [function (t) {
        r = t.default;
      }],
      execute: function () {
        var i = t("__cjsMetaURL", e.meta.url);
        r.define(i, function (t, e, r, i, n) {
          r.exports = function (t, e, r) {
            var i = r || 8192,
              n = i >>> 1,
              o = null,
              s = i;
            return function (r) {
              if (r < 1 || r > n) return t(r);
              s + r > i && (o = t(i), s = 0);
              var u = e.call(o, s, s += r);
              return 7 & s && (s = 1 + (7 | s)), u;
            };
          }, r.exports;
        }, {});
      }
    };
  });
};

// chunks:///_virtual/reader_buffer.js
window.__heyiheRuntimeModules.registerModule070 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/reader_buffer.js", ["./cjs-loader.mjs", "./reader.js", "./minimal2.js"], function (t, e) {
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
          r.exports = u;
          var o = e("./reader");
          u.prototype = Object.create(o.prototype, {
            constructor: {
              value: u,
              writable: !0,
              enumerable: !1,
              configurable: !0
            }
          });
          var s = e("./util/minimal");
          function u(t) {
            o.call(this, t);
          }
          u._configure = function () {
            s.Buffer && (u.prototype._slice = s.Buffer.prototype.slice);
          }, u.prototype.raw = function (t, e) {
            return this._slice.call(this.buf, t, e);
          }, u.prototype.string = function () {
            var t = this.size(),
              e = this.pos,
              r = this.pos + t;
            if (r > this.len) throw RangeError("index out of range: " + this.pos + " + " + t + " > " + this.len);
            return this.pos = r, this.buf.utf8Slice ? this.buf.utf8Slice(e, r) : this.buf.toString("utf-8", e, r);
          }, u._configure(), r.exports;
        }, function () {
          return {
            "./reader": i,
            "./util/minimal": n
          };
        });
      }
    };
  });
};

// chunks:///_virtual/reader.js
window.__heyiheRuntimeModules.registerModule071 = function (System, t) {
  "use strict";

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
};

// chunks:///_virtual/rollupPluginModLoBabelHelpers.js
window.__heyiheRuntimeModules.registerModule072 = function (System, e) {
  "use strict";

  System.register("chunks:///_virtual/rollupPluginModLoBabelHelpers.js", [], function (t) {
    return {
      execute: function () {
        function r(t, e, r, i, n, o, s) {
          try {
            var u = t[o](s),
              h = u.value;
          } catch (t) {
            return void r(t);
          }
          u.done ? e(h) : Promise.resolve(h).then(i, n);
        }
        function i(t, e) {
          for (var r = 0; r < e.length; r++) {
            var i = e[r];
            i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(t, g(i.key), i);
          }
        }
        function n() {
          return (n = t("extends", Object.assign ? Object.assign.bind() : function (t) {
            for (var e = 1; e < arguments.length; e++) {
              var r = arguments[e];
              for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (t[i] = r[i]);
            }
            return t;
          })).apply(this, arguments);
        }
        function o(e) {
          return (o = t("getPrototypeOf", Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) {
            return t.__proto__ || Object.getPrototypeOf(t);
          }))(e);
        }
        function s(e, r) {
          return (s = t("setPrototypeOf", Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) {
            return t.__proto__ = e, t;
          }))(e, r);
        }
        function u() {
          if ("undefined" == typeof Reflect || !Reflect.construct || Reflect.construct.sham) return !1;
          if ("function" == typeof Proxy) return !0;
          try {
            return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
          } catch (t) {
            return !1;
          }
        }
        function h(e, r, i) {
          return (h = u() ? t("construct", Reflect.construct.bind()) : t("construct", function (t, e, r) {
            var i = [null];
            i.push.apply(i, e);
            var n = new (Function.bind.apply(t, i))();
            return r && s(n, r.prototype), n;
          })).apply(null, arguments);
        }
        function f(t) {
          return -1 !== Function.toString.call(t).indexOf("[native code]");
        }
        function a(e) {
          var r = "function" == typeof Map ? new Map() : void 0;
          return (a = t("wrapNativeSuper", function (t) {
            if (null === t || !f(t)) return t;
            if ("function" != typeof t) throw TypeError("Super expression must either be null or a function");
            if (void 0 !== r) {
              if (r.has(t)) return r.get(t);
              r.set(t, e);
            }
            function e() {
              return h(t, arguments, o(this).constructor);
            }
            return e.prototype = Object.create(t.prototype, {
              constructor: {
                value: e,
                enumerable: !1,
                writable: !0,
                configurable: !0
              }
            }), s(e, t);
          }))(e);
        }
        function l(t, e) {
          if (t) {
            if ("string" == typeof t) return c(t, e);
            var r = Object.prototype.toString.call(t).slice(8, -1);
            return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? c(t, e) : void 0;
          }
        }
        function c(t, e) {
          (null == e || e > t.length) && (e = t.length);
          for (var r = 0, i = Array(e); r < e; r++) i[r] = t[r];
          return i;
        }
        function p(t, e) {
          if ("object" != typeof t || null === t) return t;
          var r = t[Symbol.toPrimitive];
          if (void 0 !== r) {
            var i = r.call(t, e || "default");
            if ("object" != typeof i) return i;
            throw TypeError("@@toPrimitive must return a primitive value.");
          }
          return ("string" === e ? String : Number)(t);
        }
        function g(t) {
          var r = p(t, "string");
          return "symbol" == (void 0 === r ? "undefined" : e._(r)) ? r : String(r);
        }
        t({
          applyDecoratedDescriptor: function (t, e, r, i, n) {
            var o = {};
            return Object.keys(i).forEach(function (t) {
              o[t] = i[t];
            }), o.enumerable = !!o.enumerable, o.configurable = !!o.configurable, ("value" in o || o.initializer) && (o.writable = !0), o = r.slice().reverse().reduce(function (r, i) {
              return i(t, e, r) || r;
            }, o), n && void 0 !== o.initializer && (o.value = o.initializer ? o.initializer.call(n) : void 0, o.initializer = void 0), void 0 === o.initializer && (Object.defineProperty(t, e, o), o = null), o;
          },
          arrayLikeToArray: c,
          assertThisInitialized: function (t) {
            if (void 0 === t) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
            return t;
          },
          asyncToGenerator: function (t) {
            return function () {
              var e = this,
                i = arguments;
              return new Promise(function (n, o) {
                var s = t.apply(e, i);
                function u(t) {
                  r(s, n, o, u, h, "next", t);
                }
                function h(t) {
                  r(s, n, o, u, h, "throw", t);
                }
                u(void 0);
              });
            };
          },
          construct: h,
          createClass: function (t, e, r) {
            return e && i(t.prototype, e), r && i(t, r), Object.defineProperty(t, "prototype", {
              writable: !1
            }), t;
          },
          createForOfIteratorHelperLoose: function (t, e) {
            var r = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
            if (r) return (r = r.call(t)).next.bind(r);
            if (Array.isArray(t) || (r = l(t)) || e && t && "number" == typeof t.length) {
              r && (t = r);
              var i = 0;
              return function () {
                return i >= t.length ? {
                  done: !0
                } : {
                  done: !1,
                  value: t[i++]
                };
              };
            }
            throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
          },
          extends: n,
          getPrototypeOf: o,
          inheritsLoose: function (t, e) {
            t.prototype = Object.create(e.prototype), t.prototype.constructor = t, s(t, e);
          },
          initializerDefineProperty: function (t, e, r, i) {
            r && Object.defineProperty(t, e, {
              enumerable: r.enumerable,
              configurable: r.configurable,
              writable: r.writable,
              value: r.initializer ? r.initializer.call(i) : void 0
            });
          },
          isNativeFunction: f,
          isNativeReflectConstruct: u,
          setPrototypeOf: s,
          toPrimitive: p,
          toPropertyKey: g,
          unsupportedIterableToArray: l,
          wrapNativeSuper: a
        });
      }
    };
  });
};

// chunks:///_virtual/roots.js
window.__heyiheRuntimeModules.registerModule073 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/roots.js", ["./cjs-loader.mjs"], function (t, e) {
    var r;
    return {
      setters: [function (t) {
        r = t.default;
      }],
      execute: function () {
        var i = t("__cjsMetaURL", e.meta.url);
        r.define(i, function (t, e, r, i, n) {
          r.exports = Object.create(null), r.exports;
        }, {});
      }
    };
  });
};

// chunks:///_virtual/rpc.js
window.__heyiheRuntimeModules.registerModule074 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/rpc.js", ["./cjs-loader.mjs", "./service.js"], function (t, e) {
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
          t.Service = e("./rpc/service"), r.exports;
        }, function () {
          return {
            "./rpc/service": i
          };
        });
      }
    };
  });
};

// chunks:///_virtual/service.js
window.__heyiheRuntimeModules.registerModule075 = function (System, t) {
  "use strict";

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
};

// chunks:///_virtual/utf8.js
window.__heyiheRuntimeModules.registerModule076 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/utf8.js", ["./cjs-loader.mjs"], function (t, e) {
    var r;
    return {
      setters: [function (t) {
        r = t.default;
      }],
      execute: function () {
        var i = t("__cjsMetaURL", e.meta.url);
        r.define(i, function (t, e, r, i, n) {
          var o,
            s = new TextDecoder("utf-8", {
              ignoreBOM: !0
            });
          try {
            o = new TextDecoder("utf-8", {
              fatal: !0,
              ignoreBOM: !0
            });
          } catch (t) {
            o = s;
          }
          function u(t, e, r, i) {
            var n = 0 === r && i === e.length ? e : e.subarray(r, i);
            return t.decode(n);
          }
          t.length = function (t) {
            for (var e = 0, r = 0, i = 0; i < t.length; ++i) (r = t.charCodeAt(i)) < 128 ? e += 1 : r < 2048 ? e += 2 : 55296 == (64512 & r) && 56320 == (64512 & t.charCodeAt(i + 1)) ? (++i, e += 4) : e += 3;
            return e;
          }, t.read = function (t, e, r) {
            if (r - e < 1) return "";
            if (r - e >= 64) return u(s, t, e, r);
            for (var i, n, o, h, f, a, l, c, p = "", g = e; g + 7 < r; g += 8) {
              if (128 & ((i = t[g]) | (n = t[g + 1]) | (o = t[g + 2]) | (h = t[g + 3]) | (f = t[g + 4]) | (a = t[g + 5]) | (l = t[g + 6]) | (c = t[g + 7]))) return p + u(s, t, g, r);
              p += String.fromCharCode(i, n, o, h, f, a, l, c);
            }
            for (; g < r; ++g) {
              if (128 & (i = t[g])) return p + u(s, t, g, r);
              p += String.fromCharCode(i);
            }
            return p;
          }, t.readStrict = function (t, e, r) {
            if (r - e < 1) return "";
            if (r - e >= 64) return u(o, t, e, r);
            for (var i, n, s, h, f, a, l, c, p = "", g = e; g + 7 < r; g += 8) {
              if (128 & ((i = t[g]) | (n = t[g + 1]) | (s = t[g + 2]) | (h = t[g + 3]) | (f = t[g + 4]) | (a = t[g + 5]) | (l = t[g + 6]) | (c = t[g + 7]))) return p + u(o, t, g, r);
              p += String.fromCharCode(i, n, s, h, f, a, l, c);
            }
            for (; g < r; ++g) {
              if (128 & (i = t[g])) return p + u(o, t, g, r);
              p += String.fromCharCode(i);
            }
            return p;
          }, t.write = function (t, e, r) {
            for (var i, n, o = r, s = 0; s < t.length; ++s) (i = t.charCodeAt(s)) < 128 ? e[r++] = i : (i < 2048 ? e[r++] = i >> 6 | 192 : (55296 == (64512 & i) && 56320 == (64512 & (n = t.charCodeAt(s + 1))) ? (i = 65536 + ((1023 & i) << 10) + (1023 & n), ++s, e[r++] = i >> 18 | 240, e[r++] = i >> 12 & 63 | 128) : e[r++] = i >> 12 | 224, e[r++] = i >> 6 & 63 | 128), e[r++] = 63 & i | 128);
            return r - o;
          }, r.exports;
        }, {});
      }
    };
  });
};

// chunks:///_virtual/writer_buffer.js
window.__heyiheRuntimeModules.registerModule077 = function (System) {
  "use strict";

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
};

// chunks:///_virtual/writer.js
window.__heyiheRuntimeModules.registerModule078 = function (System) {
  "use strict";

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
};
