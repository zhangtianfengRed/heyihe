System.register("chunks:///_virtual/base-layer.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./events.ts"], function (e) {
  var t, n, r, i, a, s, l;
  return {
    setters: [function (e) {
      t = e.inheritsLoose, n = e.asyncToGenerator;
    }, function (e) {
      r = e.cclegacy, i = e._decorator, a = e.Component;
    }, function (e) {
      s = e.BEFORE_NODE_REMOVE, l = e.ON_NODE_REMOVE;
    }],
    execute: function () {
      var c;
      r._RF.push({}, "928cd0GgKRFQqnTj99FxaSp", "base-layer", void 0), e("default", (0, i.ccclass)(c = function (e) {
        function r() {
          for (var t, n = arguments.length, r = Array(n), i = 0; i < n; i++) r[i] = arguments[i];

          return (t = e.call.apply(e, [this].concat(r)) || this).options = void 0, t;
        }

        t(r, e);
        var i,
            a,
            c,
            u,
            p,
            d = r.prototype;
        return d.init = function (e) {
          this.options = e;
        }, d.show = function () {
          this.onShow();
        }, d.onShow = function () {}, d.hide = function () {
          this.onHide();
        }, d.onHide = function () {}, d.close = function () {
          var e = this.node;
          e.emit(s, e), e.active = !1, e.removeFromParent(), e.emit(l, e);
        }, d.canShowBanner = (i = n(function (e) {
          return o._(this, function (e) {
            return [2, !1];
          });
        }), function (e) {
          return i.apply(this, arguments);
        }), d.showAnim = (a = n(function () {
          return o._(this, function (e) {
            return [2];
          });
        }), function () {
          return a.apply(this, arguments);
        }), d.hideAnim = (c = n(function () {
          return o._(this, function (e) {
            return [2];
          });
        }), function () {
          return c.apply(this, arguments);
        }), d.playShowAnim = (u = n(function () {
          return o._(this, function (e) {
            switch (e.label) {
              case 0:
                return [4, this.showAnim()];

              case 1:
                return e.sent(), [2];
            }
          });
        }), function () {
          return u.apply(this, arguments);
        }), d.playHideAnim = (p = n(function () {
          return o._(this, function (e) {
            switch (e.label) {
              case 0:
                return [4, this.hideAnim()];

              case 1:
                return e.sent(), [2];
            }
          });
        }), function () {
          return p.apply(this, arguments);
        }), d.onPlatformEvent = function (e) {}, d.onPanelEvent = function (e) {}, d.onOperEvent = function (e) {}, r;
      }(a)) || c), r._RF.pop();
    }
  };
});
