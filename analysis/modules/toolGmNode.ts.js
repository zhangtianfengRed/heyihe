System.register("chunks:///_virtual/toolGmNode.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./player-info.ts", "./toast.ts", "./common.ts", "./events.ts"], function (e) {
  var t, n, r, i, o, a, s, l, c, u, p, d, h, f, g, v;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, r = e.initializerDefineProperty, i = e.assertThisInitialized;
    }, function (e) {
      o = e.cclegacy, a = e._decorator, s = e.Node, l = e.Label, c = e.CCFloat, u = e.EditBox, p = e.Component;
    }, function (e) {
      d = e.playerInfo;
    }, function (e) {
      h = e.showToast;
    }, function (e) {
      f = e.disableAllTouch;
    }, function (e) {
      g = e.operEvent, v = e.default;
    }],
    execute: function () {
      o._RF.push({}, "efea3PYVxVL0rYHEtKWgtM7", "toolGmNode", void 0);

      var m,
          y,
          b,
          _,
          w,
          S,
          k,
          O,
          L,
          I,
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
          U = a.ccclass,
          M = a.property;

      e("toolGmNode", (m = U("toolGmNode"), y = M([s]), b = M(l), _ = M(s), w = M(c), S = M(s), k = M(s), O = M(u), L = M(l), I = M(l), m((C = t((P = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, r(t, "btnNodes", C, i(t)), r(t, "posLabel", T, i(t)), r(t, "btnParent", A, i(t)), r(t, "posY", D, i(t)), r(t, "toolBtn", E, i(t)), r(t, "minBtn", N, i(t)), r(t, "lvlEditBox", x, i(t)), r(t, "tipLabel", j, i(t)), r(t, "stopLabel", R, i(t)), t;
        }

        n(t, e);
        var o = t.prototype;
        return o.start = function () {}, o.init = function (e) {
          this.btnParent.active = !1, this.minBtn.active = !1, this.showIds(e);
        }, o.showIds = function (e) {
          for (var t = new Set(e), n = 0; n < this.btnNodes.length; n++) this.btnNodes[n].active = t.has(n);

          this.updatePosLabel();
        }, o.onReset = function () {
          d.clearData(), h("清理数据成功,请重启应用!", 1e7), f(!0);
        }, o.onHidePos = function () {
          g.emit({
            action: v.updatePos,
            data: {}
          }), this.updatePosLabel();
        }, o.updatePosLabel = function () {
          this.posLabel && (this.posLabel.string = d.getGmTab() ? "隐藏编号" : "显示编号"), this.tipLabel && (this.tipLabel.string = d.getShowTip() ? "隐藏路径" : "显示路径"), this.stopLabel && (this.stopLabel.string = d.getStopTime() ? "恢复计时" : "停止计时");
        }, o.showBtnParent = function () {
          this.btnParent.active = !this.btnParent.active, this.btnParent.active && this.updatePosLabel();
        }, o.showMinBtn = function () {
          this.btnParent.active = !1, this.toolBtn.active = !1, this.minBtn.active = !0;
        }, o.hiedMinBtn = function () {
          this.btnParent.active = !1, this.toolBtn.active = !0, this.minBtn.active = !1;
        }, o.onStopTime = function () {
          g.emit({
            action: v.stopTime,
            data: {}
          }), this.updatePosLabel();
        }, o.onRoadTip = function () {
          g.emit({
            action: v.roadTip,
            data: {}
          }), this.updatePosLabel();
        }, o.unlockMatch = function (e) {}, o.upLevelBtnCall = function () {
          g.emit({
            action: v.upLevel,
            data: {}
          });
        }, o.downLevelBtnCall = function () {
          g.emit({
            action: v.downLevel,
            data: {}
          });
        }, o.onLevelBtnCall = function () {
          var e = Number(this.lvlEditBox.string);
          Number.isInteger(e) && g.emit({
            action: v.selectLevel,
            data: {
              lvl: e
            }
          });
        }, t;
      }(p)).prototype, "btnNodes", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return [];
        }
      }), T = t(P.prototype, "posLabel", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), A = t(P.prototype, "btnParent", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), D = t(P.prototype, "posY", [w], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return 96;
        }
      }), E = t(P.prototype, "toolBtn", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), N = t(P.prototype, "minBtn", [k], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), x = t(P.prototype, "lvlEditBox", [O], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), j = t(P.prototype, "tipLabel", [L], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), R = t(P.prototype, "stopLabel", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), P)) || P)), o._RF.pop();
    }
  };
});
