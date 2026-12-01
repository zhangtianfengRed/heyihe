System.register("chunks:///_virtual/gamePosition.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (e) {
  var t, n, i, r;
  return {
    setters: [function (e) {
      t = e.createForOfIteratorHelperLoose;
    }, function (e) {
      n = e.cclegacy, i = e.Vec2, r = e.Vec3;
    }],
    execute: function () {
      n._RF.push({}, "9f69eP+4sJL14e7bFa5s9rh", "gamePosition", void 0), e("gamePosition", new (function () {
        function e() {}

        var n = e.prototype;
        return n.createBreakPositions = function (e, t, n, i, r, o) {
          var a = this;
          void 0 === o && (o = 0);
          var s = this.createGridPositions(e.length, t, r);
          return e.map(function (e, r) {
            var l = a.toMapPosition(s[r], t),
                u = a.getPieceOriginPosition(l, e, n, i);
            return a.clampPiecePosition(u, e, n, i, t, o);
          });
        }, n.clampGroupDelta = function (e, n, r) {
          if (!e.length) return new i();

          for (var o, a = -r.width * r.anchorPoint.x, s = r.width * (1 - r.anchorPoint.x), l = -r.height * r.anchorPoint.y, u = r.height * (1 - r.anchorPoint.y), c = Number.NEGATIVE_INFINITY, h = Number.POSITIVE_INFINITY, p = Number.NEGATIVE_INFINITY, d = Number.POSITIVE_INFINITY, f = t(e); !(o = f()).done;) {
            var g = o.value;
            c = Math.max(c, a - g.minX), h = Math.min(h, s - g.maxX), p = Math.max(p, l - g.minY), d = Math.min(d, u - g.maxY);
          }

          return new i(Math.max(c, Math.min(h, n.x)), Math.max(p, Math.min(d, n.y)));
        }, n.createGridPositions = function (e, t, n) {
          for (var r = this.createSeededRandom(2654435769 ^ n), o = Math.max(1, Math.ceil(Math.sqrt(e * t.width / t.height))), a = Math.ceil(e / o), s = [], l = 0; l < e; l++) {
            var u = Math.floor(l / o),
                c = l % o,
                h = (o - Math.min(o, e - u * o)) / 2,
                p = .3 * (r() - .5) / o,
                d = .3 * (r() - .5) / a;
            s.push(new i(Math.max(.04, Math.min(.96, (h + c + .5) / o + p)), Math.max(.04, Math.min(.96, (u + .5) / a + d))));
          }

          for (var f = s.length - 1; f > 0; f--) {
            var g = Math.floor(r() * (f + 1)),
                m = s[f];
            s[f] = s[g], s[g] = m;
          }

          return s;
        }, n.toMapPosition = function (e, t) {
          var n = -t.width * t.anchorPoint.x,
              i = t.height * (1 - t.anchorPoint.y);
          return new r(n + t.width * e.x, i - t.height * e.y);
        }, n.getPieceOriginPosition = function (e, t, n, o) {
          var a = t.reduce(function (e, t) {
            return e.x += t.x, e.y += t.y, e;
          }, new i());
          a.multiplyScalar(1 / t.length);
          var s = n * Math.PI / 180,
              l = a.x * o.x,
              u = a.y * o.y;
          return new r(e.x - (l * Math.cos(s) - u * Math.sin(s)), e.y - (l * Math.sin(s) + u * Math.cos(s)), e.z);
        }, n.clampPiecePosition = function (e, n, i, o, a, s) {
          for (var l, u = i * Math.PI / 180, c = Math.cos(u), h = Math.sin(u), p = Number.POSITIVE_INFINITY, d = Number.NEGATIVE_INFINITY, f = Number.POSITIVE_INFINITY, g = Number.NEGATIVE_INFINITY, m = t(n); !(l = m()).done;) {
            var v = l.value,
                y = v.x * o.x,
                b = v.y * o.y,
                w = y * c - b * h,
                I = y * h + b * c;
            p = Math.min(p, w), d = Math.max(d, w), f = Math.min(f, I), g = Math.max(g, I);
          }

          var P = -a.width * a.anchorPoint.x,
              T = a.width * (1 - a.anchorPoint.x),
              x = -a.height * a.anchorPoint.y,
              S = a.height * (1 - a.anchorPoint.y) - Math.max(0, s);
          return new r(Math.max(P - p, Math.min(T - d, e.x)), Math.max(x - f, Math.min(S - g, e.y)), e.z);
        }, n.createSeededRandom = function (e) {
          var t = e >>> 0;
          return function () {
            var e = Math.imul((t += 1831565813) ^ t >>> 15, 1 | t);
            return (((e ^= e + Math.imul(e ^ e >>> 7, 61 | e)) ^ e >>> 14) >>> 0) / 4294967296;
          };
        }, e;
      }())()), n._RF.pop();
    }
  };
});
