System.register("chunks:///_virtual/losePanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./platform.ts", "./platform-const.ts", "./player-info.ts", "./gameInfo.ts", "./gm-base.ts", "./gameTicket.ts", "./resources.ts", "./common.ts", "./user-data.ts", "./sound.ts"], function (e) {
  var t, n, i, o, s, l, u, c, h, p, d, f, g, m, v, y, b, w, I, P, T, x, S, M;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized, s = e.asyncToGenerator;
    }, function (e) {
      l = e.cclegacy, u = e._decorator, c = e.Node, h = e.Animation, p = e.Label;
    }, function (e) {
      d = e.default;
    }, function (e) {
      f = e.platform;
    }, function (e) {
      g = e.VibrateType;
    }, function (e) {
      m = e.playerInfo;
    }, function (e) {
      v = e.gameInfo;
    }, function (e) {
      y = e[a("0x2")];
    }, function (e) {
      b = e.gameTicket;
    }, function (e) {
      w = e.res;
    }, function (e) {
      I = e.randomInt, P = e.tempDisableButton, T = e.disableTouch;
    }, function (e) {
      x = e.userData;
    }, function (e) {
      S = e.sound, M = e.Sound;
    }],
    execute: function () {
      l._RF.push({}, "45ae8XEZKtDHriGDaG/rc7Q", "losePanel", void 0);

      var a,
          C,
          _,
          N,
          G,
          L,
          A,
          E,
          R,
          k,
          F = u.ccclass,
          D = u.property;

      e("default", (a = F("losePanel"), C = D(c), _ = D(h), N = D(h), G = D(p), a((A = t((L = function (e) {
        function t() {
          for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(r)) || this, i(t, "iconNode", A, o(t)), i(t, "bgAnim", E, o(t)), i(t, "btnAnim", R, o(t)), i(t, "tipLabel", k, o(t)), t.curTicket = null, t.shouldShowTicket = !1, t.gameId = 1, t.isGet = !1, t.tipStrs = ["拼不上碎片，罪名可就坐实咯！", "要是拼不好碎片，就得由你来赔偿了~喵", "人在做，喵在看，不拼好可是要挨板子的！", "碎片没法复原，这下没人相信你咯~", "爱拼才会赢呢，喵~", "本喵亲眼看见，是你碰倒的~~", "我只是一只无辜小猫，都是你打碎的！"], t;
        }

        n(t, e);
        var a,
            l,
            u = t.prototype;
        return u.init = function (e) {}, u.start = function () {
          S.play(M.LOSE), f.vibrate(g.LONG), this.tipLabel.string = this.tipStrs[I(0, this.tipStrs.length - 1)], this.loadFunGameTicket(), this.bgAnim.play("lose"), this.btnAnim.play("quitbtn");
        }, u.loadFunGameTicket = (a = s(function () {
          var e, t;
          return r._(this, function (n) {
            switch (n.label) {
              case 0:
                return [4, w.loadNode("prefab/common/gameTicket", this, {
                  mustLoad: !0
                })];

              case 1:
                return e = n.sent(), this.isValid && e && e.isValid ? (t = e.getComponent(b), e.parent = this.node, e.active = !1, this.curTicket = t, this.shouldShowTicket && this.node.activeInHierarchy && (e.active = !0)) : null == e || e.destroy(), [2];
            }
          });
        }), function () {
          return a.apply(this, arguments);
        }), u.onShow = function () {
          this.shouldShowTicket = !0;
          var e,
              t = null == (e = this.curTicket) ? void 0 : e.node;
          null != t && t.isValid && (t.active = !0);
        }, u.onEnable = function () {
          var e,
              t = [];
          t.push("关卡：" + x.currentLevel), t.push("通关时间：" + this.formatTime(m.curTime)), t.push("加时次数：" + v.addTimeCount + "次"), null == y || null == (e = y.ins) || e.createCountTool(t);
        }, u.formatTime = function (e) {
          var t = Math.floor((e = Math.max(0, Math.floor(e))) / 3600),
              n = Math.floor(e % 3600 / 60);
          return (t > 0 ? t + "小时" : "") + (n > 0 || t > 0 ? n + "分" : "") + e % 60 + "秒";
        }, u.onDisable = function () {
          var e;
          null == y || null == (e = y.ins) || e.removeCountTool();
        }, u.hideThis = function () {
          this.setReturnValue(!1), this.hide();
        }, u.onNext = (l = s(function () {
          var e;
          return r._(this, function (t) {
            return e = this, !this.isGet && this.curTicket && this.curTicket.isValid && (this.isGet = !0, this.curTicket.playReduce(this.iconNode, s(function (t) {
              return r._(this, function (n) {
                switch (n.label) {
                  case 0:
                    if (e.isGet = !1, !t) return [3, 2];
                    return [4, m.sendStartLevel()];

                  case 1:
                    if (!n.sent()) return [2, (x.energy++, void (e.isGet = !1))];
                    e.setReturnValue(!0), e.hide(), n.label = 2;

                  case 2:
                    return [2];
                }
              });
            }), this.gameId)), [2];
          });
        }), function () {
          return l.apply(this, arguments);
        }), u.hide = function (e) {
          var t = this;
          P(e, 1), T(this.node, !0);
          var n = this.node;
          return new Promise(function (e) {
            n.active = !1, t.onHide && t.onHide(), T(t.node, !1), t.finishCallback && t.finishCallback(n, t.returnValue), e();
          });
        }, u.playPanelShowAnim = function (e) {
          this.onShow();
        }, t;
      }(d)).prototype, "iconNode", [C], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), E = t(L.prototype, "bgAnim", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), R = t(L.prototype, "btnAnim", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), k = t(L.prototype, "tipLabel", [G], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), L)) || L)), l._RF.pop();
    }
  };
});
