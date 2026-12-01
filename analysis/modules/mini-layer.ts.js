System.register("chunks:///_virtual/mini-layer.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-layer.ts", "./gm-base.ts"], function (e) {
  var t, n, r, i, a, s, l, c, u, p, d, h;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, r = e.initializerDefineProperty, i = e.assertThisInitialized, a = e.asyncToGenerator;
    }, function (e) {
      s = e.cclegacy, l = e._decorator, c = e.Node, u = e.UIOpacity;
    }, function (e) {
      p = e.default;
    }, function (e) {
      d = e.gm_base, h = e.miniToolBtnInfo;
    }],
    execute: function () {
      s._RF.push({}, "4618dr+lChOeIsvbXjYoJRZ", "mini-layer", void 0);

      var f,
          g,
          v,
          m = l.ccclass;
      e("default", (f = (0, l.property)([c]), m((v = t((g = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, r(t, "hideButtons", v, i(t)), t.m_gameId = 0, t.miniToolBtnInfos = [], t.isCreateToolBtn = !1, t;
        }

        n(t, e);
        var s,
            l = t.prototype;
        return l.onShow = function () {
          e.prototype.onShow.call(this), this.initData();
        }, l.onHide = function () {
          e.prototype.onHide.call(this);
        }, l.onEnable = function () {}, l.onDisable = function () {
          var e;
          null == d || null == (e = d.ins) || e.removeGmTool(this);
        }, l.hideBtns = function () {
          for (var e = 0; e < this.hideButtons.length; e++) {
            var t = this.hideButtons[e],
                n = t.getComponent(u);
            n || (n = t.addComponent(u));
            var r = n.opacity;
            n.opacity = r ? 0 : 255;
          }
        }, l.addHideBtn = function (e) {
          this.hideButtons.push(e);
        }, l.initData = function () {
          this.options && this.options.gameId && (this.m_gameId = this.options.gameId);
        }, l.addToolButton = function (e, t) {
          var n;
          this.isCreateToolBtn || ((n = new h()).label = "UI显隐", n.onEvent = this.hideBtns.bind(this), this.miniToolBtnInfos.push(n), this.isCreateToolBtn = !0), (n = new h()).label = e, n.onEvent = t, this.miniToolBtnInfos.push(n);
        }, l.createBoolBtns = (s = a(function () {
          var e;
          return o._(this, function (t) {
            return null == d || null == (e = d.ins) || e.createGmTool(this.miniToolBtnInfos, this), [2];
          });
        }), function () {
          return s.apply(this, arguments);
        }), t;
      }(p)).prototype, "hideButtons", [f], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return [];
        }
      }), g)) || g)), s._RF.pop();
    }
  };
});
