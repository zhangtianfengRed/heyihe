System.register("chunks:///_virtual/global.ts", ["cc", "./sound.ts"], function () {
  var e, t, n, r, i;
  return {
    setters: [function (r) {
      e = r.cclegacy, t = r.Button, n = r.macro;
    }, function (e) {
      r = e.sound, i = e.Sound;
    }],
    execute: function () {
      e._RF.push({}, "b97c1Mwt99Flb9rRRJsZ6JJ", "global", void 0), console.log("Global script initd"), t.prototype.touchEndClone = t.prototype._onTouchEnded, t.prototype.clickSoundEffect = !0, t.prototype._onTouchEnded = function (e) {
        this.interactable && this.enabledInHierarchy && this._pressed && this.clickSoundEffect && r.play(i.CLICK), this.touchEndClone(e);
      }, n.ENABLE_MULTI_TOUCH = !1, n.ENABLE_WEBGL_ANTIALIAS = !0, e._RF.pop();
    }
  };
});
