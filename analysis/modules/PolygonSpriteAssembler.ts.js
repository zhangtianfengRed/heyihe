System.register("chunks:///_virtual/PolygonSpriteAssembler.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (e) {
  var t, n;
  return {
    setters: [function (e) {
      t = e.createForOfIteratorHelperLoose;
    }, function (e) {
      n = e.cclegacy;
    }],
    execute: function () {
      e({
        getPolygonPoints: l,
        triangulatePolygon: a
      }), n._RF.push({}, "4dfae/pZylMxIEmaYWvX34U", "PolygonSpriteAssembler", void 0);
      var i = new WeakMap();

      function r(e, t, n) {
        return (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x);
      }

      function o(e) {
        for (var t = 0, n = 0; n < e.length; n++) {
          var i = (n + 1) % e.length;
          t += e[n].x * e[i].y - e[i].x * e[n].y;
        }

        return .5 * t;
      }

      function a(e) {
        if (e.length < 3) return new Uint16Array(0);

        for (var n = [], i = 0; i < e.length; i++) n.push(i);

        for (var o = [], a = 0, s = e.length * e.length; n.length > 3 && a++ < s;) {
          for (var l = !1, u = 0; u < n.length; u++) {
            var c = n[(u + n.length - 1) % n.length],
                h = n[u],
                p = n[(u + 1) % n.length],
                d = e[c],
                f = e[h],
                g = e[p];

            if (!(1e-5 >= r(d, f, g))) {
              for (var m, v = !1, y = t(n); !(m = y()).done;) {
                var b = m.value;

                if (b !== c && b !== h && b !== p && function (e, t, n, i) {
                  var o = r(e, t, n),
                      a = r(e, n, i),
                      s = r(e, i, t);
                  return !((o < -.00001 || a < -.00001 || s < -.00001) && (o > 1e-5 || a > 1e-5 || s > 1e-5));
                }(e[b], d, f, g)) {
                  v = !0;
                  break;
                }
              }

              if (!v) {
                o.push(c, h, p), n.splice(u, 1), l = !0;
                break;
              }
            }
          }

          if (!l) return new Uint16Array(0);
        }

        return 3 === n.length && o.push(n[0], n[1], n[2]), Uint16Array.from(o);
      }

      function s(e) {
        for (var t = [], n = 0; n < e.length; n++) {
          var i = e[n];

          if (i && Number.isFinite(i.x) && Number.isFinite(i.y)) {
            var r = t[t.length - 1];
            r && 1e-5 > Math.abs(r.x - i.x) && 1e-5 > Math.abs(r.y - i.y) || t.push({
              x: i.x,
              y: i.y
            });
          }
        }

        if (t.length > 1) {
          var a = t[0],
              s = t[t.length - 1];
          1e-5 > Math.abs(a.x - s.x) && 1e-5 > Math.abs(a.y - s.y) && t.pop();
        }

        return t.length < 3 || 1e-5 > Math.abs(o(t)) ? [] : (0 > o(t) && t.reverse(), t);
      }

      function l(e) {
        var t,
            n,
            i,
            r,
            o,
            a,
            l,
            u,
            c,
            h = s(e.polygonPoints.slice(0, e.polygonPointLimit));
        return h.length ? h : (a = null != (t = null == (o = e.node._uiProps.uiTransformComp) ? void 0 : o.width) ? t : 0, l = null != (n = null == o ? void 0 : o.height) ? n : 0, [{
          x: -(u = (null != (i = null == o ? void 0 : o.anchorX) ? i : .5) * a),
          y: -(c = (null != (r = null == o ? void 0 : o.anchorY) ? r : .5) * l)
        }, {
          x: a - u,
          y: -c
        }, {
          x: a - u,
          y: l - c
        }, {
          x: -u,
          y: l - c
        }]);
      }

      function u(e) {
        var n = i.get(e);
        if (n) return n;
        var r = e.captureMask ? e.capturePolygons : [];

        if (r.length) {
          for (var o, u = [], c = [], h = t(r); !(o = h()).done;) {
            var p = s(o.value),
                d = a(p);

            if (d.length) {
              for (var f, g = u.length, m = t(p); !(f = m()).done;) {
                var v = f.value;
                u.push(v);
              }

              for (var y, b = t(d); !(y = b()).done;) {
                var w = y.value;
                c.push(g + w);
              }
            }
          }

          var I = {
            points: u,
            indices: Uint16Array.from(c)
          };
          return i.set(e, I), I;
        }

        var P = l(e),
            T = {
          points: P,
          indices: a(P)
        };
        return i.set(e, T), T;
      }

      e("PolygonSpriteAssembler", {
        createData: function (e) {
          var t = e.requestRenderData(),
              n = (i.delete(e), u(e));
          return t.dataLength = n.points.length, t.resize(n.points.length, n.indices.length), t.chunk.setIndexBuffer(n.indices), t;
        },
        updateRenderData: function (e) {
          var t = e.spriteFrame,
              i = e.renderData;

          if (t && i) {
            var r = n.internal.dynamicAtlasManager;
            null == r || r.packToDynamicAtlas(e, t), e.syncInnerStrokeMaterial();
            var o = u(e);
            i.dataLength !== o.points.length && (i.dataLength = o.points.length, i.resize(o.points.length, o.indices.length), i.chunk.setIndexBuffer(o.indices)), i.vertDirty && this.updateVertexData(e), this.updateUVs(e), i.updateRenderData(e, t);
          }
        },
        updateWorldVerts: function (e, t) {
          var n = e.renderData;
          if (n) for (var i = n.data, r = e.node.worldMatrix, o = n.floatStride, a = 0; a < i.length; a++) {
            var s = i[a],
                l = s.x,
                u = s.y,
                c = r.m03 * l + r.m07 * u + r.m15;
            c = c ? 1 / c : 1;
            var h = a * o;
            t.vb[h] = (r.m00 * l + r.m04 * u + r.m12) * c, t.vb[h + 1] = (r.m01 * l + r.m05 * u + r.m13) * c, t.vb[h + 2] = (r.m02 * l + r.m06 * u + r.m14) * c;
          }
        },
        fillBuffers: function (e) {
          var t = e.renderData;

          if (t) {
            var n = t.chunk;
            (e._flagChangedVersion !== e.node.flagChangedVersion || t.vertDirty) && (this.updateWorldVerts(e, n), t.vertDirty = !1, e._flagChangedVersion = e.node.flagChangedVersion);

            for (var i = u(e).indices, r = n.meshBuffer, o = r.indexOffset, a = 0; a < i.length; a++) r.iData[o++] = n.vertexOffset + i[a];

            r.indexOffset += i.length;
          }
        },
        updateVertexData: function (e) {
          var t = e.renderData;

          if (t) {
            for (var n = u(e), i = t.data, r = 0; r < n.points.length; r++) i[r].x = n.points[r].x, i[r].y = n.points[r].y;

            t.vertDirty = !0;
          }
        },
        updateUVs: function (e) {
          var t = e.spriteFrame,
              n = e.renderData,
              i = e.node._uiProps.uiTransformComp;
          if (t && n && i && 0 !== i.width && 0 !== i.height) for (var r = i.width, o = i.height, a = i.anchorX * r, s = i.anchorY * o, l = t.uv, u = n.data, c = n.chunk.vb, h = n.floatStride, p = 0; p < u.length; p++) {
            var d = (u[p].x + a) / r,
                f = (u[p].y + s) / o,
                g = l[0] + (l[2] - l[0]) * d,
                m = l[1] + (l[3] - l[1]) * d,
                v = l[4] + (l[6] - l[4]) * d,
                y = l[5] + (l[7] - l[5]) * d,
                b = p * h + 3;
            c[b] = g + (v - g) * f, c[b + 1] = m + (y - m) * f;
          }
        },
        updateColor: function (e) {
          var t = e.renderData;
          if (t) for (var n = t.chunk.vb, i = t.floatStride, r = e.color, o = r.r / 255, a = r.g / 255, s = r.b / 255, l = r.a / 255, u = 5; u < n.length; u += i) n[u] = o, n[u + 1] = a, n[u + 2] = s, n[u + 3] = l;
        }
      }), n._RF.pop();
    }
  };
});
