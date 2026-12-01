System.register("chunks:///_virtual/winPanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./platform.ts", "./platform-const.ts", "./gm-base.ts", "./user-data.ts", "./player-info.ts", "./gameInfo.ts", "./gameTicket.ts", "./resources.ts", "./gameLvl.ts", "./common.ts", "./events.ts", "./sound.ts"], function (e) {
  var t, n, i, o, a, s, l, u, c, h, p, d, f, g, m, v, y, b, w, I, P, T, x, S, M, C, _, N, G;

  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized, a = e.asyncToGenerator;
    }, function (e) {
      s = e.cclegacy, l = e._decorator, u = e.Node, c = e.Sprite, h = e.Animation, p = e.Label, d = e.CCFloat;
    }, function (e) {
      f = e.default;
    }, function (e) {
      g = e.platform;
    }, function (e) {
      m = e.VibrateType;
    }, function (e) {
      v = e.gm_base;
    }, function (e) {
      y = e.userData;
    }, function (e) {
      b = e.playerInfo;
    }, function (e) {
      w = e.gameInfo;
    }, function (e) {
      I = e.gameTicket;
    }, function (e) {
      P = e.res;
    }, function (e) {
      T = e.gameLvl;
    }, function (e) {
      x = e.tempDisableButton, S = e.disableTouch, M = e.sleep;
    }, function (e) {
      C = e.operEvent, _ = e.default;
    }, function (e) {
      N = e.sound, G = e.Sound;
    }],
    execute: function () {
      s._RF.push({}, "04945HLk+5IMKnBcG+uoSzJ", "winPanel", void 0);

      var L,
          A,
          E,
          R,
          k,
          F,
          D,
          B,
          V,
          z,
          O,
          H,
          W,
          Y,
          U,
          j,
          K = l.ccclass,
          X = l.property;
      e("default", (L = K("winPanel"), A = X(u), E = X(c), R = X(h), k = X(h), F = X(p), D = X(p), B = X(d), L((z = t((V = function (e) {
        function t() {
          for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(r)) || this, i(t, "iconNode", z, o(t)), i(t, "iconSprite", O, o(t)), i(t, "bgAnim", H, o(t)), i(t, "btnAnim", W, o(t)), i(t, "nameLabel", Y, o(t)), i(t, "textLabel", U, o(t)), i(t, "hideMapDelay", j, o(t)), t.curTicket = null, t.shouldShowTicket = !1, t.gameId = 1, t.isGet = !1, t.lvlNode = null, t.retainedIconFrame = null, t;
        }

        n(t, e);
        var s,
            l,
            u,
            c = t.prototype;
        return c.init = function (e) {
          null != e && (this.lvlNode = e.lvlNode);
        }, c.start = function () {
          N.play(G.WIN), g.vibrate(m.LONG), this.setIcon(), this.loadFunGameTicket(), this.bgAnim.play("win"), this.btnAnim.play("quitbtn"), this.hideMap();
        }, c.hideMap = (s = a(function () {
          return r._(this, function (e) {
            switch (e.label) {
              case 0:
                return [4, M(this.hideMapDelay, this)];

              case 1:
                return e.sent(), this.isValid && C.emit({
                  action: _.hideMap,
                  data: {}
                }), [2];
            }
          });
        }), function () {
          return s.apply(this, arguments);
        }), c.setIcon = function () {
          var e = this.lvlNode.getComponent(T);

          if (e && e.isValid) {
            var t,
                n = e.icon.spriteFrame;
            n !== this.retainedIconFrame && (null == n || n.addRef(), this.iconSprite.spriteFrame = n, null == (t = this.retainedIconFrame) || t.decRef(!0), this.retainedIconFrame = n);
            var i = b.getLvlInfo(y.currentLevel - 1);
            this.nameLabel.string = i.name, this.textLabel.string = i.text, this.textLabel.node.parent.active = 1 === (null == i ? void 0 : i.text_show);
          }
        }, c.onDestroy = function () {
          var e;
          this.iconSprite.spriteFrame = null, null == (e = this.retainedIconFrame) || e.decRef(!0), this.retainedIconFrame = null;
        }, c.loadFunGameTicket = (l = a(function () {
          var e, t;
          return r._(this, function (n) {
            switch (n.label) {
              case 0:
                return [4, P.loadNode("prefab/common/gameTicket", this, {
                  mustLoad: !0
                })];

              case 1:
                return e = n.sent(), this.isValid && e && e.isValid ? (t = e.getComponent(I), e.parent = this.node, e.active = !1, this.curTicket = t, this.shouldShowTicket && this.node.activeInHierarchy && (e.active = !0)) : null == e || e.destroy(), [2];
            }
          });
        }), function () {
          return l.apply(this, arguments);
        }), c.onShow = function () {
          this.shouldShowTicket = !0;
          var e,
              t = null == (e = this.curTicket) ? void 0 : e.node;
          null != t && t.isValid && (t.active = !0);
        }, c.onEnable = function () {
          var e,
              t = [];
          t.push("关卡：" + (y.currentLevel - 1)), t.push("通关时间：" + this.formatTime(b.curTime)), t.push("加时次数：" + w.addTimeCount + "次"), null == v || null == (e = v.ins) || e.createCountTool(t);
        }, c.formatTime = function (e) {
          var t = Math.floor((e = Math.max(0, Math.floor(e))) / 3600),
              n = Math.floor(e % 3600 / 60);
          return (t > 0 ? t + "小时" : "") + (n > 0 || t > 0 ? n + "分" : "") + e % 60 + "秒";
        }, c.onDisable = function () {
          var e;
          null == v || null == (e = v.ins) || e.removeCountTool();
        }, c.hideThis = function () {
          this.setReturnValue(!1), this.hide();
        }, c.onNext = (u = a(function () {
          var e;
          return r._(this, function (t) {
            return e = this, !this.isGet && this.curTicket && this.curTicket.isValid && (this.isGet = !0, this.curTicket.playReduce(this.iconNode, a(function (t) {
              return r._(this, function (n) {
                switch (n.label) {
                  case 0:
                    if (e.isGet = !1, !t) return [3, 2];
                    return [4, b.sendStartLevel()];

                  case 1:
                    if (!n.sent()) return [2, (y.energy++, void (e.isGet = !1))];
                    e.setReturnValue(!0), e.hide(), n.label = 2;

                  case 2:
                    return [2];
                }
              });
            }), this.gameId)), [2];
          });
        }), function () {
          return u.apply(this, arguments);
        }), c.hide = function (e) {
          var t = this;
          x(e, 1), S(this.node, !0);
          var n = this.node;
          return new Promise(function (e) {
            n.active = !1, t.onHide && t.onHide(), S(t.node, !1), t.finishCallback && t.finishCallback(n, t.returnValue), e();
          });
        }, c.playPanelShowAnim = function (e) {
          this.onShow();
        }, t;
      }(f)).prototype, "iconNode", [A], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), O = t(V.prototype, "iconSprite", [E], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), H = t(V.prototype, "bgAnim", [R], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), W = t(V.prototype, "btnAnim", [k], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), Y = t(V.prototype, "nameLabel", [F], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), U = t(V.prototype, "textLabel", [D], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), j = t(V.prototype, "hideMapDelay", [B], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return .5;
        }
      }), V)) || V)), s._RF.pop();
    }
  };
});
