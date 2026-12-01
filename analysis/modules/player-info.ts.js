System.register("chunks:///_virtual/player-info.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./const.ts", "./events.ts", "./http.ts", "./user-data.ts", "./resources.ts", "./common.ts", "./utf8.ts", "./platform.ts", "./level.mjs_cjs=&original=.js", "./env.ts", "./toast.ts", "./time.ts", "./level.js"], function (e) {
  var t, n, r, i, a, s, l, c, u, p, d, h, f, g, v;
  return {
    setters: [function (e) {
      t = e.asyncToGenerator;
    }, function (e) {
      n = e.cclegacy;
    }, function (e) {
      r = e.AdEvent;
    }, function (e) {
      i = e.platformEvent, a = e.adEvent;
    }, function (e) {
      s = e.sendHttp;
    }, function (e) {
      l = e.userData;
    }, function (e) {
      c = e.res;
    }, function (e) {
      u = e.protoInt64ToNumber, p = e.sleep;
    }, null, function (e) {
      d = e.platform;
    }, null, function (e) {
      h = e.env;
    }, function (e) {
      f = e.showToast;
    }, function (e) {
      g = e.time;
    }, function (e) {
      v = e.default;
    }],
    execute: function () {
      n._RF.push({}, "1feb1ia5BhPWaWgxfXMiDkm", "player-info", void 0), e("getPropType", ((m = {})[m.none = 0] = "none", m[m.ticket = 1] = "ticket", m[m.tip = 2] = "tip", m)), e("LevelInfo", function () {
        this.block = void 0, this.level = void 0, this.name = void 0, this.prefab = void 0, this.seeds = void 0, this.text = void 0, this.text_show = void 0, this.ver = void 0;
      });
      var m,
          y = e("playerInfo", new (function () {
        function e() {
          this.onHideTime = 0, this.isVideoOrShare = !1, this.isReadLocal = !1, this.curTime = 0, this.levelProgress = 0, this.isGame = !1, this.level_arr = null, this.jsonConfArrs = ["level_arr"], i.on(this.onPlatformEvent.bind(this)), a.on(this.onOperTap.bind(this));
        }

        var n,
            m,
            b,
            _,
            w = e.prototype;

        return w.sendStartLevel = (n = t(function () {
          var e, t, n, r, i, a, c, p, m, y, b, _;

          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                return e = v.level.StartLevelRequest.create({
                  userId: l.getUserId(),
                  lvl: l.currentLevel,
                  allowLockedLevel: !0,
                  game: h.game,
                  platform: d.string(),
                  ver: h.version,
                  allowCyclicLevel: !0
                }), t = v.level.StartLevelRequest.encode(e).finish(), [4, s("/game/levelpb/start", {
                  buf: t,
                  model: 2
                })];

              case 1:
                if ((n = o.sent()) && n.data) return p = new Uint8Array(n.data), console.log(m = v.level.StartLevelResponse.decode(p)), null != (null == (r = m.data) ? void 0 : r.energy) && "number" == typeof m.data.energy && (l.energy = m.data.energy), null !== (y = u(null == (i = m.data) ? void 0 : i.energyUpdateAt)) && (l.energyUpdateAt = y), null !== (b = u(null == (a = m.data) ? void 0 : a.serverTime)) && b > 0 && (!Number.isFinite(_ = g.serverTime) || Math.abs(b - _) >= 10) && g.syncServerTime(b), [2, m.errmsg ? (f(m.errmsg), !1) : (this.setLvl(l.currentLevel), this.trackStartEvent(), this.setCurLevel(null == (c = m.data) ? void 0 : c.level), !0)];
                return [2, null];
            }
          });
        }), function () {
          return n.apply(this, arguments);
        }), w.setCurLevel = function (e) {
          try {
            var t = this.parseUtf8(e);
            t && (this.setLvlData(t), console.log("解析关卡信息", t));
          } catch (e) {
            console.error("解析关卡信息失败", e);
          }
        }, w.parseUtf8 = function (e) {
          return null != e && e.length ? JSON.parse(("undefined" != typeof globalThis ? globalThis : window).__jigsawUtf8.decode(e, !0)) : null;
        }, w.setLvlData = function (e) {
          var t = {};
          t.lvlInfo = JSON.stringify(e), l.setLocalData(t, 0);
        }, w.getLvlData = function () {
          var e = l.getLocalData();
          return e && e.lvlInfo ? JSON.parse(e.lvlInfo) : null;
        }, w.setOnlineTime = function (e) {
          var t = {};
          t.onlineT = e, l.setLocalData(t, 0);
        }, w.getOnlineTime = function () {
          var e = l.getLocalData().onlineT;
          return null == e ? 0 : Number(e);
        }, w.trackStartEvent = (m = t(function () {
          return o._(this, function (e) {
            switch (e.label) {
              case 0:
                return d.trackEvent("use_prop", {
                  prop: "ticket"
                }), [4, p(.2)];

              case 1:
                return e.sent(), d.trackEvent("start_game", {
                  level: l.currentLevel
                }), [2];
            }
          });
        }), function () {
          return m.apply(this, arguments);
        }), w.onPlatformEvent = function (e) {
          null != e && (e.onShow ? new Date().getTime() - this.onHideTime > 12e4 && !this.isVideoOrShare && this.syncSeverInfo() : e.onHide && (this.onHideTime = new Date().getTime()));
        }, w.syncSeverInfo = (b = t(function () {
          return o._(this, function (e) {
            return [2];
          });
        }), function () {
          return b.apply(this, arguments);
        }), w.onOperTap = function (e) {
          r.VIDEO == e || r.SHARE == e ? this.isVideoOrShare = !0 : (r.VIDEO_END == e || r.SHARE_END == e) && setTimeout(this.endVideoOrShare.bind(this), 1e3);
        }, w.endVideoOrShare = function () {
          this.isVideoOrShare = !1;
        }, w.setSkinNew = function (e, t) {
          var n = l.getLocalData().skinNew || {};
          n[e] = t, l.setLocalData({
            skinNew: n
          }, 0);
        }, w.getSkinNew = function (e) {
          var t = l.getLocalData().skinNew;
          return null != t && null != t[e] && !!t[e];
        }, w.setGmTab = function (e) {
          var t = {};
          t.gmTab = e, l.setLocalData(t, 0);
        }, w.getGmTab = function () {
          var e = l.getLocalData().gmTab;
          return null != e && e;
        }, w.setStopTime = function (e) {
          var t = {};
          t.StopTime = e, l.setLocalData(t, 0);
        }, w.getStopTime = function () {
          var e = l.getLocalData().StopTime;
          return null != e && e;
        }, w.setShowTip = function (e) {
          var t = {};
          t.ShowTip = e, l.setLocalData(t, 0);
        }, w.getShowTip = function () {
          var e = l.getLocalData().ShowTip;
          return null != e && e;
        }, w.setLvl = function (e) {
          var t = {};
          t.lvl = e, l.setLocalData(t, 0);
        }, w.getLvl = function () {
          var e = l.getLocalData().lvl;
          return null == e ? 0 : e;
        }, w.getLvlInfo = function (e) {
          if (!this.isReadLocal) {
            var t,
                n = this.getLvlData();
            if (n) return n;
          }

          e || (e = l.currentLevel);
          var r = null == (t = y.level_arr) ? void 0 : t.json;
          if (!r || 0 === r.length) return null;
          var i = r.length,
              o = Math.max(1, Math.floor(e || 1));
          return o <= i ? r[o - 1] : i >= 3 ? r[2 + (o - i - 1) % (i - 2)] : r[i - 1];
        }, w.getLvlPrefab = function () {
          return "prefab/game/" + this.getLvlInfo().prefab;
        }, w.clearData = function () {
          l.clearCache(), d.clearStorage();
        }, w.loadJson = (_ = t(function () {
          var e, t;
          return o._(this, function (n) {
            switch (n.label) {
              case 0:
                return e = this, [4, c.loadBundleJsons("config", this.jsonConfArrs)];

              case 1:
                return t = n.sent(), this.jsonConfArrs.forEach(function (n, r) {
                  e[n] = t[r];
                }), [2];
            }
          });
        }), function () {
          return _.apply(this, arguments);
        }), e;
      }())());

      n._RF.pop();
    }
  };
});
