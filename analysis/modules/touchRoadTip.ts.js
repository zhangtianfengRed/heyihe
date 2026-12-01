System.register("chunks:///_virtual/touchRoadTip.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (e) {
  var t, n, i, r, o, a, s, l, u, c, h;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, r = e.assertThisInitialized;
    }, function (e) {
      o = e.cclegacy, a = e._decorator, s = e.Node, l = e.Vec3, u = e.UITransform, c = e.Widget, h = e.Component;
    }],
    execute: function () {
      o._RF.push({}, "e1c9b8LzqpK5qR/IdV13sk2", "touchRoadTip", void 0);

      var p,
          d,
          f,
          g,
          m = a.ccclass,
          v = a.property;
      e("touchRoadTip", (p = m("touchRoadTip"), d = v(s), p((g = t((f = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "tipNode", g, r(t)), t.touchId = -1, t.dragOffset = new l(), t;
        }

        n(t, e);
        var o = t.prototype;
        return o.onEnable = function () {
          this.node.on(s.EventType.TOUCH_START, this.onTouchStart, this), this.node.on(s.EventType.TOUCH_MOVE, this.onTouchMove, this), this.node.on(s.EventType.TOUCH_END, this.onTouchEnd, this), this.node.on(s.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
        }, o.onDisable = function () {
          this.node.off(s.EventType.TOUCH_START, this.onTouchStart, this), this.node.off(s.EventType.TOUCH_MOVE, this.onTouchMove, this), this.node.off(s.EventType.TOUCH_END, this.onTouchEnd, this), this.node.off(s.EventType.TOUCH_CANCEL, this.onTouchEnd, this), this.touchId = -1;
        }, o.onTouchStart = function (e) {
          var t;

          if (-1 === this.touchId && this.tipNode) {
            var n = null == (t = this.tipNode.parent) ? void 0 : t.getComponent(u);

            if (n) {
              var i = e.getUILocation(),
                  r = n.convertToNodeSpaceAR(new l(i.x, i.y, 0)),
                  o = this.tipNode.position;
              this.dragOffset.set(o.x - r.x, o.y - r.y, o.z), this.touchId = e.getID();
              var a = this.tipNode.getComponent(c);
              a && (a.enabled = !1);
            }
          }
        }, o.onTouchMove = function (e) {
          var t;

          if (e.getID() === this.touchId && this.tipNode) {
            var n = null == (t = this.tipNode.parent) ? void 0 : t.getComponent(u);

            if (n) {
              var i = e.getUILocation(),
                  r = n.convertToNodeSpaceAR(new l(i.x, i.y, 0));
              this.tipNode.setPosition(r.x + this.dragOffset.x, r.y + this.dragOffset.y, this.dragOffset.z);
            }
          }
        }, o.onTouchEnd = function (e) {
          e.getID() === this.touchId && (this.touchId = -1);
        }, t;
      }(h)).prototype, "tipNode", [d], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), f)) || f)), o._RF.pop();
    }
  };
});
