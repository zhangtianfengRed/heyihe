System.register("chunks:///_virtual/gamePiecePolygon.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./pieceHolePartition.ts"], function (e) {
  var t, n, i, r, o, a;
  return {
    setters: [function (e) {
      t = e.createForOfIteratorHelperLoose;
    }, function (e) {
      n = e.cclegacy, i = e.Vec2, r = e.Vec3, o = e.UITransform;
    }, function (e) {
      a = e.pieceHolePartition;
    }],
    execute: function () {
      n._RF.push({}, "c0084BzDbNG65Rv+dUXvFsS", "gamePiecePolygon", void 0);

      var s = e("MAX_PIECE_POLYGON_POINTS", 32),
          l = 2 * Math.PI,
          u = Math.PI / 2;
      e("gamePiecePolygon", new (function () {
        function e() {}

        var n = e.prototype;
        return n.createPieces = function (e, t, n) {
          var i = Math.max(6, Math.min(60, Math.round(e)));
          return 6 === i ? this.limitPiecePolygons(this.createSixPieces(t)) : this.limitPiecePolygons(this.createIrregularPieces(i, t, n));
        }, n.createPiecesByOutline = function (e, t, n, r, o) {
          var l = this;
          void 0 === r && (r = []), void 0 === o && (o = !1);
          var u = this.normalizeOutline(t);
          if (!u) return [];

          var c = Math.max(6, Math.min(60, Math.round(e))),
              h = 3 / u.scale,
              p = 2 * (Math.abs(this.getSignedArea(t)) - r.reduce(function (e, t) {
            return e + Math.abs(l.getSignedArea(t));
          }, 0)) / c,
              d = function (e) {
            return Math.abs(l.getSignedArea(e.polygon)) > p && l.hasOuterBoundaryEdge(e.polygon, t, 1e-5 * u.scale) && e.polygon.length >= 6 && l.isSimplePolygon(e.polygon);
          };

          if (r.length) {
            var f = r.map(function (e) {
              return e.map(function (e) {
                return new i((e.x - u.center.x) / u.scale, (e.y - u.center.y) / u.scale);
              });
            });

            try {
              for (var g, m = null, v = 0; v < (o ? 24 : 1); v++) if (g = function () {
                var e = o ? n + Math.imul(v, 2654435769) >>> 0 : n;

                try {
                  var t = a.partitionPolygonWithHoles(u.outline, f, c, e, s, h),
                      r = a.addJaggedEdgesToPartition(t, u.outline, f, s),
                      l = r.map(function (e) {
                    return {
                      polygon: e.polygon.map(function (e) {
                        return new i(e.x * u.scale + u.center.x, e.y * u.scale + u.center.y);
                      }),
                      neighbors: e.neighbors
                    };
                  });
                  if (!o) return {
                    v: l
                  };
                  var p = l.findIndex(function (e, n) {
                    return r[n].polygon.length >= t[n].polygon.length + 4 && d(e);
                  });

                  if (p >= 0) {
                    var g = [p].concat(l.map(function (e, t) {
                      return t;
                    }).filter(function (e) {
                      return e !== p;
                    })),
                        y = new Map(g.map(function (e, t) {
                      return [e, t];
                    }));
                    return {
                      v: g.map(function (e) {
                        return {
                          polygon: l[e].polygon,
                          neighbors: l[e].neighbors.map(function (e) {
                            return y.get(e);
                          })
                        };
                      })
                    };
                  }
                } catch (e) {
                  if (!o) throw e;
                  m = e;
                }
              }()) return g.v;

              throw Error("No valid first piece after 24 attempts. " + (m || ""));
            } catch (e) {
              return console.error("[gamePiecePolygon] Hole partition failed", {
                seed: n,
                pieceCount: c,
                outlinePoints: t.length,
                holePoints: r.map(function (e) {
                  return e.length;
                }),
                error: e
              }), [];
            }
          }

          for (var y = this.createSeededRandom(n), b = 0; b < (o ? 120 : 1); b++) {
            var w = this.createIrregularPiecesByOutline(c, u.outline, n, h, o, y);

            if (w.length) {
              var I = this.limitPiecePolygons(w.map(function (e) {
                return {
                  polygon: e.polygon.map(function (e) {
                    return new i(e.x * u.scale + u.center.x, e.y * u.scale + u.center.y);
                  }),
                  neighbors: e.neighbors
                };
              }));
              if (!o || I.length === c && d(I[0])) return I;
            }
          }

          return console.error("[gamePiecePolygon] No valid large first piece", {
            seed: n,
            pieceCount: c
          }), [];
        }, n.limitPiecePolygons = function (e) {
          for (var n = this; e.some(function (e) {
            return e.polygon.length > s;
          });) (function () {
            var i = new Map();
            e.forEach(function (e, t) {
              e.polygon.forEach(function (e, r) {
                var o = n.pointKey(e),
                    a = i.get(o) || [];
                a.push({
                  pieceId: t,
                  index: r
                }), i.set(o, a);
              });
            });

            for (var r = null, o = Number.POSITIVE_INFINITY, a = 0; a < e.length; a++) {
              var l = e[a].polygon;
              if (!(l.length <= s)) for (var u = 0; u < l.length; u++) {
                var c = i.get(n.pointKey(l[u]));

                if (!(c.length > 2 || c.some(function (t) {
                  return e[t.pieceId].polygon.length <= 3;
                }))) {
                  if (2 === c.length) {
                    var h = c[0],
                        p = c[1],
                        d = e[h.pieceId].polygon,
                        f = e[p.pieceId].polygon;
                    if (n.pointKey(d[(h.index + 1) % d.length]) !== n.pointKey(f[(p.index + f.length - 1) % f.length]) || n.pointKey(d[(h.index + d.length - 1) % d.length]) !== n.pointKey(f[(p.index + 1) % f.length])) continue;
                  }

                  for (var g, m = 0, v = t(c); !(g = v()).done;) {
                    var y = g.value,
                        b = e[y.pieceId].polygon,
                        w = b[(y.index + b.length - 1) % b.length],
                        I = b[y.index],
                        P = b[(y.index + 1) % b.length];
                    m += Math.abs((I.x - w.x) * (P.y - w.y) - (I.y - w.y) * (P.x - w.x));
                  }

                  m < o && (o = m, r = c);
                }
              }
            }

            if (!r) for (var T = e.findIndex(function (e) {
              return e.polygon.length > s;
            }), x = e[T].polygon, S = Number.POSITIVE_INFINITY, M = 0; M < x.length; M++) {
              var C = x[(M + x.length - 1) % x.length],
                  _ = x[M],
                  N = x[(M + 1) % x.length],
                  G = Math.abs((_.x - C.x) * (N.y - C.y) - (_.y - C.y) * (N.x - C.x));
              G < S && (S = G, r = [{
                pieceId: T,
                index: M
              }]);
            }

            for (var L, A = t(r); !(L = A()).done;) {
              var E = L.value;
              e[E.pieceId].polygon.splice(E.index, 1);
            }
          })();

          return e;
        }, n.createBreakOutline = function (e, t) {
          var n,
              i,
              r = !!(null != e && null != (n = e.holeCircleColliders) && n.some(Boolean) || null != e && null != (i = e.holePolygonColliders) && i.some(Boolean)),
              o = null == e ? void 0 : e.circleCollider;
          if (o) return this.createCircleOutline(o, t, r);
          var a = null == e ? void 0 : e.polygonCollider;
          return a ? this.createPolygonOutline(a, t, r) : [];
        }, n.createBreakHoles = function (e, n) {
          for (var i, r = [], o = t((null == e ? void 0 : e.holeCircleColliders) || []); !(i = o()).done;) {
            var a = i.value;
            a && r.push(this.createCircleOutline(a, n, !0));
          }

          for (var s, l = t((null == e ? void 0 : e.holePolygonColliders) || []); !(s = l()).done;) {
            var u = s.value;
            u && r.push(this.createPolygonOutline(u, n, !0));
          }

          return r;
        }, n.createCircleOutline = function (e, t, n) {
          void 0 === n && (n = !1);
          var r = e.radius;
          if (!(r > 0)) return [];

          for (var o = e.offset, a = [], s = 0; s < 96; s++) {
            var c = u - s * l / 96;
            a.push(this.convertColliderPointToMap(e.node, new i(o.x + Math.cos(c) * r, o.y + Math.sin(c) * r), t, n));
          }

          return a;
        }, n.createPolygonOutline = function (e, t, n) {
          var r = this;
          void 0 === n && (n = !1);
          var o = e.points;
          if (!o || o.length < 3) return [];
          var a = e.offset;
          return o.map(function (o) {
            return r.convertColliderPointToMap(e.node, new i(o.x + a.x, o.y + a.y), t, n);
          });
        }, n.convertColliderPointToMap = function (e, t, n, a) {
          if (void 0 === a && (a = !1), a) {
            var s = r.transformMat4(new r(), new r(t.x, t.y, 0), e.worldMatrix),
                l = n.convertToNodeSpaceAR(s);
            return new i(l.x, l.y);
          }

          var u = e.getComponent(o);
          if (!u) return t.clone();
          var c = u.convertToWorldSpaceAR(new r(t.x, t.y, 0)),
              h = n.convertToNodeSpaceAR(c);
          return new i(h.x, h.y);
        }, n.createSixPieces = function (e) {
          var t = this,
              n = l / 6,
              i = this.createCrackRays(6, e);
          return i.map(function (r, o) {
            var a = (o + 1) % 6,
                s = u - o * n;
            return {
              polygon: t.createPiecePolygon(r, i[a], s, s - n, e),
              neighbors: [(o + 6 - 1) % 6, a]
            };
          });
        }, n.createIrregularPieces = function (e, t, n) {
          var r = Array.from({
            length: 288
          }, function (e, t) {
            var n = u - t * l / 288;
            return new i(Math.cos(n), Math.sin(n));
          });
          return this.createIrregularPiecesByOutline(e, r, n, 3 / t).map(function (e) {
            return {
              polygon: e.polygon.map(function (e) {
                return new i(e.x * t, e.y * t);
              }),
              neighbors: e.neighbors
            };
          });
        }, n.createIrregularPiecesByOutline = function (e, t, n, i, r, o) {
          var a = this;
          void 0 === r && (r = !1), void 0 === o && (o = this.createSeededRandom(n));
          var s = this.createSitesInOutline(e, t, o, r);
          if (!s.length) return [];
          var l = s.map(function (e, n) {
            for (var i = t.map(function (e) {
              return e.clone();
            }), r = 0; r < s.length && i.length; r++) n !== r && (i = a.clipToBisector(i, e, s[r]));

            return i;
          }),
              u = this.createEdgeOwners(l),
              c = this.createNeighbors(u, l.length, i),
              h = this.createJaggedEdges(u);
          return r && l[0].filter(function (e, t) {
            return h.has(a.edgeKey(e, l[0][(t + 1) % l[0].length]));
          }).length < 2 ? [] : l.map(function (e, t) {
            var n = [];
            return e.forEach(function (t, i) {
              var r = e[(i + 1) % e.length];
              n.push(t.clone());
              var o = h.get(a.edgeKey(t, r));

              if (o) {
                var s = a.pointKey(t) === o.startKey ? o.points : [].concat(o.points).reverse();
                n.push.apply(n, s.map(function (e) {
                  return e.clone();
                }));
              }
            }), {
              polygon: n.map(function (e) {
                return e.clone();
              }),
              neighbors: Array.from(c[t])
            };
          });
        }, n.createSitesInOutline = function (e, t, n, r) {
          var o = this;
          void 0 === r && (r = !1);
          var a = this.getBounds(t),
              s = [],
              l = Math.max(.01, Math.abs(this.getSignedArea(t))),
              u = Math.sqrt(l / e);

          if (r) {
            for (var c = 0; c < 2e3 * e; c++) {
              var h = new i(a.minX + n() * (a.maxX - a.minX), a.minY + n() * (a.maxY - a.minY)),
                  p = this.distanceToOutline(h, t);

              if (this.isPointInPolygon(h, t) && p > .12 * u && p < .8 * u) {
                s.push(h);
                break;
              }
            }

            if (!s.length) return [];
          } else {
            var d = this.getPolygonCenter(t);

            if (this.isPointInPolygon(d, t)) {
              var f = new i(d.x + .02 * (n() - .5), d.y + .02 * (n() - .5));
              s.push(this.isPointInPolygon(f, t) ? f : d);
            }
          }

          for (var g = Math.max(.08, Math.min(.22, .9 * Math.sqrt(l / e))), m = r ? 1.7 * u : g, v = 0, y = 150 * e, b = 20 * y, w = 0; s.length < e;) (function () {
            w++;
            var e = new i(a.minX + n() * (a.maxX - a.minX), a.minY + n() * (a.maxY - a.minY));
            if (o.isPointInPolygon(e, t) && s.every(function (t, n) {
              return i.distance(t, e) > (r && 0 === n ? m : g);
            })) return s.push(e), v = 0;
            (v += 1) >= y && (g *= .97, m *= .97, v = 0), w >= b && (g = 0, m = 0, v = 0, w = 0);
          })();

          return s;
        }, n.normalizeOutline = function (e) {
          if (!e || e.length < 3) return null;
          var t = this.getBounds(e),
              n = .5 * Math.max(t.maxX - t.minX, t.maxY - t.minY);
          if (!(n > 0)) return null;
          var r = new i(.5 * (t.minX + t.maxX), .5 * (t.minY + t.maxY));
          return {
            outline: e.map(function (e) {
              return new i((e.x - r.x) / n, (e.y - r.y) / n);
            }),
            center: r,
            scale: n
          };
        }, n.getBounds = function (e) {
          for (var n, i = Number.POSITIVE_INFINITY, r = Number.NEGATIVE_INFINITY, o = Number.POSITIVE_INFINITY, a = Number.NEGATIVE_INFINITY, s = t(e); !(n = s()).done;) {
            var l = n.value;
            i = Math.min(i, l.x), r = Math.max(r, l.x), o = Math.min(o, l.y), a = Math.max(a, l.y);
          }

          return {
            minX: i,
            maxX: r,
            minY: o,
            maxY: a
          };
        }, n.getPolygonCenter = function (e) {
          var n = this.getSignedArea(e);

          if (1e-6 > Math.abs(n)) {
            for (var r, o = new i(), a = t(e); !(r = a()).done;) {
              var s = r.value;
              o.x += s.x, o.y += s.y;
            }

            return o.multiplyScalar(1 / e.length), o;
          }

          for (var l = 0, u = 0, c = 0; c < e.length; c++) {
            var h = e[c],
                p = e[(c + 1) % e.length],
                d = h.x * p.y - p.x * h.y;
            l += (h.x + p.x) * d, u += (h.y + p.y) * d;
          }

          return new i(l / (6 * n), u / (6 * n));
        }, n.getSignedArea = function (e) {
          for (var t = 0, n = 0; n < e.length; n++) {
            var i = e[n],
                r = e[(n + 1) % e.length];
            t += i.x * r.y - r.x * i.y;
          }

          return .5 * t;
        }, n.distanceToOutline = function (e, t) {
          var n = Number.POSITIVE_INFINITY;
          return t.forEach(function (i, r) {
            var o = t[(r + 1) % t.length],
                a = o.x - i.x,
                s = o.y - i.y,
                l = a * a + s * s,
                u = l ? Math.max(0, Math.min(1, ((e.x - i.x) * a + (e.y - i.y) * s) / l)) : 0;
            n = Math.min(n, Math.hypot(e.x - i.x - a * u, e.y - i.y - s * u));
          }), n;
        }, n.hasOuterBoundaryEdge = function (e, t, n) {
          return e.some(function (i, r) {
            var o = e[(r + 1) % e.length];
            return t.some(function (e, r) {
              var a = t[(r + 1) % t.length],
                  s = a.x - e.x,
                  l = a.y - e.y,
                  u = Math.hypot(s, l);
              if (u <= n) return !1;

              var c = function (t) {
                return Math.abs((t.x - e.x) * l - (t.y - e.y) * s) / u;
              };

              if (c(i) > n || c(o) > n) return !1;

              var h = function (t) {
                return ((t.x - e.x) * s + (t.y - e.y) * l) / u;
              };

              return Math.min(u, Math.max(h(i), h(o))) - Math.max(0, Math.min(h(i), h(o))) > n;
            });
          });
        }, n.isSimplePolygon = function (e) {
          if (e.length < 3 || 1e-9 > Math.abs(this.getSignedArea(e))) return !1;

          for (var t = function (e, t, n) {
            return (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x);
          }, n = function (e, n, i) {
            return 1e-9 >= Math.abs(t(n, i, e)) && e.x >= Math.min(n.x, i.x) - 1e-9 && e.x <= Math.max(n.x, i.x) + 1e-9 && e.y >= Math.min(n.y, i.y) - 1e-9 && e.y <= Math.max(n.y, i.y) + 1e-9;
          }, i = 0; i < e.length; i++) for (var r = (i + 1) % e.length, o = i + 1; o < e.length; o++) {
            var a = (o + 1) % e.length;

            if (r !== o && a !== i) {
              var s = e[i],
                  l = e[r],
                  u = e[o],
                  c = e[a];
              if (t(s, l, u) * t(s, l, c) < 0 && t(u, c, s) * t(u, c, l) < 0 || n(u, s, l) || n(c, s, l) || n(s, u, c) || n(l, u, c)) return !1;
            }
          }

          return !0;
        }, n.isPointInPolygon = function (e, t) {
          for (var n = !1, i = 0, r = t.length - 1; i < t.length; r = i++) {
            var o = t[i],
                a = t[r];
            o.y > e.y != a.y > e.y && e.x < (a.x - o.x) * (e.y - o.y) / (a.y - o.y || 1e-6) + o.x && (n = !n);
          }

          return n;
        }, n.clipToBisector = function (e, t, n) {
          for (var r = n.x - t.x, o = n.y - t.y, a = (n.x * n.x + n.y * n.y - t.x * t.x - t.y * t.y) / 2, s = function (e) {
            return e.x * r + e.y * o - a;
          }, l = [], u = 0; u < e.length; u++) {
            var c = e[u],
                h = e[(u + 1) % e.length],
                p = s(c),
                d = s(h),
                f = p <= 1e-9,
                g = d <= 1e-9;

            if (f && l.push(c.clone()), f !== g) {
              var m = p / (p - d);
              l.push(new i(c.x + (h.x - c.x) * m, c.y + (h.y - c.y) * m));
            }
          }

          return l;
        }, n.createEdgeOwners = function (e) {
          var t = this,
              n = new Map();
          return e.forEach(function (e, i) {
            e.forEach(function (r, o) {
              var a = e[(o + 1) % e.length],
                  s = t.edgeKey(r, a);
              n.has(s) || n.set(s, []), n.get(s).push({
                pieceId: i,
                start: r,
                end: a
              });
            });
          }), n;
        }, n.createNeighbors = function (e, n, r) {
          var o = Array.from({
            length: n
          }, function () {
            return new Set();
          }),
              a = new Map();
          e.forEach(function (e) {
            if (2 === e.length) {
              var t = Math.min(e[0].pieceId, e[1].pieceId),
                  n = Math.max(e[0].pieceId, e[1].pieceId),
                  r = t + ":" + n,
                  o = a.get(r) || {
                firstId: t,
                secondId: n,
                length: 0
              };
              o.length += i.distance(e[0].start, e[0].end), a.set(r, o);
            }
          });

          for (var s, l = t(a.values()); !(s = l()).done;) {
            var u = s.value;
            u.length > r && (o[u.firstId].add(u.secondId), o[u.secondId].add(u.firstId));
          }

          var c = [];
          e.forEach(function (e) {
            1 === e.length && c.push(e[0]);
          });

          for (var h = 0; h < c.length; h++) for (var p = c[h], d = h + 1; d < c.length; d++) {
            var f = c[d];
            p.pieceId === f.pieceId || o[p.pieceId].has(f.pieceId) || this.sharedCollinearLength(p, f) > r && (o[p.pieceId].add(f.pieceId), o[f.pieceId].add(p.pieceId));
          }

          return o;
        }, n.sharedCollinearLength = function (e, t) {
          var n = e.end.x - e.start.x,
              i = e.end.y - e.start.y,
              r = Math.hypot(n, i),
              o = t.end.x - t.start.x,
              a = t.end.y - t.start.y;
          if (r <= 1e-5 || 1e-5 >= Math.hypot(o, a) || n * o + i * a >= 0) return 0;

          var s = function (t) {
            return ((t.x - e.start.x) * n + (t.y - e.start.y) * i) / r;
          },
              l = function (t) {
            return Math.abs((t.x - e.start.x) * i - (t.y - e.start.y) * n) / r;
          };

          if (l(t.start) > 1e-5 || l(t.end) > 1e-5) return 0;
          var u = s(t.start),
              c = s(t.end);
          return Math.max(0, Math.min(r, Math.max(u, c)) - Math.max(0, Math.min(u, c)));
        }, n.createJaggedEdges = function (e) {
          var t = this,
              n = new Map();
          return e.forEach(function (e, r) {
            if (2 === e.length) {
              var o = e[0],
                  a = (e[1], t.pointKey(o.start) < t.pointKey(o.end)),
                  s = a ? o.start : o.end,
                  l = a ? o.end : o.start,
                  u = l.x - s.x,
                  c = l.y - s.y,
                  h = Math.hypot(u, c);

              if (!(h < .025)) {
                for (var p = 0, d = 0; d < r.length; d++) p = 31 * p + r.charCodeAt(d) >>> 0;

                var f = p % 2 ? 1 : -1,
                    g = Math.min(.022, h * (.08 + p % 7 * .008)) * f,
                    m = -c / h,
                    v = u / h;
                n.set(r, {
                  startKey: t.pointKey(s),
                  points: [new i(s.x + .34 * u + m * g, s.y + .34 * c + v * g), new i(s.x + .68 * u - m * g * .62, s.y + .68 * c - v * g * .62)]
                });
              }
            }
          }), n;
        }, n.createCrackRays = function (e, t) {
          for (var n = [], r = 0; r < e; r++) {
            var o = u - r * l / e,
                a = (r % 2 == 0 ? 1 : -1) * t * .035,
                s = (r % 3 - 1) * t * .045;
            n.push([new i(0, 0), this.pointOnRay(o, .34 * t, a), this.pointOnRay(o, .68 * t, s), this.pointOnRay(o, t)]);
          }

          return n;
        }, n.createPiecePolygon = function (e, t, n, i, r) {
          for (var o = e.map(function (e) {
            return e.clone();
          }), a = 1; a < 10; a++) {
            var s = n + (i - n) * a / 10;
            o.push(this.pointOnRay(s, r));
          }

          for (var l = t.length - 1; l > 0; l--) o.push(t[l].clone());

          return o;
        }, n.pointOnRay = function (e, t, n) {
          return void 0 === n && (n = 0), new i(Math.cos(e) * t - Math.sin(e) * n, Math.sin(e) * t + Math.cos(e) * n);
        }, n.pointKey = function (e) {
          return Math.round(1e5 * e.x) + "," + Math.round(1e5 * e.y);
        }, n.edgeKey = function (e, t) {
          var n = this.pointKey(e),
              i = this.pointKey(t);
          return n < i ? n + "|" + i : i + "|" + n;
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
