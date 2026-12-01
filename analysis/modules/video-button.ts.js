System.register("chunks:///_virtual/video-button.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./wechat-ad.ts", "./platform.ts", "./env.ts", "./common.ts", "./platform-const.ts", "./toast.ts", "./user-data.ts", "./player-info.ts"], function (e) {
  var t, n, r, i, a, s, l, c, u, p, d, h, f, g, v, m, y, b, _, w, S, k, O, L, I;

  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, r = e.initializerDefineProperty, i = e.assertThisInitialized, a = e.asyncToGenerator;
    }, function (e) {
      s = e.cclegacy, l = e._decorator, c = e.Button, u = e.CCString, p = e.Enum, d = e.EventHandler, h = e.Node, f = e.Component;
    }, function (e) {
      g = e.VideoUnitType, v = e.ButtonType, m = e.VideoUnit;
    }, function (e) {
      y = e.platform;
    }, function (e) {
      b = e.env, _ = e.EnvMode;
    }, function (e) {
      w = e.tempDisableButton;
    }, function (e) {
      S = e.SDKConfig, k = e.VideoFailCode;
    }, function (e) {
      O = e.showToast;
    }, function (e) {
      L = e.userData;
    }, function (e) {
      I = e.playerInfo;
    }],
    execute: function () {
      s._RF.push({}, "e4829q2N/dOm7yCMugmtqda", "video-button", void 0);

      var P,
          C,
          T,
          A,
          D,
          E,
          N,
          x,
          j,
          R,
          U,
          M,
          F,
          B,
          q,
          V,
          H = l.ccclass,
          J = l.property,
          G = l.requireComponent,
          z = l.disallowMultiple,
          W = l.menu;
      e("default", (P = G(c), C = W("button/VideoButton"), T = J(u), A = J({
        type: p(g)
      }), D = J([d]), E = J(u), N = J(h), x = J(h), H(j = P(j = z(j = C((U = t((R = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, r(t, "videoSource", U, i(t)), r(t, "videoDuration", M, i(t)), r(t, "onWatchEndEvents", F, i(t)), r(t, "curItem", B, i(t)), r(t, "videoIcon", q, i(t)), r(t, "shareIcon", V, i(t)), t.beforeWatchCheckHandler = null, t.buttonType = v.video, t;
        }

        n(t, e);
        var s,
            l = t.prototype;
        return l.onLoad = function () {
          this.node.on("click", this.onClick, this), y.preloadVideo(m[this.videoDuration]);
        }, l.setButtonType = function (e) {
          this.buttonType = e, this.videoIcon && (this.videoIcon.active = this.buttonType == v.video), this.shareIcon && (this.shareIcon.active = this.buttonType == v.share);
        }, l.hideIcon = function () {
          this.videoIcon && (this.videoIcon.active = !1), this.shareIcon && (this.shareIcon.active = !1);
        }, l.setCurItem = function (e) {
          this.curItem = e;
        }, l.onClick = (s = a(function (e) {
          var t, n;
          return o._(this, function (r) {
            switch (r.label) {
              case 0:
                if (t = this, !((!e || e.interactable) && 0 != this.onWatchEndEvents.length && (null == this.beforeWatchCheckHandler || this.beforeWatchCheckHandler()))) return [3, 4];
                if (!(L.getPropByKey("zhubo") >= 1 || b.mode === _.TEST)) return [3, 1];
                return this.onWatchEndEvents.length > 0 && d.emitEvents(this.onWatchEndEvents, e), [3, 4];

              case 1:
                if (!(this.buttonType != v.share)) return [3, 2];
                return n = w(this.node, 1), y.doWatchAD({
                  videoSource: this.videoSource.toString(),
                  videoDuration: this.videoDuration,
                  sequenceInfo: null,
                  item: this.curItem,
                  videonum: L.getVideoCnt(),
                  time: I.curTime,
                  level: L.currentLevel,
                  pro: I.levelProgress
                }).then(function () {
                  n(), t.onWatchEndEvents.length > 0 && d.emitEvents(t.onWatchEndEvents, e);
                }).catch(function (e) {
                  n(), e == k.NO_AD && O("暂无视频可看");
                }), [3, 4];

              case 2:
                return [4, y.share(S.shareData.title, S.shareData.imageUrl, "type=game")];

              case 3:
                r.sent() ? this.onWatchEndEvents.length > 0 && d.emitEvents(this.onWatchEndEvents, e) : O("分享失败!"), r.label = 4;

              case 4:
                return [2];
            }
          });
        }), function (e) {
          return s.apply(this, arguments);
        }), l.setBeforeWatchCheckHandler = function (e) {
          this.beforeWatchCheckHandler = e;
        }, t;
      }(f)).prototype, "videoSource", [T], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return "";
        }
      }), M = t(R.prototype, "videoDuration", [A], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return g.MEDIUM;
        }
      }), F = t(R.prototype, "onWatchEndEvents", [D], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return [];
        }
      }), B = t(R.prototype, "curItem", [E], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return "";
        }
      }), q = t(R.prototype, "videoIcon", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), V = t(R.prototype, "shareIcon", [x], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), j = R)) || j) || j) || j) || j)), s._RF.pop();
    }
  };
});
