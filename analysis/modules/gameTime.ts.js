System.register("chunks:///_virtual/gameTime.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gameInfo.ts", "./game.ts", "./player-info.ts", "./user-data.ts"], function (e) {
  var t, n, i, r, o, a, s, l, u, c, h, p;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, r = e.assertThisInitialized;
    }, function (e) {
      o = e.cclegacy, a = e._decorator, s = e.Label, l = e.Component;
    }, function (e) {
      u = e.gameInfo;
    }, function (e) {
      c = e.game;
    }, function (e) {
      h = e.playerInfo;
    }, function (e) {
      p = e.userData;
    }],
    execute: function () {
      o._RF.push({}, "c9952sG4SxIFLYGvO9fHzkr", "gameTime", void 0);

      var d,
          f,
          g,
          m,
          v = a.ccclass,
          y = a.property;
      e("gameTime", (d = v("gameTime"), f = y(s), d((m = t((g = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "timeLabel", m, r(t)), t.curTime = 0, t.isRunning = !1, t.isStopped = !1, t.bonusTime = 0, t;
        }

        n(t, e);
        var o = t.prototype;
        return o.start = function () {
          this.setStopTime(h.getStopTime());
        }, o.setStopTime = function (e) {
          this.isStopped = e;
        }, o.pauseTime = function () {
          this.isRunning = !1;
        }, o.startTime = function () {
          this.updateTime(), this.resumeTime();
        }, o.resumeTime = function () {
          this.isRunning = !0;
        }, o.addTime = function (e) {
          this.bonusTime += e, this.updateTime(), this.resumeTime();
        }, o.setRemainingTime = function (e) {
          h.curTime = p.basic.gameConfig.levelTime + this.bonusTime - Math.max(0, e), this.curTime = 0, this.updateTime();
        }, o.update = function (e) {
          if (this.isRunning && !this.isStopped && !u.isEnd) {
            this.curTime += e;
            var t,
                n = Math.floor(this.curTime);
            n > 0 && (this.curTime -= n, h.curTime += n, 0 >= this.updateTime() && (h.curTime = p.basic.gameConfig.levelTime + this.bonusTime, this.curTime = 0, this.pauseTime(), null == c || null == (t = c.ins) || t.showAddTime()));
          }
        }, o.updateTime = function () {
          var e = p.basic.gameConfig.levelTime + this.bonusTime - h.curTime;
          e < 0 && (e = 0), this.timeLabel.node.active = !0;
          var t = Math.floor(e / 60),
              n = Math.floor(e % 60);
          return this.timeLabel.string = (t < 10 ? "0" + t : t) + ":" + (n < 10 ? "0" + n : n), e;
        }, t;
      }(l)).prototype, "timeLabel", [f], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), g)) || g)), o._RF.pop();
    }
  };
});
