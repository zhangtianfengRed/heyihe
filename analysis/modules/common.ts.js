System.register("chunks:///_virtual/common.ts", ["cc"], function (e) {
  var t, n, i, o, a, s, l, c, u;
  return {
    setters: [function (e) {
      t = e.cclegacy, n = e.Vec3, i = e.tween, o = e.director, a = e.Canvas, s = e.BlockInputEvents, l = e.EventTouch, c = e.Button, u = e.Node;
    }],
    execute: function () {
      e({
        compareVersion: function (e, t) {
          for (var n = e.split("."), r = t.split("."), i = Math.max(n.length, r.length); n.length < i;) n.push("0");

          for (; r.length < i;) r.push("0");

          for (var o = 0; o < i; o++) {
            var a = parseInt(n[o]),
                s = parseInt(r[o]);
            if (a > s) return 1;
            if (a < s) return -1;
          }

          return 0;
        },
        disableAllTouch: function (e, t) {
          void 0 === t && (t = !1), (null == p || t) && (p = o.getScene().getComponentInChildren(a).node.getChildByName("highest").getComponent(s)), p.enabled = e;
        },
        disableBtn: d,
        disableTouch: function (e, t) {
          t ? e.pauseSystemEvents(!0) : e.resumeSystemEvents(!0);
        },
        generateUUID: function () {
          var e = new Date().getTime().toString();
          return (e = e.slice(e.length - 11, e.length)) + "-xxxx".replace(/[xy]/g, function (e) {
            var t = 16 * Math.random() | 0;
            return ("x" === e ? t : 3 & t | 8).toString(16);
          });
        },
        isObject: f,
        limitNumber: function (e, t, n) {
          return void 0 === t && (t = 1), void 0 === n && (n = 100), Math.min(Math.max(e, t), n);
        },
        mergeDeep: function e(t) {
          for (var n, r, i = arguments.length, o = Array(i > 1 ? i - 1 : 0), a = 1; a < i; a++) o[a - 1] = arguments[a];

          if (!o.length) return t;
          var s = o.shift();
          if (f(t) && f(s)) for (var l in s) f(s[l]) ? (t[l] || Object.assign(t, ((n = {})[l] = {}, n)), e(t[l], s[l])) : Object.assign(t, ((r = {})[l] = s[l], r));
          return e.apply(void 0, [t].concat(o));
        },
        protoInt64ToNumber: function (e) {
          if ("number" == typeof e) return Number.isFinite(e) ? e : null;

          if ("string" == typeof e) {
            var t = Number(e);
            return Number.isFinite(t) ? t : null;
          }

          if (!e || "object" != typeof e) return null;

          if ("function" == typeof e.toNumber) {
            var n = e.toNumber();
            return Number.isFinite(n) ? n : null;
          }

          return "number" == typeof e.low && "number" == typeof e.high ? 4294967296 * e.high + (e.low >>> 0) : null;
        },
        random: function (e, t) {
          return Math.random() * (t - e) + e;
        },
        randomChoice: function (e, t) {
          return h(Object.assign([], e)).slice(0, t);
        },
        randomInt: function (e, t) {
          return Math.floor(Math.random() * (t - e + 1) + e);
        },
        showNode: function (e, t, r, o) {
          void 0 === o && (o = 0), null != e && (r && (e.scale = n.ZERO, i(e).delay(o).to(r, {
            scale: n.ONE
          }).start()), null != e && (e.active = t));
        },
        shuffleArr: h,
        sleep: function (e, t) {
          return new Promise(function (n) {
            t ? t.scheduleOnce(function () {
              n();
            }, e) : setTimeout(function () {
              n();
            }, 1e3 * e);
          });
        },
        tempDisableButton: function (e, t) {
          if (void 0 === t && (t = 0), null != e) {
            r._(e, l) && (e = e.target);
            var n = null;

            if (r._(e, c) ? n = e : r._(e, u) && (n = e.getComponent(c)), null != n) {
              var i = function () {
                d(n, !1);
              };

              return d(n, !0), n.scheduleOnce(i, t), function () {
                i(), n.unschedule(i);
              };
            }
          }
        }
      }), t._RF.push({}, "019cdDl1/5C84V37TuQXznO", "common", void 0);
      var p = null;

      function d(e, t) {
        e.interactable = !t;
      }

      function h(e) {
        for (var t = e.length - 1; t >= 0; t--) {
          var n = Math.floor(Math.random() * (t + 1)),
              r = e[n];
          e[n] = e[t], e[t] = r;
        }

        return e;
      }

      function f(e) {
        return e && "object" == typeof e && !Array.isArray(e);
      }

      t._RF.pop();
    }
  };
});
