System.register("chunks:///_virtual/env.ts", ["cc", "./env"], function (e) {
  var t, n, r, i;
  return {
    setters: [function (e) {
      t = e.cclegacy, n = e.sys;
    }, function (e) {
      r = e.DEV, i = e.JSB;
    }],
    execute: function () {
      t._RF.push({}, "cd043R6Cw1C7Jlc2gDSR4JV", "env", void 0), e("isDebug", r), e("isWX", n.platform === n.Platform.WECHAT_GAME), e("isBytedance", n.platform === n.Platform.BYTEDANCE_MINI_GAME);
      var o,
          a = e("isAPP", i),
          s = (e("isiOSApp", n.os === n.OS.IOS && a), e("isAndroidApp", n.os === n.OS.ANDROID && a), e("EnvMode", ((o = {}).TEST = "Test", o.PROD = "Prod", o)));
      e("env", {
        version: "1.0.0",
        mode: s.PROD,
        network: {
          server: "https://jigsaw.kampfiregames.cn",
          retryT: 2,
          defaultRetryCnt: 3,
          resourceURL: ""
        },
        game: "wx_hyh",
        name: "合一合",
        logo: 1,
        noAds: !1,
        wechat: !0
      }), t._RF.pop();
    }
  };
});
