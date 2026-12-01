System.register("chunks:///_virtual/tool.ts", ["cc"], function (e) {
  var t, n, r, i, o, a, s;
  return {
    setters: [function (e) {
      t = e.cclegacy, n = e.Vec3, r = e.isValid, i = e.UITransform, o = e.tween, a = e.view, s = e.Animation;
    }],
    execute: function () {
      t._RF.push({}, "4e0d1QX+nRLlo6PO136WY03", "tool", void 0), e("Tool", new (function () {
        function e() {
          this.bezierTempVec3 = new n(), this.quadraticCurve = function (e, t, n, r, i) {
            i.x = (1 - e) * (1 - e) * t.x + 2 * e * (1 - e) * n.x + e * e * r.x, i.y = (1 - e) * (1 - e) * t.y + 2 * e * (1 - e) * n.y + e * e * r.y, i.z = (1 - e) * (1 - e) * t.z + 2 * e * (1 - e) * n.z + e * e * r.z;
          };
        }

        var t = e.prototype;
        return t.getParentPos = function (e, t) {
          if (!(e && r(e) && t && r(t))) return n.ZERO;
          var o = e.getComponent(i).convertToWorldSpaceAR(n.ZERO);
          return t.getComponent(i).convertToNodeSpaceAR(o);
        }, t.changeParent = function (e, t) {
          if (r(t) && e.parent != t) {
            var n = this.getParentPos(e, t);
            e.removeFromParent(), e.parent = t, e.setPosition(n);
          }
        }, t.moveTo = function (e, t, n, r, i, a) {
          return void 0 === r && (r = 0), void 0 === i && (i = !1), a = a || "linear", new Promise(function (s) {
            o(e).delay(r).to(t, {
              position: n
            }, {
              easing: a
            }).call(function () {
              e && (e.active = !i), s();
            }).start();
          });
        }, t.moveWorldTo = function (e, t, n, r, i, a) {
          return void 0 === r && (r = 0), void 0 === i && (i = !1), a = a || "linear", new Promise(function (s) {
            o(e).delay(r).to(t, {
              worldPosition: n
            }, {
              easing: a
            }).call(function () {
              e && (e.active = !i), s();
            }).start();
          });
        }, t.scaleTo = function (e, t, n, r, i, a) {
          return void 0 === r && (r = 0), void 0 === a && (a = !1), i = i || "linear", new Promise(function (s) {
            o(e).delay(r).to(t, {
              scale: n
            }, {
              easing: i
            }).call(function () {
              e && a && (e.active = !a), s();
            }).start();
          });
        }, t.opacityTo = function (e, t, n, r, i) {
          return void 0 === r && (r = 0), i = i || "linear", new Promise(function (a) {
            o(e).delay(r).to(t, {
              opacity: n
            }, {
              easing: i
            }).call(function () {
              a();
            }).start();
          });
        }, t.moveAndScaleTo = function (e, t, n, r, i, a) {
          return void 0 === i && (i = 0), a = a || "linear", new Promise(function (s) {
            o(e).delay(i).to(t, {
              position: n,
              scale: r
            }, {
              easing: a
            }).call(function () {
              s();
            }).start();
          });
        }, t.moveWorldAndScaleTo = function (e, t, n, r, i, a) {
          return void 0 === i && (i = 0), a = a || "linear", new Promise(function (s) {
            o(e).delay(i).to(t, {
              worldPosition: n,
              scale: r
            }, {
              easing: a
            }).call(function () {
              s();
            }).start();
          });
        }, t.authUersInfo = function (e) {
          var t = null;
          if (!e || !r(e)) return null;
          var n = {
            left: (t = this.getStyle(e)).left,
            top: t.top,
            width: t.width,
            height: t.height,
            lineHeight: 40,
            backgroundColor: "#00000000",
            color: "#ffffff",
            textAlign: "center",
            fontSize: 16,
            borderRadius: 4
          };
          return wx.createUserInfoButton({
            type: "text",
            text: "",
            style: n
          });
        }, t.getStyle = function (e) {
          if (e && e.isValid) {
            var t = window,
                n = t.wx || t.tt,
                r = e.worldPosition,
                o = n.getSystemInfoSync(),
                s = o.screenWidth,
                l = o.screenHeight,
                c = a.getVisibleSize(),
                u = e.getComponent(i);

            if (u) {
              var p = u.width,
                  d = u.height,
                  h = p / c.width * s,
                  f = d / c.height * l;
              return {
                left: r.x / c.width * s - h / 2,
                top: l - r.y / c.height * l - f / 2,
                width: h,
                height: f
              };
            }
          }
        }, t.bezierTo = function (e, t, n, r, i, a) {
          var s = this;
          return void 0 === a && (a = 0), new Promise(function (l) {
            o(e).delay(a).to(i, {
              position: r
            }, {
              onUpdate: function (i, o) {
                s.quadraticCurve(o, t, n, r, s.bezierTempVec3), e.setPosition(s.bezierTempVec3);
              }
            }).call(function () {
              l();
            }).start();
          });
        }, t.calculateIntersectionPoints = function (e, t, n, r, i) {
          var o = -1 / ((r - t) / (n - e)),
              a = (e + n) / 2,
              s = (t + r) / 2,
              l = Math.sqrt(1 + o * o);
          return [{
            x: a + i / l,
            y: s + i * o / l
          }, {
            x: a - i / l,
            y: s - i * o / l
          }];
        }, t.destoryNode = function (e) {
          e && (e.active = !1, e.removeFromParent(), e.destroy(), e = null);
        }, t.playAnim = function (e, t) {
          return new Promise(function (n) {
            if (e && e.isValid) {
              var r = !1;
              (e.clips.forEach(function (e) {
                e.name === t && (r = !0);
              }), r) ? (e.on(s.EventType.FINISHED, function (e, r) {
                r.name == t && n();
              }, e, !0), e.play(t)) : n();
            } else n();
          });
        }, e;
      }())()), t._RF.pop();
    }
  };
});
