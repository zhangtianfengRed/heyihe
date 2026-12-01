System.register("chunks:///_virtual/modalPanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts"], function (e) {
  var t, n, r, i, o, a, s, l;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, r = e.initializerDefineProperty, i = e.assertThisInitialized;
    }, function (e) {
      o = e.cclegacy, a = e._decorator, s = e.Label;
    }, function (e) {
      l = e.default;
    }],
    execute: function () {
      o._RF.push({}, "74e68yDTn5HWqvf9FDilM9X", "modalPanel", void 0);

      var c,
          u,
          p,
          d,
          h,
          f,
          g,
          v,
          m,
          y,
          b = a.ccclass,
          _ = a.property;
      e("modalPanel", (c = b("modalPanel"), u = _(s), p = _(s), d = _(s), h = _(s), c((g = t((f = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, r(t, "titleLabel", g, i(t)), r(t, "curLabel", v, i(t)), r(t, "closeBtnLabel", m, i(t)), r(t, "sureBtnLabel", y, i(t)), t;
        }

        n(t, e);
        var o = t.prototype;
        return o.init = function (e) {
          this.titleLabel.string = null != (t = null == e ? void 0 : e.title) ? t : "提示", this.curLabel.string = null != (n = null == e ? void 0 : e.content) ? n : "", this.closeBtnLabel.string = null != (r = null == e ? void 0 : e.cancelText) ? r : "取消", this.sureBtnLabel.string = null != (i = null == e ? void 0 : e.confirmText) ? i : "确定";
          var t,
              n,
              r,
              i,
              o = !1 !== (null == e ? void 0 : e.showCancel) && !1 !== (null == e ? void 0 : e.showClose);

          if (this.closeBtnLabel.node.parent.active = o, !o) {
            var a = this.sureBtnLabel.node.parent,
                s = a.position;
            a.setPosition(0, s.y, s.z);
          }
        }, o.onCloseBtnClick = function () {
          this.setReturnValue(!1), this.hide();
        }, o.onSureBtnClick = function () {
          this.setReturnValue(!0), this.hide();
        }, t;
      }(l)).prototype, "titleLabel", [u], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), v = t(f.prototype, "curLabel", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), m = t(f.prototype, "closeBtnLabel", [d], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), y = t(f.prototype, "sureBtnLabel", [h], {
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
