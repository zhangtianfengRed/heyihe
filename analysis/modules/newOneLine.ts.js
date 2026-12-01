System.register("chunks:///_virtual/newOneLine.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./player-info.ts", "./platform.ts", "./user-data.ts"], function (e) {
  var t, n, r, i, o, a, s;
  return {
    setters: [function (e) {
      t = e.inheritsLoose;
    }, function (e) {
      n = e.cclegacy, r = e._decorator, i = e.Component;
    }, function (e) {
      o = e.playerInfo;
    }, function (e) {
      a = e.platform;
    }, function (e) {
      s = e.userData;
    }],
    execute: function () {
      n._RF.push({}, "a9511qezN5LarJnZd+b7tIJ", "newOneLine", void 0);

      var l,
          c = r.ccclass;
      r.property, e("newOneLine", c("newOneLine")(l = function (e) {
        function n() {
          for (var t, n = arguments.length, r = Array(n), i = 0; i < n; i++) r[i] = arguments[i];

          return (t = e.call.apply(e, [this].concat(r)) || this).curTime = 0, t.isUpdateTime = !1, t;
        }

        t(n, e);
        var r = n.prototype;
        return r.start = function () {
          var e = o.getOnlineTime();
          e && e > 0 && (this.isUpdateTime = !0);
        }, r.startUpdateTime = function () {
          this.isUpdateTime = !0;
        }, r.trackUserOneLineTime = function () {
          var e = o.getOnlineTime();
          !e || e < 1 || a.trackUserSet({
            online_time: e
          });
        }, r.updateTime = function () {
          if (this.isUpdateTime) {
            var e = s.getLocalDataByKey("register_date");

            if (e) {
              if (new Date().getTime() - e > 864e5) return this.isUpdateTime && this.trackUserOneLineTime(), void (this.isUpdateTime = !1);
              var t = o.getOnlineTime();
              t++, o.setOnlineTime(t), 1 !== t && t % 60 != 0 || this.trackUserOneLineTime();
            }
          }
        }, r.update = function (e) {
          this.isUpdateTime && (this.curTime += e, this.curTime >= 1 && (this.curTime = 0, this.updateTime()));
        }, n;
      }(i)) || l), n._RF.pop();
    }
  };
});
