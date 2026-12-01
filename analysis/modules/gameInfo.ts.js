System.register("chunks:///_virtual/gameInfo.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./platform.ts", "./user-data.ts"], function (e) {
  var t, n, i, r;
  return {
    setters: [function (e) {
      t = e.extends;
    }, function (e) {
      n = e.cclegacy;
    }, function (e) {
      i = e.platform;
    }, function (e) {
      r = e.userData;
    }],
    execute: function () {
      n._RF.push({}, "4fd1bw5xhpLeISufrBAlZNw", "gameInfo", void 0), e("gameInfo", new (function () {
        function e() {
          this.gameData = null, this.gameDataKey = "game", this.isEnd = !1, this.addTimeCount = 0, this.seedIndex = -1, this.connectComboWindow = 10;
        }

        var n = e.prototype;
        return n.saveData = function () {
          var e = this.getData();
          null !== e && r.delayFlush(e, this.gameDataKey, 0);
        }, n.clearCache = function () {
          this.gameData = null;
        }, n.setData = function (e, n) {
          void 0 === n && (n = 10);
          var i = this.getData();
          this.gameData = t({}, i, e), r.delayFlush(this.gameData, this.gameDataKey, n);
        }, n.getData = function () {
          return null == this.gameData && (this.gameData = i.getStorage(this.gameDataKey) || {}), this.gameData;
        }, n.getTipNum = function () {
          var e = this.getData().tipNum;
          return null == e ? 0 : e;
        }, n.setTipNum = function (e) {
          var t = {};
          t.tipNum = e, this.setData(t, 0);
        }, e;
      }())()), n._RF.pop();
    }
  };
});
