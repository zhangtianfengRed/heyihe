System.register("chunks:///_virtual/getPropPanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./gameInfo.ts", "./player-info.ts", "./httpMsg.ts"], function (e) {
  var t, n, i, o, a, s, l, u, c, h, p, d, f;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized, a = e.asyncToGenerator;
    }, function (e) {
      s = e.cclegacy, l = e._decorator, u = e.Sprite, c = e.Label;
    }, function (e) {
      h = e.default;
    }, function (e) {
      p = e.gameInfo;
    }, function (e) {
      d = e.getPropType;
    }, function (e) {
      f = e.httpMsg;
    }],
    execute: function () {
      s._RF.push({}, "cb14cEZQpdMHIlYaDNkSjme", "getPropPanel", void 0);

      var g,
          m,
          v,
          y,
          b,
          w,
          I,
          P,
          T = l.ccclass,
          x = l.property;
      e("default", (g = T("getPropPanel"), m = x(u), v = x(c), y = x(c), g((w = t((b = function (e) {
        function t() {
          for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(r)) || this, i(t, "icon", w, o(t)), i(t, "titleLabel", I, o(t)), i(t, "tipLabel", P, o(t)), t.titleStrs = ["获取体力", "提示"], t.tipStrs = ["获取5个体力。", "提示两张能拼一起的碎片。"], t.retainedIconFrame = null, t.nType = d.ticket, t.gameId = 0, t;
        }

        n(t, e);
        var s,
            l = t.prototype;
        return l.init = function (e) {
          if (null != e) {
            this.nType = e.nType, this.gameId = e.gameId, this.releaseIconFrame();
            var t = e.iconNode.getComponent(u).spriteFrame;
            t && (t.addRef(), this.retainedIconFrame = t), this.icon.spriteFrame = t;
          }
        }, l.start = function () {
          this.tipLabel.string = this.tipStrs[this.nType - 1];
        }, l.releaseIconFrame = function () {
          this.retainedIconFrame && (this.retainedIconFrame.decRef(!0), this.retainedIconFrame = null);
        }, l.onDestroy = function () {
          this.releaseIconFrame();
        }, l.hideThis = function () {
          var e = this.icon.node.worldPosition.clone();
          this.setReturnValue({
            wPos: e,
            suc: !1,
            count: 0
          }), this.hide();
        }, l.getCount = function () {
          return this.nType === d.ticket ? 5 : 1;
        }, l.onNext = (s = a(function () {
          var e, t;
          return r._(this, function (n) {
            switch (n.label) {
              case 0:
                if (e = this.getCount(), this.nType !== d.ticket) return [3, 2];
                return [4, f.sendAdEnergy()];

              case 1:
                return n.sent(), [3, 3];

              case 2:
                this.nType === d.tip && p.setTipNum(p.getTipNum() + 1), n.label = 3;

              case 3:
                return t = this.icon.node.worldPosition.clone(), this.setReturnValue({
                  wPos: t,
                  suc: !0,
                  count: e
                }), this.hide(), [2];
            }
          });
        }), function () {
          return s.apply(this, arguments);
        }), t;
      }(h)).prototype, "icon", [m], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), I = t(b.prototype, "titleLabel", [v], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), P = t(b.prototype, "tipLabel", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), b)) || b)), s._RF.pop();
    }
  };
});
