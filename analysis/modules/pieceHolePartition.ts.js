System.register("chunks:///_virtual/pieceHolePartition.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (e) {
  var t, n;
  return {
    setters: [function (e) {
      t = e.createForOfIteratorHelperLoose;
    }, function (e) {
      n = e.cclegacy;
    }],
    execute: function () {
      n._RF.push({}, "a208bfiXZZJbpthSnPuhJrF", "pieceHolePartition", void 0), e("pieceHolePartition", new (function () {
        function e() {}

        var n = e.prototype;
        return n.cross = function (e, t, n) {
          return (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x);
        }, n.signedArea = function (e) {
          return e.reduce(function (t, n, i) {
            var r = e[(i + 1) % e.length];
            return t + n.x * r.y - r.x * n.y;
          }, 0) / 2;
        }, n.distance = function (e, t) {
          return Math.hypot(e.x - t.x, e.y - t.y);
        }, n.samePoint = function (e, t) {
          return 1e-9 >= this.distance(e, t);
        }, n.onSegment = function (e, t, n) {
          var i = this.distance(t, n);
          return i > 1e-9 && Math.abs(this.cross(t, n, e)) <= 1e-9 * i && (e.x - t.x) * (e.x - n.x) + (e.y - t.y) * (e.y - n.y) <= 1e-18;
        }, n.segmentsIntersect = function (e, t, n, i) {
          var r = this.cross(e, t, n),
              o = this.cross(e, t, i),
              a = this.cross(n, i, e),
              s = this.cross(n, i, t);
          return r * o < 0 && a * s < 0 || this.onSegment(e, n, i) || this.onSegment(t, n, i) || this.onSegment(n, e, t) || this.onSegment(i, e, t);
        }, n.isSimple = function (e) {
          if (e.length < 3 || 1e-18 >= this.signedArea(e)) return !1;

          for (var t = 0; t < e.length; t++) {
            var n = (t + 1) % e.length;
            if (this.samePoint(e[t], e[n])) return !1;

            for (var i = t + 1; i < e.length; i++) if (i !== n && (i + 1) % e.length !== t && this.segmentsIntersect(e[t], e[n], e[i], e[(i + 1) % e.length])) return !1;
          }

          return !0;
        }, n.pointKey = function (e) {
          return Math.round(1e5 * e.x) + "," + Math.round(1e5 * e.y);
        }, n.edgeKey = function (e, t) {
          var n = this.pointKey(e),
              i = this.pointKey(t);
          return n < i ? n + "|" + i : i + "|" + n;
        }, n.pointInRing = function (e, t) {
          for (var n = !1, i = 0, r = t.length - 1; i < t.length; r = i++) {
            var o = t[i],
                a = t[r];
            o.y > e.y != a.y > e.y && e.x < (a.x - o.x) * (e.y - o.y) / (a.y - o.y || 1e-9) + o.x && (n = !n);
          }

          return n;
        }, n.pointInSolid = function (e, t, n) {
          var i = this;
          return this.pointInRing(e, t) && !n.some(function (t) {
            return i.pointInRing(e, t);
          });
        }, n.createJaggedEdge = function (e, t, n, i) {
          void 0 === i && (i = 1);
          var r = this.pointKey(t) < this.pointKey(n) ? t : n,
              o = r === t ? n : t,
              a = o.x - r.x,
              s = o.y - r.y,
              l = Math.hypot(a, s);
          if (l < .025) return null;

          for (var u = 0, c = 0; c < e.length; c++) u = 31 * u + e.charCodeAt(c) >>> 0;

          var h = u % 2 ? 1 : -1,
              p = Math.min(.022, l * (.08 + u % 7 * .008)) * h * i,
              d = -s / l,
              f = a / l;
          return {
            startKey: this.pointKey(r),
            points: [{
              x: r.x + .34 * a + d * p,
              y: r.y + .34 * s + f * p
            }, {
              x: r.x + .68 * a - d * p * .62,
              y: r.y + .68 * s - f * p * .62
            }]
          };
        }, n.jaggedPathInSolid = function (e, t, n, i, r) {
          for (var o = this.pointKey(e) === n.startKey ? e : t, a = [o].concat(n.points, [o === e ? t : e]), s = 0; s < a.length - 1; s++) for (var l = 1; l < 16; l++) {
            var u = l / 16,
                c = {
              x: a[s].x + (a[s + 1].x - a[s].x) * u,
              y: a[s].y + (a[s + 1].y - a[s].y) * u
            };
            if (!this.pointInSolid(c, i, r)) return !1;
          }

          return !0;
        }, n.polygonWithJaggedEdges = function (e, t) {
          var n = this,
              i = [];
          return e.forEach(function (r, o) {
            var a = e[(o + 1) % e.length];
            i.push({
              x: r.x,
              y: r.y
            });
            var s = t.get(n.edgeKey(r, a));

            if (s) {
              var l = n.pointKey(r) === s.startKey ? s.points : [].concat(s.points).reverse();
              i.push.apply(i, l.map(function (e) {
                return {
                  x: e.x,
                  y: e.y
                };
              }));
            }
          }), i;
        }, n.addJaggedEdgesToPartition = function (e, t, n, i) {
          var r = this,
              o = new Map();
          e.forEach(function (e, t) {
            e.polygon.forEach(function (n, i) {
              var a = e.polygon[(i + 1) % e.polygon.length],
                  s = r.edgeKey(n, a),
                  l = o.get(s) || [];
              l.push({
                pieceId: t,
                start: n,
                end: a
              }), o.set(s, l);
            });
          });
          var a = new Map(),
              s = Array.from({
            length: e.length
          }, function () {
            return 0;
          });
          if (o.forEach(function (o, l) {
            if (2 === o.length && !o.some(function (t) {
              return e[t.pieceId].polygon.length + s[t.pieceId] + 2 > i;
            })) for (var u = o[0], c = u.start, h = u.end, p = 0; p < 6 && !function () {
              var e = r.createJaggedEdge(l, c, h, Math.pow(.5, p));
              if (e && r.jaggedPathInSolid(c, h, e, t, n)) return a.set(l, e), o.forEach(function (t) {
                s[t.pieceId] += e.points.length;
              }), 1;
            }(); p++);
          }), !a.size) return e.map(function (e) {
            return {
              polygon: e.polygon.map(function (e) {
                return {
                  x: e.x,
                  y: e.y
                };
              }),
              neighbors: [].concat(e.neighbors)
            };
          });
          var l = e.map(function (e) {
            return {
              polygon: r.polygonWithJaggedEdges(e.polygon, a),
              neighbors: [].concat(e.neighbors)
            };
          }),
              u = e.reduce(function (e, t) {
            return e + r.signedArea(t.polygon);
          }, 0),
              c = l.reduce(function (e, t) {
            return e + r.signedArea(t.polygon);
          }, 0);
          return l.some(function (e) {
            return e.polygon.length > i || !r.isSimple(e.polygon);
          }) || Math.abs(c - u) > Math.max(1e-18, 1e-8 * Math.abs(u)) ? e.map(function (e) {
            return {
              polygon: e.polygon.map(function (e) {
                return {
                  x: e.x,
                  y: e.y
                };
              }),
              neighbors: [].concat(e.neighbors)
            };
          }) : l;
        }, n.cleanRing = function (e) {
          for (var n, i = [], r = t(e); !(n = r()).done;) {
            var o = n.value;
            if (!o || !Number.isFinite(o.x) || !Number.isFinite(o.y)) throw Error("Contour contains a non-finite point.");
            i.length && this.samePoint(o, i[i.length - 1]) || i.push({
              x: o.x,
              y: o.y
            });
          }

          if (i.length > 1 && this.samePoint(i[0], i[i.length - 1]) && i.pop(), 0 > this.signedArea(i) && i.reverse(), !this.isSimple(i)) throw Error("Contour must be a non-degenerate, simple polygon.");
          return i;
        }, n.compactRing = function (e) {
          for (var n, i = [], r = t(e); !(n = r()).done;) {
            var o = n.value;
            i.length && this.samePoint(i[i.length - 1], o) || i.push(o);
          }

          return i.length > 1 && this.samePoint(i[0], i[i.length - 1]) && i.pop(), i;
        }, n.simplifyRing = function (e) {
          for (var t = this.compactRing(e), n = !0; n && t.length > 3;) {
            n = !1;

            for (var i = 0; i < t.length; i++) if (this.onSegment(t[i], t[(i + t.length - 1) % t.length], t[(i + 1) % t.length])) {
              t.splice(i, 1), n = !0;
              break;
            }
          }

          return t;
        }, n.triangles = function (e) {
          for (var t = [], n = 1; n + 1 < e.length; n++) {
            var i = [e[0], e[n], e[n + 1]];
            this.signedArea(i) > 1e-18 && t.push(i);
          }

          return t;
        }, n.edgeY = function (e, t) {
          var n = (t - e.start.x) / (e.end.x - e.start.x);
          return e.start.y + (e.end.y - e.start.y) * n;
        }, n.intersectionX = function (e, t) {
          var n = e.end.x - e.start.x,
              i = e.end.y - e.start.y,
              r = t.end.x - t.start.x,
              o = t.end.y - t.start.y,
              a = n * o - i * r;
          if (Math.abs(a) <= Number.EPSILON * Math.hypot(n, i) * Math.hypot(r, o) * 8) return null;
          var s = t.start.x - e.start.x,
              l = t.start.y - e.start.y,
              u = (s * o - l * r) / a,
              c = (s * i - l * n) / a;
          return u > 0 && u < 1 && c > 0 && c < 1 ? e.start.x + n * u : null;
        }, n.createSolidCells = function (e, t) {
          var n = this,
              i = [e].concat(t),
              r = [],
              o = [];
          i.forEach(function (e, t) {
            e.forEach(function (n, i) {
              o.push(n.x), r.push({
                start: n,
                end: e[(i + 1) % e.length],
                ring: t
              });
            });
          });

          for (var a = 0; a < r.length; a++) for (var s = a + 1; s < r.length; s++) if (r[a].ring !== r[s].ring) {
            var l = this.intersectionX(r[a], r[s]);
            null !== l && o.push(l);
          }

          o.sort(function (e, t) {
            return e - t;
          });

          for (var u = o.filter(function (e, t) {
            return !t || e - o[t - 1] > 1e-9;
          }), c = [], h = 0; h + 1 < u.length; h++) (function () {
            var e = u[h],
                t = u[h + 1],
                o = (e + t) / 2,
                a = r.filter(function (e) {
              return o > Math.min(e.start.x, e.end.x) && o < Math.max(e.start.x, e.end.x);
            });
            a.sort(function (e, t) {
              return n.edgeY(e, o) - n.edgeY(t, o);
            });

            for (var s = i.map(function () {
              return !1;
            }), l = null, p = 0; p < a.length;) {
              var d = a[p],
                  f = n.edgeY(d, o),
                  g = s[0] && !s.slice(1).some(Boolean);

              do s[a[p].ring] = !s[a[p].ring], p++; while (p < a.length && 1e-9 >= Math.abs(n.edgeY(a[p], o) - f));

              var m = s[0] && !s.slice(1).some(Boolean);
              if (!g && m) l = d;else if (g && !m && l) {
                var v = n.compactRing([{
                  x: e,
                  y: n.edgeY(l, e)
                }, {
                  x: t,
                  y: n.edgeY(l, t)
                }, {
                  x: t,
                  y: n.edgeY(d, t)
                }, {
                  x: e,
                  y: n.edgeY(d, e)
                }]);
                v.length >= 3 && n.signedArea(v) > 1e-18 && c.push(v), l = null;
              }
            }

            if (c.length > 4e3) throw Error("Contour is too complex for solid decomposition.");
          })();

          return c;
        }, n.clipHalfPlane = function (e, t, n, i) {
          var r = [];
          return e.forEach(function (o, a) {
            var s = e[(a + 1) % e.length],
                l = o.x * t + o.y * n - i,
                u = s.x * t + s.y * n - i;

            if (l <= 0 && r.push(o), l <= 0 != u <= 0) {
              var c = l / (l - u);
              r.push({
                x: o.x + (s.x - o.x) * c,
                y: o.y + (s.y - o.y) * c
              });
            }
          }), this.compactRing(r);
        }, n.intersectConvex = function (e, t) {
          for (var n = e, i = 0; i < t.length && n.length >= 3; i++) {
            var r = t[i],
                o = t[(i + 1) % t.length],
                a = o.y - r.y,
                s = r.x - o.x;
            n = this.clipHalfPlane(n, a, s, r.x * a + r.y * s);
          }

          return n.length >= 3 && this.signedArea(n) > 1e-18 ? n : [];
        }, n.seededRandom = function (e) {
          var t = e >>> 0;
          return function () {
            var e = Math.imul((t += 1831565813) ^ t >>> 15, 1 | t);
            return (((e ^= e + Math.imul(e ^ e >>> 7, 61 | e)) ^ e >>> 14) >>> 0) / 4294967296;
          };
        }, n.sampleSites = function (e, t, n) {
          for (var i = this, r = 0, o = e.map(function (e) {
            return r += i.signedArea(e);
          }), a = [], s = .5 * Math.sqrt(r / t), l = 0; a.length < t && l < 2e3 * t; l++) (function () {
            l > 0 && l % (40 * t) == 0 && (s *= .75);
            var u = n() * r,
                c = e[o.findIndex(function (e) {
              return e > u;
            })],
                h = Math.sqrt(1e-6 + .999998 * n()),
                p = 1e-6 + .999998 * n(),
                d = {
              x: c[0].x * (1 - h) + c[1].x * h * (1 - p) + c[2].x * h * p,
              y: c[0].y * (1 - h) + c[1].y * h * (1 - p) + c[2].y * h * p
            };
            a.every(function (e) {
              return i.distance(e, d) > Math.max(s, 1e-8);
            }) && a.push(d);
          })();

          if (a.length !== t) throw Error("Could not place " + t + " distinct sites in the solid region.");
          return a;
        }, n.voronoiCell = function (e, n) {
          for (var i, r = [{
            x: -2,
            y: -2
          }, {
            x: 2,
            y: -2
          }, {
            x: 2,
            y: 2
          }, {
            x: -2,
            y: 2
          }], o = t(n); !(i = o()).done;) {
            var a = i.value;

            if (a !== e) {
              var s = a.x - e.x,
                  l = a.y - e.y,
                  u = (a.x * a.x + a.y * a.y - e.x * e.x - e.y * e.y) / 2;
              r = this.clipHalfPlane(r, s, l, u);
            }
          }

          return r;
        }, n.region = function (e, t) {
          return {
            polygon: e,
            owner: t,
            area: this.signedArea(e)
          };
        }, n.conformRegions = function (e) {
          var n = this;
          if (e.length > 4e3) throw Error("Contour is too complex (" + e.length + " atomic regions).");

          for (var i, r = [], o = t(e); !(i = o()).done;) {
            var a = i.value;
            a.polygon = a.polygon.map(function (e) {
              return r.find(function (t) {
                return n.samePoint(e, t);
              }) || (r.push(e), e);
            });
          }

          for (var s, l = [], u = t(e); !(s = u()).done;) (function () {
            var e = s.value,
                t = [];
            e.polygon.forEach(function (i, o) {
              var a = e.polygon[(o + 1) % e.polygon.length];
              t.push(i);
              var s = r.filter(function (e) {
                return e !== i && e !== a && n.onSegment(e, i, a);
              });
              s.sort(function (e, t) {
                return n.distance(i, e) - n.distance(i, t);
              }), t.push.apply(t, s);
            }), l.push(n.region(t, e.owner));
          })();

          if (l.length > 4e3) throw Error("Contour is too complex (" + l.length + " atomic regions).");
          return l;
        }, n.topology = function (e) {
          var t = new Map(),
              n = new Map();
          return e.forEach(function (e, i) {
            e.polygon.forEach(function (e) {
              t.has(e) || t.set(e, t.size);
            }), e.polygon.forEach(function (r, o) {
              var a = t.get(r),
                  s = t.get(e.polygon[(o + 1) % e.polygon.length]),
                  l = a < s ? a + ":" + s : s + ":" + a,
                  u = n.get(l) || [];
              u.push(i), n.set(l, u);
            });
          }), {
            ids: t,
            edges: n
          };
        }, n.merge = function (e, n, i, r) {
          for (var o = new Map(), a = 0, s = [e.polygon, n.polygon]; a < s.length; a++) for (var l = s[a], u = 0; u < l.length; u++) {
            var c = l[u],
                h = l[(u + 1) % l.length],
                p = i.get(h) + ":" + i.get(c);
            o.has(p) ? o.delete(p) : o.set(i.get(c) + ":" + i.get(h), [c, h]);
          }

          if (o.size < 3) return null;

          for (var d, f = new Map(), g = t(o.values()); !(d = g()).done;) {
            var m = d.value,
                v = m[0],
                y = m[1];
            if (f.has(v)) return null;
            f.set(v, y);
          }

          var b = f.keys().next().value,
              w = [],
              I = b;

          do {
            w.push(I);
            var P = f.get(I);
            if (!P) return null;
            f.delete(I), I = P;
          } while (I !== b);

          return f.size || this.simplifyRing(w).length > r ? null : this.region(w, e.owner === n.owner ? e.owner : -1);
        }, n.mergeToCount = function (e, n, i, r) {
          for (var o = this, a = e.slice(), s = new WeakMap(); a.length > n;) {
            for (var l, u = this.topology(a), c = u.ids, h = u.edges, p = new Set(), d = null, f = t(h.values()); !(l = f()).done;) (function () {
              var e = l.value;

              if (2 === e.length) {
                var t = e[0],
                    u = e[1],
                    h = t + ":" + u;

                if (!p.has(h)) {
                  p.add(h);
                  var f = a[t],
                      g = a[u],
                      m = s.get(f);
                  m || (m = new WeakMap(), s.set(f, m));
                  var v = m.get(g);

                  if (void 0 === v) {
                    var y = o.merge(f, g, c, i);

                    if (v = null, y) {
                      var b = y.polygon.reduce(function (e, t, n) {
                        return e + o.distance(t, y.polygon[(n + 1) % y.polygon.length]);
                      }, 0),
                          w = f.owner >= 0 && f.owner === g.owner,
                          I = y.area / (r / n) + b * b / y.area * .015 - (w ? 2 : 0);
                      v = {
                        region: y,
                        cost: I
                      };
                    }

                    m.set(g, v);
                  }

                  v && (!d || v.cost < d.cost) && (d = {
                    a: t,
                    b: u,
                    region: v.region,
                    cost: v.cost
                  });
                }
              }
            })();

            if (!d) throw Error("Cannot reduce " + a.length + " simple regions to " + n + " with a " + i + "-vertex limit.");
            a[d.a] = d.region, a.splice(d.b, 1);
          }

          if (a.length !== n) throw Error("Expected " + n + " regions, got " + a.length + ".");
          return a;
        }, n.simplifyPartition = function (e) {
          for (var n, i = this, r = new Map(), o = t(e); !(n = o()).done;) (function () {
            var e = n.value;
            e.polygon.forEach(function (t, n) {
              var o,
                  a = i.onSegment(t, e.polygon[(n + e.polygon.length - 1) % e.polygon.length], e.polygon[(n + 1) % e.polygon.length]);
              r.set(t, (null == (o = r.get(t)) || o) && a);
            });
          })();

          return e.map(function (e) {
            return i.region(e.polygon.filter(function (e) {
              return !r.get(e);
            }), e.owner);
          });
        }, n.domainLimits = function (e) {
          for (var n, i = this.topology(e), r = i.ids, o = i.edges, a = e.map(function () {
            return [];
          }), s = new Map(), l = t(o); !(n = l()).done;) (function () {
            var t = n.value,
                i = t[0],
                o = t[1];
            if (2 === o.length) a[o[0]].push(o[1]), a[o[1]].push(o[0]);else {
              if (1 !== o.length) throw Error("Solid decomposition has a non-manifold edge.");
              var l = e[o[0]];
              l.polygon.forEach(function (e, t) {
                var n = l.polygon[(t + 1) % l.polygon.length],
                    o = r.get(e),
                    a = r.get(n);
                (o < a ? o + ":" + a : a + ":" + o) === i && (s.set(e, [].concat(s.get(e) || [], [n])), s.set(n, [].concat(s.get(n) || [], [e])));
              });
            }
          })();

          var u = 0,
              c = new Set();
          e.forEach(function (e, n) {
            if (!c.has(n)) {
              u++;
              var i = [n];

              for (c.add(n); i.length;) for (var r, o = t(a[i.pop()]); !(r = o()).done;) {
                var s = r.value;
                c.has(s) || (c.add(s), i.push(s));
              }
            }
          });

          for (var h, p = 0, d = t(s); !(h = d()).done;) {
            var f = h.value,
                g = f[0],
                m = f[1];
            2 === m.length && this.onSegment(g, m[0], m[1]) || p++;
          }

          var v = Math.max(0, u - r.size + o.size - e.length);
          return {
            components: u,
            holes: v,
            vertices: p
          };
        }, n.boundaryBalance = function (e, n) {
          for (var i, r = new Map(), o = t(e); !(i = o()).done;) (function () {
            var e = i.value;
            e.polygon.forEach(function (t, i) {
              var o = n.get(t),
                  a = n.get(e.polygon[(i + 1) % e.polygon.length]),
                  s = o < a ? o + ":" + a : a + ":" + o;
              r.set(s, (r.get(s) || 0) + (o < a ? 1 : -1));
            });
          })();

          for (var a, s = t(r); !(a = s()).done;) {
            var l = a.value,
                u = l[0];
            l[1] || r.delete(u);
          }

          return r;
        }, n.verifyPartition = function (e, t, n) {
          var i = this;
          if (e.some(function (e) {
            return !i.isSimple(e.polygon);
          })) throw Error("A piece is not a renderable simple polygon.");
          var r = this.topology(t).ids,
              o = this.boundaryBalance(t, r),
              a = this.boundaryBalance(e, r);
          if (Math.abs(e.reduce(function (e, t) {
            return e + t.area;
          }, 0) - n) > Math.max(1e-18, 1e-8 * n) || o.size !== a.size || Array.from(o).some(function (e) {
            var t = e[0],
                n = e[1];
            return a.get(t) !== n;
          })) throw Error("Pieces overlap, leave gaps, or extend into a hole.");
        }, n.partitionPolygonWithHoles = function (e, n, r, o, a, s) {
          var l = this;
          if (void 0 === s && (s = 0), !Number.isInteger(r) || r < 1 || !Number.isInteger(a) || a < 3) throw Error("Invalid piece count or vertex limit.");
          var u = this.cleanRing(e),
              c = n.map(function (e) {
            return l.cleanRing(e);
          }),
              h = this.createSolidCells(u, c),
              p = h.reduce(function (e, t) {
            return e + l.signedArea(t);
          }, 0);
          if (!h.length || p <= 1e-18) throw Error("Holes remove the entire outline.");
          var d = this.domainLimits(this.conformRegions(h.map(function (e) {
            return l.region(e, -1);
          })));
          if (d.components > r) throw Error(d.components + " disconnected solid regions cannot form " + r + " connected pieces.");
          var f = d.vertices + 2 * (r - d.components + d.holes);
          if (f > r * a) throw Error("Boundary needs at least " + f + " total vertices; " + r + " pieces allow only " + r * a + ".");

          for (var g, m = h.reduce(function (e, t) {
            return e.concat(l.triangles(t));
          }, []), v = Error("No valid partition found."), y = 0; y < 6; y++) if (g = function () {
            try {
              var e = l.seededRandom(o + Math.imul(y, 2654435769)),
                  n = l.sampleSites(m, r, e),
                  u = [];
              n.forEach(function (e, i) {
                for (var r, o = l.voronoiCell(e, n), a = !1, s = t(h); !(r = s()).done;) {
                  var c = r.value,
                      p = l.intersectConvex(c, o);
                  p.length && (u.push(l.region(p, i)), a = !0);
                }

                if (!a) throw Error("A sampled Voronoi cell is empty.");
              });
              var c = l.conformRegions(u),
                  d = l.mergeToCount(c, r, a, p);
              l.verifyPartition(d, c, p);
              var f = l.simplifyPartition(d);
              if (f.some(function (e) {
                return e.polygon.length > a || !l.isSimple(e.polygon);
              })) throw Error("A simplified piece exceeds the vertex limit or is not a simple polygon.");
              if (Math.abs(f.reduce(function (e, t) {
                return e + t.area;
              }, 0) - p) > Math.max(1e-18, 1e-8 * p)) throw Error("Removing subdivision points changed the solid area.");

              for (var g, b = f.map(function () {
                return new Set();
              }), w = l.topology(f), I = [], P = t(w.ids); !(g = P()).done;) {
                var T = g.value,
                    x = T[0];
                I[T[1]] = x;
              }

              for (var S, M = new Map(), C = t(w.edges); !(S = C()).done;) {
                var _ = S.value,
                    N = _[0],
                    G = _[1];

                if (2 === G.length) {
                  var L = N.split(":").map(Number),
                      A = L[0],
                      E = L[1],
                      R = I[A],
                      k = I[E],
                      F = Math.min(G[0], G[1]),
                      D = Math.max(G[0], G[1]),
                      B = F + ":" + D,
                      V = M.get(B) || {
                    firstId: F,
                    secondId: D,
                    length: 0
                  };
                  V.length += l.distance(R, k), M.set(B, V);
                }
              }

              for (var z, O = t(M.values()); !(z = O()).done;) {
                var H = z.value;
                H.length > s && (b[H.firstId].add(H.secondId), b[H.secondId].add(H.firstId));
              }

              return {
                v: f.map(function (e, t) {
                  return {
                    polygon: e.polygon.map(function (e) {
                      return {
                        x: e.x,
                        y: e.y
                      };
                    }),
                    neighbors: Array.from(b[t]).sort(function (e, t) {
                      return e - t;
                    })
                  };
                })
              };
            } catch (e) {
              v = i._(e, Error) ? e : Error(String(e));
            }
          }()) return g.v;

          throw Error("Hole partition failed after 6 attempts: " + v.message);
        }, e;
      }())()), n._RF.pop();
    }
  };
});
