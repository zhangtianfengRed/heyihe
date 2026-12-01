System.register("chunks:///_virtual/GPRoundBoxSprite.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GPRoundBoxAssembler.ts"], function (e) {
  var t, n, i, r, o, a, s, l, u, c, h;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, r = e.assertThisInitialized, o = e.createClass;
    }, function (e) {
      a = e.cclegacy, s = e._decorator, l = e.CCInteger, u = e.CCFloat, c = e.Sprite;
    }, function (e) {
      h = e.GPRoundBoxAssembler;
    }],
    execute: function () {
      a._RF.push({}, "f50f6RTEPxC+555x54BzyDQ", "GPRoundBoxSprite", void 0);

      var p,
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
          T,
          x,
          S,
          M,
          C,
          _ = s.ccclass,
          N = s.property;
      e("GPRoundBoxSprite", (p = _("GPRoundBoxSprite"), d = N({
        type: l,
        serializable: !0
      }), f = N({
        type: l,
        min: 1,
        max: 64
      }), g = N({
        type: u,
        serializable: !0
      }), m = N({
        type: u,
        min: 0
      }), v = N({
        serializable: !0
      }), y = N({
        serializable: !0
      }), b = N({
        serializable: !0
      }), w = N({
        serializable: !0
      }), p((P = t((I = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "_segments", P, r(t)), i(t, "_radius", T, r(t)), i(t, "_leftTop", x, r(t)), i(t, "_rightTop", S, r(t)), i(t, "_leftBottom", M, r(t)), i(t, "_rightBottom", C, r(t)), t;
        }

        n(t, e);
        var a = t.prototype;
        return a._flushAssembler = function () {
          this._assembler !== h && (this.destroyRenderData(), this._assembler = h), !this._renderData && this._assembler.createData && (this._renderData = this._assembler.createData(this), this._renderData.material = this.getRenderMaterial(0), this.markForUpdateRenderData(), this._updateColor());
        }, a.rebuildRenderData = function () {
          this._assembler = null, this._flushAssembler();
        }, o(t, [{
          key: "segments",
          get: function () {
            return Math.min(64, Math.max(1, Math.round(this._segments)));
          },
          set: function (e) {
            var t = Math.min(64, Math.max(1, Math.round(e)));
            this._segments !== t && (this._segments = t, this.rebuildRenderData());
          }
        }, {
          key: "radius",
          get: function () {
            return Math.max(0, this._radius);
          },
          set: function (e) {
            var t = Math.max(0, e);
            this._radius !== t && (this._radius = t, this.markForUpdateRenderData(!0));
          }
        }, {
          key: "leftTop",
          get: function () {
            return this._leftTop;
          },
          set: function (e) {
            this._leftTop !== e && (this._leftTop = e, this.rebuildRenderData());
          }
        }, {
          key: "rightTop",
          get: function () {
            return this._rightTop;
          },
          set: function (e) {
            this._rightTop !== e && (this._rightTop = e, this.rebuildRenderData());
          }
        }, {
          key: "leftBottom",
          get: function () {
            return this._leftBottom;
          },
          set: function (e) {
            this._leftBottom !== e && (this._leftBottom = e, this.rebuildRenderData());
          }
        }, {
          key: "rightBottom",
          get: function () {
            return this._rightBottom;
          },
          set: function (e) {
            this._rightBottom !== e && (this._rightBottom = e, this.rebuildRenderData());
          }
        }]), t;
      }(c)).prototype, "_segments", [d], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return 10;
        }
      }), t(I.prototype, "segments", [f], Object.getOwnPropertyDescriptor(I.prototype, "segments"), I.prototype), T = t(I.prototype, "_radius", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return 20;
        }
      }), t(I.prototype, "radius", [m], Object.getOwnPropertyDescriptor(I.prototype, "radius"), I.prototype), x = t(I.prototype, "_leftTop", [v], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return !0;
        }
      }), t(I.prototype, "leftTop", [N], Object.getOwnPropertyDescriptor(I.prototype, "leftTop"), I.prototype), S = t(I.prototype, "_rightTop", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return !0;
        }
      }), t(I.prototype, "rightTop", [N], Object.getOwnPropertyDescriptor(I.prototype, "rightTop"), I.prototype), M = t(I.prototype, "_leftBottom", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return !0;
        }
      }), t(I.prototype, "leftBottom", [N], Object.getOwnPropertyDescriptor(I.prototype, "leftBottom"), I.prototype), C = t(I.prototype, "_rightBottom", [w], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return !0;
        }
      }), t(I.prototype, "rightBottom", [N], Object.getOwnPropertyDescriptor(I.prototype, "rightBottom"), I.prototype), I)) || I)), a._RF.pop();
    }
  };
});
