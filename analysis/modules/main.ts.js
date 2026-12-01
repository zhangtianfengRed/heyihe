System.register("chunks:///_virtual/main.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./layer-manager.ts", "./env.ts", "./user-data.ts", "./common.ts", "./platform.ts", "./resources.ts", "./loading.ts", "./events.ts", "./toolGmNode.ts", "./newOneLine.ts", "./player-info.ts"], function (e) {
  var t, n, r, i, a, s, l, c, u, p, d, h, f, g, v, m, y, b, _, w, S, k, O, L, I, P, C, T, A;

  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, r = e.initializerDefineProperty, i = e.assertThisInitialized, a = e.asyncToGenerator;
    }, function (e) {
      s = e.cclegacy, l = e._decorator, c = e.Label, u = e.Camera, p = e.SafeArea, d = e.view, h = e.ResolutionPolicy, f = e.Component, g = e.assetManager;
    }, function (e) {
      v = e.LayerManager;
    }, function (e) {
      m = e.env, y = e.EnvMode;
    }, function (e) {
      b = e.userData;
    }, function (e) {
      _ = e.disableAllTouch, w = e.sleep;
    }, function (e) {
      S = e.platform;
    }, function (e) {
      k = e.res;
    }, function (e) {
      O = e.loading;
    }, function (e) {
      L = e.platformEvent, I = e.panelEvent, P = e.operEvent;
    }, function (e) {
      C = e.toolGmNode;
    }, function (e) {
      T = e.newOneLine;
    }, function (e) {
      A = e.playerInfo;
    }],
    execute: function () {
      s._RF.push({}, "a2cf4UedAJJ7J5NBCjQNKla", "main", void 0);

      var D,
          E,
          N,
          x,
          j,
          R,
          U,
          M,
          F,
          B = l.ccclass,
          q = l.property;
      e("default", (D = q(c), E = q(c), N = q(u), x = q(p), B(((F = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, r(t, "idLabel", j, i(t)), r(t, "verLabel", R, i(t)), r(t, "mainCamera", U, i(t)), r(t, "safe", M, i(t)), t.isShowLoading = !1, t.curLoading = null, t.isLoad = !1, t.platformEventHandler = null, t.panelEventHandler = null, t.operEventHandler = null, t.toolNode = null, t;
        }

        n(t, e);
        var s,
            l,
            c,
            u,
            p,
            f = t.prototype;
        return f.onLoad = function () {
          var e = this;
          _(!1, !0), t.ins = this, this.enabled = !0, this.verLabel.string = m.version, this.updateId(), this.scheduleOnce(function () {
            e.resolution();
          }, 0);
        }, f.start = (s = a(function () {
          var e;
          return o._(this, function (t) {
            switch (t.label) {
              case 0:
                return t.trys.push([0, 2,, 3]), [4, this.clearCache()];

              case 1:
                return t.sent(), [3, 3];

              case 2:
                return e = t.sent(), S.trackEvent("error", {
                  type: "clearCache",
                  message: k.stringifyError(e)
                }), [3, 3];

              case 3:
                return v.ins.open("prefab/layer/loadLayer", {}, {
                  mustOpen: !0
                }), this.addGmNode(), this.addToolNode(), [2];
            }
          });
        }), function () {
          return s.apply(this, arguments);
        }), f.addGmNode = (l = a(function () {
          var e;
          return o._(this, function (t) {
            switch (t.label) {
              case 0:
                if (m.mode !== y.TEST) return [3, 3];
                return [4, w(1, this)];

              case 1:
                return t.sent(), [4, k.loadNode("/prefab/gmManager", this, {
                  bundle: "gm"
                })];

              case 2:
                (e = t.sent()) && e.isValid && (e.parent = this.node), t.label = 3;

              case 3:
                return [2];
            }
          });
        }), function () {
          return l.apply(this, arguments);
        }), f.addToolNode = (c = a(function () {
          var e, t, n, r, i;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                if (e = !(m.mode === y.TEST || m.noAds), b.getPropByKey("zhubo") >= 1 && (e = !1), e || this.toolNode) return [3, 2];
                return n = this, r = "toolNode", [4, k.loadNode("prefab/common/toolGmNode", this)];

              case 1:
                if (n[r] = o.sent(), !this.toolNode) return [2, (null == (t = this.toolNode) || t.destroy(), void (this.toolNode = null))];
                this.toolNode.parent = this.node, i = this.toolNode.getComponent(C), A.isGame ? i && i.init([0, 1, 3, 4, 5, 6, 7]) : i && i.init([1]), o.label = 2;

              case 2:
                return [2];
            }
          });
        }), function () {
          return c.apply(this, arguments);
        }), f.isHaveToolNode = function () {
          return !!this.toolNode;
        }, f.setToolGm = function (e, t) {
          if (this.toolNode) {
            this.toolNode.active = e;
            var n = this.toolNode.getComponent(C);
            n && n.showIds(t);
          }
        }, f.resolution = function () {
          var e = d.getVisibleSize();
          e.width / e.height <= 720 / 1560 ? d.setResolutionPolicy(h.FIXED_WIDTH) : d.setResolutionPolicy(h.FIXED_HEIGHT);
        }, f.clearCache = (u = a(function () {
          var e, t;
          return o._(this, function (n) {
            switch (n.label) {
              case 0:
                if (!(null != S && S.getStorage(b.clearCacheKey))) return [3, 5];
                n.label = 1;

              case 1:
                return n.trys.push([1, 3,, 4]), S.showLoading("资源检测中"), [4, S.clearCache()];

              case 2:
                return n.sent(), [3, 4];

              case 3:
                return t = n.sent(), S.trackEvent("error", {
                  type: "clearCache",
                  message: k.stringifyError(t)
                }), [3, 4];

              case 4:
                null == (e = g.cacheManager) || e.clearCache(), S.removeStorage(b.clearCacheKey), S.hideLoading(), console.log("删除缓存数据"), n.label = 5;

              case 5:
                return [2];
            }
          });
        }), function () {
          return u.apply(this, arguments);
        }), f.updateId = function () {
          this.idLabel.string = "ID:" + b.getUid();
        }, f.onDestroy = function () {
          t.ins = null;
        }, f.loadLoading = (p = a(function (e) {
          var t;
          return o._(this, function (n) {
            switch (n.label) {
              case 0:
                if (this.isLoad) return [3, 2];
                return this.isLoad = !0, [4, k.loadNode("prefab/loading", this)];

              case 1:
                (t = n.sent()) && this.isValid ? (t.parent = this.node, this.curLoading = t.getComponent(O), this.curLoading.setString(e), this.curLoading.node.active = this.isShowLoading) : this.isLoad = !1, n.label = 2;

              case 2:
                return [2];
            }
          });
        }), function (e) {
          return p.apply(this, arguments);
        }), f.showLoading = function (e) {
          if (this.isShowLoading = !0, this.curLoading) return this.curLoading.setString(e), void (this.curLoading.node.active = !0);
          this.loadLoading(e);
        }, f.hideLoading = function () {
          this.isShowLoading = !1, this.curLoading && (this.curLoading.node.active = !1);
        }, f.onEnable = function () {
          this.platformEventHandler || (this.platformEventHandler = L.on(this.onPlatformEvent.bind(this))), this.panelEventHandler || (this.panelEventHandler = I.on(this.onPanelEvent.bind(this))), this.operEventHandler || (this.operEventHandler = P.on(this.onOperEvent.bind(this)));
        }, f.onDisable = function () {
          var e, t, n;
          null == (e = this.platformEventHandler) || e.call(this), this.platformEventHandler = null, null == (t = this.panelEventHandler) || t.call(this), this.panelEventHandler = null, null == (n = this.operEventHandler) || n.call(this), this.operEventHandler = null;
        }, f.onPlatformEvent = function (e) {
          var t, n;
          e && (null == (t = v.ins) || null == (t = t.getCurrentLayer()) || t.onPlatformEvent(e), e.onShow || e.onHide && (null == (n = this.getComponent(T)) || n.trackUserOneLineTime()));
        }, f.onPanelEvent = function (e) {
          var t;
          e && (null == (t = v.ins) || null == (t = t.getCurrentLayer()) || t.onPanelEvent(e));
        }, f.onOperEvent = function (e) {
          var t;
          e && (null == (t = v.ins) || null == (t = t.getCurrentLayer()) || t.onOperEvent(e));
        }, f.startUpdateTime = function () {
          var e;
          null == (e = this.getComponent(T)) || e.startUpdateTime();
        }, t;
      }(f)).ins = null, j = t(F.prototype, "idLabel", [D], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), R = t(F.prototype, "verLabel", [E], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), U = t(F.prototype, "mainCamera", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), M = t(F.prototype, "safe", [x], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), F)) || F)), s._RF.pop();
    }
  };
});
