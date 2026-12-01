System.register("chunks:///_virtual/loading.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (e) {
  var t, n, r, i, o, a, s, l, c;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, r = e.initializerDefineProperty, i = e.assertThisInitialized;
    }, function (e) {
      o = e.cclegacy, a = e._decorator, s = e.Node, l = e.Label, c = e.Component;
    }],
    execute: function () {
      o._RF.push({}, "8226egKoHtDkaW0f+MIR2lm", "loading", void 0);

      var u,
          p,
          d,
          h,
          f,
          g,
          v = a.ccclass,
          m = a.property;
      e("loading", (u = v("loading"), p = m(s), d = m(l), u((f = t((h = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, r(t, "loading", f, i(t)), r(t, "curLabel", g, i(t)), t.loading_rotate = 0, t;
        }

        n(t, e);
        var o = t.prototype;
        return o.setString = function (e) {
          this.curLabel.string = e && "string" == typeof e ? e : "加载中";
        }, o.update = function (e) {
          this.loading_rotate += 220 * e, this.loading.setRotationFromEuler(0, 0, -this.loading_rotate % 360), this.loading_rotate > 360 && (this.loading_rotate -= 360);
        }, t;
      }(c)).prototype, "loading", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), g = t(h.prototype, "curLabel", [d], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), h)) || h)), o._RF.pop();
    }
  };
});
