System.register("chunks:///_virtual/gameGuide.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (e) {
  var t, n, i, r, o, a, s, l, u, c, h, p, d, f;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, r = e.assertThisInitialized;
    }, function (e) {
      o = e.cclegacy, a = e._decorator, s = e.Node, l = e.Label, u = e.CCFloat, c = e.Vec3, h = e.UITransform, p = e.tween, d = e.Sprite, f = e.Component;
    }],
    execute: function () {
      o._RF.push({}, "9ec09WBk4lOzay8FNx7zlRO", "gameGuide", void 0);

      var g,
          m,
          v,
          y,
          b,
          w,
          I,
          P,
          T,
          x,
          S = a.ccclass,
          M = a.property;
      e("gameGuide", (g = S("gameGuide"), m = M(s), v = M(l), y = M(u), b = M(u), g((I = t((w = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "handNode", I, r(t)), i(t, "tipLabel", P, r(t)), i(t, "delayTime", T, r(t)), i(t, "moveTime", x, r(t)), t.tips = ["长按移动碎片。", "观察碎片的缺口、花纹，把瓷器还原。"], t.leftPiece = null, t.rightPiece = null, t.handTween = null, t.handPressTween = null, t.isGuideActive = !1, t.hasMerged = !1, t.leftCenterWorld = new c(), t.rightCenterWorld = new c(), t.activePieceId = null, t.onGuideTargetChanged = null, t.resumeHandGuide = function () {
            t.startHandGuide();
          }, t;
        }

        n(t, e);
        var o = t.prototype;
        return o.showGuide = function (e, t, n, i, r) {
          this.stopHandGuide(), this.unschedule(this.resumeHandGuide), this.leftPiece = e, this.rightPiece = t, this.leftCenterWorld.set(n), this.rightCenterWorld.set(i), this.onGuideTargetChanged = r, this.isGuideActive = !0, this.hasMerged = !1, this.node.active = !0, this.tipLabel.string = this.tips[0], this.startHandGuide();
        }, o.onPieceSelected = function () {
          this.isGuideActive && !this.hasMerged && (this.unschedule(this.resumeHandGuide), this.stopHandGuide());
        }, o.onPieceReleased = function (e) {
          if (this.isGuideActive && !this.hasMerged) {
            if (this.unschedule(this.resumeHandGuide), e) return this.hasMerged = !0, this.stopHandGuide(), void (this.tipLabel.string = this.tips[1]);
            this.scheduleOnce(this.resumeHandGuide, this.delayTime);
          }
        }, o.startHandGuide = function () {
          var e, t;

          if (this.isGuideActive && !this.hasMerged && null != (e = this.leftPiece) && e.isValid && null != (t = this.rightPiece) && t.isValid) {
            var n = this.node.getComponent(h);

            if (n) {
              var i = this.getHandPosition(this.leftCenterWorld, n),
                  r = this.getHandPosition(this.rightCenterWorld, n);
              i && r ? (r.x -= 140, r.y += 20, this.stopHandGuide(), this.handNode.active = !0, this.handNode.setPosition(i), this.handNode.setScale(1, 1, 1), this.setGuideTarget(5), this.runHandCycle(i, r)) : this.handNode.active = !1;
            } else this.handNode.active = !1;
          } else this.handNode.active = !1;
        }, o.runHandCycle = function (e, t) {
          var n,
              i = this;
          this.isGuideActive && !this.hasMerged && null != (n = this.handNode) && n.isValid && (this.handTween = p(this.handNode).call(function () {
            return i.pressHand();
          }).delay(.24).delay(this.moveTime).to(this.moveTime, {
            position: t
          }, {
            easing: "sineInOut"
          }).delay(this.delayTime).to(this.moveTime, {
            position: e
          }, {
            easing: "sineInOut"
          }).call(function () {
            i.handTween = null, i.runHandCycle(e, t);
          }).start());
        }, o.getHandPosition = function (e, t) {
          var n = t.convertToNodeSpaceAR(e),
              i = this.getHandTipOffset();
          return new c(n.x - i.x, n.y - i.y, 0);
        }, o.getHandTipOffset = function () {
          var e = this.handNode.children[0],
              t = null == e ? void 0 : e.getComponent(d),
              n = null == e ? void 0 : e.getComponent(h);
          if (!e || !t || !n) return new c();
          var i = new c(-n.width * n.anchorPoint.x, n.height * (1 - n.anchorPoint.y), 0),
              r = e.position.clone();
          return r.x += i.x * e.scale.x, r.y += i.y * e.scale.y, r;
        }, o.setGuideTarget = function (e) {
          var t;
          this.activePieceId !== e && (this.activePieceId = e, null == (t = this.onGuideTargetChanged) || t.call(this, e));
        }, o.pressHand = function () {
          var e,
              t = this.handNode.children[0];
          null != t && t.isValid && (null == (e = this.handPressTween) || e.stop(), t.setScale(1, 1, 1), this.handPressTween = p(t).to(.12, {
            scale: new c(.82, .82, 1)
          }).to(.12, {
            scale: new c(1, 1, 1)
          }).start());
        }, o.stopHandGuide = function () {
          null == (e = this.handTween) || e.stop(), this.handTween = null, null == (t = this.handPressTween) || t.stop(), this.handPressTween = null;
          var e,
              t,
              n,
              i,
              r = null == (n = this.handNode) ? void 0 : n.children[0];
          null != r && r.isValid && r.setScale(1, 1, 1), this.setGuideTarget(null), null != (i = this.handNode) && i.isValid && (this.handNode.setScale(1, 1, 1), this.handNode.active = !1);
        }, o.onDisable = function () {
          this.unschedule(this.resumeHandGuide), this.stopHandGuide(), this.isGuideActive = !1, this.onGuideTargetChanged = null;
        }, t;
      }(f)).prototype, "handNode", [m], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), P = t(w.prototype, "tipLabel", [v], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), T = t(w.prototype, "delayTime", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return .5;
        }
      }), x = t(w.prototype, "moveTime", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return .6;
        }
      }), w)) || w)), o._RF.pop();
    }
  };
});
