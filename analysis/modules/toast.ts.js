System.register("chunks:///_virtual/toast.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./resources.ts", "./tool.ts", "./common.ts"], function (e) {
  var t, n, r, i, a, s, l, c, u, p, d, h, f, g, v, m;
  return {
    setters: [function (e) {
      t = e.asyncToGenerator, n = e.applyDecoratedDescriptor, r = e.inheritsLoose, i = e.initializerDefineProperty, a = e.assertThisInitialized;
    }, function (e) {
      s = e.cclegacy, l = e._decorator, c = e.Label, u = e.UIOpacity, p = e.director, d = e.Canvas, h = e.instantiate, f = e.Component;
    }, function (e) {
      g = e.res;
    }, function (e) {
      v = e.Tool;
    }, function (e) {
      m = e.sleep;
    }],
    execute: function () {
      e("showToast", function (e, t) {
        return I.apply(this, arguments);
      }), s._RF.push({}, "44018qeIjdFH74mopha/gbU", "toast", void 0);

      var y,
          b,
          _,
          w,
          S,
          k,
          O = l.ccclass,
          L = l.property;

      function I() {
        return (I = t(function (e, t) {
          var n, r, i, a, s;
          return o._(this, function (t) {
            switch (t.label) {
              case 0:
                if (!(null != e && "" != e)) return [3, 2];
                return (r = (n = p.getScene().getComponentInChildren(d)).node.getChildByName("toast")) && r.destroy(), [4, g.loadPrefab("prefab/toast/toast")];

              case 1:
                i = t.sent(), a = h(i), n.node.addChild(a), (s = a.getComponent(P)) && (s.setString(e), s.playShow()), t.label = 2;

              case 2:
                return [2];
            }
          });
        })).apply(this, arguments);
      }

      var P = e("toast", (y = O("toast"), b = L(c), _ = L(u), y((S = n((w = function (e) {
        function n() {
          for (var t, n = arguments.length, r = Array(n), o = 0; o < n; o++) r[o] = arguments[o];

          return t = e.call.apply(e, [this].concat(r)) || this, i(t, "curLabel", S, a(t)), i(t, "op", k, a(t)), t;
        }

        r(n, e);
        var s,
            l = n.prototype;
        return l.setString = function (e) {
          this.curLabel.string = e;
        }, l.playShow = (s = t(function (e) {
          return o._(this, function (t) {
            switch (t.label) {
              case 0:
                return void 0 === e && (e = 2500), this.op.opacity = 0, v.opacityTo(this.op, .3, 255), [4, m(.001 * e, this)];

              case 1:
                if (t.sent(), !(this && this.isValid)) return [3, 3];
                return [4, v.opacityTo(this.op, .3, 0)];

              case 2:
                t.sent(), v.destoryNode(this.node), t.label = 3;

              case 3:
                return [2];
            }
          });
        }), function (e) {
          return s.apply(this, arguments);
        }), n;
      }(f)).prototype, "curLabel", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), k = n(w.prototype, "op", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), w)) || w));

      s._RF.pop();
    }
  };
});
