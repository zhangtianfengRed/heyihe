System.register("chunks:///_virtual/PolygonSprite.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./PolygonSpriteAssembler.ts"], function (e) {
  var t, n, i, r, o, a, s, l, u, c, h, p, d, f, g, m;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, r = e.assertThisInitialized, o = e.createClass;
    }, function (e) {
      a = e.cclegacy, s = e._decorator, l = e.CCFloat, u = e.Color, c = e.Vec2, h = e.CCInteger, p = e.UITransform, d = e.Vec4, f = e.Sprite;
    }, function (e) {
      g = e.PolygonSpriteAssembler, m = e.getPolygonPoints;
    }],
    execute: function () {
      a._RF.push({}, "445333Rt2RDcqlrnRzJJnSK", "PolygonSprite", void 0);

      var v,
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
          _,
          N,
          G = s.ccclass,
          L = s.property;

      e("PolygonSprite", (v = G("PolygonSprite"), y = L(l), b = L(u), w = L({
        serializable: !0
      }), I = L({
        type: [c],
        serializable: !0
      }), P = L({
        tooltip: "仅用于捕获遮罩：允许超过 32 个顶点，不同步内描边材质"
      }), T = L({
        type: [c],
        tooltip: "多边形顶点，使用节点本地坐标并按逆时针排列"
      }), x = L({
        type: h,
        min: 0,
        max: 65535,
        readonly: !0
      }), v((M = t((S = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "innerStrokeDir", M, r(t)), i(t, "innerStrokeColor", C, r(t)), i(t, "_captureMask", _, r(t)), i(t, "_polygonPoints", N, r(t)), t.strokeVersion = 0, t.appliedStrokeKey = "", t.appliedStrokeMaterial = null, t.polygonEdgeWidths = [], t._capturePolygons = [], t;
        }

        n(t, e);
        var a = t.prototype;
        return a._flushAssembler = function () {
          this._assembler !== g && (this.destroyRenderData(), this._assembler = g), !this._renderData && this._assembler.createData && (this._renderData = this._assembler.createData(this), this._renderData.material = this.getRenderMaterial(0), this.markForUpdateRenderData(), this._updateColor());
        }, a.setPolygonPoints = function (e) {
          this._capturePolygons = [], this._polygonPoints = Array.from(e).slice(0, this.polygonPointLimit), this.strokeVersion++, this.rebuildRenderData();
        }, a.setCapturePolygons = function (e) {
          return !(!this.captureMask || e.reduce(function (e, t) {
            return e + t.length;
          }, 0) > this.polygonPointLimit) && (this._capturePolygons = e.map(function (e) {
            return e.map(function (e) {
              return e.clone();
            });
          }), this._polygonPoints = this._capturePolygons[0] || [], this.strokeVersion++, this.rebuildRenderData(), !0);
        }, a.setInnerStroke = function (e, t) {
          this.innerStrokeDir = e, this.innerStrokeColor = t.clone(), this.syncInnerStrokeMaterial();
        }, a.setPolygonEdgeWidths = function (e) {
          this.polygonEdgeWidths.length === e.length && this.polygonEdgeWidths.every(function (t, n) {
            return t === e[n];
          }) || (this.polygonEdgeWidths = Array.from(e), this.strokeVersion++, this.syncInnerStrokeMaterial());
        }, a.syncInnerStrokeMaterial = function () {
          var e;

          if (!this.captureMask) {
            var t = this.spriteFrame,
                n = this.node.getComponent(p);

            if (!(!this.customMaterial || !t || !n || n.width <= 0 || n.height <= 0)) {
              var i = this.getMaterialInstance(0);

              if (i && null != (e = i.passes[0]) && e.getHandle("innerStrokeWidth")) {
                var r = t.uv,
                    o = this.innerStrokeColor,
                    a = [this.strokeVersion, n.width, n.height, n.anchorX, n.anchorY, this.innerStrokeDir, o.r, o.g, o.b, o.a, r[0], r[1], r[2], r[3], r[4], r[5]].join(",");

                if (this.appliedStrokeMaterial !== i || this.appliedStrokeKey !== a) {
                  for (var s = n.width, l = n.height, u = n.anchorX * s, h = n.anchorY * l, f = r[2] - r[0], g = r[3] - r[1], v = r[4] - r[0], y = r[5] - r[1], b = m(this), w = 0; w < b.length; w++) {
                    var I = b[w],
                        P = (I.x + u) / s,
                        T = (I.y + h) / l,
                        x = "polygonPoint" + (w < 10 ? "0" : "") + w;
                    i.setProperty(x, new c(r[0] + f * P + v * T, r[1] + g * P + y * T));
                  }

                  if (null != i.passes[0].getHandle("polygonEdgeMask0")) for (var S = 0; S < 8; S++) {
                    var M,
                        C,
                        _,
                        N,
                        G = 4 * S;

                    i.setProperty("polygonEdgeMask" + S, new d(null != (M = this.polygonEdgeWidths[G]) ? M : 1, null != (C = this.polygonEdgeWidths[G + 1]) ? C : 1, null != (_ = this.polygonEdgeWidths[G + 2]) ? _ : 1, null != (N = this.polygonEdgeWidths[G + 3]) ? N : 1));
                  }
                  i.setProperty("count", b.length), i.setProperty("innerStrokeWidth", Math.max(0, this.innerStrokeDir) / Math.min(s, l)), i.setProperty("innerStrokeColor", new d(o.r / 255, o.g / 255, o.b / 255, o.a / 255)), i.setProperty("innerStrokeUV", new d(f, g, v, y)), i.setProperty("innerStrokeUVOrigin", new c(r[0], r[1])), i.setProperty("innerStrokeSpriteSize", new c(s, l)), this.appliedStrokeMaterial = i, this.appliedStrokeKey = a;
                }
              }
            }
          }
        }, a.updateAssembler = function () {
          this.rebuildRenderData();
        }, a.rebuildRenderData = function () {
          this._assembler = null, this._flushAssembler();
        }, o(t, [{
          key: "captureMask",
          get: function () {
            return this._captureMask;
          },
          set: function (e) {
            this._captureMask !== e && (this._captureMask = e, this._capturePolygons = [], this._polygonPoints = this._polygonPoints.slice(0, this.polygonPointLimit), this.strokeVersion++, this.rebuildRenderData());
          }
        }, {
          key: "polygonPointLimit",
          get: function () {
            return this._captureMask ? 65535 : 32;
          }
        }, {
          key: "capturePolygons",
          get: function () {
            return this._capturePolygons;
          }
        }, {
          key: "polygonPoints",
          get: function () {
            return this._polygonPoints;
          },
          set: function (e) {
            this._capturePolygons = [], this._polygonPoints = Array.isArray(e) ? e.slice(0, this.polygonPointLimit) : [], this.strokeVersion++, this.rebuildRenderData();
          }
        }, {
          key: "polygonPointCount",
          get: function () {
            return this.captureMask && this._capturePolygons.length ? this._capturePolygons.reduce(function (e, t) {
              return e + t.length;
            }, 0) : Math.min(this.polygonPointLimit, this._polygonPoints.length);
          }
        }]), t;
      }(f)).prototype, "innerStrokeDir", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return 4;
        }
      }), C = t(S.prototype, "innerStrokeColor", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return new u(0, 0, 0);
        }
      }), _ = t(S.prototype, "_captureMask", [w], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return !1;
        }
      }), N = t(S.prototype, "_polygonPoints", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return [];
        }
      }), t(S.prototype, "captureMask", [P], Object.getOwnPropertyDescriptor(S.prototype, "captureMask"), S.prototype), t(S.prototype, "polygonPoints", [T], Object.getOwnPropertyDescriptor(S.prototype, "polygonPoints"), S.prototype), t(S.prototype, "polygonPointCount", [x], Object.getOwnPropertyDescriptor(S.prototype, "polygonPointCount"), S.prototype), S)) || S)), a._RF.pop();
    }
  };
});
