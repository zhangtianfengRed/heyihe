System.register("chunks:///_virtual/switch-button.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./common.ts"], function (e) {
  var t, n, r, i, o, a, l, c, u, p, d;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, r = e.initializerDefineProperty, i = e.assertThisInitialized;
    }, function (e) {
      o = e.cclegacy, a = e._decorator, l = e.Sprite, c = e.Node, u = e.SpriteFrame, p = e.Component;
    }, function (e) {
      d = e.showNode;
    }],
    execute: function () {
      o._RF.push({}, "4cd9crDoXdOKZjoFe7YxYvn", "switch-button", void 0);

      var h,
          f,
          g,
          v,
          m,
          y,
          b,
          _,
          w,
          S,
          k,
          O = a.ccclass,
          L = a.property;

      e("default", (h = L(l), f = L(c), g = L(c), v = L(u), m = L(u), O((b = t((y = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, r(t, "bg", b, i(t)), r(t, "offSign", _, i(t)), r(t, "onSign", w, i(t)), r(t, "offBg", S, i(t)), r(t, "onBg", k, i(t)), t.m_bOpen = !0, t;
        }

        n(t, e);
        var o = t.prototype;
        return o.start = function () {
          this.updateState();
        }, o.getState = function (e) {
          return this.m_bOpen;
        }, o.setState = function (e) {
          this.m_bOpen = e, this.updateState();
        }, o.updateState = function () {
          null != this.bg && (this.bg.spriteFrame = this.m_bOpen ? this.onBg : this.offBg), d(this.onSign, this.m_bOpen), d(this.offSign, !this.m_bOpen);
        }, t;
      }(p)).prototype, "bg", [h], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), _ = t(y.prototype, "offSign", [f], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), w = t(y.prototype, s("0x1"), [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), S = t(y.prototype, "offBg", [v], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), k = t(y.prototype, "onBg", [m], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), y)) || y)), o._RF.pop();
    }
  };
});
