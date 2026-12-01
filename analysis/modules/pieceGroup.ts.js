System.register("chunks:///_virtual/pieceGroup.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./tool.ts", "./game.ts"], function (e) {
  var t, n, i, o, a, s, l, u, c, h, p, d, f, g;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized, a = e.createForOfIteratorHelperLoose, s = e.asyncToGenerator;
    }, function (e) {
      l = e.cclegacy, u = e._decorator, c = e.Node, h = e.CCFloat, p = e.Vec3, d = e.Component;
    }, function (e) {
      f = e.Tool;
    }, function (e) {
      g = e.game;
    }],
    execute: function () {
      l._RF.push({}, "98dcea+qIJLv64hi6sO6f3r", "pieceGroup", void 0);

      var m,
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
          _,
          N,
          G,
          L,
          A = u.ccclass,
          E = u.property;

      e("pieceGroup", (m = A("pieceGroup"), v = E(c), y = E(c), b = E(c), w = E(c), I = E(h), P = E(h), T = E(p), m((S = t((x = function (e) {
        function t() {
          for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(r)) || this, i(t, "shadows", S, o(t)), i(t, "lands", M, o(t)), i(t, "icons", C, o(t)), i(t, "labels", _, o(t)), i(t, "upTime", N, o(t)), i(t, "downTime", G, o(t)), i(t, "upScale", L, o(t)), t.playingAnim = null, t;
        }

        n(t, e);
        var l = t.prototype;
        return l.start = function () {}, l.getPolygonCenterWorld = function (e, t) {
          if (!t) return null;

          for (var n, i = 0, r = 0, o = 0, s = a(e); !(n = s()).done;) for (var l, u = n.value, c = a(u); !(l = c()).done;) {
            var h = l.value;
            i += h.x, r += h.y, o++;
          }

          if (!o) return null;
          var d = new p(i / o, r / o, 0);
          return t.convertToWorldSpaceAR(d);
        }, l.getMergedEdgeCenterWorld = function (e, t, n) {
          if (!n) return null;

          var i = function (e, t) {
            return .01 > Math.abs(e.x - t.x) && .01 > Math.abs(e.y - t.y);
          },
              r = 0,
              o = 0,
              a = 0;

          if (e.length < 2 || t.length < 2) return null;

          for (var s = 0; s < e.length; s++) for (var l = e[s], u = e[(s + 1) % e.length], c = 0; c < t.length; c++) {
            var h = t[c],
                d = t[(c + 1) % t.length];
            (i(l, d) && i(u, h) || i(l, h) && i(u, d)) && (r += (l.x + u.x) / 2, o += (l.y + u.y) / 2, a++);
          }

          return a ? n.convertToWorldSpaceAR(new p(r / a, o / a, 0)) : null;
        }, l.setPivotWorldPosition = function (e, t) {
          var n = t.filter(function (e) {
            return !!e && e.isValid;
          }).map(function (e) {
            return {
              node: e,
              position: e.worldPosition.clone()
            };
          });
          this.node.setWorldPosition(e);

          for (var i, r = a(n); !(i = r()).done;) {
            var o = i.value;
            o.node.setWorldPosition(o.position);
          }
        }, l.playAnim = function (e) {
          var t,
              n = this;
          if (null == (t = this.node) || !t.isValid) return Promise.resolve();
          if (this.playingAnim) return this.playingAnim;
          var i = this.node.scale.clone(),
              o = this.upScale.clone(),
              a = s(function () {
            var t, a, s;
            return r._(this, function (r) {
              switch (r.label) {
                case 0:
                  return r.trys.push([0,, 3, 4]), a = (null == e ? void 0 : e.clone()) || n.node.worldPosition.clone(), null == g || null == (t = g.ins) || t.playEffect(a, 0), [4, f.scaleTo(n.node, n.upTime, o)];

                case 1:
                  return r.sent(), [4, f.scaleTo(n.node, n.downTime, i)];

                case 2:
                  return r.sent(), [3, 4];

                case 3:
                  return null != (s = n.node) && s.isValid && n.node.setScale(i), n.playingAnim = null, [7];

                case 4:
                  return [2];
              }
            });
          })();
          return this.playingAnim = a, a;
        }, t;
      }(d)).prototype, "shadows", [v], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), M = t(x.prototype, "lands", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), C = t(x.prototype, "icons", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), _ = t(x.prototype, "labels", [w], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), N = t(x.prototype, "upTime", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return .1;
        }
      }), G = t(x.prototype, "downTime", [P], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return .1;
        }
      }), L = t(x.prototype, "upScale", [T], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return new p(1.1, 1.1, 1.1);
        }
      }), x)) || x)), l._RF.pop();
    }
  };
});
