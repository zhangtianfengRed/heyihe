System.register("chunks:///_virtual/mergeParticle.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./common.ts"], function (e) {
  var t, n, i, o, a, s, l, u, c, h, p;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized, a = e.asyncToGenerator;
    }, function (e) {
      s = e.cclegacy, l = e._decorator, u = e.Animation, c = e.Component, h = e.ParticleSystem2D;
    }, function (e) {
      p = e.sleep;
    }],
    execute: function () {
      s._RF.push({}, "e5c075oFqpHQbKpGJLhtsE/", "mergeParticle", void 0);

      var d,
          f,
          g,
          m,
          v = l.ccclass,
          y = l.property;
      e("mergeParticle", (d = v("mergeParticle"), f = y(u), d((m = t((g = function (e) {
        function t() {
          for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(r)) || this, i(t, "anim", m, o(t)), t;
        }

        n(t, e);
        var s,
            l = t.prototype;
        return l.start = function () {}, l.playAnim = (s = a(function () {
          var e, t;
          return r._(this, function (n) {
            switch (n.label) {
              case 0:
                for (this.node.active = !0, this.anim.play("lightcricle"), e = this.node.getComponentsInChildren(h), t = 0; t < e.length; t++) e[t].resetSystem();

                return [4, p(1, this)];

              case 1:
                return n.sent(), this.node.active = !1, [2];
            }
          });
        }), function () {
          return s.apply(this, arguments);
        }), t;
      }(c)).prototype, "anim", [f], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), g)) || g)), s._RF.pop();
    }
  };
});
