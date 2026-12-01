System.register("chunks:///_virtual/user-data.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./common.ts", "./env.ts", "./events.ts", "./platform.ts", "./platform-const.ts", "./wechat-ad.ts", "./time.ts"], function (e) {
  var t, n, r, i, o, a, s, l, c, u, p, d;
  return {
    setters: [function (e) {
      t = e.extends, n = e.createClass;
    }, function (e) {
      r = e.cclegacy;
    }, function (e) {
      i = e.mergeDeep;
    }, function (e) {
      o = e.env;
    }, function (e) {
      a = e.platformEvent, s = e.userEvent;
    }, function (e) {
      l = e.platform;
    }, function (e) {
      c = e.PlatformCode;
    }, function (e) {
      u = e.VideoUnit, p = e.VideoUnitType;
    }, function (e) {
      d = e.time;
    }],
    execute: function () {
      r._RF.push({}, "3c16ct8qWpPS6LbsWFiABlf", "user-data", void 0);

      var h = {
        effectSound: !0,
        bgmSound: !0,
        vibrate: !0
      },
          f = e("UserData", function () {
        function e() {
          this.basic = {
            uid: 0,
            userId: "123",
            openId: "test2",
            isNew: !1,
            envConf: {},
            subscribeCnt: {}
          }, this.TotalLevel = 1, this.setting = {
            effectSound: !0,
            bgmSound: !0,
            vibrate: !0
          }, this.localData = null, this.network = void 0, this.launchOption = {
            scene: 0,
            query: {}
          }, this.flushTimeoutKeys = {}, this.enterAt = Date.now(), this.loginAt = null, this.clearCacheKey = "clearCache";
        }

        var r = e.prototype;
        return r.onLogin = function (e) {
          this.loadSetting(), this.getLocalData(), d.sync(e), this.sync(e), this.loginAt = Date.now();
          var t,
              n,
              r = this.basic;

          if (r.recordFlag = null != (t = r.recordFlag) ? t : {}, r.recordFlag.guide = null != (n = r.recordFlag.guide) ? n : 0, null == this.getLocalDataByKey("register_date")) {
            var i = new Date();
            this.setLocalData({
              register_date: i.getTime()
            }, 0), l.uploadAdEvent("active_register", {}), l.trackUserSetOnce({
              register_date: i,
              register_ver: o.version,
              register_platform: l.string(),
              register_channel: this.getLaunchParam("channel", ""),
              register_scene: this.getLaunchParam("scene", 0) + "",
              game: o.game
            }), l.trackEvent("register", {
              ver: o.version,
              channel: this.getLaunchParam("channel", ""),
              scene: this.getLaunchParam("scene", 0) + "",
              platform: l.string()
            });
          }

          l.trackUserSet({
            uid: r.uid,
            userName: r.name || "",
            device_model: l.getSystemData().model,
            ver: o.version,
            openID: r.openId || "",
            platform: l.string(),
            tailNum: r.tailNum || 0
          }), l.preloadVideo(u[p.MEDIUM]), a.on(this.onPlatformEvent.bind(this)), console.log("onLogin...game:", o.game);
        }, r.loadSetting = function () {
          var e = this,
              t = Object.keys(this.setting);
          this.setting = l.getStorage("setting") || h, t.forEach(function (t) {
            null == e.setting[t] && (e.setting[t] = h[t]);
          });
        }, r.setSetting = function (e, n) {
          void 0 === n && (n = !0), this.setting = t({}, this.setting, e), s.emit({
            userData: this,
            kind: "setting"
          }), n && (this.delayFlush(this.setting, "setting"), console.log("flush setting", this.setting));
        }, r.getSetting = function () {
          return this.setting;
        }, r.setLocalData = function (e, n) {
          void 0 === n && (n = 10);
          var r = this.getLocalData();
          this.localData = t({}, r, e), this.delayFlush(this.localData, "localData", n);
        }, r.getLocalData = function () {
          return null == this.localData && (this.localData = l.getStorage("localData") || {}), this.localData;
        }, r.getLocalDataByKey = function (e) {
          return null == this.localData ? null : this.localData[e];
        }, r.setLocalDataNull = function () {
          this.localData = null, this.delayFlush({}, "localData", 0);
        }, r.clearCache = function () {
          for (var e in this.flushTimeoutKeys) if (Object.prototype.hasOwnProperty.call(this.flushTimeoutKeys, e)) {
            var n = this.flushTimeoutKeys[e];
            n && clearTimeout(n);
          }

          this.flushTimeoutKeys = {}, this.localData = null, this.setting = t({}, h);
        }, r.getChannel = function () {
          var e = this.getLaunchParam("channel", "");

          if (!e) {
            var t = this.getLaunchParam("wxgamecid", "");
            t && (e = t);
          }

          return e || (e = "normal"), e;
        }, r.sync = function (e) {
          this.basic = i(this.basic, e), s.emit({
            userData: this,
            kind: "local"
          });
        }, r.setUserId = function (e) {
          this.basic.userId = e;
        }, r.getUserId = function () {
          return this.basic.userId;
        }, r.getUid = function () {
          return this.basic.uid;
        }, r.setOpenId = function (e) {
          this.basic.openId = e;
        }, r.getOpenId = function () {
          return this.basic.openId;
        }, r.setName = function (e) {
          this.basic.name = e;
        }, r.getName = function () {
          return this.basic.name;
        }, r.setHeadImg = function (e) {
          this.basic.headImg = e;
        }, r.getHeadImg = function () {
          return this.basic.headImg;
        }, r.setIsAuth = function (e) {
          this.basic.isAuth = e;
        }, r.getIsAuth = function () {
          return this.basic.isAuth;
        }, r.getRegion = function () {
          var e;
          return null == (e = this.basic) ? void 0 : e.region;
        }, r.setRegion = function (e) {
          this.basic.region = e;
        }, r.setProp = function (e) {
          this.basic.prop = e;
        }, r.getProp = function () {
          return this.basic.prop;
        }, r.getPropByKey = function (e) {
          return this.basic.prop && this.basic.prop[e] ? this.basic.prop[e] : 0;
        }, r.setPropByKey = function (e, t) {
          this.basic.prop && (this.basic.prop[e] = t);
        }, r.syncLaunchOption = function (e) {
          if (console.log("<<<< syncLaunchOption:", e), l.string() != c.Bytedance || e.scene && ("021001" === e.scene || "101001" === e.scene || "021036" === e.scene) && l.trackEvent("follow_cbl", {
            success: !0
          }), this.launchOption.query = {}, this.launchOption = t({}, this.launchOption, e), null == this.getLocalDataByKey("register_date")) {
            var n = this.getLaunchParam("ad_type", "");

            if ("" !== n) {
              this.setLocalData({
                ad_type: n
              });
              var r = this.getLaunchParam("addict_type", "");
              "" !== r && this.setLocalData({
                addict_type: r
              });
              var i = this.getLaunchParam("clickid", "");
              "" !== i && this.setLocalData({
                clickid: i
              });
            }
          }
        }, r.getLaunchParam = function (e, t) {
          if (null == this.launchOption) return t;
          var n = this.launchOption[e];
          return null != n ? n : null != this.launchOption.query && null != this.launchOption.query[e] ? n = this.launchOption.query[e] : t;
        }, r.delayFlush = function (e, t, n) {
          var r = this;
          void 0 === n && (n = 0);
          var i = this.flushTimeoutKeys[t];
          i ? 0 === n && (clearTimeout(i), this.flushTimeoutKeys[t] = null, l.setStorage(t, e)) : 0 !== n ? this.flushTimeoutKeys[t] = setTimeout(function () {
            r.flushTimeoutKeys[t] = null, l.setStorage(t, e);
          }, 1e3 * n) : l.setStorage(t, e);
        }, r.incVideoCnt = function () {
          var e = this.getVideoCnt();
          return e += 1, this.setLocalData({
            video_cnt: e
          }, 0), e;
        }, r.getVideoCnt = function () {
          var e = this.getLocalData().video_cnt;
          return null == e && (e = 0), e;
        }, r.onPlatformEvent = function (e) {
          null != e && (e.onShow || e.onHide);
        }, r.isBannerAdUser = function () {
          return "banner" === this.getLocalDataByKey("ad_type");
        }, n(e, [{
          key: "currentLevel",
          get: function () {
            var e;
            return null != (e = this.basic.currentLevel) ? e : 1;
          },
          set: function (e) {
            this.basic.currentLevel = e;
          }
        }, {
          key: "energy",
          get: function () {
            var e;
            return null != (e = this.basic.energy) ? e : 0;
          },
          set: function (e) {
            this.basic.energy = e;
          }
        }, {
          key: "energyUpdateAt",
          get: function () {
            var e;
            return null != (e = this.basic.energyUpdateAt) ? e : 0;
          },
          set: function (e) {
            this.basic.energyUpdateAt = e;
          }
        }]), e;
      }());
      e("userData", new f()), r._RF.pop();
    }
  };
});
