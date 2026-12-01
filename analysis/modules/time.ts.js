System.register("chunks:///_virtual/time.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./typed-event.ts"], function (e) {
  var t, n, r, i;
  return {
    setters: [function (e) {
      t = e.createClass;
    }, function (e) {
      n = e.cclegacy, r = e.macro;
    }, function (e) {
      i = e.TypedEvent;
    }],
    execute: function () {
      e({
        addZero: l,
        formatTimeString: function (e, t) {
          if (e <= 0) return t ? "00:00:00" : "00:00";
          var n = e % 60,
              r = (e = (e - n) / 60) % 60,
              i = (e - r) / 60,
              o = "";
          return (i > 0 || t) && (i < 10 && (i = "0" + i), o += i + ":"), r < 10 && (r = "0" + r), n < 10 && (n = "0" + n), (o += r + ":") + n;
        },
        getFullDateString: function (e) {
          var t = new Date(1e3 * e);
          return t.getFullYear() + "年" + l(t.getMonth() + 1) + "月" + l(t.getDate()) + "日";
        },
        getFullDisplayDate: c,
        getFullDisplayDateNum: function (e) {
          var t = new Date(1e3 * e);
          return Number(t.getFullYear() + l(t.getMonth() + 1) + l(t.getDate()));
        },
        getFullDisplayDateTime: function (e) {
          return c(e) + " " + u(e);
        },
        getFullDisplayTime: u,
        getLocalISOTime: function () {
          var e = new Date(),
              t = e.getFullYear(),
              n = ("0" + (e.getMonth() + 1)).slice(-2),
              r = ("0" + e.getDate()).slice(-2),
              i = ("0" + e.getHours()).slice(-2),
              o = ("0" + e.getMinutes()).slice(-2),
              a = ("0" + e.getSeconds()).slice(-2),
              s = ("00" + e.getMilliseconds()).slice(-3),
              l = -e.getTimezoneOffset(),
              c = ("0" + Math.floor(Math.abs(l) / 60)).slice(-2),
              u = ("0" + Math.abs(l) % 60).slice(-2);
          return t + "-" + n + "-" + r + "T" + i + ":" + o + ":" + a + "." + s + (l >= 0 ? "+" : "-") + c + ":" + u;
        },
        isSameDay: a,
        isToday: function (e) {
          return a(d.serverTime, e);
        }
      }), n._RF.push({}, "56b5cN6aIRPb5ZB1yx+3tHz", "time", void 0);

      var o = function () {
        function e() {
          this.DaySeconds = 86400, this.weekDay = -1, this._cachedZoneOffset = null, this.clientStartT = void 0, this.serverStartT = void 0, this.dayChangeT = -1, this.initd = !1;
        }

        var n = e.prototype;
        return n.sync = function (e) {
          var t, n;
          if (null == e) return this.serverStartT = Date.now(), this.clientStartT = Date.now(), this.weekDay = -1, void (this.dayChangeT = -1);
          this.syncServerTime(e.serverTime), this.weekDay = null != (t = e[s("0x6")]) ? t : -1, this.dayChangeT = null != (n = e.dayChangeT) ? n : -1;
        }, n.syncServerTime = function (e) {
          this.serverStartT = 1e3 * e, this.clientStartT = Date.now();
        }, n.startGlobalTimer = function (e) {
          var t = this;
          e.schedule(function (e) {
            var n = d.serverTime,
                r = n > t.dayChangeT && t.dayChangeT > 0;
            r && (t.dayChangeT += 86400), p.emit({
              now: n,
              dt: e,
              dayChange: r
            });
          }, 1, r.REPEAT_FOREVER);
        }, t(e, [{
          key: "serverTime",
          get: function () {
            return Math.floor((this.serverStartT + Date.now() - this.clientStartT) / 1e3);
          }
        }, {
          key: "timeZoneOffset",
          get: function () {
            if (null == this._cachedZoneOffset) {
              var e = Math.round(new Date().getTimezoneOffset() / 6);
              this._cachedZoneOffset = -e / 10;
            }

            return this._cachedZoneOffset;
          }
        }]), e;
      }();

      function a(e, t) {
        var n = new Date(1e3 * e),
            r = new Date(1e3 * t);
        return n.getFullYear() == r.getFullYear() && n.getMonth() == r.getMonth() && n.getDate() == r.getDate();
      }

      function l(e) {
        return e < 10 ? "0" + e : e + "";
      }

      function c(e) {
        var t = new Date(1e3 * e);
        return t.getFullYear() + "/" + l(t.getMonth() + 1) + "/" + l(t.getDate());
      }

      function u(e) {
        var t = new Date(1e3 * e);
        return l(t.getHours()) + ":" + l(t.getMinutes()) + ":" + l(t.getSeconds());
      }

      var p = e("timeEvent", new i()),
          d = e("time", new o());

      n._RF.pop();
    }
  };
});
