System.register("chunks:///_virtual/LevelRender.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (e) {
  var t, n, r, i, o, a;
  return {
    setters: [function (e) {
      t = e.inheritsLoose, n = e.createForOfIteratorHelperLoose;
    }, function (e) {
      r = e.cclegacy, i = e._decorator, o = e.NodeEventType, a = e.Component;
    }],
    execute: function () {
      e("setLevelRenderParticipation", function (e, t) {
        e[u] = t;
      }), r._RF.push({}, "fe9d5rk/JpP/IW5BY5f2IqN", "LevelRender", void 0);
      var s,
          l = i.ccclass,
          c = i.menu,
          u = e("LEVEL_RENDER_PARTICIPATION", "__levelRenderParticipation");
      e("LevelRender", l("LevelRender")(s = c("性能优化/LevelRender")(s = function (e) {
        function r() {
          for (var t, n = arguments.length, r = Array(n), i = 0; i < n; i++) r[i] = arguments[i];

          return (t = e.call.apply(e, [this].concat(r)) || this)._observedNodes = new Map(), t;
        }

        t(r, e);
        var i = r.prototype;
        return i.onEnable = function () {
          this.node.__enableLevelRender = !0, this.observeSubtree(this.node), this.invalidate();
        }, i.onDisable = function () {
          this.unobserveAll(), this.node.__enableLevelRender = !1, this.invalidate();
        }, i.onDestroy = function () {
          this.unobserveAll(), delete this.node.__enableLevelRender, delete this.node.__levelRenderVersion;
        }, i.observeSubtree = function (e) {
          var t = this;

          if (e && !this._observedNodes.has(e)) {
            var r = {
              onChildAdded: function (e) {
                t.invalidate(), t.observeSubtree(e);
              },
              onChildRemoved: function (e) {
                t.invalidate(), t.unobserveSubtree(e);
              },
              onChildrenOrderChanged: function () {
                t.invalidate();
              },
              onParentChanged: function () {
                t.invalidate(), e.isChildOf(t.node) || t.unobserveSubtree(e);
              },
              onDestroyed: function () {
                t.invalidate(), t.unobserveSubtree(e);
              }
            };
            this._observedNodes.set(e, r), e.on(o.CHILD_ADDED, r.onChildAdded, this), e.on(o.CHILD_REMOVED, r.onChildRemoved, this), e.on(o.CHILDREN_ORDER_CHANGED, r.onChildrenOrderChanged, this), e.on(o.PARENT_CHANGED, r.onParentChanged, this), e.on(o.NODE_DESTROYED, r.onDestroyed, this);

            for (var i, a = n(e.children); !(i = a()).done;) {
              var s = i.value;
              this.observeSubtree(s);
            }
          }
        }, i.unobserveSubtree = function (e) {
          if (e) {
            for (var t = 0, n = [].concat(e.children); t < n.length; t++) {
              var r = n[t];
              this.unobserveSubtree(r);
            }

            var i = this._observedNodes.get(e);

            i && (e.off(o.CHILD_ADDED, i.onChildAdded, this), e.off(o.CHILD_REMOVED, i.onChildRemoved, this), e.off(o.CHILDREN_ORDER_CHANGED, i.onChildrenOrderChanged, this), e.off(o.PARENT_CHANGED, i.onParentChanged, this), e.off(o.NODE_DESTROYED, i.onDestroyed, this), this._observedNodes.delete(e));
          }
        }, i.unobserveAll = function () {
          for (var e, t = n(this._observedNodes.keys()); !(e = t()).done;) {
            var r = e.value,
                i = this._observedNodes.get(r);

            i && (r.off(o.CHILD_ADDED, i.onChildAdded, this), r.off(o.CHILD_REMOVED, i.onChildRemoved, this), r.off(o.CHILDREN_ORDER_CHANGED, i.onChildrenOrderChanged, this), r.off(o.PARENT_CHANGED, i.onParentChanged, this), r.off(o.NODE_DESTROYED, i.onDestroyed, this));
          }

          this._observedNodes.clear();
        }, i.invalidate = function () {
          this.node && this.node.isValid && (this.node.__levelRenderVersion = (this.node.__levelRenderVersion || 0) + 1);
        }, r;
      }(a)) || s) || s), r._RF.pop();
    }
  };
});
