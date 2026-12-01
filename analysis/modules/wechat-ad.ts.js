System.register("chunks:///_virtual/wechat-ad.ts", ["cc"], function (e) {
  var t;
  return {
    setters: [function (e) {
      t = e.cclegacy;
    }],
    execute: function () {
      e({
        getBannerUnit: function () {
          return "adunit-31a7555886452bb4";
        },
        getInterstitialAdUnit: function () {
          return "adunit-b89bad03483fc0b3";
        },
        getTypeOfVideoAdUnit: function (e) {
          return a[e] || "default";
        }
      }), t._RF.push({}, "44160g/6whIvIln/lPSUuUN", "wechat-ad", void 0);
      var n,
          r,
          i = e("VideoUnitType", ((n = {})[n.SHORT = 15] = "SHORT", n[n.MEDIUM = 30] = "MEDIUM", n[n.LONG = 60] = "LONG", n)),
          o = e("VideoUnit", {
        15: "adunit-2688ca25f90bd2f4",
        30: "adunit-2688ca25f90bd2f4",
        60: "adunit-2688ca25f90bd2f4"
      }),
          a = {};
      a[o[i.SHORT]] = "15s", a[o[i.MEDIUM]] = "30s", a[o[i.LONG]] = "60s", e("ButtonType", ((r = {})[r.video = 1] = "video", r[r.share = 2] = "share", r)), t._RF.pop();
    }
  };
});
