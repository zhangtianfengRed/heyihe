System.register("chunks:///_virtual/transitionPanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./gameLvl.ts", "./common.ts", "./animCallBack.ts", "./tool.ts", "./player-info.ts", "./sound.ts"], function (e) {
  var t, n, i, o, a, s, l, u, c, h, p, d, f, g, m, v, y, b, w, I, P;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized, a = e.asyncToGenerator;
    }, function (e) {
      s = e.cclegacy, l = e._decorator, u = e.Sprite, c = e.Animation, h = e.Node, p = e.CCFloat;
    }, function (e) {
      d = e.default;
    }, function (e) {
      f = e.gameLvl;
    }, function (e) {
      g = e.tempDisableButton, m = e.disableTouch, v = e.sleep;
    }, function (e) {
      y = e.animCallBack;
    }, function (e) {
      b = e.Tool;
    }, function (e) {
      w = e.playerInfo;
    }, function (e) {
      I = e.sound, P = e.Sound;
    }],
    execute: function () {
      s._RF.push({}, "ec350A0j0ZNe5KMBohq+kBi", "transitionPanel", void 0);

      var T,
          x,
          S,
          M,
          C,
          _,
          N,
          G,
          L,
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

      e("default", (T = K("transitionPanel"), x = X(u), S = X(c), M = X(c), C = X(h), _ = X(h), N = X(p), G = X(p), L = X(p), A = X(p), E = X(p), R = X(p), T((F = t((k = function (e) {
        function t() {
          for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(r)) || this, i(t, "lvlIcon", F, o(t)), i(t, "catAnim", D, o(t)), i(t, "iconAnim", B, o(t)), i(t, "shadowNode", V, o(t)), i(t, "labelNode", z, o(t)), i(t, "hideDelayTime", O, o(t)), i(t, "animTime", H, o(t)), i(t, "movePieceTime", W, o(t)), i(t, "pieceSpreadRatio", Y, o(t)), i(t, "delayShowCat", U, o(t)), i(t, "delayBreak", j, o(t)), t.lvlNode = null, t.lvl = 0, t.iconOffYs = [89, 76, 82, 113, 77, 158, 151, 150, 83, 143, 151, 145, 39, 143, 145, 91, 9, 93, 148, 143, 152, 100, 80, -3, 12, 68, 152, 89, 92, 148, 7, 60, 89, 67, 89, 99, 131, 150, 103, 139, 99, 145, 82, 146, 79, 145, 89, 80, 147, 129, 138, 154, 129, 102, 61, 138, 75, 101, 87, 89, 70, 148, 76, 96, 123, 74, 83, 77, 3, 101, 86, 98, 129, 147, 80, 137, 94, 147, 94, 148, 129, 142, 106, 136, 96, 143, 101, 134, 141, 152, 146, 138, 148, 101, 138, 100, 148, 126, 92, 90, 149, 92, 149, 91, 146, 154, 147, 106, 143, 115, 143, 90, 149, 75], t;
        }

        n(t, e);
        var s,
            l,
            u,
            c = t.prototype;
        return c.init = function (e) {
          null != e && (this.lvlNode = e.lvlNode, this.lvl = e.lvl);
        }, c.start = function () {
          this.setIcon(), this.delayHide();
        }, c.delayHide = (s = a(function () {
          var e;
          return r._(this, function (t) {
            return e = this, this.catAnim.getComponent(y).setCallFunc(a(function () {
              return r._(this, function (t) {
                switch (t.label) {
                  case 0:
                    if (!e.isValid) return [3, 3];
                    return e.shadowNode.active = !1, e.delayPlayBreak(), [4, b.playAnim(e.iconAnim, "itemfall")];

                  case 1:
                    return t.sent(), [4, v(e.hideDelayTime, e)];

                  case 2:
                    t.sent(), e.hide(), t.label = 3;

                  case 3:
                    return [2];
                }
              });
            })), this.delayPlayShowCat(), this.catAnim.play("cat"), [2];
          });
        }), function () {
          return s.apply(this, arguments);
        }), c.delayPlayShowCat = (l = a(function () {
          return r._(this, function (e) {
            switch (e.label) {
              case 0:
                return [4, v(this.delayShowCat, this)];

              case 1:
                return e.sent(), I.play(P.SHOW_CAT), [2];
            }
          });
        }), function () {
          return l.apply(this, arguments);
        }), c.delayPlayBreak = (u = a(function () {
          return r._(this, function (e) {
            switch (e.label) {
              case 0:
                return [4, v(this.delayBreak, this)];

              case 1:
                return e.sent(), I.play(P.BREAK), [2];
            }
          });
        }), function () {
          return u.apply(this, arguments);
        }), c.setIcon = function () {
          var e,
              t,
              n,
              i = this.lvlNode.getComponent(f);

          if (i && i.isValid) {
            this.lvlIcon.spriteFrame = i.icon.spriteFrame;
            var r = w.getLvlInfo(this.lvl);
            this.labelNode.active = 1 === (null == r ? void 0 : r.text_show);
            var o = Number(null == (e = /^gameLvl(\d+)$/.exec(null != (t = null == r ? void 0 : r.prefab) ? t : "")) ? void 0 : e[1]) || this.lvl,
                a = null != (n = this.iconOffYs[o - 1]) ? n : this.iconOffYs[0];
            this.lvlIcon.node.setPosition(this.lvlIcon.node.position.x, a);
          }
        }, c.hideThis = function () {
          this.hide();
        }, c.onNext = function () {}, c.hide = function (e) {
          var t = this;
          g(e, 1), m(this.node, !0);
          var n = this.node;
          return new Promise(function (e) {
            n.active = !1, t.onHide && t.onHide(), m(t.node, !1), t.finishCallback && t.finishCallback(n, t.returnValue), e();
          });
        }, c.playPanelShowAnim = function (e) {}, t;
      }(d)).prototype, "lvlIcon", [x], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), D = t(k.prototype, "catAnim", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), B = t(k.prototype, "iconAnim", [M], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), V = t(k.prototype, "shadowNode", [C], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), z = t(k.prototype, "labelNode", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), O = t(k.prototype, "hideDelayTime", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return 1.5;
        }
      }), H = t(k.prototype, "animTime", [G], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return .35;
        }
      }), W = t(k.prototype, "movePieceTime", [L], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return .2;
        }
      }), Y = t(k.prototype, "pieceSpreadRatio", [A], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return .08;
        }
      }), U = t(k.prototype, "delayShowCat", [E], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return .08;
        }
      }), j = t(k.prototype, "delayBreak", [R], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return .08;
        }
      }), k)) || k)), s._RF.pop();
    }
  };
});
