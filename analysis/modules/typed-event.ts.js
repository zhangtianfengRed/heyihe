System.register("chunks:///_virtual/typed-event.ts", ["cc"], function (e) {
  var t;
  return {
    setters: [function (e) {
      t = e.cclegacy;
    }],
    execute: function () {
      t._RF.push({}, "d9ff4mMpHZG8rLYhi37yJoQ", "typed-event", void 0), e("TypedEvent", function () {
        function e() {
          var e = this;
          this.listeners = [], this.listenersOnce = [], this.on = function (t) {
            return e.listeners.push(t), function () {
              return e.off(t);
            };
          }, this.once = function (t) {
            return e.listenersOnce.push(t), function () {
              return e.off(t);
            };
          }, this.off = function (t) {
            var n = e.listeners.indexOf(t);
            n > -1 && e.listeners.splice(n, 1), (n = e.listenersOnce.indexOf(t)) > -1 && e.listenersOnce.splice(n, 1);
          }, this.emit = function (t) {
            e.listeners.forEach(function (e) {
              return e(t);
            }), e.listenersOnce.forEach(function (e) {
              return e(t);
            }), e.listenersOnce = [];
          }, this.pipe = function (t) {
            return e.on(function (e) {
              return t.emit(e);
            });
          };
        }

        return e.prototype.clear = function () {
          this.listeners = [], this.listenersOnce = [];
        }, e;
      }()), t._RF.pop();
    }
  };
});
