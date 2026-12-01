System.register("chunks:///_virtual/mainLayer.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-layer.ts", "./panel-manager.ts", "./layer-manager.ts", "./player-info.ts", "./platform.ts", "./platform-const.ts", "./resources.ts", "./gameTicket.ts", "./sound.ts", "./user-data.ts", "./common.ts", "./main.ts"], function (e) {
  var t, n, r, i, a, s, l, c, u, p, d, h, f, g, v, m, y, b, _, w;

  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, r = e.initializerDefineProperty, i = e.assertThisInitialized, a = e.asyncToGenerator;
    }, function (e) {
      s = e.cclegacy, l = e._decorator, c = e.Node;
    }, function (e) {
      u = e.default;
    }, function (e) {
      p = e.PanelManager;
    }, function (e) {
      d = e.LayerManager;
    }, function (e) {
      h = e.playerInfo;
    }, function (e) {
      f = e.platform;
    }, function (e) {
      g = e.PlatformCode;
    }, function (e) {
      v = e.res;
    }, function (e) {
      m = e.gameTicket;
    }, function (e) {
      y = e.sound;
    }, function (e) {
      b = e.userData;
    }, function (e) {
      _ = e.sleep;
    }, function (e) {
      w = e.default;
    }],
    execute: function () {
      s._RF.push({}, "0672ejcIUFNEKreqgWBUWis", "mainLayer", void 0);

      var S,
          k,
          O,
          L,
          I,
          P,
          C = l.ccclass,
          T = l.property;
      e("mainNode", (S = C("mainNode"), k = T(c), O = T(c), S((I = t((L = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, r(t, "sidebarBtn", I, i(t)), r(t, "iconNode", P, i(t)), t.isGoGame = !1, t.curTicket = null, t;
        }

        n(t, e);
        var s,
            l,
            c,
            u,
            S,
            k = t.prototype;
        return k.start = function () {
          this.sidebarBtn.active = !1, h.getLvl() === b.currentLevel ? this.toGame() : (this.checkSidebar(), this.loadFunGameTicket()), this.playBgm();
        }, k.playBgm = (s = a(function () {
          return o._(this, function (e) {
            switch (e.label) {
              case 0:
                return [4, _(.1, this)];

              case 1:
                return e.sent(), y.playBGM(), [2];
            }
          });
        }), function () {
          return s.apply(this, arguments);
        }), k.loadFunGameTicket = (l = a(function () {
          var e, t;
          return o._(this, function (n) {
            switch (n.label) {
              case 0:
                return [4, v.loadNode("prefab/common/gameTicket", this, {
                  mustLoad: !0
                })];

              case 1:
                return e = n.sent(), this.isValid && e && e.isValid ? (t = e.getComponent(m), e.parent = this.node, t.setTipColorByIdx(1), this.curTicket = t) : null == e || e.destroy(), [2];
            }
          });
        }), function () {
          return l.apply(this, arguments);
        }), k.settingClick = function () {
          p.ins.openOnce(this, "prefab/panel/settingMainPanel", {
            isMain: !0
          });
        }, k.goGame = (c = a(function () {
          var e;
          return o._(this, function (t) {
            return e = this, !this.isGoGame && this.curTicket && this.curTicket.isValid && (this.isGoGame = !0, this.curTicket.playReduce(this.iconNode, function (t) {
              t ? e.sendStartLevel() : e.isGoGame = !1;
            }, 1)), [2];
          });
        }), function () {
          return c.apply(this, arguments);
        }), k.sendStartLevel = (u = a(function () {
          return o._(this, function (e) {
            switch (e.label) {
              case 0:
                return [4, h.sendStartLevel()];

              case 1:
                if (!e.sent()) return [2, (b.energy++, void (this.isGoGame = !1))];
                return this.toGame(), [2];
            }
          });
        }), function () {
          return u.apply(this, arguments);
        }), k.toGame = (S = a(function () {
          var e;
          return o._(this, function (t) {
            switch (t.label) {
              case 0:
                return w.ins.startUpdateTime(), e = [h.getLvlPrefab(), "prefab/panel/transitionPanel"], [4, d.ins.open("prefab/layer/game", {
                  level: b.currentLevel,
                  code: "game",
                  gameId: 1
                }, {
                  mustOpen: !0,
                  prefabs: e
                })];

              case 1:
                return t.sent() || (this.isGoGame = !1), [2];
            }
          });
        }), function () {
          return S.apply(this, arguments);
        }), k.checkSidebar = function () {
          var e = this;
          f.string() == g.Bytedance && tt.checkScene && tt.checkScene({
            scene: "sidebar",
            success: function (t) {
              e.sidebarBtn.active = !0;
            }
          });
        }, k.sidebar = function () {
          p.ins.openOnce(this, "prefab/panel/sidebarPanel", {});
        }, t;
      }(u)).prototype, "sidebarBtn", [k], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), P = t(L.prototype, "iconNode", [O], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), L)) || L)), s._RF.pop();
    }
  };
});
