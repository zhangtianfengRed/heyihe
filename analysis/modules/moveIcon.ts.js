System.register("chunks:///_virtual/moveIcon.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./tool.ts", "./common.ts"], function (e) {
  var t, n, r, i, a, s, l, c, u, p, d, h, f, g;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, r = e.initializerDefineProperty, i = e.assertThisInitialized, a = e.asyncToGenerator;
    }, function (e) {
      s = e.cclegacy, l = e._decorator, c = e.Vec3, u = e.CCFloat, p = e.Component, d = e.instantiate, h = e.Animation;
    }, function (e) {
      f = e.Tool;
    }, function (e) {
      g = e.sleep;
    }],
    execute: function () {
      s._RF.push({}, "d148c2AWE5DhJjy2WGBf0Jj", "moveIcon", void 0);

      var v,
          m,
          y,
          b,
          _,
          w,
          S,
          k,
          O = l.ccclass,
          L = l.property;

      e("moveIcon", (v = O("moveIcon"), m = L(c), y = L([u]), b = L([u]), v((w = t((_ = function (e) {
        function t() {
          for (var t, n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(o)) || this, r(t, "useConPos", w, i(t)), r(t, "useMoveTimes", S, i(t)), r(t, "useScales", k, i(t)), t;
        }

        n(t, e);
        var s,
            l,
            u = t.prototype;
        return u.start = function () {}, u.moveIcon = (s = a(function (e, t, n, r, i) {
          var a, s, l, u, p;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                return void 0 === n && (n = !0), void 0 === r && (r = 0), a = e, n && ((a = d(e)).parent = this.node, a.worldPosition = e.worldPosition, a.active = !0), s = a.position.clone(), l = new c(s.x + this.useConPos.x, s.y + this.useConPos.y), u = f.getParentPos(t, this.node).clone(), [4, g(r, this)];

              case 1:
                return o.sent(), this.playMoveScale(a, this.useScales, this.useMoveTimes), [4, f.bezierTo(a, s, l, u, this.useMoveTimes[0])];

              case 2:
                if (o.sent(), !(this.isValid && this.node.isValid)) return [3, 5];
                if (f.destoryNode(a), !t.getComponent(h)) return [3, 4];
                return i && i(), [4, f.playAnim(t.getComponent(h), "ticket")];

              case 3:
                o.sent(), o.label = 4;

              case 4:
                o.label = 5;

              case 5:
                return [2];
            }
          });
        }), function (e, t, n, r, i) {
          return s.apply(this, arguments);
        }), u.playMoveScale = (l = a(function (e, t, n) {
          return o._(this, function (r) {
            switch (r.label) {
              case 0:
                return [4, f.scaleTo(e, n[1], new c(t[0], t[0]))];

              case 1:
                return r.sent(), f.scaleTo(e, n[2], new c(t[1], t[1])), [2];
            }
          });
        }), function (e, t, n) {
          return l.apply(this, arguments);
        }), t;
      }(p)).prototype, "useConPos", [m], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return new c(50, 50);
        }
      }), S = t(_.prototype, "useMoveTimes", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return [.5, .1, .4];
        }
      }), k = t(_.prototype, "useScales", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return [1.2, 1];
        }
      }), _)) || _)), s._RF.pop();
    }
  };
});
