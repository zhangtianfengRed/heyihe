System.register("chunks:///_virtual/httpMsg.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./common.ts", a("0x0"), "./http.ts", "./platform.ts", "./toast.ts", "./user-data.ts", "./player-info.ts", "./level.mjs_cjs=&original=.js", "./player.mjs_cjs=&original=.js", "./level.js", "./player.js"], function (e) {
  var t, n, i, o, a, s, l, u, c, h, p;
  return {
    setters: [function (e) {
      t = e.asyncToGenerator;
    }, function (e) {
      n = e.cclegacy;
    }, function (e) {
      i = e.protoInt64ToNumber;
    }, function (e) {
      o = e.env;
    }, function (e) {
      a = e.sendHttp;
    }, function (e) {
      s = e.platform;
    }, function (e) {
      l = e.showToast;
    }, function (e) {
      u = e.userData;
    }, function (e) {
      c = e.playerInfo;
    }, null, null, function (e) {
      h = e.default;
    }, function (e) {
      p = e.default;
    }],
    execute: function () {
      n._RF.push({}, "4a26bS6tJhGw6J/W66PRie2", "httpMsg", void 0), e("httpMsg", new (function () {
        function e() {}

        var n,
            d,
            f,
            g,
            m = e.prototype;
        return m.sendCompleteLevel = (n = t(function (e) {
          var t, n, p, d, f, g;
          return r._(this, function (r) {
            switch (r.label) {
              case 0:
                return t = h.level.CompleteLevelRequest.create({
                  userId: u.getUserId(),
                  lvl: u.currentLevel,
                  allowLockedLevel: !0,
                  game: o.game,
                  platform: s.string(),
                  ver: o.version,
                  allowCyclicLevel: !0,
                  isWin: e
                }), n = h.level.CompleteLevelRequest.encode(t).finish(), [4, a("/game/levelpb/complete", {
                  buf: n,
                  model: 2
                })];

              case 1:
                if ((p = r.sent()) && p.data) {
                  if (d = new Uint8Array(p.data), console.log(f = h.level.CompleteLevelResponse.decode(d)), f.errmsg) return [2, (l(f.errmsg), !1)];
                  return null != f.energy && "number" == typeof f.energy && (u.energy = f.energy), [2, (null !== (g = i(null == f ? void 0 : f.energyUpdateAt)) && (u.energyUpdateAt = g), s.trackEvent("end_game", {
                    level: u.currentLevel,
                    time: c.curTime,
                    result: e ? "win" : "lose"
                  }), null != f.currentLevel && "number" == typeof f.currentLevel && (u.currentLevel = f.currentLevel, s.trackUserSet({
                    level_num: u.currentLevel - 1
                  })), c.setLvl(0), !0)];
                }

                return [2, !1];
            }
          });
        }), function (e) {
          return n.apply(this, arguments);
        }), m.sendSetLevel = (d = t(function (e) {
          var t, n, i, l, p;
          return r._(this, function (r) {
            switch (r.label) {
              case 0:
                return t = h.level.SetPlayerLevelRequest.create({
                  userId: u.getUserId(),
                  game: o.game,
                  platform: s.string(),
                  ver: o.version,
                  lvl: e
                }), n = h.level.SetPlayerLevelRequest.encode(t).finish(), [4, a("/game/levelpb/gm-set-level", {
                  buf: n,
                  model: 2
                })];

              case 1:
                if ((i = r.sent()) && i.data) return l = new Uint8Array(i.data), [2, (console.log(p = h.level.SetPlayerLevelResponse.decode(l)), null != p.currentLevel && "number" == typeof p.currentLevel && (u.currentLevel = p.currentLevel), c.setCurLevel(null == p ? void 0 : p.level), !0)];
                return [2, !1];
            }
          });
        }), function (e) {
          return d.apply(this, arguments);
        }), m.sendAdEnergy = (f = t(function () {
          var e, t, n, l, c, p, d, f;
          return r._(this, function (r) {
            switch (r.label) {
              case 0:
                return e = h.level.AdEnergyRequest.create({
                  userId: u.getUserId(),
                  game: o.game,
                  platform: s.string(),
                  ver: o.version
                }), t = h.level.AdEnergyRequest.encode(e).finish(), [4, a("/game/levelpb/ad_energy", {
                  buf: t,
                  model: 2
                })];

              case 1:
                if ((n = r.sent()) && n.data) return p = new Uint8Array(n.data), console.log(d = h.level.AdEnergyResponse.decode(p)), null != (null == (l = d.data) ? void 0 : l.energy) && "number" == typeof d.data.energy && (u.energy = d.data.energy), [2, (null !== (f = i(null == (c = d.data) ? void 0 : c.energyUpdateAt)) && (u.energyUpdateAt = f), !0)];
                return [2, !1];
            }
          });
        }), function () {
          return f.apply(this, arguments);
        }), m.updateProp = (g = t(function (e, t) {
          var n, l, c, h, d, f, g, m, v, y, b;
          return r._(this, function (r) {
            switch (r.label) {
              case 0:
                return n = p.player.RecordRequest.create({
                  userId: u.getUserId(),
                  game: o.game,
                  platform: s.string(),
                  ver: o.version,
                  key: e,
                  val: t
                }), l = p.player.RecordRequest.encode(n).finish(), [4, a("/game/player/record", {
                  buf: l,
                  model: 1
                })];

              case 1:
                if ((c = r.sent()) && c.data) {
                  if (d = new Uint8Array(c.data), f = null == (h = p.player.RecordResponse.decode(d).data) ? void 0 : h.prop) {
                    for (g = {}, m = 0, v = Object.keys(f); m < v.length; m++) y = v[m], null !== (b = i(f[y])) && (g[y] = b);

                    u.setProp(g);
                  }

                  return [2, !0];
                }

                return [2, !1];
            }
          });
        }), function (e, t) {
          return g.apply(this, arguments);
        }), e;
      }())()), n._RF.pop();
    }
  };
});
