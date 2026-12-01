System.register("chunks:///_virtual/game.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./mini-layer.ts", "./panel-manager.ts", "./events.ts", "./layer-manager.ts", "./gameMap.ts", "./common.ts", "./player-info.ts", "./resources.ts", "./toast.ts", "./tool.ts", "./env.ts", "./gameInfo.ts", "./sound.ts", "./mergeParticle.ts", "./main.ts", "./user-data.ts", "./moveIcon.ts", "./httpMsg.ts", "./platform.ts"], function (e) {
  var t, n, i, o, s, l, u, c, h, p, d, f, g, m, v, y, b, w, I, P, T, x, S, M, C, _, N, G, L, A, E, R, k, F, D, B, V;

  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized, s = e.asyncToGenerator;
    }, function (e) {
      l = e.cclegacy, u = e._decorator, c = e.Node, h = e.Prefab, p = e.Label, d = e.Camera, f = e.instantiate, g = e.UIOpacity, m = e.Animation;
    }, function (e) {
      v = e.default;
    }, function (e) {
      y = e.PanelManager;
    }, function (e) {
      b = e.default;
    }, function (e) {
      w = e.LayerManager;
    }, function (e) {
      I = e.gameMap;
    }, function (e) {
      P = e.sleep, T = e.disableAllTouch;
    }, function (e) {
      x = e.playerInfo, S = e.getPropType;
    }, function (e) {
      M = e.res;
    }, function (e) {
      C = e.showToast;
    }, function (e) {
      _ = e.Tool;
    }, function (e) {
      N = e.env, G = e.EnvMode;
    }, function (e) {
      L = e.gameInfo;
    }, function (e) {
      A = e.sound, E = e.Sound;
    }, function (e) {
      R = e.mergeParticle;
    }, function (e) {
      k = e.default;
    }, function (e) {
      F = e.userData;
    }, function (e) {
      D = e.moveIcon;
    }, function (e) {
      B = e.httpMsg;
    }, function (e) {
      V = e.platform;
    }],
    execute: function () {
      l._RF.push({}, "c7256XJKGxI15i5JEGrZj20", "game", void 0);

      var z,
          O,
          H,
          W,
          Y,
          U,
          j,
          K,
          X,
          q,
          J,
          Z,
          Q,
          $,
          ee,
          et,
          en,
          ei,
          er,
          eo,
          ea = u.ccclass,
          es = u.property;
      e("game", (z = ea("game"), O = es(c), H = es(h), W = es(p), Y = es(d), U = es([h]), j = es(c), K = es(c), X = es(c), q = es(c), z(((eo = function (e) {
        function t() {
          for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(r)) || this, i(t, "mapParent", J, o(t)), i(t, "mapPrefab", Z, o(t)), i(t, "lvlLabel", Q, o(t)), i(t, "glowCamera", $, o(t)), i(t, "effectPrefabs", ee, o(t)), i(t, "tipNode", et, o(t)), i(t, "bigIconNode", en, o(t)), i(t, "iconNode", ei, o(t)), i(t, "roadTipNode", er, o(t)), t.curMap = null, t.startPrefabName = "", t.isShowAddTime = !1, t.effectNodes = [], t.isShowTransition = !1, t;
        }

        n(t, e);
        var l,
            u,
            c,
            h,
            d,
            v,
            z,
            O,
            H,
            W,
            Y,
            U,
            j,
            K,
            X,
            q,
            eo = t.prototype;
        return eo.start = function () {
          y.ins.closeAllPanel(), t.ins = this, this.startPrefabName = x.getLvlPrefab();
          var e,
              n = null == (e = this.options) || null == (e = e.lvlPrefabs) ? void 0 : e[0];

          if (n && n.isValid) {
            L.isEnd = !1, x.isGame = !0, this.setHideBtnActive(!1), this.bigIconNode.active = !1;
            var i = f(n);
            this.loadGameMap(i), this.addTool(), this.updateTipBtn(), k.ins.setToolGm(!0, [0, 1, 3, 4, 5, 6, 7]), this.tipNode.active = !1, this.getComponent(g).opacity = 0;
          }
        }, eo.showAnim = (l = s(function () {
          var e, t, n;
          return r._(this, function (i) {
            switch (i.label) {
              case 0:
                (e = this.getComponent(g)).opacity = 0, t = Date.now() + 2e4, i.label = 1;

              case 1:
                if (!(this.isValid && Date.now() < t)) return [3, 4];
                if (null != (n = y.ins.getPanelByPath("prefab/panel/transitionPanel")) && n.node.isValid && n.node.activeInHierarchy) return [2, void (e.opacity = 255)];
                return [4, P(.05)];

              case 2:
                i.sent(), i.label = 3;

              case 3:
                return [3, 1];

              case 4:
                return [2];
            }
          });
        }), function () {
          return l.apply(this, arguments);
        }), eo.setHideBtnActive = function (e) {
          this.hideButtons.forEach(function (t) {
            t.active = e;
          });
        }, eo.addTool = (u = s(function () {
          var e;
          return r._(this, function (t) {
            switch (t.label) {
              case 0:
                if (e = this, N.mode !== G.TEST) return [3, 2];
                return [4, P(1, this)];

              case 1:
                t.sent(), this.addToolButton("选择关卡", function (t) {
                  var n = Number(t.label);
                  n && e.onToLvel(n);
                }), this.addToolButton("下一关", this.onNextLvl.bind(this)), this.addToolButton("上一关", this.onPreLvl.bind(this)), this.addToolButton("减到3秒", function () {
                  var t;
                  null == (t = e.curMap) || null == (t = t.curTime) || t.setRemainingTime(3);
                }), this.addToolButton("完成拼图", function () {
                  var t;
                  null == (t = e.curMap) || t.onFinish();
                }), this.addToolButton("重置数据", function () {
                  x.clearData(), C("清理数据成功,请重启应用!", 1e7), T(!0);
                }), this.createBoolBtns(), t.label = 2;

              case 2:
                return [2];
            }
          });
        }), function () {
          return u.apply(this, arguments);
        }), eo.closeSettlement = function () {
          var e = y.ins.getPanelByPath("prefab/panel/winPanel");
          if (e) return e.setReturnValue(!0), e.hide(), !0;
          var t = y.ins.getPanelByPath("prefab/panel/losePanel");
          return !!t && (t.setReturnValue(!0), t.hide(), !0);
        }, eo.onToLvel = (c = s(function (e) {
          return r._(this, function (t) {
            switch (t.label) {
              case 0:
                if (!(e >= 1)) return [3, 2];
                return [4, B.sendSetLevel(e)];

              case 1:
                t.sent(), t.label = 2;

              case 2:
                return this.closeSettlement() || this.resetLevel(), [2];
            }
          });
        }), function (e) {
          return c.apply(this, arguments);
        }), eo.onNextLvl = (h = s(function () {
          return r._(this, function (e) {
            switch (e.label) {
              case 0:
                return [4, B.sendSetLevel(F.currentLevel + 1)];

              case 1:
                return e.sent(), this.closeSettlement() || this.resetLevel(), [2];
            }
          });
        }), function () {
          return h.apply(this, arguments);
        }), eo.onPreLvl = (d = s(function () {
          return r._(this, function (e) {
            switch (e.label) {
              case 0:
                if (!(F.currentLevel > 1)) return [3, 2];
                return [4, B.sendSetLevel(F.currentLevel - 1)];

              case 1:
                e.sent(), e.label = 2;

              case 2:
                return this.closeSettlement() || this.resetLevel(), [2];
            }
          });
        }), function () {
          return d.apply(this, arguments);
        }), eo.loadGameMap = function (e) {
          var t = f(this.mapPrefab);

          if (t.parent = this.mapParent, this.curMap = t.getComponent(I), e && e.isValid) {
            this.glowCamera && this.curMap.setupGlowCapture(this.glowCamera);
            var n = F.currentLevel;
            this.lvlLabel.string = n.toString(), this.curMap.addMapByNode(e), this.showTransition(e, n), this.breakIcon();
          } else t.destroy();
        }, eo.breakIcon = (v = s(function () {
          return r._(this, function (e) {
            switch (e.label) {
              case 0:
                return [4, P(0, this)];

              case 1:
                return e.sent(), this.curMap.breakIcon(), [2];
            }
          });
        }), function () {
          return v.apply(this, arguments);
        }), eo.showTransition = (z = s(function (e, t) {
          return r._(this, function (n) {
            switch (n.label) {
              case 0:
                return this.isShowTransition = !0, [4, y.ins.open("prefab/panel/transitionPanel", {
                  lvlNode: e,
                  lvl: t
                }, {
                  hideMask: !0
                })];

              case 1:
                return n.sent(), this.showTip(), [4, this.curMap.playShow()];

              case 2:
                return n.sent(), 1 === t && this.curMap.showGuide(), this.setHideBtnActive(!0), this.tipNode.active = 1 != t, this.isShowTransition = !1, [2];
            }
          });
        }), function (e, t) {
          return z.apply(this, arguments);
        }), eo.resetLevel = (O = s(function () {
          var e, t, n, i;
          return r._(this, function (r) {
            switch (r.label) {
              case 0:
                if (this[a("0x6")]) return [3, 3];
                if (e = x.getLvlPrefab(), t = null, e === this.startPrefabName && (i = null == (n = this.options) || null == (n = n.lvlPrefabs) ? void 0 : n[0]) && (t = f(i)), t) return [3, 2];
                return [4, M.loadNode(e, this, {
                  timeOut: 30,
                  mustLoad: !0
                })];

              case 1:
                t = r.sent(), r.label = 2;

              case 2:
                t ? (this.curMap && (_.destoryNode(this.curMap.node), this.curMap = null), L.isEnd = !1, this.isShowAddTime = !1, this.loadGameMap(t)) : (C("关卡资源加载失败！"), this.hideThis()), r.label = 3;

              case 3:
                return [2];
            }
          });
        }), function () {
          return O.apply(this, arguments);
        }), eo.hideThis = function () {
          w.ins.open("prefab/layer/mainLayer", {}, {
            mustOpen: !0
          });
        }, eo.onSetBtnClick = function () {
          y.ins.open("prefab/panel/settingPanel", {
            isMain: !1
          });
        }, eo.onTipBtnClick = function () {
          if (!L.isEnd) {
            var e = L.getTipNum();
            e > 0 ? this.curMap.onTip() && (V.trackEvent("use_prop", {
              prop: "tip"
            }), L.setTipNum(e - 1), this.updateTipBtn()) : this.showGetProp();
          }
        }, eo.showGetProp = (H = s(function () {
          var e;
          return r._(this, function (t) {
            switch (t.label) {
              case 0:
                return [4, y.ins.open("prefab/panel/getPropPanel", {
                  nType: S.tip,
                  iconNode: this.bigIconNode,
                  gameId: 1
                })];

              case 1:
                return (e = t.sent()) && e.values && e.values.suc && (A.play(E.SHOW_TIPS), this.bigIconNode.worldPosition = e.values.wPos, this.getPowerCall(this.bigIconNode)), [2];
            }
          });
        }), function () {
          return H.apply(this, arguments);
        }), eo.getPowerCall = (W = s(function (e) {
          return r._(this, function (t) {
            switch (t.label) {
              case 0:
                if (!(this.isValid && this.node.isValid)) return [3, 2];
                return [4, this.getComponent(D).moveIcon(e, this.iconNode)];

              case 1:
                t.sent(), this.isValid && this.node.isValid && this.updateTipBtn(), t.label = 2;

              case 2:
                return [2];
            }
          });
        }), function (e) {
          return W.apply(this, arguments);
        }), eo.updateTipBtn = function () {
          var e = L.getTipNum(),
              t = this.tipNode.getChildByName("numBg");
          !t.active && e > 0 && (t.active = !0, t.getComponent(m).play("appear")), t.active = e > 0, t.active && (t.getChildByName("num").getComponent(p).string = e.toString());
        }, eo.onDestroy = function () {
          x.isGame = !1, k.ins.setToolGm(!0, [1]), t.ins = null;
        }, eo.goMain = (Y = s(function () {
          return r._(this, function (e) {
            switch (e.label) {
              case 0:
                return V.trackEvent("giveup_game", {
                  level: F.currentLevel,
                  level_progress: x.levelProgress,
                  time: x.curTime
                }), [4, B.sendCompleteLevel(!1)];

              case 1:
                return e.sent(), x.setLvl(0), this.hideThis(), [2];
            }
          });
        }), function () {
          return Y.apply(this, arguments);
        }), eo.onPlatformEvent = function (e) {
          null != e && (e.onShow || e.onHide);
        }, eo.stopTime = function () {
          var e;
          null == (e = this.curMap) || null == (e = e.curTime) || e.setStopTime(x.getStopTime());
        }, eo.showTip = function () {
          var e = x.getShowTip();
          this.roadTipNode.active = e;
        }, eo.onOperEvent = function (e) {
          var t;

          switch (e.action) {
            case b.goMain:
              this.goMain();
              break;

            case b.hideMap:
              this.isValid && this.curMap && this.curMap.isValid && (this.curMap.node.active = !1);
              break;

            case b.upLevel:
              this.onPreLvl();
              break;

            case b.downLevel:
              this.onNextLvl();
              break;

            case b.selectLevel:
              var n = e.data.lvl;
              this.onToLvel(n);
              break;

            case b.updatePos:
              var i = x.getGmTab();
              x.setGmTab(!i), null == (t = this.curMap) || t.updateLabelActive();
              break;

            case b.stopTime:
              var r = x.getStopTime();
              x.setStopTime(!r), this.stopTime();
              break;

            case b.roadTip:
              var o = x.getShowTip();
              x.setShowTip(!o), this.showTip();
          }
        }, eo.onPanelEvent = function (e) {
          var t, n;
          null != e && null == e.comp ? L[a("0x3")] || null == this || null == (t = this.curMap) || null == (t = t.curTime) || t.resumeTime() : null == e || L.isEnd || null == this || null == (n = this.curMap) || null == (n = n.curTime) || n.pauseTime();
        }, eo.showWin = (U = s(function () {
          var e;
          return r._(this, function (t) {
            switch (t.label) {
              case 0:
                if (L.isEnd) return [3, 3];
                return L.isEnd = !0, [4, B.sendCompleteLevel(!0)];

              case 1:
                return t.sent(), [4, y.ins.open("prefab/panel/winPanel", {
                  lvlNode: this.curMap.curLvl.node
                }, {
                  hideMask: !0
                })];

              case 2:
                e = t.sent(), this.isValid && (e && e.values ? this.resetLevel() : this.hideThis()), t.label = 3;

              case 3:
                return [2];
            }
          });
        }), function () {
          return U.apply(this, arguments);
        }), eo.showLose = (j = s(function () {
          var e;
          return r._(this, function (t) {
            switch (t.label) {
              case 0:
                if (L.isEnd) return [3, 3];
                return L.isEnd = !0, [4, B.sendCompleteLevel(!1)];

              case 1:
                return t.sent(), [4, y.ins.open("prefab/panel/losePanel", {}, {
                  hideMask: !0
                })];

              case 2:
                e = t.sent(), this.isValid && (e && e.values ? this.resetLevel() : this.hideThis()), t.label = 3;

              case 3:
                return [2];
            }
          });
        }), function () {
          return j.apply(this, arguments);
        }), eo.showAddTime = (K = s(function () {
          var e, t, n, i;
          return r._(this, function (r) {
            switch (r.label) {
              case 0:
                if (!(!L.isEnd && this.curMap && !this.isShowAddTime) || !(!(e = this.curMap).blockInputAndEndTouch() && !L.isEnd && this.curMap === e)) return [3, 4];
                this.isShowAddTime = !0, e.curTime.pauseTime(), r.label = 1;

              case 1:
                return r.trys.push([1,, 3, 4]), t = e.currentPieceCount, n = e.getMergeNum(), [4, y.ins.open("prefab/panel/addTimePanel", {
                  num: n,
                  count: t
                })];

              case 2:
                if (i = r.sent(), !this.isValid || this.curMap !== e || L.isEnd) return [2];
                return i && i.values ? (A.play(E.GET_TIME), L.addTimeCount += 1, V.trackEvent("use_prop", {
                  prop: "addTime"
                }), e.curTime.addTime(F.basic.gameConfig.levelTimeAd)) : this.showLose(), [3, 4];

              case 3:
                return this.curMap === e && e.isValid && !L.isEnd && e.setInputBlocked(!1), this.isShowAddTime = !1, [7];

              case 4:
                return [2];
            }
          });
        }), function () {
          return K.apply(this, arguments);
        }), eo.playEffect = (X = s(function (e, t) {
          var n, i, o;
          return r._(this, function (r) {
            if (void 0 === t && (t = 0), this.curMap && this.curMap.isValid) {
              for (this.effectNodes[t] || (this.effectNodes[t] = []), n = 0; n < this.effectNodes[t].length; n++) if ((i = this.effectNodes[t][n]) && !i.active) return [2, void this.setTipNode(i, e, t)];

              (o = f(this.effectPrefabs[0])).parent = this.node, this.effectNodes[t].push(o), this.setTipNode(o, e, t);
            }

            return [2];
          });
        }), function (e, t) {
          return X.apply(this, arguments);
        }), eo.setTipNode = (q = s(function (e, t, n) {
          return r._(this, function (n) {
            switch (n.label) {
              case 0:
                return e.worldPosition = t, [4, e.getComponent(R).playAnim()];

              case 1:
                return n.sent(), [2];
            }
          });
        }), function (e, t, n) {
          return q.apply(this, arguments);
        }), t;
      }(v)).ins = null, J = t(eo.prototype, "mapParent", [O], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), Z = t(eo.prototype, "mapPrefab", [H], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), Q = t(eo.prototype, "lvlLabel", [W], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), $ = t(eo.prototype, "glowCamera", [Y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), ee = t(eo.prototype, "effectPrefabs", [U], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return [];
        }
      }), et = t(eo.prototype, "tipNode", [j], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), en = t(eo.prototype, "bigIconNode", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), ei = t(eo.prototype, "iconNode", [X], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), er = t(eo.prototype, "roadTipNode", [q], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), eo)) || eo)), l._RF.pop();
    }
  };
});
