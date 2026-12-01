System.register("chunks:///_virtual/CCCExtension.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./LevelRender.ts"], function (e) {
  var t, n, r, i, o, a, s, l, c, u;
  return {
    setters: [function (e) {
      t = e.createForOfIteratorHelperLoose;
    }, function (e) {
      n = e.cclegacy, r = e.gfx, i = e.clamp, o = e.EditBox, a = e.View, s = e.approx, l = e.EPSILON, c = e.StencilManager;
    }, function (e) {
      u = e.LEVEL_RENDER_PARTICIPATION;
    }],
    execute: function () {
      e("updateOpacity", h), n._RF.push({}, "059a5fbWMRLSL6GAAgbqfqs", "CCCExtension", void 0);
      var p,
          d = ((p = d || {})[p.DISABLED = 0] = "DISABLED", p[p.ENTER_LEVEL = 2] = "ENTER_LEVEL", p[p.ENTER_LEVEL_INVERTED = 6] = "ENTER_LEVEL_INVERTED", p);

      function h(e, t) {
        for (var n, o, a, s = e.vertexFormat, l = e.chunk.vb, c = 0, u = 0; u < s.length; ++u) {
          if (n = s[u], (o = r.FormatInfos[n.format]).hasAlpha) {
            if (a = e.floatStride, o.size / o.count == 1) for (var p = ~~i(Math.round(255 * t), 0, 255), d = c; d < l.length; d += a) l[d] = (4294967040 & l[d] | p) >>> 0;else if (o.size / o.count == 4) for (var h = c + 3; h < l.length; h += a) l[h] = t;
          }

          c += o.size >> 2;
        }
      }

      e("default", function () {
        function e() {}

        return e.init = function () {
          this._initialized || (this._initialized = !0, this._extendRender3_x(), this._extendEditBoxTemp());
        }, e._extendRender3_x = function () {
          var e = n.internal.Batcher2D,
              r = e.prototype.walk,
              i = [],
              o = 0,
              a = [],
              p = new WeakMap(),
              f = [],
              g = function () {
            for (var e = 0; e < o; e++) {
              var t = i[e];
              t && (t.length = 0);
            }

            o = 0, a.length = 0;
          },
              v = function (e) {
            var t = e._uiProps.uiComp;
            if (!t || !t.enabledInHierarchy) return !1;
            var n = t.stencilStage;
            return n === d.ENTER_LEVEL || n === d.ENTER_LEVEL_INVERTED;
          },
              m = function (e) {
            var n = e.__levelRenderVersion || 0,
                r = p.get(e);
            return r && r.version === n && function (e, t) {
              var n = e.children;
              if (n.length !== t.length) return !1;

              for (var r = 0; r < n.length; r++) if (n[r] !== t[r]) return !1;

              return !0;
            }(e, r.rootChildren) || (r = function (e) {
              for (var n, r = {
                rootChildren: Array.from(e.children),
                entries: [],
                version: e.__levelRenderVersion || 0
              }, i = t(r.rootChildren); !(n = i()).done;) (function e(n, i, o) {
                var a = r.entries.length;
                r.entries.push({
                  node: n,
                  renderIndex: i,
                  parentIndex: o
                });

                for (var s, l = i + 1, c = t(n.children); !(s = c()).done;) l = e(s.value, l, a);

                return l;
              })(n.value, 0, -1);

              return r;
            }(e), p.set(e, r)), r;
          },
              y = function (e, t, n, r) {
            if (e.activeInHierarchy) {
              var i = e._uiProps,
                  o = i.uiComp,
                  a = void 0 === this._pOpacity ? 1 : this._pOpacity,
                  u = (n && e.parent ? e.parent._uiProps.opacity : a) * (o && o.color ? o.color.a / 255 : 1) * i.localOpacity;

              if (this._pOpacity = u, i.setOpacity(u), !s(u, 0, l)) {
                if (i.colorDirty && this._opacityDirty++, o && o.enabledInHierarchy && o.fillBuffers(this), this._opacityDirty && o && !o.useVertexOpacity && o.renderData && o.renderData.vertexCount > 0) {
                  h(o.renderData, u);
                  var p = o.renderData.getMeshBuffer();
                  p && p.setDirty();
                }

                null == r || r(), i.colorDirty && (this._opacityDirty--, i.colorDirty = !1);
              }

              this._pOpacity = a, o && o.enabledInHierarchy && (o.postUpdateAssembler(this), o.stencilStage !== d.ENTER_LEVEL && o.stencilStage !== d.ENTER_LEVEL_INVERTED || c.sharedManager.getMaskStackSize() > 0 && (this.autoMergeBatches(this._currComponent), this.resetRenderStates(), c.sharedManager.exitMask()));
            }
          };

          Object.defineProperty(e.prototype, "walk", {
            configurable: !0,
            writable: !0,
            value: function (e, t) {
              var n = this;

              if (void 0 === t && (t = 0), e.__enableLevelRender) {
                if (v(e)) r.call(this, e, t);else {
                  var s = e.children;
                  y.call(this, e, t, !1, function () {
                    if (0 !== s.length && !e._static) {
                      if (function (e) {
                        var t = m(e);
                        g(), f.length = t.entries.length;

                        for (var n = 0; n < t.entries.length; n++) {
                          var r = t.entries[n],
                              s = r.node,
                              l = i[r.renderIndex];

                          if (l || (l = i[r.renderIndex] = []), r.renderIndex >= o && (o = r.renderIndex + 1), s.activeInHierarchy) {
                            if (v(s)) return g(), !1;
                            var c = s._uiProps,
                                p = r.parentIndex >= 0 && 0 !== f[r.parentIndex];
                            p && (c.colorDirty = !0), f[n] = p || c.colorDirty ? 1 : 0, !1 === s[u] ? a.push(s) : l.push(s);
                          } else f[n] = 0;
                        }

                        return !0;
                      }(e)) {
                        for (var l = 0; l < o; l++) {
                          var c = i[l];
                          if (c) for (var p = 0; p < c.length; p++) y.call(n, c[p], t, !0);
                        }

                        for (var d = 0; d < a.length; d++) {
                          var h = a[d];
                          y.call(n, h, t, !0);
                        }

                        g();
                      } else for (var b = 0; b < s.length; b++) r.call(n, s[b], t);
                    }
                  });
                }
              } else r.call(this, e, t);
            }
          });
        }, e._extendEditBoxTemp = function () {
          var e = o.prototype,
              t = e.onDestroy;

          e.onDestroy = function () {
            this._impl && a.instance.targetOff(this._impl), t.call(this);
          };
        }, e;
      }())._initialized = !1, n._RF.pop();
    }
  };
});
