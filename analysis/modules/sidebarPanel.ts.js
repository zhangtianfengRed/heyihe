System.register("chunks:///_virtual/sidebarPanel.ts", [a("0x5"), "cc", "./base-panel.ts", "./platform.ts", "./platform-const.ts"], function (e) {
  var t, n, i, r, o, a;
  return {
    setters: [function (e) {
      t = e.inheritsLoose;
    }, function (e) {
      n = e.cclegacy, i = e._decorator;
    }, function (e) {
      r = e.default;
    }, function (e) {
      o = e.platform;
    }, function (e) {
      a = e.PlatformCode;
    }],
    execute: function () {
      n._RF.push({}, "43f00MjRY9HBYhL7CRV7nRI", "sidebarPanel", void 0);

      var s,
          l = i.ccclass;
      i.property, e("default", l("sidebarPanel")(s = function (e) {
        function n() {
          return e.apply(this, arguments) || this;
        }

        t(n, e);
        var i = n.prototype;
        return i.init = function (e) {}, i.start = function () {}, i.hideThis = function () {
          this.hide();
        }, i.onAdd = function () {
          o.string() == a.Bytedance && tt.navigateToScene && tt.navigateToScene({
            scene: "sidebar",
            success: function (e) {
              o.trackEvent("click_button_cbl", {
                success: !0
              });
            },
            fail: function (e) {
              o.trackEvent("click_button_cbl", {
                success: !1
              });
            }
          });
        }, n;
      }(r)) || s), n._RF.pop();
    }
  };
});
