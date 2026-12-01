System.register("chunks:///_virtual/base-panel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./common.ts", "./platform.ts"], function (e) {
  var t, n, r, i, a, s, l, c, u, p, d, h, f, g, v, m, y, b;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, r = e.initializerDefineProperty, i = e.assertThisInitialized, a = e.asyncToGenerator;
    }, function (e) {
      s = e.cclegacy, l = e._decorator, c = e.Node, u = e.UIOpacity, p = e.tween, d = e.easing, h = e.Vec3, f = e.view, g = e.Widget, v = e.Component;
    }, function (e) {
      m = e.tempDisableButton, y = e.disableTouch;
    }, function (e) {
      b = e.platform;
    }],
    execute: function () {
      s._RF.push({}, "71bdccoG0tMgY1icpl0OJlV", "base-panel", void 0);

      var _,
          w,
          S,
          k,
          O = l.ccclass,
          L = l.property,
          I = l.disallowMultiple;

      e("default", (_ = L(c), O(w = I((k = t((S = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, r(t, "content", k, i(t)), t.widgetStates = new Map(), t.animDuration = .5, t.options = void 0, t.finishCallback = null, t.returnValue = null, t;
        }

        n(t, e);
        var s,
            l = t.prototype;
        return l.show = function (e, t) {
          void 0 === t && (t = this.animDuration), this.options = e, this.node.active = !0, this.init(this.options), this.updateDisplay(this.options), this.adjustUI(), this.playPanelShowAnim(t);
        }, l.hide = function (e) {
          var t = this;
          m(e, 1), y(this.node, !0);
          var n = this.node;
          return new Promise(function (e) {
            var r = t.content.getComponent(u);
            r || (r = t.content.addComponent(u)), p(r).delay(.125).to(.25, {
              opacity: 0
            }, {
              easing: d.quadIn
            }).start(), p(t.content).to(.125, {
              scale: new h(1.1, 1.1, 1.1)
            }, {
              easing: d.quadOut
            }).to(.25, {
              scale: new h(.5, .5, .5)
            }, {
              easing: d.quadIn
            }).call(function () {
              n.active = !1, t.onHide && t.onHide(), y(t.node, !1), t.finishCallback && t.finishCallback(n, t.returnValue);
            }).call(function () {
              e();
            }).start();
          });
        }, l.init = function (e) {}, l.adjustUI = function () {
          if (b.canShowBanner()) {
            var e = b.getBannerSize().height / b.getSystemData().windowHeight * f.getVisibleSize().height;

            if (null != this.content) {
              var t = (f.getVisibleSize().height - f.getDesignResolutionSize().height) / 2;

              if (t < e) {
                var n = this.content.position;
                this.content.setPosition(new h(n.x, n.y + (e - t), n.z));
              }
            }
          }

          this.widgetStates.clear();
          var r = this.content.getComponent(g);
          r && r.enabled && (this.widgetStates.set(r, r.enabled), r.updateAlignment());
          var i = this.content.getComponentsInChildren(g);
          if (i) for (var o = 0; o < i.length; o++) {
            var a = i[o];
            a.enabled && (a.updateAlignment(), this.widgetStates.set(a, a.enabled));
          }
        }, l.updateDisplay = function (e) {}, l.onShow = function () {}, l.onHide = function () {}, l.setFinishCallback = function (e) {
          this.finishCallback = e;
        }, l.setReturnValue = function (e) {
          this.returnValue = e;
        }, l.canShowBanner = (s = a(function (e) {
          return o._(this, function (e) {
            return [2, !0];
          });
        }), function (e) {
          return s.apply(this, arguments);
        }), l.playPanelShowAnim = function (e) {
          var t = this;

          if (null != this.content) {
            var n = this.content;
            n.active = !0, this.pauseWidgets(), n.scale = new h(.5, .5, .5), p(n).to(e, {
              scale: h.ONE
            }, {
              easing: "backOut"
            }).call(function () {
              t.restoreWidgets(), t.onShow && t.onShow();
            }).start();
            var r = this.content.getComponent(u);
            r || (r = this.content.addComponent(u)), r.opacity = 0, p(r).to(e, {
              opacity: 255
            }, {
              easing: "backOut"
            }).start();
          } else this.onShow && this.onShow();
        }, l.pauseWidgets = function () {
          this.widgetStates.forEach(function (e, t) {
            t.enabled = !1;
          });
        }, l.restoreWidgets = function () {
          this.widgetStates.forEach(function (e, t) {
            t.enabled = e;
          });
        }, t;
      }(v)).prototype, "content", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), w = S)) || w) || w)), s._RF.pop();
    }
  };
});
