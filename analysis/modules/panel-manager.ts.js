System.register("chunks:///_virtual/panel-manager.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./events.ts", "./base-panel.ts", "./resources.ts", "./common.ts", "./platform.ts", "./toast.ts", "./user-data.ts"], function (e) {
  var t, n, i, a, s, l, c, u, p, d, h, f, g, v, m, y, b, _, w, S, k;

  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, a = e.assertThisInitialized, s = e.createClass, l = e.asyncToGenerator;
    }, function (e) {
      c = e.cclegacy, u = e._decorator, p = e.Node, d = e.Widget, h = e.director, f = e.Component, g = e.instantiate;
    }, function (e) {
      v = e.panelEvent;
    }, function (e) {
      m = e.default;
    }, function (e) {
      y = e.res;
    }, function (e) {
      b = e.disableAllTouch, _ = e.sleep;
    }, function (e) {
      w = e.platform;
    }, function (e) {
      S = e.showToast;
    }, function (e) {
      k = e.userData;
    }],
    execute: function () {
      c._RF.push({}, "23c5a4++wFHVpiQgf7hNQFg", "panel-manager", void 0);

      var O,
          L,
          I,
          P,
          C,
          T,
          A,
          D = u.ccclass,
          E = u.property,
          N = e("PanelShowResult", ((O = {})[O.DONE = 0] = "DONE", O[O.FAILED = 1] = "FAILED", O[O.WAITING = 2] = "WAITING", O));
      e("PanelManager", (L = D("PanelManager"), I = E(p), P = E(p), L((T = t((C = function (e) {
        function t() {
          for (var t, n = arguments.length, r = Array(n), o = 0; o < n; o++) r[o] = arguments[o];

          return t = e.call.apply(e, [this].concat(r)) || this, i(t, "container", T, a(t)), i(t, "mask", A, a(t)), t.panelQueue = void 0, t.panelList = void 0, t.currentPanel = void 0, t.loadFailCount = 0, t.uniquePanelOpens = new Map(), t;
        }

        n(t, e);
        var c,
            u,
            p,
            f = t.prototype;
        return f.onLoad = function () {
          this.panelQueue = [], this.panelList = [], this.mask.active = !1;
        }, f.open = (c = l(function (e, t, n) {
          var r, i, a, s;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                n = null != (r = n) ? r : {}, i = 0, o.label = 1;

              case 1:
                return o.trys.push([1, 3,, 6]), [4, this.tryOpenPanel(e, t, n)];

              case 2:
                if ((a = o.sent()).panelResult !== N.FAILED || !this.isValid || (S("打开失败,请稍后重试"), w.trackEvent("error", {
                  type: "openPanelPrefab",
                  url: e,
                  message: "打开失败"
                }), !n.mustOpen)) return [2, a];
                return [3, 6];

              case 3:
                if (console.error("failed to open panel", e, s = o.sent()), this.reportOpenError(e, s), n.mustOpen) return [3, 5];
                return [4, this.showNormalLoadFailure()];

              case 4:
                return [2, (o.sent(), {
                  panelResult: N.FAILED
                })];

              case 5:
                return [3, 6];

              case 6:
                if (!this.isValid) return [2, {
                  panelResult: N.FAILED
                }];
                return i++, [4, y.handleRequiredLoadFailure(i, "加载资源失败")];

              case 7:
                if (!o.sent() || !this.isValid) return [2, {
                  panelResult: N.FAILED
                }];
                o.label = 8;

              case 8:
                return [3, 1];

              case 9:
                return [2];
            }
          });
        }), function (e, t, n) {
          return c.apply(this, arguments);
        }), f.reportOpenError = function (e, t) {
          var n = r._(t, Error) ? t.message : String(t);
          w.trackEvent("error", {
            type: "loadPanelPrefab",
            url: e,
            message: n
          }), console.error("failed to open layer", e, t);
        }, f.tryOpenPanel = (u = l(function (e, t, n) {
          var r, i, a, s, l, c, u;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                b(!0), r = null, i = null, a = !1, o.label = 1;

              case 1:
                if (o.trys.push([1, 3, 4, 5]), n.inQueue && this.panelList.length > 0) return [2, (this.panelQueue.push({
                  prefab: e,
                  data: t,
                  opt: n
                }), {
                  panelResult: N.WAITING
                })];
                return this.scheduleOnce(this.showLoading, 1), [4, y.loadPrefab(e, n.bundle, null != (s = n.timeOut) ? s : 15)];

              case 2:
                if (!(r = o.sent()) || !r.isValid) return [2, (console.warn("invalid prefab", e), {
                  panelResult: N.FAILED
                })];
                if (r.addRef(), a = !0, !this.isValid) return [2, {
                  panelResult: N.FAILED
                }];
                if (!(l = (i = g(r)).getComponent(m))) return [2, (console.warn("failed to load component of prefab", e), {
                  panelResult: N.FAILED
                })];
                return this.ensurePanelWidget(i), this.currentPanel = i, this.panelList.push({
                  prefab: e,
                  data: t,
                  opt: n,
                  node: i
                }), i.setParent(this.container), l.show(t), this.ensureMask(), n.hideMask && (this.mask.active = !1), v.emit({
                  comp: l
                }), c = this.waitForPanelClose(l, r), [2, (a = !1, this.loadFailCount = 0, c)];

              case 3:
                throw u = o.sent(), i && a && this.removeFailedPanel(i), u;

              case 4:
                return a && (i && i.isValid && i.destroy(), r.decRef(!0)), this.hideLoading(), [7];

              case 5:
                return [2];
            }
          });
        }), function (e, t, n) {
          return u.apply(this, arguments);
        }), f.showLoading = function () {
          w.showLoading("弹窗资源加载中");
        }, f.hideLoading = function () {
          b(!1), this.unschedule(this.showLoading), w.hideLoading();
        }, f.ensurePanelWidget = function (e) {
          if (!e.getComponent(d)) {
            var t = e.addComponent(d);
            t.verticalCenter = 0, t.horizontalCenter = 0, t.isAlignVerticalCenter = !0, t.isAlignHorizontalCenter = !0;
          }
        }, f.waitForPanelClose = function (e, t) {
          var n = this;
          return new Promise(function (r) {
            e.setFinishCallback(function (e, i) {
              n.currentPanel = null, e.parent = null;
              var o = n.panelList.findIndex(function (t) {
                return t.node === e;
              });
              -1 !== o && n.panelList.splice(o, 1), r({
                panelResult: N.DONE,
                values: i
              }), n.onNext(), n.scheduleOnce(function () {
                t.decRef(!0), n.ensureMask(), v.emit({
                  comp: null
                }), e.isValid && e.destroy();
              }, 0);
            });
          });
        }, f.removeFailedPanel = function (e) {
          var t,
              n,
              r = this.panelList.findIndex(function (t) {
            return t.node === e;
          });
          -1 !== r && (this.panelList.splice(r, 1), this.currentPanel === e && (this.currentPanel = null != (t = null == (n = this.panelList[this.panelList.length - 1]) ? void 0 : n.node) ? t : null), e.removeFromParent(), this.isValid && this.ensureMask());
        }, f.showNormalLoadFailure = (p = l(function () {
          return o._(this, function (e) {
            switch (e.label) {
              case 0:
                this.loadFailCount++, e.label = 1;

              case 1:
                if (e.trys.push([1, 6,, 7]), 1 === this.loadFailCount) return [2, void S("加载资源失败,请稍后重试")];
                return [4, w.showModal({
                  title: "提示",
                  content: "加载资源失败",
                  confirmText: "重启修复",
                  cancelText: "取消"
                })];

              case 2:
                if (!e.sent()) return [3, 4];
                return w.setStorage(k.clearCacheKey, !0), [4, _(.6)];

              case 3:
                return e.sent(), w.refreshGame(), [3, 5];

              case 4:
                this.loadFailCount = 1, e.label = 5;

              case 5:
                return [3, 7];

              case 6:
                return console.error("failed to show panel load error feedback", e.sent()), [3, 7];

              case 7:
                return [2];
            }
          });
        }), function () {
          return p.apply(this, arguments);
        }), f.getPanelByPath = function (e) {
          for (var t = this.panelList.length - 1; t >= 0; --t) if (this.panelList[t].prefab === e && null != this.panelList[t].node) {
            var n = this.panelList[t].node.getComponent(m);
            if (null != n) return n;
          }

          return null;
        }, f.close = function (e) {
          for (var t = this.panelList.length - 1; t >= 0; --t) if (this.panelList[t].prefab === e) {
            if (null != this.panelList[t].node) {
              var n = this.panelList[t].node.getComponent(m);
              null != n && n.hide();
            }

            break;
          }
        }, f.closeAllPanel = function () {
          this.panelQueue = [];

          for (var e = this.panelList.length - 1; e >= 0; --e) if (null != this.panelList[e].node) {
            var t = this.panelList[e].node.getComponent(m);
            null != t && t.hide();
          }
        }, f.onNext = function () {
          if (!(this.panelList.length > 0) && null == this.currentPanel && 0 != this.panelQueue.length) {
            var e = this.panelQueue.shift();
            this.open(e.prefab, e.data, e.opt);
          }
        }, f.ensureMask = function () {
          var e = this.panelList,
              t = e.length,
              n = this.container.children.length,
              r = this.mask;
          if (t <= 0) r.active = !1;else {
            var i = e[t - 1],
                o = i.node,
                a = i.opt;
            r.active = !0, a.hideMask && (r.active = !1), o.active = !0, r.setSiblingIndex(n), o.setSiblingIndex(n);
          }
        }, f.onMaskClick = function () {
          var e = this.panelList,
              t = e.length;

          if (!(t <= 0)) {
            var n = e[t - 1],
                r = n.opt,
                i = n.node;
            r.clickMaskToClose && i.getComponent(m).hide();
          }
        }, f.hideMask = function () {
          this.mask.active = !1;
        }, f.getPanelListLength = function () {
          return this.panelList ? this.panelList.length : 0;
        }, f.openOnce = function (e, t, n, r) {
          var i = this;
          if (!this.isValid || "string" != typeof e && (null == e || !e.isValid)) return Promise.resolve({
            panelResult: N.FAILED
          });
          var o = "string" == typeof e ? e : e.uuid;
          if (!o) return Promise.reject(Error("openOnce requires a component or a non-empty source ID"));
          var a = JSON.stringify([o, t]),
              s = this.uniquePanelOpens.get(a);
          if (s) return s;
          if (null != r && r.inQueue) return Promise.reject(Error("openOnce does not support inQueue"));

          var l = function () {
            i.uniquePanelOpens.get(a) === c && i.uniquePanelOpens.delete(a);
          },
              c = Promise.resolve().then(function () {
            return i.open(t, n, r);
          }).then(function (e) {
            return l(), e;
          }, function (e) {
            throw l(), e;
          });

          return this.uniquePanelOpens.set(a, c), c;
        }, s(t, null, [{
          key: "ins",
          get: function () {
            var e = h.getScene().getChildByName("Canvas");
            return e.getComponent(t) || e.getComponentInChildren(t);
          }
        }]), t;
      }(f)).prototype, "container", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), A = t(C.prototype, "mask", [P], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), C)) || C)), c._RF.pop();
    }
  };
});
