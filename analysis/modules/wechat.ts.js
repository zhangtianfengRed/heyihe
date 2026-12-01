System.register("chunks:///_virtual/wechat.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./common.ts", "./const.ts", "./env.ts", "./events.ts", "./user-data.ts", "./platform-const.ts", "./wechat-ad.ts", "./toast.ts", "./http.ts", "./time.ts"], function (e) {
  var t, n, r, i, a, l, c, u, p, d, h, f, g, v, m, y, b, _, w, S, k, O, L, I, P, C, T, A, D;

  return {
    setters: [function (e) {
      t = e.extends, n = e.asyncToGenerator;
    }, function (e) {
      r = e.cclegacy, i = e.view, a = e.Rect, l = e.Size;
    }, function (e) {
      c = e.compareVersion;
    }, function (e) {
      u = e.AdEvent;
    }, function (e) {
      p = e.env, d = e.EnvMode;
    }, function (e) {
      h = e.platformEvent, f = e.cheatEvent, g = e.adEvent;
    }, function (e) {
      v = e.userData;
    }, function (e) {
      m = e.PlatformCode, y = e.TgaConfig, b = e.LogTag, _ = e.DefaultSystemInfo, w = e.VibrateType, S = e.SDKConfig, k = e.DefaultSDKSwitch, O = e.STDSeqType, L = e.VideoFailCode;
    }, function (e) {
      I = e.getBannerUnit, P = e.getInterstitialAdUnit, C = e.VideoUnit;
    }, function (e) {
      T = e.showToast;
    }, function (e) {
      A = e.post;
    }, function (e) {
      D = e.isSameDay;
    }],
    execute: function () {
      r._RF.push({}, "4db94dyby9Cy67ffRCPHnjX", "wechat", void 0), e("WeChatPlatform", function () {
        function e() {
          this.systemInfoCache = void 0, this.isSharing = !1, this.sdkSwitch = k, this.videoCheckedMap = {}, this.videoCheckedLastT = {}, this.videoMap = {}, this.menuBounding = void 0, this.isLoading = !1, this.isLoggedIn = !1, this.onHideT = 0, this.cacheCanvas = void 0, this.noAd = !1, this.noVideo = !1, this.switchesInitd = !1, this.tgaInited = !1, this._share_time = void 0, this._share_callback = null, this.interstitialAd = null, this.interAdReady = !1, this.m_bInitBanner = null, this.m_bBannerShowed = !1, this.m_banner = null;
        }

        var r,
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
            H = e.prototype;
        return H.string = function () {
          return m.Wechat;
        }, H.initSDK = function () {
          this.initWechatListener(), this.initCommonSetting(), this.initTga();
        }, H.initTga = function () {
          var e = v.getLocalDataByKey("register_date") || 0,
              t = D(e / 1e3, new Date().getTime() / 1e3) ? "new" : "old";
          TDAnalytics.init(y), TDAnalytics.setSuperProperties({
            ver: p.version,
            platform: this.string(),
            game: p.game,
            appName: "wechat",
            status: t
          }), this.tgaInited = !0;
        }, H.isSwitchedInitd = function () {
          return this.switchesInitd;
        }, H.initWechatListener = function () {
          var e = this;
          wx.onShow(function (t) {
            var n = Date.now();
            console.log(b, "on show", n), h.emit({
              onShow: !0,
              isSharing: e.isSharing
            }), v.syncLaunchOption(t), e.isSharing || e.reenter(), e._share_callback && e._share_callback();
          }), wx.onHide(function () {
            e.onHideT = Date.now(), console.log(b, "on hide", e.onHideT), h.emit({
              onHide: !0
            });
          }), wx.onError(function (e) {
            p.mode !== d.PROD && wx.showModal({
              title: e.message || "异常报错",
              content: e.stack || e + "",
              showCancel: !1,
              confirmText: "好的"
            });
          });
          var t = this;
          wx.onShareAppMessage(function () {
            var e = S.shareData;
            return t.trackEvent("share", {
              type: "default",
              picture: "default_share",
              result: "win"
            }), e;
          }), wx.showShareMenu({
            withShareTicket: !0
          }), this.canUse("2.0.2") && wx.onMemoryWarning(function () {
            wx.triggerGC();
          });
          var n = wx.getUpdateManager();
          n.onCheckForUpdate(function (e) {
            console.log(b, "update checked, hasUpdate=" + e.hasUpdate);
          }), n.onUpdateFailed(function () {
            console.log(b, "update Failed");
          }), n.onUpdateReady(function () {
            wx.showModal({
              title: "更新提示",
              content: "新版本已经准备好，是否重启应用？",
              success: function (e) {
                e.confirm && n.applyUpdate();
              }
            });
          });
        }, H.initCommonSetting = function () {
          var e = this;
          v.syncLaunchOption(wx.getLaunchOptionsSync()), wx.getNetworkType().then(function (e) {
            v.network = e;
          }), f.on(function (t) {
            "noAd" == t ? (e.noAd = !e.noAd, T("分享视频直接成功" + e.noAd)) : "switchVideo" == t ? (e.noVideo = !e.noVideo, T("强制没有视频" + e.noVideo)) : "clearStorage" == t && e.clearStorage();
          });
        }, H.wechatLogin = (r = n(function () {
          return o._(this, function (e) {
            return [2, new Promise(function (e, t) {
              wx.login({
                success: function (n) {
                  n && n.code ? (console.log("微信登陆成功：", n.code), e(n.code)) : (console.warn("微信登陆失败：empty code"), t({
                    errMsg: "empty code",
                    errno: -1
                  }));
                },
                fail: function (e) {
                  var n = "";
                  null != e && null != e.errMsg && (n = e.errMsg), console.warn("微信登陆失败：", n), t(e);
                }
              });
            })];
          });
        }), function () {
          return r.apply(this, arguments);
        }), H.login = (E = n(function () {
          var e, t, n;
          return o._(this, function (r) {
            switch (r.label) {
              case 0:
                return [4, this.wechatLogin()];

              case 1:
                return t = r.sent(), [4, A("/game/entry/platform-login", {
                  parameters: {
                    scene: null != (e = v.launchOption.scene) ? e : 0,
                    code: t,
                    channel: v.getChannel()
                  },
                  silence: !0,
                  maxAutoRetryCnt: 3
                })];

              case 2:
                return [2, (null != (n = r.sent()) && null != n.data && null != n.data.uid && this.tgaInited && TDAnalytics.login(n.data.uid.toString()), this.isLoggedIn = !0, null != n && null != n.data ? n.data : null)];
            }
          });
        }), function () {
          return E.apply(this, arguments);
        }), H.reenter = function () {}, H.getStorage = function (e) {
          try {
            var t = wx.getStorageSync(e);
            return null == t || "" == t ? null : JSON.parse(t);
          } catch (e) {
            var n = "";
            null != e && null != e.message && (n = e.message), this.trackEvent("error", {
              type: "getStorage",
              message: n
            });
          }
        }, H.setStorage = function (e, t) {
          try {
            wx.setStorageSync(e, JSON.stringify(t)), t || this.trackEvent("error", {
              type: "setStorage",
              message: "value error:" + t,
              item: e
            });
          } catch (e) {
            var n = "";
            null != e && null != e.message && (n = e.message), this.trackEvent("error", {
              type: "setStorage",
              message: n
            });
          }
        }, H.clearStorage = function () {
          try {
            wx.clearStorageSync();
          } catch (t) {
            var e = "";
            null != t && null != t.message && (e = t.message), this.trackEvent("error", {
              type: "cleanStorage",
              message: e
            });
          }
        }, H.removeStorage = function (e) {
          try {
            wx.removeStorageSync(e);
          } catch (e) {
            var t = "";
            null != e && null != e.message && (t = e.message), this.trackEvent("error", {
              type: "removeStorage",
              message: t
            });
          }
        }, H.trackLogin = function () {
          throw Error("Method not implemented.");
        }, H.trackUserSet = function (e) {
          this.tgaInited && TDAnalytics.userSet({
            properties: e
          });
        }, H.trackUserSetOnce = function (e) {
          null != e && this.tgaInited && TDAnalytics.userSetOnce({
            properties: e
          });
        }, H.trackEvent = function (e, n) {
          if (this.tgaInited) {
            var r = t({
              runTime: v.enterAt ? (Date.now() - v.enterAt) / 1e3 : 0
            }, n);
            TDAnalytics.track({
              eventName: e,
              properties: r
            });
          }
        }, H.getSeq = function () {
          throw Error("Method not implemented.");
        }, H.consumeSeq = (N = n(function (e) {
          return o._(this, function (t) {
            switch (t.label) {
              case 0:
                if (console.log(b, "consume sequence", e), e.sequenceInfo.type != O.VIDEO) return [3, 2];
                return [4, this.doWatchAD(e)];

              case 1:
                return t.sent(), [3, 4];

              case 2:
                return [4, this.doShare(e)];

              case 3:
                t.sent(), t.label = 4;

              case 4:
                return [2];
            }
          });
        }), function (e) {
          return N.apply(this, arguments);
        }), H.doWatchAD = (x = n(function (e) {
          var t, n, r, i;
          return o._(this, function (o) {
            return this.noAd ? [2] : this.noVideo ? [2, Promise.reject(L.NO_AD)] : (g.emit(u.VIDEO), n = C[null != (t = e.videoDuration) ? t : 30], this.preloadVideo(n) && null != (r = this.videoMap[n])) ? (this.showLoading(), i = this, [2, new Promise(function (t, o) {
              r.onClose(function a(s) {
                null != r && r.offClose(a), null != s && s.isEnded ? (g.emit(u.VIDEO_END), i.trackEvent("video", {
                  step: "complete",
                  unit: n,
                  prop: e.item,
                  level_progress: e.pro,
                  time: e.time,
                  level: e.level
                }), v.incVideoCnt(), g.emit(u.VIDEO_SUC), t()) : (g.emit(u.VIDEO_END), o(L.CANCELED));
              }), r.show().then(function () {
                i.trackEvent("video", {
                  step: "display",
                  success: !0,
                  unit: n,
                  prop: e.item,
                  level_progress: e.pro,
                  time: e.time,
                  level: e.level
                });
              }).catch(function (t) {
                console.log("<<<< video err: ", t), i.trackEvent("video", {
                  step: "display",
                  success: !1,
                  unit: n,
                  prop: e.item,
                  level_progress: e.pro,
                  time: e.time,
                  level: e.level
                }), g.emit(u.VIDEO_END), r.destroy(), i.videoMap[n] = null, setTimeout(function () {
                  i.preloadVideo(n);
                }, S.videoCoolTime), o(L.NO_AD);
              }).then(function () {
                i.hideLoading();
              });
            })]) : [2, (g.emit(u.VIDEO_END), Promise.reject(L.NO_AD))];
          });
        }), function (e) {
          return x.apply(this, arguments);
        }), H.doShare = (j = n(function (e) {
          return o._(this, function (e) {
            throw Error("Method not implemented.");
          });
        }), function (e) {
          return j.apply(this, arguments);
        }), H._askReShare = (R = n(function () {
          return o._(this, function (e) {
            return [2, new Promise(function (e) {
              wx.showModal({
                title: "提示",
                content: "分享失败",
                showCancel: !0,
                cancelText: "取消",
                confirmText: "去分享",
                confirmColor: "#576B95",
                success: function (t) {
                  t.confirm ? e(!0) : t.cancel && e(!1);
                },
                fail: function () {
                  e(!1);
                }
              });
            })];
          });
        }), function () {
          return R.apply(this, arguments);
        }), H.canUse = function (e) {
          return c(this.getSystemData().SDKVersion, e) >= 0;
        }, H.getSystemData = function () {
          if (null == this.systemInfoCache) try {
            this.systemInfoCache = wx.getSystemInfoSync();
          } catch (e) {
            return _;
          }
          return this.systemInfoCache;
        }, H.getSwitches = function () {
          return this.sdkSwitch;
        }, H.vibrate = function (e) {
          v.getSetting().vibrate && (e == w.SHORT ? wx.vibrateShort({
            type: "medium"
          }) : e == w.LONG && wx.vibrateLong({
            success: function (e) {},
            fail: function (e) {}
          }));
        }, H.preloadVideo = function (e) {
          if (!this.canUse("2.0.4")) return !1;
          var t = this.videoCheckedMap[e];
          if (t) return t;
          var n = this.videoCheckedLastT[e],
              r = Date.now();

          if (!t && (null == n || r - n >= S.videoCoolTime)) {
            var i = this.videoMap[e];

            if (null == i) {
              var o = this;
              i = wx.createRewardedVideoAd({
                adUnitId: e,
                multiton: !0
              }), this.videoMap[e] = i, i.onLoad(function () {
                console.log("<<<< preload video success"), o.videoCheckedMap[e] = !0, o.videoCheckedLastT[e] = Date.now();
              }), i.onError(function (t) {
                console.log("<<<< preload video err: ", t), o.videoMap[e] = null, o.videoCheckedMap[e] = !1, o.videoCheckedLastT[e] = Date.now(), i.destroy();
              });
            }

            null != i && i.load();
          }

          return !1;
        }, H.showModal = function (e) {
          return new Promise(function (n) {
            wx.showModal(t({}, e, {
              success: function (e) {
                e.confirm ? n(!0) : e.cancel && n(!1);
              },
              fail: function (e) {
                n(!1);
              }
            }));
          });
        }, H.refreshGame = function () {
          wx.exitMiniProgram();
        }, H.showLoading = function (e) {
          this.canUse("1.1.0") && (this.isLoading = !0, wx.showLoading({
            title: e || "加载中",
            mask: !0
          }));
        }, H.hideLoading = function () {
          this.canUse("1.1.0") && this.isLoading && (wx.hideLoading(), this.isLoading = !1);
        }, H.getMenuBounding = function () {
          if (null == this.menuBounding) {
            if (this.canUse("2.1.0")) {
              var e = wx.getMenuButtonBoundingClientRect(),
                  t = this.getSystemData(),
                  n = i.getFrameSize(),
                  r = n.width / t.screenWidth,
                  o = n.height / t.screenHeight;
              this.menuBounding = new a(e.left * r, e.top * o, e.width * r, e.height * o);
            } else this.menuBounding = new a(650, 0, 100, 50);
          }

          return this.menuBounding;
        }, H.createShareImage = (U = n(function (e) {
          var t, n, r;
          return o._(this, function (i) {
            return null == this.cacheCanvas && (this.cacheCanvas = wx.createCanvas()), (t = this.cacheCanvas).width = 700, t.height = 800, (n = t.getContext("2d")).clearRect(0, 0, 700, 800), [2, ((r = wx.createImage()).src = e, new Promise(function (e) {
              r.onload = function () {
                n.clearRect(0, 0, 700, 800), n.drawImage(r, 0, 0, 700, 800), e(t.toTempFilePathSync({
                  x: 100,
                  y: 200,
                  width: 500,
                  height: 400,
                  destWidth: 500,
                  destHeight: 400
                }));
              }, r.onerror = function (t) {
                console.error(t), T("网络错误~", 1500), e(null);
              };
            }))];
          });
        }), function (e) {
          return U.apply(this, arguments);
        }), H.preloadInterstitialAD = function (e) {
          if (e = P(), v.isBannerAdUser()) {
            var t = this;
            if (t.canUse("2.6.0")) try {
              t.interstitialAd = wx.createInterstitialAd({
                adUnitId: e
              }), t.interAdReady = !1, t.interstitialAd.onLoad(function () {
                t.trackEvent("interstitial", {
                  step: "pull",
                  unit: e,
                  bool: !0
                }), t.interAdReady = !0;
              }), t.interstitialAd.onError(function (n) {
                t.trackEvent("interstitial", {
                  step: "pull",
                  unit: e,
                  bool: !1,
                  message: n.errMsg || ""
                }), t.interAdReady = !1, t.interstitialAd.destroy(), t.interstitialAd = null;
              }), t.interstitialAd.load(), t.interstitialAd.onClose(function (e) {
                t.interstitialAd = null;
              });
            } catch (e) {
              console.error(b, e), t.interAdReady = !1, t.interstitialAd.destroy(), t.interstitialAd = null;
            }
          }
        }, H.showInterstitialAD = (M = n(function (e) {
          var t;
          return o._(this, function (e) {
            return null != this.interstitialAd && this.interAdReady && (t = this, t.interstitialAd.show().then(function () {
              t.trackEvent("interstitial", {
                step: "display",
                bool: !1
              });
            }).catch(function (e) {
              t.trackEvent("interstitial", {
                step: "display",
                bool: !1
              });
            })), [2];
          });
        }), function (e) {
          return M.apply(this, arguments);
        }), H.canShowBanner = function () {
          return null != this.m_bInitBanner ? this.m_bInitBanner : v.isBannerAdUser() ? this.getBannerSize().height <= 0 ? (this.m_bInitBanner = !1, !1) : (this.m_bInitBanner = !0, !0) : (this.m_bInitBanner = !1, !1);
        }, H.getBannerSize = function () {
          var e = new l(0, 0),
              t = this.getSystemData().windowWidth,
              n = this.getSystemData().windowHeight;
          if (t < 300) return e;
          var r = t,
              o = .35 * r;
          return (n - o) / n < i.getDesignResolutionSize().height / i.getVisibleSize().height && (r = 300 / 105 * (o = n - i.getDesignResolutionSize().height / i.getVisibleSize().height * n)), r < 300 || (r >= 600 && (o = .35 * (r = 600)), e.width = Math.ceil(r), e.height = Math.ceil(o)), e;
        }, H.showBanner = function () {
          var e = this.getSystemData().windowWidth,
              t = this.getSystemData().windowHeight,
              n = this.getBannerSize(),
              r = t - n.height,
              i = (e - n.width) / 2,
              o = wx.createBannerAd({
            adUnitId: I(),
            adIntervals: 30,
            style: {
              left: i,
              top: r,
              width: n.width
            }
          }),
              a = this;
          o.show().then(function () {
            a.m_bBannerShowed = !0, a.trackEvent("banner", {
              step: "display",
              success: !0
            });
          }), a.m_banner = o, o.onError(function (e) {
            a.trackEvent("banner", {
              step: "display",
              success: !1
            });
          });
        }, H.hideBanner = function () {
          this.m_bBannerShowed && null != this.m_banner && (this.m_banner.hide(), this.m_bBannerShowed = !1);
        }, H.getSubscribeCnt = (F = n(function (e) {
          return o._(this, function (e) {
            return [2, 0];
          });
        }), function (e) {
          return F.apply(this, arguments);
        }), H.subscribe = (B = n(function (e) {
          return o._(this, function (e) {
            throw Error("Method not implemented.");
          });
        }), function (e) {
          return B.apply(this, arguments);
        }), H.startVideoRecord = function () {}, H.pauseVideoRecord = function () {}, H.resumeVideoRecord = function () {}, H.stopVideoRecord = function () {}, H.hasVideoRecord = function () {
          return !1;
        }, H.shareVideoRecord = function (e, t, n) {}, H.uploadAdEvent = function (e, t) {}, H.uploadAdEvent_Addict = function (e) {}, H.addShortcut = function () {}, H.PostMessage = function (e, t, n) {
          var r = this.GetOpenDataContext();
          null != r && r.postMessage({
            Even: e,
            Value1: t,
            Value2: n
          });
        }, H.SetUserCloudStorage = function (e, t, n) {
          wx.setUserCloudStorage({
            KVDataList: [{
              key: "level",
              value: e.toString() + "#" + n.toString() + "#" + t.toString()
            }],
            success: function (e) {},
            fail: function (e) {
              console.log("setUserCloudStorage....fail.....");
            }
          });
        }, H.GetOpenDataContext = function () {
          return null != wx.getOpenDataContext ? wx.getOpenDataContext() : null;
        }, H.share = (q = n(function (e, t, n) {
          var r;
          return o._(this, function (i) {
            return r = this, [2, new Promise(function (i) {
              g.emit(u.SHARE), wx[s("0x7")]({
                title: e,
                imageUrl: t,
                query: n
              }), r._share_time = new Date().getTime(), r._share_callback = function () {
                r._share_time > 0 && new Date().getTime() - r._share_time >= 1500 ? i(!0) : i(!1), r._share_callback = null, r._share_time = 0, g.emit(u.SHARE_END);
              };
            })];
          });
        }), function (e, t, n) {
          return q.apply(this, arguments);
        }), H.getUserProfile = function (e, t) {
          console.log("需要在上层直接特殊处理");
        }, H.getFriendProfile = function (e) {
          var t = this;
          wx.getSetting({
            success: function (n) {
              n.authSetting["scope.WxFriendInteraction"] ? e() : 0 == n.authSetting["scope.WxFriendInteraction"] ? t.showRefuseTip(e, function () {}, "申请使用您的微信好友信息，展示好友排名。", "scope.WxFriendInteraction") : wx.authorize({
                scope: "scope.WxFriendInteraction",
                success: function () {
                  e();
                },
                fail: function (t) {
                  e();
                }
              });
            }
          });
        }, H.showRefuseTip = (V = n(function (e, t, n, r) {
          return o._(this, function (i) {
            switch (i.label) {
              case 0:
                return [4, this.showModal({
                  title: "友情提示",
                  content: n,
                  confirmText: "允许",
                  cancelText: "拒绝"
                })];

              case 1:
                return i.sent() ? wx.openSetting({
                  success: function (t) {
                    console.log(t.authSetting), t.authSetting[r] && e();
                  },
                  fail: function (e) {
                    t();
                  }
                }) : t(), [2];
            }
          });
        }), function (e, t, n, r) {
          return V.apply(this, arguments);
        }), H.tdLogin = function (e) {
          this.tgaInited && TDAnalytics.login(e);
        }, H.clearCache = function () {
          return new Promise(n(function (e, t) {
            return o._(this, function (t) {
              return e(null), [2];
            });
          }));
        }, e;
      }()), r._RF.pop();
    }
  };
});
