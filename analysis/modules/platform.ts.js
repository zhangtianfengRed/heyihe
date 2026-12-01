System.register("chunks:///_virtual/platform.ts", ["cc", "./wechat.ts"], function (e) {
  var t, n;
  return {
    setters: [function (e) {
      t = e.cclegacy;
    }, function (e) {
      n = e.WeChatPlatform;
    }],
    execute: function () {
      t._RF.push({}, "fb293zSQIpJbrbOmRVHJNZB", "platform", void 0), e("VideoCoolTime", 12e4);
      e("platform", new n()), t._RF.pop();
    }
  };
});
