System.register("chunks:///_virtual/settingPanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./switch-button.ts", "./env.ts", "./user-data.ts", "./events.ts", "./panel-manager.ts"], function (e) {
  var t, n, i, o, a, s, l, u, c, h, p, d, f, g, m, v, y;
  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized, a = e.asyncToGenerator;
    }, function (e) {
      s = e.cclegacy, l = e._decorator, u = e.Label, c = e.Node;
    }, function (e) {
      h = e.default;
    }, function (e) {
      p = e.default;
    }, function (e) {
      d = e.env, f = e.EnvMode;
    }, function (e) {
      g = e.userData;
    }, function (e) {
      m = e.operEvent, v = e.default;
    }, function (e) {
      y = e.PanelManager;
    }],
    execute: function () {
      s._RF.push({}, "db7fcP3xc1GNrmKSXKHqs+w", "settingPanel", void 0);

      var b,
          w,
          I,
          P,
          T,
          x,
          S,
          M,
          C,
          _,
          N,
          G,
          L,
          A,
          E,
          R,
          k,
          F,
          D,
          B,
          V,
          z,
          O = l.ccclass,
          H = l.property;

      e("default", (b = O("SettingPanel"), w = H(p), I = H(p), P = H(p), T = H(u), x = H(u), S = H(c), M = H(c), C = H(c), _ = H(c), N = H(c), b((L = t((G = function (e) {
        function t() {
          for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(r)) || this, i(t, "audioBtn", L, o(t)), i(t, "musicBtn", A, o(t)), i(t, "vibrateBtn", E, o(t)), i(t, "varsionLabel", R, o(t)), i(t, "idLabel", k, o(t)), i(t, "layoutNode", F, o(t)), i(t, "gmNode", D, o(t)), i(t, "bgNode", B, o(t)), i(t, "btnNode", V, o(t)), i(t, "gmBtnNode", z, o(t)), t.m_bAudioOn = !0, t.m_bMusicOn = !0, t.m_bVibrateOn = !0, t.isMain = !1, t;
        }

        n(t, e);
        var s,
            l,
            u,
            c = t.prototype;
        return c.init = function (e) {
          null != e && (this.isMain = e.isMain, this.btnNode.active = !this.isMain);
        }, c.start = function () {
          this.gmNode && (this.gmNode.active = d.mode == f.TEST || d.noAds);
          var e = g.getSetting();
          this.m_bAudioOn = e.effectSound, this.m_bMusicOn = e.bgmSound, this.m_bVibrateOn = e.vibrate, this.updateAudioBtn(), this.updateMusicBtn(), this.updateVibrateBtn(), this.varsionLabel.string = "v" + d.version, this.idLabel.string = "ID:" + g.getUid();
        }, c.onAudioBtnTap = function () {
          this.m_bAudioOn = !this.m_bAudioOn, this.updateAudioBtn(), g.setSetting({
            effectSound: this.m_bAudioOn
          });
        }, c.updateAudioBtn = function () {
          null != this.audioBtn && this.audioBtn.setState(this.m_bAudioOn);
        }, c.onMusicBtnTap = (s = a(function () {
          return r._(this, function (e) {
            return this.m_bMusicOn = !this.m_bMusicOn, this.updateMusicBtn(), g.setSetting({
              bgmSound: this.m_bMusicOn
            }), [2];
          });
        }), function () {
          return s.apply(this, arguments);
        }), c.updateMusicBtn = function () {
          null != this.musicBtn && this.musicBtn.setState(this.m_bMusicOn);
        }, c.onVibrateBtnTap = function () {
          this.m_bVibrateOn = !this.m_bVibrateOn, this.updateVibrateBtn(), g.setSetting({
            vibrate: this.m_bVibrateOn
          });
        }, c.updateVibrateBtn = function () {
          null != this.vibrateBtn && this.vibrateBtn.setState(this.m_bVibrateOn);
        }, c.onAgreementBtnTap = function () {}, c.onPrivacyBtnTap = function () {}, c.hideThis = (l = a(function () {
          return r._(this, function (e) {
            switch (e.label) {
              case 0:
                return [4, this.hide()];

              case 1:
                return e.sent(), [2];
            }
          });
        }), function () {
          return l.apply(this, arguments);
        }), c.mainCall = function () {
          this.hideThis(), m.emit({
            action: v.goMain,
            data: {}
          });
        }, c.continueCall = function () {
          this.hideThis();
        }, c.restartCall = function () {
          this.hideThis(), m.emit({
            action: v.restart,
            data: {}
          });
        }, c.developCall = (u = a(function () {
          return r._(this, function (e) {
            switch (e.label) {
              case 0:
                return [4, this.hideThis()];

              case 1:
                return e.sent(), y.ins.open("prefab/panel/developPanel", {
                  isMain: this.isMain
                }, {
                  hideMask: !0
                }), [2];
            }
          });
        }), function () {
          return u.apply(this, arguments);
        }), c.replayGame = function () {
          m.emit({
            action: v.restart,
            data: {}
          });
        }, t;
      }(h)).prototype, "audioBtn", [w], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), A = t(G.prototype, "musicBtn", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), E = t(G.prototype, "vibrateBtn", [P], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), R = t(G.prototype, "varsionLabel", [T], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), k = t(G.prototype, "idLabel", [x], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), F = t(G.prototype, "layoutNode", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), D = t(G.prototype, "gmNode", [M], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), B = t(G.prototype, "bgNode", [C], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), V = t(G.prototype, "btnNode", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), z = t(G.prototype, "gmBtnNode", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), G)) || G)), s._RF.pop();
    }
  };
});
