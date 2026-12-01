System.register("chunks:///_virtual/gameTicket.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./player-info.ts", "./time.ts", "./common.ts", "./panel-manager.ts", "./sound.ts", "./moveIcon.ts", "./http.ts", "./toast.ts", "./user-data.ts"], function (e) {
  var t, n, r, i, a, s, l, c, u, p, d, h, f, g, v, m, y, b, _, w, S, k, O, L;

  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, r = e.initializerDefineProperty, i = e.assertThisInitialized, a = e.asyncToGenerator;
    }, function (e) {
      s = e.cclegacy, l = e._decorator, c = e.Label, u = e.Node, p = e.Color, d = e.Button, h = e.Widget, f = e.Component;
    }, function (e) {
      g = e.getPropType;
    }, function (e) {
      v = e.time;
    }, function (e) {
      m = e.disableAllTouch, y = e.sleep;
    }, function (e) {
      b = e.PanelManager;
    }, function (e) {
      _ = e.sound, w = e.Sound;
    }, function (e) {
      S = e.moveIcon;
    }, function (e) {
      k = e.sendHttp;
    }, function (e) {
      O = e.showToast;
    }, function (e) {
      L = e.userData;
    }],
    execute: function () {
      s._RF.push({}, "ac310scQJhBfqCpRCI4S2jG", "gameTicket", void 0);

      var I,
          P,
          C,
          T,
          A,
          D,
          E,
          N,
          x,
          j,
          R,
          U,
          M,
          F,
          B = l.ccclass,
          q = l.property;
      e("gameTicket", (I = B("gameTicket"), P = q(c), C = q(u), T = q(c), A = q(u), D = q(u), E = q([p]), I((x = t((N = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, r(t, "powerLabel", x, i(t)), r(t, "powerNode", j, i(t)), r(t, "powerTipLabel", R, i(t)), r(t, "bigIconNode", U, i(t)), r(t, "iconNode", M, i(t)), r(t, "tipColors", F, i(t)), t.curTime = 0, t.isStart = !1, t.startNode = null, t.endFunc = null, t.miniGameId = 0, t.reduceAnimationTimeout = 3, t;
        }

        n(t, e);
        var s,
            l,
            c,
            u,
            p,
            f = t.prototype;
        return f.start = function () {
          this.bigIconNode.active = !1, L.energy > 0 || L.energyUpdateAt > 0 ? this.updateView() : (this.powerLabel.string = "", this.powerTipLabel.string = "");
        }, f.setTipColorByIdx = function (e) {
          this.tipColors[e] && (this.powerTipLabel.color = this.tipColors[e]);
        }, f.onPowerBtnClick = function () {
          this.isStart = !1, this.showGetPower();
        }, f.updateView = function () {
          var e = this.getTicketRestoreTime();
          this.powerLabel.string = L.energy.toString() + ";" + L.basic.gameConfig.maxEnergy;
          var t = L.energy >= L.basic.gameConfig.maxEnergy;

          if (this.powerNode.getComponent(d).interactable = 0 === L.energy, this.powerTipLabel.node.active = !t, !t) {
            var n = e % 60,
                r = Math.floor(e / 60),
                i = (r < 10 ? "0" + r : r.toString()) + ":" + (n < 10 ? "0" + n : n.toString());
            this.powerTipLabel.string = i;
          }
        }, f.getTicketRestoreTime = function () {
          if (L.energy >= L.basic.gameConfig.maxEnergy) return 0;
          var e = v.serverTime - L.energyUpdateAt;
          if (e <= 0) return L.basic.gameConfig.energyRecoverTime;
          var t = Math.floor(e / L.basic.gameConfig.energyRecoverTime);

          if (t > 0) {
            if (L.energy += t, L.energyUpdateAt += t * L.basic.gameConfig.energyRecoverTime, L.energy >= L.basic.gameConfig.maxEnergy) return L.energy = L.basic.gameConfig.maxEnergy, 0;
            e -= t * L.basic.gameConfig.energyRecoverTime;
          }

          return L.basic.gameConfig.energyRecoverTime - e;
        }, f.playReduce = (s = a(function (e, t, n) {
          return o._(this, function (r) {
            return (void 0 === n && (n = 0), this.startNode = e, this.endFunc = t, this.miniGameId = n, L.energy <= 0) ? [2, (this.isStart = !0, m(!1), void this.showGetPower())] : (this.reduceMoveIcon(this.startNode), [2]);
          });
        }), function (e, t, n) {
          return s.apply(this, arguments);
        }), f.showGetPower = (l = a(function () {
          var e;
          return o._(this, function (t) {
            switch (t.label) {
              case 0:
                return [4, b.ins.open("prefab/panel/getEnergyPanel", {
                  nType: g.ticket,
                  iconNode: this.bigIconNode,
                  gameId: this.miniGameId
                })];

              case 1:
                return (e = t.sent()) && e.values && e.values.suc ? (this.bigIconNode.worldPosition = e.values.wPos, this.getPowerCall(this.bigIconNode, !0)) : this.getPowerCall(this.bigIconNode, !1), [2];
            }
          });
        }), function () {
          return l.apply(this, arguments);
        }), f.getPowerCall = (c = a(function (e, t) {
          return o._(this, function (n) {
            switch (n.label) {
              case 0:
                if (!t) return [3, 3];
                if (!(this.isValid && this.node.isValid)) return [3, 2];
                return [4, this.getComponent(S).moveIcon(e, this.iconNode)];

              case 1:
                n.sent(), this.isValid && this.node.isValid && (this.isStart ? this.reduceMoveIcon(this.startNode) : this.updateView()), n.label = 2;

              case 2:
                return [3, 4];

              case 3:
                this.finishReduce(!1), n.label = 4;

              case 4:
                return [2];
            }
          });
        }), function (e, t) {
          return c.apply(this, arguments);
        }), f.sendUseGameTicket = (u = a(function (e) {
          var t, n, r;
          return o._(this, function (i) {
            switch (i.label) {
              case 0:
                return t = {
                  miniGameId: this.miniGameId
                }, [4, k("/game/player/mini_use_ticket", {
                  parameters: t,
                  model: 3
                })];

              case 1:
                if ((n = i.sent()) && n.ok && n.data && this.isValid) {
                  if ((r = n.data) && r.errmsg) return [2, (O(r.errmsg), void (e && e(!1)))];
                  L.energy = r.miniGameTicket, L.energyUpdateAt = r.lastUseMGT, e && e(!0);
                } else e && e(!1);

                return [2];
            }
          });
        }), function (e) {
          return u.apply(this, arguments);
        }), f.reduceMoveIcon = function (e) {
          var t = this;
          !L.energy || L.energy <= 0 ? this.finishReduce(!1) : 1 != this.miniGameId ? this.sendUseGameTicket(function (n) {
            n ? t.useMoveIcon(e) : t.finishReduce(!1);
          }) : (L.energy === L.basic.gameConfig.maxEnergy && (L.energyUpdateAt = v.serverTime), L.energy--, this.useMoveIcon(e));
        }, f.useMoveIcon = (p = a(function (e) {
          return o._(this, function (t) {
            switch (t.label) {
              case 0:
                return t.trys.push([0, 2, 3, 4]), this.updateView(), _.play(w.USE_TICKET), [4, Promise.race([this.getComponent(S).moveIcon(this.iconNode, e).then(function () {
                  return "completed";
                }), y(this.reduceAnimationTimeout).then(function () {
                  return "timeout";
                })])];

              case 1:
                return t.sent(), [3, 4];

              case 2:
                return console.error("funGameTicket reduce animation failed", t.sent()), [3, 4];

              case 3:
                return this.finishReduce(!0), [7];

              case 4:
                return [2];
            }
          });
        }), function (e) {
          return p.apply(this, arguments);
        }), f.finishReduce = function (e) {
          var t = this.endFunc;
          this.endFunc = null, t && t(e);
        }, f.update = function (e) {
          this.curTime += e, this.curTime > 1 && (this.curTime = 0, this.updateView());
        }, f.setPowerNodeWPosY = function (e) {
          var t = this.powerNode.getComponent(h);
          t && (t.enabled = !1), this.powerNode.setWorldPosition(e);
        }, t;
      }(f)).prototype, "powerLabel", [P], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), j = t(N.prototype, "powerNode", [C], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), R = t(N.prototype, "powerTipLabel", [T], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), U = t(N.prototype, "bigIconNode", [A], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), M = t(N.prototype, "iconNode", [D], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), F = t(N.prototype, "tipColors", [E], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return [];
        }
      }), N)) || N)), s._RF.pop();
    }
  };
});
