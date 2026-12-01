System.register("chunks:///_virtual/platform-const.ts", ["cc", "./env.ts"], function (e) {
  var t, n;
  return {
    setters: [function (e) {
      t = e.cclegacy;
    }, function (e) {
      n = e.env;
    }],
    execute: function () {
      var r, i, o, a, s;
      t._RF.push({}, "102bfHsrg9CqobW7Jt+uH7I", "platform-const", void 0), e("PlatformCode", {
        QQ: "qq",
        Wechat: "wechat",
        Bytedance: "DY",
        Web: "H5",
        Vivo: "vivo"
      }), e("STDSeqType", ((r = {})[r.VIDEO = 0] = "VIDEO", r[r.SHARE = 1] = "SHARE", r)), e("VideoFailCode", ((i = {})[i.NO_AD = 0] = "NO_AD", i[i.IS_AUDIT = 1] = "IS_AUDIT", i[i.LOW_SDK_VERSION = 2] = "LOW_SDK_VERSION", i[i.CANCELED = 3] = "CANCELED", i)), e("SDKConfig", {
        env: "Prod",
        gameId: "hQuiz",
        gameVersion: n.version,
        useApm: !1,
        useWall: !0,
        key: "aVXInz98OiXvsfRd",
        useCross: !1,
        getUserInfoBtn: {
          type: "image",
          image: "http://wxmini-resource.hortorgames.com/background-image/btn_enter.png",
          style: {
            width: 200,
            height: 70,
            top: 200,
            left: 80
          }
        },
        shareData: {
          title: "天青色等烟雨，我在拼图里等你！",
          query: "type=default",
          imageUrl: "https://ares.kampfiregames.cn/jigsaw/share/hyh_share.png"
        },
        shareSuccessDiff: 2e3,
        exitOnAppProfileClick: !1,
        reportSubscribeMessage: !0,
        stdAutoUpload: !0,
        tgaAutoUpload: !1,
        videoCoolTime: 6e4
      }), e("DefaultSystemInfo", {
        SDKVersion: "1.0.0",
        benchmarkLevel: 1,
        brand: "devtools",
        pixelRatio: 2,
        fontSizeSetting: 16,
        language: "zh_CN",
        model: "iPhone",
        platform: "devtools",
        screenHeight: 568,
        screenWidth: 325,
        statusBarHeight: 20,
        system: "iOS 10.0.1",
        version: "6.6.3",
        windowHeight: 667,
        windowWidth: 375
      }), e("DefaultSDKSwitch", {
        isAudit: !0,
        closeAD: !1
      }), e("LogTag", "[Platform]"), e("SHARE_FAIL_MAX_CNT", 3), e("VIDEO_RECORD_LIMIT", 28e4), e("VibrateType", ((o = {})[o.SHORT = 0] = "SHORT", o[o.LONG = 1] = "LONG", o)), e("ShareResult", ((a = {})[a.SUCCESS = 0] = "SUCCESS", a[a.FAILED = 1] = "FAILED", a[a.ERROR = 2] = "ERROR", a)), e("TgaConfig", {
        appId: "c9f393dc1640451d8e835c695cfb2e85",
        serverUrl: "https://receiver-ta.kampfiregames.cn",
        autoTrack: {
          appShow: !0,
          appHide: !0
        }
      }), e("GameAddictType", ((s = {}).Start_Lvl = "start_lvl", s.Video_1 = "video_1", s.Video_2 = "video_2", s.Video_3 = "video_3", s)), t._RF.pop();
    }
  };
});
