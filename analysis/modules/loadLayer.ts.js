System.register("chunks:///_virtual/loadLayer.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./platform.ts", "./env.ts", "./layer-manager.ts", "./base-layer.ts", "./CCCExtension.ts", "./user-data.ts", "./common.ts", "./resources.ts", "./main.ts", "./player-info.ts"], function (e) {
  var t, n, i, a, s, l, c, u, p, d, h, f, g, v, m, y, b, _, w;

  return {
    setters: [function (e) {
      t = e.inheritsLoose, n = e.asyncToGenerator;
    }, function (e) {
      i = e.cclegacy, a = e._decorator, s = e.assetManager, l = e.director, c = e.Director, u = e.Prefab;
    }, function (e) {
      p = e.platform;
    }, function (e) {
      d = e.EnvMode, h = e.env;
    }, function (e) {
      f = e.LayerManager;
    }, function (e) {
      g = e.default;
    }, function (e) {
      v = e.default;
    }, function (e) {
      m = e.userData;
    }, function (e) {
      y = e.sleep;
    }, function (e) {
      b = e.res;
    }, function (e) {
      _ = e.default;
    }, function (e) {
      w = e.playerInfo;
    }],
    execute: function () {
      i._RF.push({}, "86d32ce+EtJLoc72TRP6kow", "loadLayer", void 0);

      var S,
          k = a.ccclass;
      a.property, e("loadLayer", k("loadLayer")(S = function (e) {
        function i() {
          return e.apply(this, arguments) || this;
        }

        t(i, e);
        var a,
            g,
            S,
            k,
            O,
            L = i.prototype;
        return L.onLoad = function () {
          v.init(), d.TEST !== h.mode && (console.log = function () {}), p.initSDK();
        }, L.start = function () {
          this.login();
        }, L.login = (a = n(function () {
          var e, t, n, i, a, s, l, c, u, d, h, g, v, y, b, w, S, k, O;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                return [4, Promise.all([(e = function (e) {
                  return e.then(function (e) {
                    return {
                      status: "fulfilled",
                      value: e
                    };
                  }, function (e) {
                    return {
                      status: "rejected",
                      reason: e
                    };
                  });
                })(this.loginWithRetry()), e(this.loadScriptBundleAfterFirstFrame()), e(this.preloadMainLayer()), e(this.loadJson())])];

              case 1:
                if (n = (t = o.sent())[0], i = t[1], a = t[2], s = t[3], "rejected" !== n.status) return [3, 3];
                return l = n.reason, this.reportLoadError("loginServer", r._(l, Error) ? l.message : String(l), l), [4, this.showFailureModal("登录服务器失败，请稍后重试")];

              case 2:
                return [2, void o.sent()];

              case 3:
                if (!(c = n.value)) return [3, 9];

                for (u = !1, d = 0, h = [{
                  type: "loadScriptBundle",
                  result: i
                }, {
                  type: "preloadMainLayer",
                  result: a
                }, {
                  type: "loadJson",
                  result: s
                }]; d < h.length; d++) v = (g = h[d]).type, "rejected" === (y = g.result).status && (b = y.reason, this.reportLoadError(v, r._(b, Error) ? b.message : String(b), b), u = !0);

                if (!u) return [3, 5];
                return [4, this.showFailureModal("加载登录资源失败，请稍后重试")];

              case 4:
              case 8:
                return o.sent(), [3, 9];

              case 5:
                return o.trys.push([5, 7,, 9]), console.log("loginData....:", c), m.onLogin(c), null == _ || null == (w = _.ins) || w.updateId(), null == _ || null == (S = _.ins) || S.addToolNode(), p.trackUserSet({
                  level_num: m.currentLevel - 1
                }), p.trackEvent("login", {
                  step: "end_load",
                  level_num: m.currentLevel - 1,
                  scene: m.getLaunchParam("scene", 0) + ""
                }), [4, f.ins.open("prefab/layer/mainLayer", {}, {
                  mustOpen: !0
                })];

              case 6:
                if (!o.sent()) throw Error("failed to open main layer");
                return [3, 9];

              case 7:
                return k = o.sent(), O = r._(k, Error) ? k.message : String(k), this.reportLoadError("openMainLayer", O, k), [4, this.showFailureModal("加载登录资源失败，请稍后重试")];

              case 9:
                return [2];
            }
          });
        }), function () {
          return a.apply(this, arguments);
        }), L.loadScriptBundleAfterFirstFrame = function () {
          return s.getBundle("Script_bundle") ? Promise.resolve() : new Promise(function (e, t) {
            l.once(c.EVENT_AFTER_DRAW, function () {
              if (s.getBundle("Script_bundle")) e();else try {
                s.loadBundle("Script_bundle", function (n, r) {
                  n || !r ? t(null != n ? n : Error("Script_bundle load returned no bundle")) : e();
                });
              } catch (e) {
                t(e);
              }
            });
          });
        }, L.preloadMainLayer = (g = n(function () {
          return o._(this, function (e) {
            switch (e.label) {
              case 0:
                return [4, b.preloadBundleAssets("remote", ["prefab/layer/mainLayer"], u)];

              case 1:
                return e.sent(), [2];
            }
          });
        }), function () {
          return g.apply(this, arguments);
        }), L.loadJson = (S = n(function () {
          return o._(this, function (e) {
            switch (e.label) {
              case 0:
                return [4, w.loadJson()];

              case 1:
                return e.sent(), [2];
            }
          });
        }), function () {
          return S.apply(this, arguments);
        }), L.loginWithRetry = (k = n(function () {
          var e, t, n, i;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                e = Error("platform login returned empty data"), t = 0, o.label = 1;

              case 1:
                if (!(t < 3)) return [3, 8];
                o.label = 2;

              case 2:
                return o.trys.push([2, 4,, 7]), [4, p.login()];

              case 3:
                if (!(n = o.sent())) throw Error("platform login returned empty data");
                return [2, n];

              case 4:
                if (e = o.sent(), !(t < 2)) return [3, 6];
                return [4, y(1)];

              case 5:
                o.sent(), o.label = 6;

              case 6:
                return [3, 7];

              case 7:
                return t++, [3, 1];

              case 8:
                return i = r._(e, Error) ? e.message : String(e), this.reportLoadError("loginServer", i, e), [4, this.showFailureModal("登录服务器失败，请稍后重试")];

              case 9:
                return [2, (o.sent(), null)];
            }
          });
        }), function () {
          return k.apply(this, arguments);
        }), L.reportLoadError = function (e, t, n) {
          console.error("failed to initialize load layer", n), p.trackEvent("error", {
            type: e,
            message: t
          });
        }, L.showFailureModal = (O = n(function (e) {
          var t;
          return o._(this, function (n) {
            switch (n.label) {
              case 0:
                return n.trys.push([0, 4,, 5]), [4, p.showModal({
                  title: "提示",
                  content: e,
                  confirmText: "确定",
                  showClose: !1
                })];

              case 1:
                if (!n.sent()) return [3, 3];
                return p.setStorage(m.clearCacheKey, !0), [4, y(.6)];

              case 2:
                n.sent(), p.refreshGame(), n.label = 3;

              case 3:
                return [3, 5];

              case 4:
                return t = n.sent(), this.reportLoadError("loadLayerFailureModal", r._(t, Error) ? t.message : String(t), t), [3, 5];

              case 5:
                return [2];
            }
          });
        }), function (e) {
          return O.apply(this, arguments);
        }), i;
      }(g)) || S), i._RF.pop();
    }
  };
});
