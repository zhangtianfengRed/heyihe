System.register("chunks:///_virtual/gameLvl.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (e) {
  var t, n, i, r, o, a, s, l, u, c;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, r = e.assertThisInitialized;
    }, function (e) {
      o = e.cclegacy, a = e._decorator, s = e.Sprite, l = e.CircleCollider2D, u = e.PolygonCollider2D, c = e.Component;
    }],
    execute: function () {
      o._RF.push({}, "f09373iHKlOd7cW4ufXFgr+", "gameLvl", void 0);

      var h,
          p,
          d,
          f,
          g,
          m,
          v,
          y,
          b,
          w,
          I,
          P,
          T = a.ccclass,
          x = a.property;
      e("gameLvl", (h = T("gameLvl"), p = x(s), d = x(l), f = x(u), g = x([l]), m = x([u]), h((y = t((v = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "icon", y, r(t)), i(t, "circleCollider", b, r(t)), i(t, "polygonCollider", w, r(t)), i(t, "holeCircleColliders", I, r(t)), i(t, "holePolygonColliders", P, r(t)), t;
        }

        return n(t, e), t.prototype.start = function () {}, t;
      }(c)).prototype, "icon", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), b = t(v.prototype, "circleCollider", [d], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), w = t(v.prototype, "polygonCollider", [f], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), I = t(v.prototype, "holeCircleColliders", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return [];
        }
      }), P = t(v.prototype, "holePolygonColliders", [m], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return [];
        }
      }), v)) || v)), o._RF.pop();
    }
  };
});
