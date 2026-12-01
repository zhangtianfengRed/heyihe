System.register("chunks:///_virtual/gameItem.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gamePiecePolygon.ts", "./PolygonSprite.ts", "./PolygonSpriteAssembler.ts"], function (e) {
  var t, n, i, r, o, a, s, l, u, c, h, p, d, f, g, m, v;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, r = e.assertThisInitialized, o = e.createForOfIteratorHelperLoose;
    }, function (e) {
      a = e.cclegacy, s = e._decorator, l = e.Label, u = e.CCFloat, c = e.Color, h = e.Vec2, p = e.UITransform, d = e.Vec3, f = e.Component;
    }, function (e) {
      g = e.MAX_PIECE_POLYGON_POINTS;
    }, function (e) {
      m = e.PolygonSprite;
    }, function (e) {
      v = e.getPolygonPoints;
    }],
    execute: function () {
      a._RF.push({}, "8ff76L+arNCobbvFjqWQU6Q", "gameItem", void 0);

      var y,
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
          G,
          L,
          A,
          E,
          R,
          k,
          F = s.ccclass,
          D = s.property;

      e("gameItem", (y = F("gameItem"), b = D(m), w = D(m), I = D(l), P = D(u), T = D(c), x = D(c), S = D(h), M = D(c), y((_ = t((C = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "iconSprite", _, r(t)), i(t, "shadowSprite", N, r(t)), i(t, "numLabel", G, r(t)), i(t, "innerStrokeDir", L, r(t)), i(t, "innerStrokeColor", A, r(t)), i(t, "shadowColor", E, r(t)), i(t, "shadowOff", R, r(t)), i(t, "shadowColor2", k, r(t)), t.pieceId = -1, t.neighborIds = [], t.groupId = -1, t.polygon = [], t.polygonCenter = new h(), t;
        }

        n(t, e);
        var a = t.prototype;
        return a.start = function () {}, a.initialize = function (e, t, n, i) {
          if (!e || !e.spriteFrame || t.length < 3 || t.length > g || !this.applySourceSprite(e, t)) return !1;
          this.pieceId = n, this.neighborIds = Array.from(i), this.groupId = n, this.polygon = t.map(function (e) {
            return e.clone();
          }), this.polygonCenter.set(0, 0);

          for (var r, a = o(this.polygon); !(r = a()).done;) {
            var s = r.value;
            this.polygonCenter.x += s.x, this.polygonCenter.y += s.y;
          }

          return this.polygonCenter.multiplyScalar(1 / this.polygon.length), !0;
        }, a.setNumLabel = function (e) {
          this.numLabel.string = (e + 1).toString(), this.numLabel.node.setPosition(this.polygonCenter.x, this.polygonCenter.y, 0);
        }, a.applySourceSprite = function (e, t) {
          this.iconSprite.spriteFrame = e.spriteFrame, this.shadowSprite.spriteFrame = e.spriteFrame;
          var n,
              i,
              r = null == (n = this.node.parent) ? void 0 : n.getComponent(p),
              o = null == (i = this.iconSprite) ? void 0 : i.node.getComponent(p);
          if (!r || !o || t.length < 3) return !1;
          var a = t.map(function (e) {
            var t = r.convertToWorldSpaceAR(new d(e.x, e.y, 0)),
                n = o.convertToNodeSpaceAR(t);
            return new h(n.x, n.y);
          });
          return this.iconSprite.setInnerStroke(this.innerStrokeDir, this.innerStrokeColor), this.iconSprite.setPolygonPoints(a), this.setPolygonSprite(this.shadowSprite, a, this.shadowColor, this.shadowOff), !0;
        }, a.setPolygonSprite = function (e, t, n, i) {
          e.setPolygonPoints(t), e.node.active = !0, e.color = n, e.node.setPosition(i.x, i.y);
        }, a.containsMapPoint = function (e) {
          for (var t = this.node.position, n = this.node.scale, i = this.node.angle * Math.PI / 180, r = e.x - t.x, o = e.y - t.y, a = (r * Math.cos(i) + o * Math.sin(i)) / (n.x || 1), s = (-r * Math.sin(i) + o * Math.cos(i)) / (n.y || 1), l = !1, u = 0, c = this.polygon.length - 1; u < this.polygon.length; c = u++) {
            var h = this.polygon[u],
                p = this.polygon[c];
            h.y > s != p.y > s && a < (p.x - h.x) * (s - h.y) / (p.y - h.y || 1e-6) + h.x && (l = !l);
          }

          return l;
        }, a.getMapCenter = function () {
          return this.transformLocalPoint(this.polygonCenter);
        }, a.getMapBounds = function () {
          for (var e, t = Number.POSITIVE_INFINITY, n = Number.NEGATIVE_INFINITY, i = Number.POSITIVE_INFINITY, r = Number.NEGATIVE_INFINITY, a = o(this.polygon); !(e = a()).done;) {
            var s = e.value,
                l = this.transformLocalPoint(s);
            t = Math.min(t, l.x), n = Math.max(n, l.x), i = Math.min(i, l.y), r = Math.max(r, l.y);
          }

          return {
            minX: t,
            maxX: n,
            minY: i,
            maxY: r
          };
        }, a.getRenderMapPolygon = function () {
          for (var e, t, n = this, i = this.iconSprite.polygonPoints, r = this.polygon.map(function (e) {
            return n.transformLocalPoint(e);
          }), a = v(this.iconSprite), s = [], l = o(a); !(t = l()).done;) if (e = function () {
            var e = t.value,
                n = i.findIndex(function (t) {
              return 1e-5 > Math.abs(t.x - e.x) && 1e-5 > Math.abs(t.y - e.y);
            });
            if (n < 0 || n >= r.length) return {
              v: []
            };
            s.push(r[n]);
          }()) return e.v;

          return s;
        }, a.moveBy = function (e) {
          var t = this.node.position;
          this.node.setPosition(t.x + e.x, t.y + e.y, t.z);

          for (var n = 0, i = [this.shadowSprite.node, this.iconSprite.node, this.numLabel.node]; n < i.length; n++) {
            var r = i[n];

            if (r.parent !== this.node) {
              var o = r.position;
              r.setPosition(o.x + e.x, o.y + e.y, o.z);
            }
          }
        }, a.moveSelectedVisualsBy = function (e) {
          if (0 !== e) for (var t = this.node.parent.getComponent(p), n = t.convertToWorldSpaceAR(d.ZERO), i = t.convertToWorldSpaceAR(new d(0, e, 0)), r = 0, o = [this.iconSprite.node, this.numLabel.node]; r < o.length; r++) {
            var a = o[r],
                s = a.worldPosition;
            a.setWorldPosition(s.x + i.x - n.x, s.y + i.y - n.y, s.z + i.z - n.z);
          }
        }, a.transformLocalPoint = function (e) {
          var t = this.node.position,
              n = this.node.scale,
              i = this.node.angle * Math.PI / 180,
              r = e.x * n.x,
              o = e.y * n.y;
          return new h(t.x + r * Math.cos(i) - o * Math.sin(i), t.y + r * Math.sin(i) + o * Math.cos(i));
        }, a.setLabelActive = function (e) {
          this.numLabel.node.active = e;
        }, t;
      }(f)).prototype, "iconSprite", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), N = t(C.prototype, "shadowSprite", [w], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), G = t(C.prototype, "numLabel", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), L = t(C.prototype, "innerStrokeDir", [P], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return 4;
        }
      }), A = t(C.prototype, "innerStrokeColor", [T], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return new c(0, 0, 0);
        }
      }), E = t(C.prototype, "shadowColor", [x], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return new c(0, 0, 0);
        }
      }), R = t(C.prototype, "shadowOff", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return new h(-3, -3);
        }
      }), k = t(C.prototype, "shadowColor2", [M], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return new c(0, 0, 0);
        }
      }), C)) || C)), a._RF.pop();
    }
  };
});
