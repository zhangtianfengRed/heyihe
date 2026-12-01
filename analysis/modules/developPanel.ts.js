System.register("chunks:///_virtual/developPanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./panel-manager.ts", "./common.ts"], function (e) {
  var t, n, i, r, o, a, s, l, u, c, h, p;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, r = e.assertThisInitialized;
    }, function (e) {
      o = e.cclegacy, a = e._decorator, s = e.Animation, l = e.UIOpacity;
    }, function (e) {
      u = e.default;
    }, function (e) {
      c = e.PanelManager;
    }, function (e) {
      h = e.tempDisableButton, p = e.disableTouch;
    }],
    execute: function () {
      o._RF.push({}, "6ec34lXzx1N5osxUTOyZj4Q", "developPanel", void 0);

      var d,
          f,
          g,
          m,
          v = a.ccclass,
          y = a.property;
      e("default", (d = v("developPanel"), f = y(s), d((m = t((g = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, i(t, "anim", m, r(t)), t.isMain = !1, t;
        }

        n(t, e);
        var o = t.prototype;
        return o.init = function (e) {
          null != e && (this.isMain = e.isMain);
        }, o.start = function () {
          this.anim.getComponent(l).opacity = 0, this.anim.play("developer1");
        }, o.hideThis = function () {
          this.anim.on(s.EventType.FINISHED, this.animFinishFunc.bind(this)), this.anim.play("developer2");
        }, o.animFinishFunc = function (e, t) {
          "developer2" === t.name && (this.hide(), this.isMain ? c.ins.open("prefab/panel/settingMainPanel", {
            isMain: !0
          }) : c.ins.open("prefab/panel/settingPanel", {
            isMain: !1
          }));
        }, o.hide = function (e) {
          var t = this;
          h(e, 1), p(this.node, !0);
          var n = this.node;
          return new Promise(function (e) {
            n.active = !1, t.onHide && t.onHide(), p(t.node, !1), t.finishCallback && t.finishCallback(n, t.returnValue), e();
          });
        }, o.playPanelShowAnim = function (e) {}, t;
      }(u)).prototype, "anim", [f], {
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
