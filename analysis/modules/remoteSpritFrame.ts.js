System.register("chunks:///_virtual/remoteSpritFrame.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./resources.ts"], function (e) {
  var t, n, i, o, a, s, l;
  return {
    setters: [function (e) {
      t = e.asyncToGenerator;
    }, function (e) {
      n = e.cclegacy, i = e.isValid, o = e.Node, a = e.SpriteFrame, s = e.Texture2D;
    }, function (e) {
      l = e.res;
    }],
    execute: function () {
      n._RF.push({}, "47343qWDB1H2ZvjLbKG/BZP", "remoteSpritFrame", void 0), e("remoteSpritFrame", new (function () {
        function e() {
          this.spriteFrameCacheMap = new Map();
        }

        var n,
            u = e.prototype;
        return u.load = (n = t(function (e, t) {
          var n, o, u;
          return r._(this, function (r) {
            switch (r.label) {
              case 0:
                if (!(t && t.isValid)) return [3, 5];
                if (this.isLoadSamePath(e, t)) return [3, 4];
                r.label = 1;

              case 1:
                return r.trys.push([1, 3,, 4]), [4, l.loadRemote(e)];

              case 2:
                if (n = r.sent(), !i(t) || !t.isValid) return [2];

                if (n && n.width > 0 && n.height > 0) {
                  if (this.isLoadSamePath(e, t)) return [2];
                  o = new a(), (u = new s()).image = n, o.texture = u, this.deletOldFrameBySpriteFrame(t, e), n.addRef(), o.addRef(), o.remoteLoadPath = e, t.spriteFrame = o, this.spriteFrameCacheMap.set(e, o), this.registerNodeDestory(t, e);
                }

                return [3, 4];

              case 3:
                return console.error("remoteSpritFrame load:", r.sent()), [3, 4];

              case 4:
                return [3, 6];

              case 5:
                console.error("remoteSpritFrame load error"), r.label = 6;

              case 6:
                return [2];
            }
          });
        }), function (e, t) {
          return n.apply(this, arguments);
        }), u.isLoadSamePath = function (e, t) {
          if (this.spriteFrameCacheMap.has(e) && i(t)) {
            this.deletOldFrameBySpriteFrame(t, e);
            var n = this.spriteFrameCacheMap.get(e);
            return n.addRef(), t.spriteFrame = n, this.registerNodeDestory(t, e), !0;
          }

          return !1;
        }, u.destroyFrame = function (e, t) {
          this.spriteFrameCacheMap.delete(e);
          var n,
              i,
              r = null == (n = t.original) ? void 0 : n._texture;
          !r && t.packable && (r = t.texture), r && (null == (i = r.image) || i.decRef(), r.destroy()), t.destroy();
        }, u.deletOldFrameBySpriteFrame = function (e, t) {
          if (e.node.hasEventListener(o.EventType.NODE_DESTROYED, this.nodeDestroyCall, this) && i(e) && e.spriteFrame && "remoteLoadPath" in e.spriteFrame) {
            var n = e.spriteFrame.remoteLoadPath;
            n && "string" == typeof n && this.deletOldFrameByPath(n, n !== t);
          }
        }, u.deletOldFrameByPath = function (e, t) {
          if (void 0 === t && (t = !0), this.spriteFrameCacheMap.has(e)) {
            var n,
                i = this.spriteFrameCacheMap.get(e);
            null == (n = i) || n.decRef(!0), i.refCount <= 0 && t && (this.destroyFrame(e, i), i = null);
          }
        }, u.registerNodeDestory = function (e, t) {
          e.node.remoteLoadPath = t, e.node.on(o.EventType.NODE_DESTROYED, this.nodeDestroyCall, this);
        }, u.nodeDestroyCall = function (e) {
          if (e && "remoteLoadPath" in e) {
            var t = e.remoteLoadPath;
            t && "string" == typeof t && this.deletOldFrameByPath(t);
          }
        }, e;
      }())()), n._RF.pop();
    }
  };
});
