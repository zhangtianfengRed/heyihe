System.register("chunks:///_virtual/resources.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./env.ts", "./platform-const.ts", "./platform.ts", "./common.ts", "./user-data.ts"], function (e) {
  var t, n, i, a, s, l, c, u, p, d, h, f, g, v, m, y, b, _, w, S;

  return {
    setters: [function (e) {
      t = e.inheritsLoose, n = e.wrapNativeSuper, i = e.asyncToGenerator;
    }, function (e) {
      a = e.cclegacy, s = e.instantiate, l = e.Node, c = e.resources, u = e.assetManager, p = e.Prefab, d = e.AnimationClip, h = e.SpriteFrame, f = e.dragonBones, g = e.TextAsset, v = e.AudioClip, m = e.JsonAsset;
    }, function (e) {
      y = e.env;
    }, function (e) {
      b = e.PlatformCode;
    }, function (e) {
      _ = e.platform;
    }, function (e) {
      w = e.sleep;
    }, function (e) {
      S = e.userData;
    }],
    execute: function () {
      a._RF.push({}, "541b9CkdXJLGph2L0dr1j1D", "resources", void 0);

      var k = e("PrefabLoadError", function (e) {
        function n(t, n, r, i) {
          var o;
          return (o = e.call(this, (t ? "Bundle" : "Prefab") + " 加载 " + r + " " + (n ? "超时" : "失败") + ": " + i) || this).isBundle = t, o.isTimeOut = n, o.target = r, o.detail = i, o;
        }

        return t(n, e), n;
      }(n(Error)));
      e("res", new (function () {
        function e() {}

        var t,
            n,
            a,
            O,
            L,
            I,
            P,
            C,
            T,
            A,
            D,
            E,
            N,
            x,
            j,
            R,
            U = e.prototype;
        return U.loadPrefab = (t = i(function (e, t, n, r) {
          var i, a, s, l, c;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                if (i = this, void 0 === r && (r = 9), s = !1, l = e, c = this.loadRes(e, p, t, function (e, t) {
                  l = t, s = e;
                }, r).catch(function (e) {
                  var t = i.stringifyError(e);
                  throw new k(s, !1, l, t);
                }), !(n > 0)) return [2, c];
                o.label = 1;

              case 1:
                return o.trys.push([1,, 3, 4]), [4, Promise.race([c, new Promise(function (t, r) {
                  a = setTimeout(function () {
                    return r(new k(s, !0, l, e + " (" + n + "s)"));
                  }, 1e3 * n);
                })])];

              case 2:
                return [2, o.sent()];

              case 3:
                return clearTimeout(a), [7];

              case 4:
                return [2];
            }
          });
        }), function (e, n, r, i) {
          return t.apply(this, arguments);
        }), U.loadNode = (n = i(function (e, t, n) {
          var i, a, s, l, c, u, p, d, h, f, g, v, m;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                if (l = (n = null != (i = n) ? i : {}).bundle, c = null != (a = n.timeOut) ? a : 15, u = null != (s = n.priority) ? s : 8, p = !n.isNoMRef, d = !0 === n.mustLoad, h = 0, !t || !t.isValid) return [2, null];
                o.label = 1;

              case 1:
                f = void 0, o.label = 2;

              case 2:
                return o.trys.push([2, 4,, 6]), [4, this.loadPrefab(e, l, c, u)];

              case 3:
                if (!(f = o.sent()) || !f.isValid) throw Error("Invalid node prefab: " + e);
                if (!t || !t.isValid) return [2, null];
                return [3, 6];

              case 4:
                if (g = o.sent(), v = r._(g, Error) ? g.message : String(g), !d) return [2, (this.trackNodeLoadFailure(e, v), null)];
                return h++, [4, this.handleRequiredLoadFailure(h, "加载节点资源失败")];

              case 5:
                if (!o.sent()) return [2, null];
                return [3, 7];

              case 6:
                if (!t.isValid) return [2, null];

                try {
                  return [2, this.instantiatePrefab(f, p)];
                } catch (t) {
                  return m = r._(t, Error) ? t.message : String(t), [2, (this.trackNodeLoadFailure(e, m), null)];
                }

                o.label = 7;

              case 7:
                return [3, 1];

              case 8:
                return [2];
            }
          });
        }), function (e, t, r) {
          return n.apply(this, arguments);
        }), U.trackNodeLoadFailure = function (e, t) {
          _.trackEvent("error", {
            type: "openNodePrefab",
            url: e,
            message: t
          });
        }, U.instantiatePrefab = function (e, t) {
          void 0 === t && (t = !0), t && e.addRef();
          var n,
              r = null;

          try {
            return r = s(e), t && r.once(l.EventType.NODE_DESTROYED, function () {
              e.decRef(!0);
            }), r;
          } catch (i) {
            throw null != (n = r) && n.isValid && r.destroy(), t && e.decRef(!0), i;
          }
        }, U.handleRequiredLoadFailure = (a = i(function (e, t) {
          var n, r;
          return o._(this, function (i) {
            switch (i.label) {
              case 0:
                if (i.trys.push([0, 7,, 8]), 1 !== e) return [3, 2];
                return [4, _.showModal({
                  title: "提示",
                  content: t + ",请重试!",
                  confirmText: "重试",
                  showCancel: !1
                })];

              case 1:
                return n = i.sent(), [3, 6];

              case 2:
                return [4, _.showModal({
                  title: "提示",
                  content: t,
                  confirmText: "重启修复",
                  cancelText: "重试"
                })];

              case 3:
                if (r = !i.sent()) return [3, 5];
                return _.setStorage(S.clearCacheKey, !0), [4, w(.6)];

              case 4:
                i.sent(), _.refreshGame(), r = !1, i.label = 5;

              case 5:
                n = r, i.label = 6;

              case 6:
                return [2, n];

              case 7:
                return [2, (console.error("failed to show required load error feedback", i.sent()), !1)];

              case 8:
                return [2];
            }
          });
        }), function (e, t) {
          return a.apply(this, arguments);
        }), U.stringifyError = function (e) {
          return e ? ["string" == typeof (null == e ? void 0 : e.name) ? e.name : "", null == e ? void 0 : e.message, null == e ? void 0 : e.stack, null == e ? void 0 : e.errMsg, null == e ? void 0 : e.errmsg, null == e ? void 0 : e.errcode, null == e ? void 0 : e.errno, null == e ? void 0 : e.errorCode, "string" == typeof e ? e : ""].filter(Boolean).join("\n") : "";
        }, U.loadAnimaClip = (O = i(function (e) {
          return o._(this, function (t) {
            switch (t.label) {
              case 0:
                return [4, this.loadRes(e, d)];

              case 1:
                return [2, t.sent()];
            }
          });
        }), function (e) {
          return O.apply(this, arguments);
        }), U.loadLocalRes = function (e, t) {
          return new Promise(function (n, r) {
            c.load(e, t, function (e, t) {
              t ? n(t) : r("Local RES load failed, pls check out path!" + e);
            });
          });
        }, U.loadSpritFrame = (L = i(function (e) {
          return o._(this, function (t) {
            switch (t.label) {
              case 0:
                return [4, this.loadRes(e, h)];

              case 1:
                return [2, t.sent()];
            }
          });
        }), function (e) {
          return L.apply(this, arguments);
        }), U.loadRemote = (I = i(function (e, t) {
          return o._(this, function (t) {
            return e ? [2, (_.string() !== b.Wechat && /\.(jpg|jpeg|png|gif|webp)(\?.*)?$/i.test(e) || (e += "?aaa=aa.jpg"), new Promise(function (t, n) {
              u.loadRemote(y.network.resourceURL + e, function (e, r) {
                t(r), e ? n(e) : t(r);
              });
            }))] : [2];
          });
        }), function (e, t) {
          return I.apply(this, arguments);
        }), U.loadRes = (P = i(function (e, t, n, r, i) {
          var a, s, l;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                if (void 0 === i && (i = 1), !e) return [3, 5];
                if (a = c, s = n || "resources", !n && a.getInfoWithPath(e)) return [3, 3];
                if (s = n || "remote", null == r || r(!0, s), a = u.getBundle(s)) return [3, 2];
                return [4, new Promise(function (e, t) {
                  u.loadBundle(s, {
                    priority: i
                  }, function (n, r) {
                    n ? t(n) : e(r);
                  });
                })];

              case 1:
                a = o.sent(), o.label = 2;

              case 2:
                o.label = 3;

              case 3:
                return null == r || r(!1, e), [4, this.getResFromBundle(s, e, t)];

              case 4:
                return [2, o.sent() || new Promise(function (n, r) {
                  u.loadAny(e, {
                    __requestType__: "path",
                    type: t,
                    bundle: s,
                    priority: i
                  }, function (e, t) {
                    e ? r(e) : n(t);
                  });
                })];

              case 5:
                return [2];
            }
          });
        }), function (e, t, n, r, i) {
          return P.apply(this, arguments);
        }), U.getResFromBundle = (C = i(function (e, t, n) {
          var r;
          return o._(this, function (i) {
            return t && (r = this.pathToUUID(e, t, n)) ? [2, u.assets.get(r) || null] : [2, null];
          });
        }), function (e, t, n) {
          return C.apply(this, arguments);
        }), U.pathToUUID = function (e, t, n) {
          var r = u.bundles;
          return function e(i) {
            if (!r.has(i)) return null;
            var o = r.get(i).getInfoWithPath(t, n);
            return o ? o.redirect ? e(o.redirect) : o.uuid : null;
          }(e);
        }, U.loadDragonBoneAtlas = (T = i(function (e) {
          return o._(this, function (t) {
            return [2, this.loadRes(e, f.DragonBonesAtlasAsset)];
          });
        }), function (e) {
          return T.apply(this, arguments);
        }), U.loadDragonBone = (A = i(function (e) {
          return o._(this, function (t) {
            return [2, this.loadRes(e, f.DragonBonesAsset)];
          });
        }), function (e) {
          return A.apply(this, arguments);
        }), U.loadString = (D = i(function (e) {
          return o._(this, function (t) {
            switch (t.label) {
              case 0:
                return [4, this.loadRes(e, g)];

              case 1:
                return [2, t.sent().text];
            }
          });
        }), function (e) {
          return D.apply(this, arguments);
        }), U.loadAudioClip = (E = i(function (e) {
          return o._(this, function (t) {
            switch (t.label) {
              case 0:
                return [4, this.loadRes(e, v)];

              case 1:
                return [2, t.sent()];
            }
          });
        }), function (e) {
          return E.apply(this, arguments);
        }), U.loadJson = (N = i(function (e) {
          return o._(this, function (t) {
            switch (t.label) {
              case 0:
                return [4, this.loadRes(e, m)];

              case 1:
                return [2, t.sent()];
            }
          });
        }), function (e) {
          return N.apply(this, arguments);
        }), U.loadBundleJsons = (x = i(function (e, t) {
          var n;
          return o._(this, function (r) {
            switch (r.label) {
              case 0:
                if (!e) throw Error("Bundle name is required for loading JSON assets");
                if (!t.length) return [2, []];
                if (n = "resources" === e ? c : u.getBundle(e)) return [3, 2];
                return [4, new Promise(function (t, n) {
                  u.loadBundle(e, function (e, r) {
                    e ? n(e) : t(r);
                  });
                })];

              case 1:
                n = r.sent(), r.label = 2;

              case 2:
                return [2, new Promise(function (r, i) {
                  n.load(t, m, function (n, o) {
                    n ? i(n) : !o || o.length !== t.length || o.some(function (e) {
                      return !e;
                    }) ? i(Error("Incomplete JSON assets loaded from bundle " + e)) : r(o);
                  });
                })];
            }
          });
        }), function (e, t) {
          return x.apply(this, arguments);
        }), U.preloadRes = (j = i(function (e, t) {
          var n, r, i;
          return o._(this, function (i) {
            switch (i.label) {
              case 0:
                if (!e) return [3, 5];
                if (r = "resources", (n = c).getInfoWithPath(e)) return [3, 3];
                if (r = "remote", n = u.getBundle(r)) return [3, 2];
                return [4, new Promise(function (e, t) {
                  u.loadBundle(r, function (n, r) {
                    n ? t(n) : e(r);
                  });
                })];

              case 1:
                n = i.sent(), i.label = 2;

              case 2:
                i.label = 3;

              case 3:
                return [4, this.getResFromBundle(r, e, t)];

              case 4:
                return [2, i.sent() || new Promise(function (r, i) {
                  n.preload(e, t, function (e) {
                    e ? i(e) : r(null);
                  });
                })];

              case 5:
                return [2];
            }
          });
        }), function (e, t) {
          return j.apply(this, arguments);
        }), U.preloadBundleAssets = (R = i(function (e, t, n) {
          var r;
          return o._(this, function (i) {
            switch (i.label) {
              case 0:
                if (!e) throw Error("Bundle name is required for preloading");
                if (!t.length) return [3, 4];
                if (r = "resources" === e ? c : u.getBundle(e)) return [3, 2];
                return [4, new Promise(function (t, n) {
                  u.loadBundle(e, function (e, r) {
                    e ? n(e) : t(r);
                  });
                })];

              case 1:
                r = i.sent(), i.label = 2;

              case 2:
                return [4, new Promise(function (e, i) {
                  r.load(t, n, function (t) {
                    t ? i(t) : e();
                  });
                })];

              case 3:
                i.sent(), i.label = 4;

              case 4:
                return [2];
            }
          });
        }), function (e, t, n) {
          return R.apply(this, arguments);
        }), e;
      }())()), a._RF.pop();
    }
  };
});
