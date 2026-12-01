System.register("chunks:///_virtual/sound.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./const.ts", "./events.ts", "./user-data.ts", "./resources.ts", "./AudioMgr.ts"], function (e) {
  var t, n, i, a, s, l, c, u, p, d, h;
  return {
    setters: [function (e) {
      t = e.asyncToGenerator;
    }, function (e) {
      n = e.cclegacy, i = e.assetManager, a = e.AudioClip;
    }, function (e) {
      s = e.AdEvent;
    }, function (e) {
      l = e.userEvent, c = e.platformEvent, u = e.adEvent;
    }, function (e) {
      p = e.userData;
    }, function (e) {
      d = e.res;
    }, function (e) {
      h = e.AudioMgr;
    }],
    execute: function () {
      n._RF.push({}, "1dfd7/QcLFMzLP9nNs6gHkC", "sound", void 0);

      var f,
          g = e("Sound", ((f = {}).CLICK = "sound/click", f.PICK_UP = "sound/pick_up", f.PUT_DOWN = "sound/put_down", f.CONNECT = "sound/connect", f.CONNECT2 = "sound/connect2", f.CONNECT3 = "sound/connect3", f.CONNECT4 = "sound/connect4", f.CONNECT5 = "sound/connect5", f.USE_TICKET = "sound/use_ticket", f.SHOW_CAT = "sound/show_cat", f.SHOW_TIPS = "sound/show_tips", f.SHOW_TIME = "sound/show_time", f.GET_TIME = "sound/get_time", f.LOSE = "sound/lose", f.WIN = "sound/win", f.BREAK = "sound/break", f.BGM = "sound/bgm", f));
      e("sound", new (function () {
        function e() {
          var e = this;
          this.bgmID = void 0, this.clips = void 0, this.isSharing = !1, this.isHiding = !1, this.delayKey = null, l.on(function (t) {
            null != t && "setting" === t.kind && e.onBGMSwitchChange();
          }), c.on(function (t) {
            t.onShow ? (e.isHiding = !1, e.onSoundChange()) : t.onHide && (e.isHiding = !0, e.onSoundChange());
          }), u.on(function (t) {
            e.isSharing = t == s.SHARE || t == s.VIDEO, e.onSoundChange();
          }), this.clips = {};
        }

        var n,
            f,
            v,
            m,
            y,
            b = e.prototype;
        return b.onSoundChange = function () {
          clearTimeout(this.delayKey);
          var e = this;
          this.delayKey = setTimeout(function () {
            clearTimeout(e.delayKey), e.delayKey = null, e.isSharing || e.isHiding ? e.stopAll() : e.resumeAll();
          }, 100);
        }, b.resumeAll = function () {
          this.onBGMSwitchChange();
        }, b.stopAll = function () {
          h.inst.stopBgm();
        }, b.play = (n = t(function (e, t) {
          var n, i;
          return o._(this, function (i) {
            switch (i.label) {
              case 0:
                if (void 0 === t && (t = 1), !(!1 !== p.getSetting().effectSound)) return [3, 7];
                if (!(null != e)) return [3, 6];
                if (t = Math.max(1, Math.min(0, t)), !r._(e, a)) return [3, 1];
                return n = e, [3, 5];

              case 1:
                if (!(null != this.clips[e])) return [3, 2];
                return n = this.clips[e], [3, 4];

              case 2:
                return [4, d.loadAudioClip(e)];

              case 3:
                n = i.sent(), this.clips[e] = n, i.label = 4;

              case 4:
                i.label = 5;

              case 5:
                n && (console.log("sound play ", e), h.inst.playOneShot(n, t)), i.label = 6;

              case 6:
                i.label = 7;

              case 7:
                return [2];
            }
          });
        }), function (e, t) {
          return n.apply(this, arguments);
        }), b.playBundle = function (e, t) {
          var n = this,
              r = i.getBundle(e);
          null != r && r.load(t, a, function (e, t) {
            null == e && null != t && n.play(t);
          });
        }, b.playBGM = (f = t(function () {
          var e;
          return o._(this, function (t) {
            switch (t.label) {
              case 0:
                if (!(!1 !== p.getSetting().bgmSound)) return [3, 2];
                return this.bgmID = 0, [4, d.loadAudioClip(g.BGM)];

              case 1:
                (e = t.sent()) && (this.bgmID = 1, h.inst.playBgm(e, 1)), t.label = 2;

              case 2:
                return [2];
            }
          });
        }), function () {
          return f.apply(this, arguments);
        }), b.stopBGM = (v = t(function () {
          return o._(this, function (e) {
            return !1 !== p.getSetting().bgmSound && 0 !== this.bgmID && (h.inst.stopBgm(), this.bgmID = 0), [2];
          });
        }), function () {
          return v.apply(this, arguments);
        }), b.playSpecificBGM = (m = t(function (e) {
          var t;
          return o._(this, function (n) {
            switch (n.label) {
              case 0:
                if (!(!1 !== p.getSetting().bgmSound)) return [3, 6];
                if (!r._(e, a)) return [3, 1];
                return t = e, [3, 5];

              case 1:
                if (!(null != this.clips[e])) return [3, 2];
                return t = this.clips[e], [3, 4];

              case 2:
                return [4, d.loadAudioClip(e)];

              case 3:
                t = n.sent(), this.clips[e] = t, n.label = 4;

              case 4:
                n.label = 5;

              case 5:
                t && (h.inst.playBgm(t, 1), this.bgmID = 1), n.label = 6;

              case 6:
                return [2];
            }
          });
        }), function (e) {
          return m.apply(this, arguments);
        }), b.onBGMSwitchChange = function () {
          var e = 1 == this.bgmID;
          p.getSetting().bgmSound ? e && h.inst.resumeBgm() : e && h.inst.stopBgm();
        }, b.playLongSound = (y = t(function (e, t, n) {
          var i;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                if (void 0 === t && (t = !1), void 0 === n && (n = 1), console.log("sound-stalk-long", e), !(!1 !== p.getSetting().effectSound)) return [3, 6];
                if (!r._(e, a)) return [3, 1];
                return i = e, [3, 5];

              case 1:
                if (!(null != this.clips[e])) return [3, 2];
                return i = this.clips[e], [3, 4];

              case 2:
                return [4, d.loadAudioClip(e)];

              case 3:
                i = o.sent(), this.clips[e] = i, o.label = 4;

              case 4:
                o.label = 5;

              case 5:
                i && h.inst.playLongSound(i, t, n), o.label = 6;

              case 6:
                return [2];
            }
          });
        }), function (e, t, n) {
          return y.apply(this, arguments);
        }), b.stopLong = function () {
          !1 !== p.getSetting().effectSound && h.inst.stopLong();
        }, b.pauseLong = function () {
          h.inst.pauseLong();
        }, b.resumeLong = function () {
          h.inst.resumeLong();
        }, e;
      }())()), n._RF.pop();
    }
  };
});
