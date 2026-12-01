System.register("chunks:///_virtual/AudioMgr.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (e) {
  var t, n, r, i, o;
  return {
    setters: [function (e) {
      t = e.createClass;
    }, function (e) {
      n = e.cclegacy, r = e.Node, i = e.director, o = e.AudioSource;
    }],
    execute: function () {
      n._RF.push({}, "9d4956fMJ5AConLXP+1g6qW", "AudioMgr", void 0), e("AudioMgr", function () {
        function e() {
          this._audioMuisc = void 0, this._audioSource = void 0;
          var e = new r();
          e.name = "__audioMgr__", i.getScene().addChild(e), i.addPersistRootNode(e), this._audioMuisc = e.addComponent(o), this._audioSource = e.addComponent(o);
        }

        var n = e.prototype;
        return n.playOneShot = function (e, t) {
          void 0 === t && (t = 1), this._audioSource.playOneShot(e, t);
        }, n.playBgm = function (e, t) {
          void 0 === t && (t = 1), this.playLong(this._audioMuisc, e, t);
        }, n.stopBgm = function () {
          this._audioMuisc.stop();
        }, n.pauseBgm = function () {
          this._audioMuisc.pause();
        }, n.resumeBgm = function () {
          this._audioMuisc.playing || this._audioMuisc.play();
        }, n.playLongSound = function (e, t, n) {
          void 0 === t && (t = !1), void 0 === n && (n = 1), this.playLong(this._audioSource, e, n, t);
        }, n.playLong = function (e, t, n, r) {
          void 0 === n && (n = 1), void 0 === r && (r = !0), e.stop(), e.clip = t, e.play(), e.loop = r, e.volume = n;
        }, n.stopLong = function () {
          this._audioSource.stop();
        }, n.pauseLong = function () {
          this._audioSource.pause();
        }, n.resumeLong = function () {
          this._audioSource.playing || this._audioSource.play();
        }, n.isLongPlaying = function () {
          return this._audioSource.playing;
        }, t(e, null, [{
          key: "inst",
          get: function () {
            return null == this._inst && (this._inst = new e()), this._inst;
          }
        }]), e;
      }())._inst = void 0, n._RF.pop();
    }
  };
});
