System.register("chunks:///_virtual/gm-base.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (e) {
  var t, n, r, i, a;
  return {
    setters: [function (e) {
      t = e.inheritsLoose, n = e.asyncToGenerator;
    }, function (e) {
      r = e.cclegacy, i = e._decorator, a = e.Component;
    }],
    execute: function () {
      r._RF.push({}, "0c1edkg14dEGKld5qqWWNyn", "gm-base", void 0);

      var s,
          l = i.ccclass;
      i.property, e("miniToolBtnInfo", function () {
        this.label = void 0, this.onEvent = void 0;
      }), e("gm_base", l("gm_base")(((s = function (e) {
        function r() {
          return e.apply(this, arguments) || this;
        }

        t(r, e);
        var i,
            a,
            s = r.prototype;
        return s.onLoad = function () {
          r.ins = this;
        }, s.createGmTool = (i = n(function (e, t) {
          return o._(this, function (e) {
            return [2];
          });
        }), function (e, t) {
          return i.apply(this, arguments);
        }), s.removeGmTool = function (e) {}, s.createCountTool = (a = n(function (e) {
          return o._(this, function (e) {
            return [2];
          });
        }), function (e) {
          return a.apply(this, arguments);
        }), s.removeCountTool = function () {}, r;
      }(a)).ins = null, s)) || s), r._RF.pop();
    }
  };
});
