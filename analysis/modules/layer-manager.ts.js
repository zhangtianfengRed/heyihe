System.register("chunks:///_virtual/layer-manager.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./mini-layer.ts", "./base-layer.ts", "./events.ts", "./resources.ts", "./typed-event.ts", "./platform.ts", "./common.ts", "./toast.ts", "./user-data.ts"], function (e) {
  var t, n, i, a, l, c, u, p, d, h, f, g, v, m, y, b, _, w, S, k, O, L, I;

  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, a = e.assertThisInitialized, l = e.createClass, c = e.asyncToGenerator;
    }, function (e) {
      u = e.cclegacy, p = e._decorator, d = e.Node, h = e.director, f = e.Component, g = e.instantiate, v = e.Widget;
    }, function (e) {
      m = e.default;
    }, function (e) {
      y = e.default;
    }, function (e) {
      b = e.BEFORE_NODE_REMOVE;
    }, function (e) {
      _ = e.res;
    }, function (e) {
      w = e.TypedEvent;
    }, function (e) {
      S = e.platform;
    }, function (e) {
      k = e.disableAllTouch, O = e.sleep;
    }, function (e) {
      L = e.showToast;
    }, function (e) {
      I = e.userData;
    }],
    execute: function () {
      u._RF.push({}, "ae60bXn4L9NfYIrClk0m+W4", "layer-manager", void 0);

      var P,
          C,
          T,
          A,
          D,
          E = p.ccclass,
          N = p.property,
          x = p.menu,
          j = p.disallowMultiple,
          R = (e("LayerManager", (P = x("manager/layer-manager"), C = N(d), E(T = P(T = j((D = t((A = function (e) {
        function t() {
          for (var t, n = arguments.length, r = Array(n), o = 0; o < n; o++) r[o] = arguments[o];

          return t = e.call.apply(e, [this].concat(r)) || this, i(t, "container", D, a(t)), t.currentLayer = null, t.layers = void 0, t.isLoading = !1, t.loadFailCount = 0, t.layerPrefabs = new Map(), t.layerExtraPrefabs = new Map(), t;
        }

        n(t, e);
        var u,
            p,
            f,
            w,
            P,
            C,
            T = t.prototype;
        return T.onLoad = function () {
          this.layers = [];
        }, T.openPrefab = (u = c(function (e, t, n, r, i) {
          var a, s, l, c, u, p, h, f, _;

          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                if (a = this, void 0 === r && (r = !1), s = r ? m : y, !e.isValid) return [2, (console.warn("invalid prefab", e.nativeUrl), !1)];
                if (this.layers.length >= 2) return [2, (console.warn("too many layers"), !1)];
                if (!(c = (l = g(e)).getComponent(s))) return [2, (console.warn("failed to load component of prefab", e.nativeUrl), l.destroy(), !1)];
                this.layerPrefabs.set(l, e), null != i && i.length && this.layerExtraPrefabs.set(l, i), l.once(d.EventType.NODE_DESTROYED, function () {
                  return a.releaseLayerResources(l);
                }), n(), u = this.currentLayer, o.label = 1;

              case 1:
                return o.trys.push([1, 4,, 5]), c.init(t), (p = l.getComponent(v)) || (p = l.addComponent(v)), p.isAlignHorizontalCenter = p.isAlignVerticalCenter = !1, p.isAlignRight = p.isAlignLeft = p.isAlignTop = p.isAlignBottom = !0, p.left = p.right = p.top = p.bottom = 0, l.setParent(this.container), h = this.container.children.length, l.setSiblingIndex(h), l.active = !0, this.currentLayer = l, this.layers.push(l), l.once(b, function (e) {
                  a.releaseLayerResources(e);
                  var t = a.layers,
                      n = t.findIndex(function (t) {
                    return t == e;
                  });

                  if (-1 != n) {
                    t.splice(n, 1);
                    var r = t.length;

                    if (0 != r) {
                      var i = t[r - 1],
                          o = i.getComponent(s);
                      i.active || (i.active = !0, o.show()), R.emit({
                        comp: o
                      }), a.currentLayer = i;
                    } else R.emit({
                      comp: null
                    });
                  }
                }), c.show(), [4, c.playShowAnim()];

              case 2:
                return o.sent(), [4, this.destroyPreviousLayer(c)];

              case 3:
                return [2, (o.sent() || R.emit({
                  comp: c
                }), !0)];

              case 4:
                throw f = o.sent(), -1 !== (_ = this.layers.indexOf(l)) && this.layers.splice(_, 1), this.currentLayer === l && (this.currentLayer = u), this.releaseLayerResources(l), l.isValid && l.destroy(), f;

              case 5:
                return [2];
            }
          });
        }), function (e, t, n, r, i) {
          return u.apply(this, arguments);
        }), T.open = (p = c(function (e, t, n) {
          var r, i, a, s, l, c, u;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                if (this.isLoading) return [2, !1];
                this.isLoading = !0, o.label = 1;

              case 1:
                o.trys.push([1,, 11, 12]), r = (null == n ? void 0 : n.timeOut) || 15, i = null == n ? void 0 : n.bundle, a = null == n ? void 0 : n.mustOpen, s = null == n ? void 0 : n.prefabs, l = 0, o.label = 2;

              case 2:
                return o.trys.push([2, 4,, 7]), [4, this.tryOpenLayer(e, t, r, i, s)];

              case 3:
                if ((c = o.sent()) || !a) return [2, c];
                return [3, 7];

              case 4:
                if (u = o.sent(), this.reportOpenError(e, u), a) return [3, 6];
                return [4, this.showNormalLoadFailure()];

              case 5:
                return [2, (o.sent(), !1)];

              case 6:
                return [3, 7];

              case 7:
                return l++, [4, _.handleRequiredLoadFailure(l, "加载界面资源失败")];

              case 8:
                if (!o.sent()) return [2, !1];
                o.label = 9;

              case 9:
                return [3, 2];

              case 10:
                return [3, 12];

              case 11:
                return this.isLoading = !1, [7];

              case 12:
                return [2];
            }
          });
        }), function (e, t, n) {
          return p.apply(this, arguments);
        }), T.tryOpenLayer = (f = c(function (e, t, n, r, i) {
          var a, s, l, c, u, p, d, h;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                a = null, s = [], l = !1, c = !1, u = !1, d = (p = t).lvlPrefabs, o.label = 1;

              case 1:
                return o.trys.push([1,, 6, 7]), k(!0), this.scheduleOnce(this.showLoading, 1), [4, _.loadPrefab(e, r, n)];

              case 2:
                if (!(a = o.sent()) || !a.isValid) throw Error("Invalid layer prefab: " + e);
                if (a.addRef(), l = !0, !(null != i && i.length)) return [3, 4];
                return [4, this.loadExtraPrefabs(i, null, n)];

              case 3:
                (s = o.sent()).forEach(function (e) {
                  return e.addRef();
                }), c = !0, p.lvlPrefabs = s, o.label = 4;

              case 4:
                return [4, this.openPrefab(a, t, function () {
                  l = !1, c = !1;
                }, !1, s)];

              case 5:
                return [2, o.sent() ? (u = !0, this.loadFailCount = 0, !0) : (L("创建界面失败,请稍后重试"), S.trackEvent("error", {
                  type: "openLayerPrefab",
                  url: e,
                  message: "打开界面失败"
                }), !1)];

              case 6:
                return this.hideLoading(), !u && null != i && i.length && (p.lvlPrefabs = d), l && (null == (h = a) || h.decRef(!0)), c && s.forEach(function (e) {
                  return null == e ? void 0 : e.decRef(!0);
                }), [7];

              case 7:
                return [2];
            }
          });
        }), function (e, t, n, r, i) {
          return f.apply(this, arguments);
        }), T.loadExtraPrefabs = (w = c(function (e, t, n) {
          var r, i, a;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                return [4, Promise.all(e.map(function (e) {
                  return _.loadPrefab(e, t, n);
                }))];

              case 1:
                r = o.sent(), i = 0, o.label = 2;

              case 2:
                if (!(i < r.length)) return [3, 4];
                if (!(a = r[i]) || !a.isValid) throw Error("Invalid extra prefab: " + e[i]);
                o.label = 3;

              case 3:
                return i++, [3, 2];

              case 4:
                return [2, r];
            }
          });
        }), function (e, t, n) {
          return w.apply(this, arguments);
        }), T.reportOpenError = function (e, t) {
          var n = r._(t, Error) ? t.message : String(t);
          S.trackEvent("error", {
            type: "loadLayerPrefab",
            url: e,
            message: n
          }), console.error("failed to open layer", e, t);
        }, T.showNormalLoadFailure = (P = c(function () {
          return o._(this, function (e) {
            switch (e.label) {
              case 0:
                this.loadFailCount++, e.label = 1;

              case 1:
                if (e.trys.push([1, 6,, 7]), 1 === this.loadFailCount) return [2, void L("加载界面失败,请稍后重试")];
                return [4, S.showModal({
                  title: "提示",
                  content: "加载界面资源失败",
                  confirmText: "重启修复",
                  cancelText: "重试"
                })];

              case 2:
                if (!e.sent()) return [3, 4];
                return S.setStorage(I.clearCacheKey, !0), [4, O(.6)];

              case 3:
                return e.sent(), S.refreshGame(), [3, 5];

              case 4:
                this.loadFailCount = 1, e.label = 5;

              case 5:
                return [3, 7];

              case 6:
                return console.error("failed to show load error feedback", e.sent()), [3, 7];

              case 7:
                return [2];
            }
          });
        }), function () {
          return P.apply(this, arguments);
        }), T.showLoading = function () {
          S.showLoading("界面资源加载中");
        }, T.hideLoading = function () {
          k(!1), this.unschedule(this.showLoading), S.hideLoading();
        }, T.releaseLayerPrefab = function (e) {
          var t = this.layerPrefabs.get(e);
          t && (this.layerPrefabs.delete(e), null == t || t.decRef(!0));
        }, T.releaseLayerExtraPrefabs = function (e) {
          var t = this.layerExtraPrefabs.get(e);
          t && (this.layerExtraPrefabs.delete(e), t.forEach(function (e) {
            return null == e ? void 0 : e.decRef(!0);
          }));
        }, T.releaseLayerResources = function (e) {
          this.releaseLayerPrefab(e), this.releaseLayerExtraPrefabs(e);
        }, T.destroyPreviousLayer = (C = c(function (e) {
          var t, n, r, i;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                if (!(t = e || (this.currentLayer ? this.currentLayer.getComponent(y) : null)) || !t.node.isValid || (n = this.layers.indexOf(t.node)) <= 0) return [2, !1];
                if (!(r = this.layers[n - 1]).isValid) return [2, (this.releaseLayerResources(r), this.layers.splice(n - 1, 1), R.emit({
                  comp: t
                }), !0)];
                if (!(i = r.getComponent(y))) return [3, 2];
                return i.hide(), [4, i.playHideAnim()];

              case 1:
                return o.sent(), i.close(), [3, 3];

              case 2:
                this.releaseLayerResources(r), r.removeFromParent(), this.layers.splice(n - 1, 1), R.emit({
                  comp: t
                }), o.label = 3;

              case 3:
                return [2, (r.isValid && r.destroy(), !0)];
            }
          });
        }), function (e) {
          return C.apply(this, arguments);
        }), T.getCurrentLayer = function () {
          var e = this.currentLayer;
          if (null == e || !e.isValid || !e.activeInHierarchy || e.parent !== this[s("0x4")]) return null;
          var t = e.getComponent(y);
          return null != t && t.isValid && t.enabledInHierarchy ? t : null;
        }, l(t, null, [{
          key: "ins",
          get: function () {
            var e = h.getScene().getChildByName("Canvas");
            return e.getComponent(t) || e.getComponentInChildren(t);
          }
        }]), t;
      }(f)).prototype, "container", [C], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), T = A)) || T) || T) || T)), e("layerEvent", new w()));

      u._RF.pop();
    }
  };
});
