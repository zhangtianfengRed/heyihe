System.register("chunks:///_virtual/addTimePanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./sound.ts", "./platform.ts", "./platform-const.ts", "./user-data.ts"], function (e) {
  var t, n, i, r, o, a, s, l, u, c, h, p, d;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, r = e.assertThisInitialized;
    }, function (e) {
      o = e.cclegacy, a = e._decorator, s = e.Label;
    }, function (e) {
      l = e.default;
    }, function (e) {
      u = e.sound, c = e.Sound;
    }, function (e) {
      h = e.platform;
    }, function (e) {
      p = e.VibrateType;
    }, function (e) {
      d = e.userData;
    }],
    execute: function () {
      o._RF.push({}, "6e674eJ5PpKmbp/Df/4zO6T", "addTimePanel", void 0);

      var f,
          g,
          m,
          v,
          y,
          b,
          w = a.ccclass,
          I = a.property;
      e("default", (f = w("addTimePanel"), g = I(s), m = I(s), f((y = t((v = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "tipLabel", y, r(t)), i(t, "addLabel", b, r(t)), t.num = 0, t.count = 0, t;
        }

        n(t, e);
        var o = t.prototype;
        return o.init = function (e) {
          null != e && (this.num = e.num, this.count = e.count);
        }, o.start = function () {
          u.play(c.SHOW_TIME), h.vibrate(p.SHORT);
          var e = this.count - 1,
              t = e > 0 ? this.num / e * 100 : 0;
          this.tipLabel.string = Math.min(100, t).toFixed(2) + "%", this.addLabel.string = d.basic.gameConfig.levelTimeAd.toString();
        }, o.hideThis = function () {
          this.setReturnValue(!1), this.hide();
        }, o.onNext = function () {
          this.setReturnValue(!0), this.hide();
        }, t;
      }(l)).prototype, "tipLabel", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), b = t(v.prototype, "addLabel", [m], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), v)) || v)), o._RF.pop();
    }
  };
});
