System.register("chunks:///_virtual/getEnergyPanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./gameInfo.ts", "./player-info.ts", "./httpMsg.ts"], function (e) {
  var t, n, i, o, a, s, l, u, c, h, p, d;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized, a = e.asyncToGenerator;
    }, function (e) {
      s = e.cclegacy, l = e._decorator, u = e.Sprite;
    }, function (e) {
      c = e.default;
    }, function (e) {
      h = e.gameInfo;
    }, function (e) {
      p = e.getPropType;
    }, function (e) {
      d = e.httpMsg;
    }],
    execute: function () {
      s._RF.push({}, "d4171ojcGFAw45K7+T4gMEV", "getEnergyPanel", void 0);

      var f,
          g,
          m,
          v,
          y = l.ccclass,
          b = l.property;
      e("default", (f = y("getEnergyPanel"), g = b(u), f((v = t((m = function (e) {
        function t() {
          for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(r)) || this, i(t, "icon", v, o(t)), t.titleStrs = ["获取体力", "提示"], t.tipStrs = ["获取5个体力。", "提示两张能拼一起的碎片。"], t.retainedIconFrame = null, t.nType = p.ticket, t.gameId = 0, t;
        }

        n(t, e);
        var s,
            l = t.prototype;
        return l.init = function (e) {
          if (null != e) {
            this.nType = e.nType, this.gameId = e.gameId, this.releaseIconFrame();
            var t = e.iconNode.getComponent(u).spriteFrame;
            t && (t.addRef(), this.retainedIconFrame = t);
          }
        }, l.start = function () {}, l.releaseIconFrame = function () {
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
          return this.nType === p.ticket ? 5 : 1;
        }, l.onNext = (s = a(function () {
          var e, t;
          return r._(this, function (n) {
            switch (n.label) {
              case 0:
                if (e = this.getCount(), this.nType !== p.ticket) return [3, 2];
                return [4, d.sendAdEnergy()];

              case 1:
                return n.sent(), [3, 3];

              case 2:
                this.nType === p.tip && h.setTipNum(h.getTipNum() + 1), n.label = 3;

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
      }(c)).prototype, "icon", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), m)) || m)), s._RF.pop();
    }
  };
});
