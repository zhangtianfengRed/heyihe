System.register("chunks:///_virtual/GPRoundBoxAssembler.ts", ["cc"], function (e) {
  var t;
  return {
    setters: [function (e) {
      t = e.cclegacy;
    }],
    execute: function () {
      t._RF.push({}, "92c02oAHcdEy5zZUshAKc9z", "GPRoundBoxAssembler", void 0);

      var n = new Map(),
          i = new Map();

      function r(e) {
        var t = e.segments,
            i = (e.leftBottom ? 1 : 0) | (e.leftTop ? 2 : 0) | (e.rightTop ? 4 : 0) | (e.rightBottom ? 8 : 0) | t << 4,
            r = n.get(i);
        if (r) return r;

        var o = [0, 1, 2, 2, 3, 0, 4, 5, 6, 6, 7, 4, 8, 9, 10, 10, 11, 8],
            a = 12,
            s = function (e, n, i) {
          for (var r = n, s = 1; s < t; s++) {
            var l = a++;
            o.push(e, r, l), r = l;
          }

          o.push(e, r, i);
        };

        e.leftBottom && s(3, 4, 0), e.leftTop && s(2, 1, 5), e.rightTop && s(9, 6, 10), e.rightBottom && s(8, 11, 7);
        var l = {
          indices: Uint16Array.from(o),
          vertexCount: a
        };
        return n.set(i, l), l;
      }

      e("GPRoundBoxAssembler", {
        createData: function (e) {
          var t = e.requestRenderData(),
              n = r(e);
          return t.dataLength = n.vertexCount, t.resize(n.vertexCount, n.indices.length), t.chunk.setIndexBuffer(n.indices), t;
        },
        updateRenderData: function (e) {
          var n = e.spriteFrame,
              i = e.renderData;

          if (n && i) {
            var r = t.internal.dynamicAtlasManager;
            null == r || r.packToDynamicAtlas(e, n), i.vertDirty && this.updateVertexData(e), this.updateUVs(e), i.updateRenderData(e, n);
          }
        },
        updateWorldVerts: function (e, t) {
          for (var n = e.renderData, i = n.data, r = t.vb, o = e.node.worldMatrix, a = o.m00, s = o.m01, l = o.m02, u = o.m03, c = o.m04, h = o.m05, p = o.m06, d = o.m07, f = o.m12, g = o.m13, m = o.m14, v = o.m15, y = n.floatStride, b = 0; b < i.length; b++) {
            var w = i[b],
                I = w.x,
                P = w.y,
                T = u * I + d * P + v;
            T = T ? 1 / T : 1;
            var x = b * y;
            r[x] = (a * I + c * P + f) * T, r[x + 1] = (s * I + h * P + g) * T, r[x + 2] = (l * I + p * P + m) * T;
          }
        },
        fillBuffers: function (e) {
          var t = e.renderData;

          if (t) {
            var n = t.chunk;
            (e._flagChangedVersion !== e.node.flagChangedVersion || t.vertDirty) && (this.updateWorldVerts(e, n), t.vertDirty = !1, e._flagChangedVersion = e.node.flagChangedVersion);

            for (var i = r(e).indices, o = n.vertexOffset, a = n.meshBuffer, s = a.iData, l = a.indexOffset, u = 0; u < i.length; u++) s[l++] = o + i[u];

            a.indexOffset += i.length;
          }
        },
        updateVertexData: function (e) {
          var t = e.renderData;

          if (t) {
            var n = e.node._uiProps.uiTransformComp,
                r = t.data,
                o = n.width,
                a = n.height,
                s = n.anchorX * o,
                l = n.anchorY * a,
                u = Math.min(e.radius, .5 * Math.abs(o), .5 * Math.abs(a)),
                c = -s,
                h = o - s,
                p = a - l,
                d = -l,
                f = c + u,
                g = h - u,
                m = p - u,
                v = d + u;
            r[0].x = c, r[0].y = e.leftBottom ? v : d, r[1].x = c, r[1].y = e.leftTop ? m : p, r[2].x = f, r[2].y = e.leftTop ? m : p, r[3].x = f, r[3].y = e.leftBottom ? v : d, r[4].x = f, r[4].y = d, r[5].x = f, r[5].y = p, r[6].x = g, r[6].y = p, r[7].x = g, r[7].y = d, r[8].x = g, r[8].y = e.rightBottom ? v : d, r[9].x = g, r[9].y = e.rightTop ? m : p, r[10].x = h, r[10].y = e.rightTop ? m : p, r[11].x = h, r[11].y = e.rightBottom ? v : d;

            var y = function (e) {
              var t = i.get(e);
              if (t) return t;

              for (var n = new Float32Array(2 * (e - 1)), r = 1; r < e; r++) {
                var o = r / e * Math.PI * .5,
                    a = 2 * (r - 1);
                n[a] = Math.cos(o), n[a + 1] = Math.sin(o);
              }

              return i.set(e, n), n;
            }(e.segments),
                b = 12,
                w = function (e, t, n) {
              for (var i = 0; i < y.length; i += 2) {
                var o = y[i],
                    a = y[i + 1],
                    s = r[b++];
                s.x = e.x + (t * o + n * a) * u, s.y = e.y + (n * o - t * a) * u;
              }
            };

            e.leftBottom && w(r[3], 0, -1), e.leftTop && w(r[2], -1, 0), e.rightTop && w(r[9], 0, 1), e.rightBottom && w(r[8], 1, 0), t.vertDirty = !0;
          }
        },
        updateUVs: function (e) {
          var t = e.spriteFrame,
              n = e.renderData;

          if (t && n) {
            var i = e.node._uiProps.uiTransformComp,
                r = i.width,
                o = i.height;
            if (0 !== r && 0 !== o) for (var a = t.uv, s = n.data, l = n.chunk.vb, u = i.anchorX * r, c = i.anchorY * o, h = n.floatStride, p = 0; p < n.dataLength; p++) {
              var d = (s[p].x + u) / r,
                  f = (s[p].y + c) / o,
                  g = a[0] + (a[2] - a[0]) * d,
                  m = a[1] + (a[3] - a[1]) * d,
                  v = a[4] + (a[6] - a[4]) * d,
                  y = a[5] + (a[7] - a[5]) * d,
                  b = p * h + 3;
              l[b] = g + (v - g) * f, l[b + 1] = m + (y - m) * f;
            }
          }
        },
        updateColor: function (e) {
          var t = e.renderData;
          if (t) for (var n = t.chunk.vb, i = t.floatStride, r = e.color, o = r.r / 255, a = r.g / 255, s = r.b / 255, l = r.a / 255, u = 5; u < n.length; u += i) n[u] = o, n[u + 1] = a, n[u + 2] = s, n[u + 3] = l;
        }
      }), t._RF.pop();
    }
  };
});
