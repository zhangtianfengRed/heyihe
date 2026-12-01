System.register("chunks:///_virtual/animCallBack.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (e) {
  var t, n, i, r;
  return {
    setters: [function (e) {
      t = e.inheritsLoose;
    }, function (e) {
      n = e.cclegacy, i = e._decorator, r = e.Component;
    }],
    execute: function () {
      n._RF.push({}, "4041d3yp5JP8qv7L2gCb/lT", "animCallBack", void 0);

      var o,
          a = i.ccclass;
      i.property, e("animCallBack", a("animCallBack")(o = function (e) {
        function n() {
          for (var t, n = arguments.length, i = Array(n), r = 0; r < n; r++) i[r] = arguments[r];

          return (t = e.call.apply(e, [this].concat(i)) || this).callFunc = null, t;
        }

        t(n, e);
        var i = n.prototype;
        return i.start = function () {}, i.setCallFunc = function (e) {
          this.callFunc = e;
        }, i.callBack = function () {
          this.callFunc && this.callFunc();
        }, n;
      }(r)) || o), n._RF.pop();
    }
  };
});
