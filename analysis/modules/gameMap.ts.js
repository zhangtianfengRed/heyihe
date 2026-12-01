System.register("chunks:///_virtual/gameMap.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gameItem.ts", "./tool.ts", "./gamePosition.ts", "./gamePiecePolygon.ts", "./gameLvl.ts", "./common.ts", "./game.ts", "./gameTime.ts", "./gameInfo.ts", "./player-info.ts", "./main.ts", "./sound.ts", "./platform.ts", "./platform-const.ts", "./LevelRender.ts", "./PolygonSprite.ts", "./pieceGroup.ts", "./gameGuide.ts", "./toast.ts", "./user-data.ts"], function (e) {
  var t, n, i, o, s, l, u, c, h, p, d, f, g, m, v, y, b, w, I, P, T, x, S, M, C, _, N, G, L, A, E, R, k, F, D, B, V, z, O, H, W, Y, U, j, K, X, q;

  return {
    setters: [function (e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized, s = e.createForOfIteratorHelperLoose, l = e.asyncToGenerator;
    }, function (e) {
      u = e.cclegacy, c = e._decorator, h = e.Node, p = e.Prefab, d = e.Sprite, f = e.Label, g = e.CCFloat, m = e.Vec2, v = e.RenderTexture, y = e.SpriteFrame, b = e.screen, w = e.UITransform, I = e.UIOpacity, P = e.Widget, T = e.Vec3, x = e.instantiate, S = e.tween, M = e.Component;
    }, function (e) {
      C = e.gameItem;
    }, function (e) {
      _ = e.Tool;
    }, function (e) {
      N = e.gamePosition;
    }, function (e) {
      G = e.gamePiecePolygon;
    }, function (e) {
      L = e.gameLvl;
    }, function (e) {
      A = e.shuffleArr, E = e.randomInt, R = e.sleep;
    }, function (e) {
      k = e.game;
    }, function (e) {
      F = e.gameTime;
    }, function (e) {
      D = e.gameInfo;
    }, function (e) {
      B = e.playerInfo;
    }, function (e) {
      V = e.default;
    }, function (e) {
      z = e.Sound, O = e.sound;
    }, function (e) {
      H = e.platform;
    }, function (e) {
      W = e.VibrateType;
    }, function (e) {
      Y = e.setLevelRenderParticipation;
    }, function (e) {
      U = e.PolygonSprite;
    }, function (e) {
      j = e.pieceGroup;
    }, function (e) {
      K = e.gameGuide;
    }, function (e) {
      X = e.showToast;
    }, function (e) {
      q = e.userData;
    }],
    execute: function () {
      u._RF.push({}, "2fe00AtcrVFIbtmDH1h0g64", "gameMap", void 0);

      var J,
          Z,
          Q,
          $,
          ee,
          et,
          en,
          ei,
          er,
          eo,
          ea,
          es,
          el,
          eu,
          ec,
          eh,
          ep,
          ed,
          ef,
          eg,
          em,
          ev,
          ey,
          eb,
          ew,
          eI,
          eP,
          eT,
          ex,
          eS,
          eM,
          eC,
          e_,
          eN,
          eG,
          eL,
          eA,
          eE,
          eR,
          ek,
          eF = c.ccclass,
          eD = c.property;
      e("gameMap", (J = eF("gameMap"), Z = eD(h), Q = eD(h), $ = eD(p), ee = eD(F), et = eD(d), en = eD(U), ei = eD(U), er = eD(p), eo = eD(f), ea = eD(K), es = eD(h), el = eD(g), eu = eD(g), ec = eD(g), eh = eD(g), ep = eD(g), ed = eD(g), ef = eD(g), eg = eD(g), J((ev = t((em = function (e) {
        function t() {
          for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];

          return t = e.call.apply(e, [this].concat(r)) || this, i(t, "pieceNode", ev, o(t)), i(t, "mapNode", ey, o(t)), i(t, "itemPrefab", eb, o(t)), i(t, "curTime", ew, o(t)), i(t, "glowSprite", eI, o(t)), i(t, "shadowSprite", eP, o(t)), i(t, "shadowSprite2", eT, o(t)), i(t, "pieceGroupPrefab", ex, o(t)), i(t, "nameLabel", eS, o(t)), i(t, "guide", eM, o(t)), i(t, "labelNode", eC, o(t)), i(t, "adsorbDis", e_, o(t)), i(t, "selectUpY", eN, o(t)), i(t, "selectUpTime", eG, o(t)), i(t, "winMoveTime", eL, o(t)), i(t, "winShowTime", eA, o(t)), i(t, "hitDir", eE, o(t)), i(t, "tipMoveTime", eR, o(t)), i(t, "showMoveTime", ek, o(t)), t.pieceItems = [], t.pieceGroupMap = new Map(), t.selectionLifts = new Map(), t.isBroken = !1, t.isCompleted = !1, t.canInteract = !1, t.currentPieceCount = 0, t.currentSeed = 0, t.activeGroupId = -1, t.isInputBlocked = !1, t.isMergeAnimating = !1, t.isFinishWinPendingTouchEnd = !1, t.lastTouchPosition = new m(), t.iconSprite = null, t.curLvl = null, t.glowCamera = null, t.canvasCamera = null, t.glowTexture = null, t.glowFrame = null, t.connectSounds = [z.CONNECT, z.CONNECT2, z.CONNECT3, z.CONNECT4, z.CONNECT5], t.glowGroupId = -1, t.glowGroupId2 = -1, t.tipGlowGroupIds = null, t.connectSoundIdx = 0, t.lastConnectSuccessAt = 0, t;
        }

        n(t, e);
        var u,
            c,
            p,
            f,
            g,
            M = t.prototype;
        return M.start = function () {
          this.guide.node.active = !1;
        }, M.setupGlowCapture = function (e) {
          this.glowCamera = e, this.canvasCamera = V.ins.mainCamera, this.glowCamera.enabled = !1, this.glowCamera.priority = V.ins.mainCamera.priority - 1, this.glowSprite.node.active = !1, this.shadowSprite.node.active = !1, this.shadowSprite2.node.active = !1, Y(this.shadowSprite.node, !1), Y(this.shadowSprite2.node, !1), this.glowSprite.node.setSiblingIndex(this.mapNode.parent.getSiblingIndex()), this.glowTexture = new v(), this.glowFrame = new y(), this.glowFrame.packable = !1;
          var t,
              n = b.windowSize,
              i = Math.min(1, 1024 / Math.max(n.width, n.height)),
              r = Math.max(1, Math.round(n.width * i)),
              o = Math.max(1, Math.round(n.height * i));
          this.glowTexture.window ? this.glowTexture.width === r && this.glowTexture.height === o || (this.glowTexture.resize(r, o), this.glowFrame.reset({
            texture: this.glowTexture
          })) : this.glowTexture.reset({
            width: r,
            height: o
          }), this.resizeGlowCapture(), this.glowFrame.texture = this.glowTexture, this.glowSprite.spriteFrame = this.glowFrame, this.glowSprite.sizeMode = d.SizeMode.CUSTOM, null == (t = this.glowSprite.getMaterialInstance(0)) || t.recompileShaders({
            USE_TEXTURE: !0,
            SAMPLE_FROM_RT: !0
          });
          var a = 2 * this.canvasCamera.orthoHeight;
          this.glowSprite.node.getComponent(w).setContentSize(a * r / o, a), this.glowSprite.getMaterialInstance(0).setProperty("glowSpriteSize", new m(a * r / o, a));
          var s = this.canvasCamera.node.worldPosition;
          this.glowCamera.node.setWorldPosition(s);
        }, M.resizeGlowCapture = function () {
          this.glowCamera.targetTexture = this.glowTexture;
          var e = this.canvasCamera.node.worldPosition;
          this.glowSprite.node.setWorldPosition(e.x, e.y, 0);
        }, M.lateUpdate = function () {
          var e, t;

          if (this.activeGroupId >= 0 && (null == (e = this.glowCamera) ? void 0 : e.targetTexture) === this.glowTexture) {
            var n = this.canvasCamera.node.worldPosition;
            this.glowSprite.node.setWorldPosition(n.x, n.y, 0), this.alignGlowMask(this.getGroupItems(this.activeGroupId)[0]);
          }

          if (this.tipGlowGroupIds && (null == (t = this.glowCamera) ? void 0 : t.targetTexture) === this.glowTexture) {
            var i = this.canvasCamera.node.worldPosition;
            this.glowSprite.node.setWorldPosition(i.x, i.y, 0), this.alignGlowMask(this.getGroupItems(this.tipGlowGroupIds[0])[0], this.shadowSprite), this.alignGlowMask(this.getGroupItems(this.tipGlowGroupIds[1])[0], this.shadowSprite2);
          }
        }, M.addMapByNode = function (e) {
          e.addComponent(I).opacity = 0, e.parent = this.node, this.curLvl = e.getComponent(L), this.iconSprite = null == (t = this.curLvl) ? void 0 : t.icon;
          var t,
              n = V.ins.safe.getComponent(P),
              i = this.mapNode.parent.getComponent(P);
          i.top = n.top, i.updateAlignment(), this.mapNode.getComponent(P).updateAlignment(), this.shadowSprite.spriteFrame = this.iconSprite.spriteFrame, this.shadowSprite2.spriteFrame = this.iconSprite.spriteFrame;
        }, M.getPieceCount = function () {
          var e = B.getLvlInfo();
          return this.nameLabel.string = e.name, this.labelNode.active = 1 === (null == e ? void 0 : e.text_show), e.block;
        }, M.getSeeds = function () {
          return B.getLvlInfo().seeds;
        }, M.playShow = (u = l(function () {
          var e, t, n, i, o, a, s, l, u;
          return r._(this, function (r) {
            switch (r.label) {
              case 0:
                if (!((t = null == (e = this.mapNode) ? void 0 : e.getComponent(w)) && this.pieceItems.length)) return [3, 4];
                n = t.width * (.5 - t.anchorPoint.x), i = t.height * (.5 - t.anchorPoint.y), o = .5 * Math.min(300, t.width), a = .5 * Math.min(300, t.height), s = this.pieceItems.filter(function (e) {
                  var t;
                  return null == e || null == (t = e.node) ? void 0 : t.isValid;
                }).map(function (e) {
                  var t = e.node,
                      r = t.position.clone(),
                      s = e.getMapCenter();
                  return t.setPosition(r.x + n + (2 * Math.random() - 1) * o - s.x, r.y + i + (2 * Math.random() - 1) * a - s.y, r.z), {
                    node: t,
                    target: r
                  };
                }), l = Math.max(0, this.showMoveTime), u = this.canInteract, this.canInteract = !1, r.label = 1;

              case 1:
                if (r.trys.push([1,, 3, 4]), 0 === l) return [2, void s.forEach(function (e) {
                  var t = e.node,
                      n = e.target;
                  return t.setPosition(n);
                })];
                return [4, Promise.all(s.map(function (e) {
                  var t = e.node,
                      n = e.target;
                  return new Promise(function (e) {
                    S(t).to(l, {
                      position: n
                    }, {
                      easing: "quadOut"
                    }).call(function () {
                      return e();
                    }).start();
                  });
                }))];

              case 2:
                return r.sent(), [3, 4];

              case 3:
                return this.canInteract = u, [7];

              case 4:
                return [2];
            }
          });
        }), function () {
          return u.apply(this, arguments);
        }), M.breakIcon = function () {
          var e;

          if (!this.isBroken && this.mapNode && this.itemPrefab && this.iconSprite && this.iconSprite.spriteFrame) {
            var t = this.pieceNode.getComponent(w),
                n = G.createBreakOutline(this.curLvl, t);

            if (!(n.length < 3)) {
              this.currentSeed = this.createLevelSeed(), console.log("this.currentSeed.........", this.currentSeed), this.currentPieceCount = this.getPieceCount();
              var i = G.createBreakHoles(this.curLvl, t),
                  r = null == (e = B.getLvlInfo()) ? void 0 : e.prefab,
                  o = G.createPiecesByOutline(this.currentPieceCount, n, this.currentSeed, i, "gameLvl1" !== r && "gameLvl2" !== r);

              if (o.length) {
                this.currentPieceCount = o.length;
                var a = this.mapNode.getComponent(w),
                    s = new T(1, 1, 1),
                    l = E(1, 1e7),
                    u = N.createBreakPositions(o.map(function (e) {
                  return e.polygon;
                }), a, 0, s, l),
                    c = q.currentLevel;
                1 === c && (this.adsorbDis = 40);
                var h = {
                  1: new m(.8, .2 + .101),
                  5: new m(.2, .347)
                },
                    p = 1 === c ? [new m(.2, .85), new m(.8, .85), new m(.2, .7), new m(.8, .7)] : [];
                [0, 2, 3, 4].forEach(function (e, t) {
                  h[e] = p[t];
                });

                for (var d = 0; d < o.length; d++) {
                  var f = o[d],
                      g = x(this.itemPrefab),
                      v = g.getComponent(C);
                  if (!v || (this.mapNode.addChild(g), !v.initialize(this.iconSprite, f.polygon, d, f.neighbors))) return g.destroy(), void this.clearBreakPieces();
                  this.pieceItems.push(v);
                  var y = u[d],
                      b = 1 === c ? h[d] : null;
                  b && (y = this.getGuidePos(a, f, b, y)), g.setPosition(y);
                }

                var I = [].concat(this.pieceItems);
                A(I);

                for (var P = 0; P < I.length; P++) I[P].setNumLabel(P);

                return this.pieceItems.length === this.currentPieceCount && (this.isBroken = !0, this.refreshLevelProgress(), this.iconSprite.node.active = !1, B.curTime = 0, D.addTimeCount = 0, this.curTime.startTime(), this.canInteract = !0, this.updateLabelActive()), o;
              }
            }
          }
        }, M.getGuidePos = function (e, t, n, i) {
          for (var r, o = -e.width * e.anchorPoint.x + this.adsorbDis, a = e.width * (1 - e.anchorPoint.x) - this.adsorbDis, l = -e.height * e.anchorPoint.y + this.adsorbDis, u = e.height * (1 - e.anchorPoint.y) - this.adsorbDis, c = Number.POSITIVE_INFINITY, h = Number.NEGATIVE_INFINITY, p = Number.POSITIVE_INFINITY, d = Number.NEGATIVE_INFINITY, f = s(t.polygon); !(r = f()).done;) {
            var g = r.value;
            c = Math.min(c, g.x), h = Math.max(h, g.x), p = Math.min(p, g.y), d = Math.max(d, g.y);
          }

          var m = .5 * (c + h),
              v = .5 * (p + d),
              y = o + (a - o) * n.x - m,
              b = l + (u - l) * n.y - v;
          return new T(Math.max(o - c, Math.min(a - h, y)), Math.max(l - p, Math.min(u - d, b)), i.z);
        }, M.clearBreakPieces = function () {
          this.setGuideHighlight(null), this.resetSelectionLifts(), this.setGroupGlowVisible(this.activeGroupId, !1), this.activeGroupId >= 0 && this.setGroupRenderParticipation(this.getGroupItems(this.activeGroupId), !0), Y(this[a("0x4")].node, !0), this.pieceItems.forEach(function (e) {
            return e.node.destroy();
          });

          for (var e, t = s(this.pieceGroupMap.values()); !(e = t()).done;) e.value.node.destroy();

          this.pieceGroupMap.clear(), this.pieceItems.length = 0, this.shadowSprite.node.active = !1, this.shadowSprite2.node.active = !1, this.tipGlowGroupIds = null, this.glowGroupId = -1, this.glowGroupId2 = -1, this.currentPieceCount = 0, B.levelProgress = 0, this.activeGroupId = -1, this.canInteract = !1, this.isBroken = !1, this.isCompleted = !1, this.isFinishWinPendingTouchEnd = !1, this.connectSoundIdx = 0, this.lastConnectSuccessAt = 0;
        }, M.createLevelSeed = function () {
          var e = this.getSeeds();
          if ("number" == typeof e) return e;
          var t = e.split("|");
          return -1 === D.seedIndex ? D.seedIndex = E(0, t.length - 1) : (D.seedIndex++, D.seedIndex >= t.length && (D.seedIndex = 0)), Number(t[D.seedIndex]);
        }, M.touchOneItem = function (e, t) {
          if (null == (n = this.guide) || n.onPieceSelected(), this.activeGroupId >= 0) {
            this.setGroupGlowVisible(this.activeGroupId, !1);
            var n,
                i = this.getGroupItems(this.activeGroupId);
            this.setGroupRenderParticipation(i, !0), this.setGroupLift(i, 0);
          }

          this.activeGroupId = e.groupId, this.lastTouchPosition.set(t), this.bringGroupToFront(this.activeGroupId), this.setGroupGlowVisible(this.activeGroupId, !0);
          var r = this.getGroupItems(this.activeGroupId);
          this.setGroupRenderParticipation(r, !1), Y(this.glowSprite.node, !1), this.setGroupLift(r, this.selectUpY), O.play(z.PICK_UP), H.vibrate(W.SHORT);
        }, M.onTip = function () {
          if (!this.isBroken || !this.canInteract || this.isCompleted || this.isInputBlocked || this.isMergeAnimating || this.activeGroupId >= 0) return !1;
          this.isInputBlocked = !0;
          var e = this.findTipCandidate();
          return e ? this.moveTipItem(e) : (this.isInputBlocked = !1, X("没有找到可合成的碎片"), !1);
        }, M.moveTipItem = function (e) {
          var t,
              n = this,
              i = null == (t = this.mapNode) ? void 0 : t.getComponent(w),
              r = e.movingItem.groupId,
              o = e.otherGroupId,
              a = this.getGroupItems(r),
              s = this.getGroupItems(o);
          if (!i || !a.length || !s.length) return this.isInputBlocked = !1, X("计算提示位置失败"), !1;

          var l = new m(e.otherItem.node.position.x - e.movingItem.node.position.x, e.otherItem.node.position.y - e.movingItem.node.position.y),
              u = [].concat(a.map(function (e) {
            var t = e.getMapBounds();
            return {
              minX: t.minX + l.x,
              maxX: t.maxX + l.x,
              minY: t.minY + l.y,
              maxY: t.maxY + l.y
            };
          }), s.map(function (e) {
            return e.getMapBounds();
          })),
              c = this.getBoundsCenterOffset(u, this.getMapCenter(i)),
              h = N.clampGroupDelta(u, c, i),
              p = new m(l.x + h.x, l.y + h.y),
              d = function (e) {
            e <= 0 || (n.moveGroup(a, new m(p.x * e, p.y * e)), n.moveGroup(s, new m(h.x * e, h.y * e)));
          };

          this.bringGroupToFront(r), this.setGroupRenderParticipation(a, !1), this.bringGroupToFront(o), this.setGroupRenderParticipation(s, !1), this.setGroupLift(a, this.selectUpY), this.setGroupLift(s, this.selectUpY), this.setTipGlowVisible(r, o, !0);
          var f = {
            value: 0
          },
              g = 0;
          return S(f).delay(Math.max(0, this.selectUpTime)).to(this.tipMoveTime, {
            value: 1
          }, {
            onUpdate: function () {
              d(f.value - g), g = f.value;
            }
          }).call(function () {
            d(1 - g), n.setGroupLift(a, 0), n.setGroupLift(s, 0);
          }).delay(Math.max(0, this.selectUpTime)).call(function () {
            n.shadowSprite.node.active = !1, n.shadowSprite2.node.active = !1, n.touchTipMerge(r, o);
          }).start(), !0;
        }, M.touchTipMerge = (c = l(function (e, t) {
          var n;
          return r._(this, function (i) {
            switch (i.label) {
              case 0:
                if (!this.isBroken || this.isCompleted || e === t || !this.getGroupItems(e).length || !this.getGroupItems(t).length) return [2, (this.isInputBlocked = !1, void this.finishTipGlow(e, t))];
                i.label = 1;

              case 1:
                if (i.trys.push([1,, 3, 4]), !(n = this.trySnapGroup(e, t)).merged) return [2];
                return [4, this.playMergeAnim(e, n)];

              case 2:
                return i.sent(), [3, 4];

              case 3:
                return this.finishTipGlow(e, t), this.isInputBlocked = !1, [7];

              case 4:
                return [2];
            }
          });
        }), function (e, t) {
          return c.apply(this, arguments);
        }), M.findTipCandidate = function () {
          for (var e, t = null, n = s(this.pieceItems); !(e = n()).done;) for (var i, r = e.value, o = s(r.neighborIds); !(i = o()).done;) {
            var a = i.value,
                l = this.pieceItems[a];

            if (l && r.groupId !== l.groupId) {
              var u = new m(l.node.position.x - r.node.position.x, l.node.position.y - r.node.position.y),
                  c = u.length();
              (!t || c < t.distance) && (t = {
                movingItem: r,
                otherItem: l,
                otherGroupId: l.groupId,
                delta: u,
                distance: c
              });
            }
          }

          return t;
        }, M.onFinish = function () {
          var e,
              t = null == (e = this.mapNode) ? void 0 : e.getComponent(w);

          if (this.isBroken && this.pieceItems.length && t && !this.isMergeAnimating && !this.isInputBlocked) {
            this.resetSelectionLifts(), this.activeGroupId >= 0 && (this.setGroupGlowVisible(this.activeGroupId, !1), this.activeGroupId = -1), Y(this.glowSprite.node, !0);

            for (var n = this.pieceItems.map(function (e) {
              var t = e.getMapBounds(),
                  n = e.node.position;
              return {
                minX: t.minX - n.x,
                maxX: t.maxX - n.x,
                minY: t.minY - n.y,
                maxY: t.maxY - n.y
              };
            }), i = this.getBoundsCenterOffset(n, this.getMapCenter(t)), r = this.pieceItems[0].groupId, o = 0, a = Array.from(new Set(this.pieceItems.map(function (e) {
              return e.groupId;
            }))); o < a.length; o++) {
              var l = a[o];

              if (l !== r) {
                for (var u, c = s(this.getGroupItems(l)); !(u = c()).done;) u.value.groupId = r;

                this.attachGroupSprites(r, l);
              }
            }

            for (var h, p = s(this.pieceItems); !(h = p()).done;) {
              var d = h.value,
                  f = d.node.position;
              d.moveBy(new m(i.x - f.x, i.y - f.y));
            }

            this.updateGroupVisibleEdges(r), this.setGroupRenderParticipation(this.pieceItems, !1), this.isCompleted = !0, this.refreshLevelProgress(), this.canInteract = !1, this.isInputBlocked = !1, this.isFinishWinPendingTouchEnd = !0;
          }
        }, M.getMapCenter = function (e) {
          return new m(e.width * (.5 - e.anchorPoint.x), e.height * (.5 - e.anchorPoint.y));
        }, M.getBoundsCenterOffset = function (e, t) {
          if (!e.length) return new m();

          for (var n, i = Number.POSITIVE_INFINITY, r = Number.NEGATIVE_INFINITY, o = Number.POSITIVE_INFINITY, a = Number.NEGATIVE_INFINITY, l = s(e); !(n = l()).done;) {
            var u = n.value;
            i = Math.min(i, u.minX), r = Math.max(r, u.maxX), o = Math.min(o, u.minY), a = Math.max(a, u.maxY);
          }

          return new m(t.x - .5 * (i + r), t.y - .5 * (o + a));
        }, M.onTouchStart = function (e) {
          if (!this.isInputBlocked && !this.isMergeAnimating && this.isBroken && !this.isCompleted && this.canInteract) {
            var t = this.getTouchPosition(e),
                n = this.hitTest(t);
            n && this.touchOneItem(n, t);
          }
        }, M.onTouchMove = function (e) {
          if (!(this.isInputBlocked || this.isMergeAnimating || this.isCompleted)) {
            var t = this.getTouchPosition(e);

            if (this.activeGroupId < 0) {
              var n = this.getTouchPosition(e),
                  i = this.hitTest(n);
              if (!i) return;
              this.touchOneItem(i, n);
            }

            var r = this.mapNode.getComponent(w),
                o = new m(t.x - this.lastTouchPosition.x, t.y - this.lastTouchPosition.y),
                a = this.getGroupItems(this.activeGroupId),
                s = N.clampGroupDelta(a.map(function (e) {
              return e.getMapBounds();
            }), o, r);
            this.moveGroup(a, s), this.alignGlowMask(a[0]), this.lastTouchPosition.x += s.x, this.lastTouchPosition.y += s.y;
          }
        }, M.onTouchEnd = function (e) {
          if (this.isFinishWinPendingTouchEnd) return this.isFinishWinPendingTouchEnd = !1, void this.showWin();
          this.finishActiveTouch();
        }, M.blockInputAndEndTouch = function () {
          return this.isInputBlocked = !0, this.finishActiveTouch(), this.isCompleted;
        }, M.setInputBlocked = function (e) {
          this.isInputBlocked = e, e && this.finishActiveTouch();
        }, M.finishActiveTouch = (p = l(function () {
          var e, t, n, i, o;
          return r._(this, function (r) {
            if (!(this.activeGroupId < 0)) {
              if (n = this.activeGroupId, i = this.getGroupItems(n), o = this.trySnapGroup(n), this.setGroupGlowVisible(n, !1), this.setGroupRenderParticipation(i, !0), Y(this.glowSprite.node, !0), this.activeGroupId = -1, !o.merged) return [2, (this.setGroupLift(i, 0), O.play(z.PUT_DOWN), void (null == (t = this.guide) || t.onPieceReleased(!1)))];
              null == (e = this.guide) || e.onPieceReleased(!0), this.resetSelectionLifts(), this.playMergeAnim(n, o);
            }

            return [2];
          });
        }), function () {
          return p.apply(this, arguments);
        }), M.playMergeAnim = (f = l(function (e, t) {
          var n, i, o, a, l, u, c, h, p;
          return r._(this, function (r) {
            switch (r.label) {
              case 0:
                n = this.pieceGroupMap.get(e), this.isMergeAnimating = !0, r.label = 1;

              case 1:
                if (r.trys.push([1,, 6, 7]), !n) return [3, 3];

                if (i = this.getGroupItems(e), o = this.mapNode.getComponent(w), a = i.map(function (e) {
                  return e.getRenderMapPolygon();
                }), l = n.getPolygonCenterWorld(a, o)) {
                  for (c = [], h = s(i); !(u = h()).done;) p = u.value, c.push(p.iconSprite.node, p.shadowSprite.node, p.numLabel.node);

                  n.setPivotWorldPosition(l, c);
                }

                return [4, n.playAnim(t.edgeCenterWorld)];

              case 2:
                r.sent(), r.label = 3;

              case 3:
                if (!this.isCompleted) return [3, 5];
                return [4, this.showWin()];

              case 4:
                r.sent(), r.label = 5;

              case 5:
                return [3, 7];

              case 6:
                return this.isMergeAnimating = !1, [7];

              case 7:
                return [2];
            }
          });
        }), function (e, t) {
          return f.apply(this, arguments);
        }), M.setGroupRenderParticipation = function (e, t) {
          for (var n, i = s(e); !(n = i()).done;) {
            var r = n.value,
                o = t && !this.pieceGroupMap.has(r.groupId);
            Y(r.shadowSprite.node, o), Y(r.numLabel.node, o), Y(r.iconSprite.node, o);
          }
        }, M.getTouchPosition = function (e) {
          var t = e.getUILocation(),
              n = this.mapNode.getComponent(w).convertToNodeSpaceAR(new T(t.x, t.y, 0));
          return new m(n.x, n.y);
        }, M.hitTest = function (e) {
          for (var t, n = this, i = [].concat(this.pieceItems).sort(function (e, t) {
            var i,
                r,
                o = (null == (i = n.pieceGroupMap.get(e.groupId)) ? void 0 : i.node) || e.node;
            return ((null == (r = n.pieceGroupMap.get(t.groupId)) ? void 0 : r.node) || t.node).getSiblingIndex() - o.getSiblingIndex() || t.iconSprite.node.getSiblingIndex() - e.iconSprite.node.getSiblingIndex();
          }), r = s(i); !(t = r()).done;) {
            var o = t.value;
            if (o.containsMapPoint(e)) return o;
          }

          for (var a, l = null, u = Number.POSITIVE_INFINITY, c = s(i); !(a = c()).done;) {
            var h = a.value,
                p = m.distance(e, h.getMapCenter());
            p < u && (l = h, u = p);
          }

          return u <= this.hitDir ? l : null;
        }, M.getGroupItems = function (e) {
          return this.pieceItems.filter(function (t) {
            return t.groupId === e;
          });
        }, M.setGroupGlowVisible = function (e, t) {
          if (!(e < 0)) {
            var n = this.glowCamera && this.glowCamera.targetTexture === this.glowTexture,
                i = this.getGroupItems(e),
                r = t && !!n && this.prepareGlowMask(i, e);

            if (r) {
              var o = this.pieceGroupMap.get(e),
                  a = i[0],
                  s = (null == o ? void 0 : o.node) || (null == a ? void 0 : a.node),
                  l = (null == o ? void 0 : o.icons) || (null == a ? void 0 : a.iconSprite.node);
              s && l && (this.glowSprite.node.setParent(s, !0), this.glowSprite.node.setSiblingIndex(l.getSiblingIndex()), this.resizeGlowCapture());
            } else this.glowSprite.node.parent !== this.node && (this.glowSprite.node.setParent(this.node, !0), this.glowSprite.node.setSiblingIndex(this.mapNode.parent.getSiblingIndex()));

            this.glowSprite.node.active = r, this.shadowSprite.node.active = r, this.shadowSprite2.node.active = !1, this.tipGlowGroupIds = null, n && (this.glowCamera.enabled = r);
          }
        }, M.setTipGlowVisible = function (e, t, n) {
          var i = this.glowCamera && this.glowCamera.targetTexture === this.glowTexture;

          if (n && i) {
            var r = this.getGroupItems(e),
                o = this.getGroupItems(t),
                a = this.prepareGlowMask(r, e, this.shadowSprite),
                s = this.prepareGlowMask(o, t, this.shadowSprite2),
                l = a && s;

            if (l) {
              if (this.tipGlowGroupIds = [e, t], this.shadowSprite.node.active = l, this.shadowSprite2.node.active = l, this.glowSprite.node.active = l, Y(this.glowSprite.node, !1), l) {
                var u = this.pieceGroupMap.get(e),
                    c = r[0],
                    h = (null == u ? void 0 : u.node) || (null == c ? void 0 : c.node),
                    p = (null == u ? void 0 : u.icons) || (null == c ? void 0 : c.iconSprite.node);
                h && p && (this.glowSprite.node.setParent(h, !0), this.glowSprite.node.setSiblingIndex(p.getSiblingIndex()), this.resizeGlowCapture());
              }

              this.glowCamera.enabled = l;
            } else this.finishTipGlow(e, t);
          } else this.finishTipGlow(e, t);
        }, M.finishTipGlow = function (e, t) {
          var n;
          this.tipGlowGroupIds = null, this.shadowSprite.node.active = !1, this.shadowSprite2.node.active = !1, this.glowSprite.node.active = !1, this.glowGroupId = -1, this.glowGroupId2 = -1, (null == (n = this.glowCamera) ? void 0 : n.targetTexture) === this.glowTexture && (this.glowCamera.enabled = !1), this.glowSprite.node.parent !== this.node && (this.glowSprite.node.setParent(this[a("0x1")], !0), this.glowSprite.node.setSiblingIndex(this.mapNode.parent.getSiblingIndex())), e >= 0 && this.setGroupRenderParticipation(this.getGroupItems(e), !0), t >= 0 && t !== e && this.setGroupRenderParticipation(this.getGroupItems(t), !0), Y(this.glowSprite.node, !0);
        }, M.setGuideHighlight = function (e) {
          if (!(null === e || this.activeGroupId >= 0)) {
            var t = this.pieceItems.find(function (t) {
              return t.pieceId === e;
            });
            t && this.setGroupGlowVisible(t.groupId, !0);
          }
        }, M.alignGlowMask = function (e, t) {
          var n;

          if (void 0 === t && (t = this.shadowSprite), e && null != (n = t) && n.node.active) {
            var i = e.iconSprite.node;
            t.node.setWorldPosition(i.worldPosition);
          }
        }, M.prepareGlowMask = function (e, t, n) {
          if (void 0 === n && (n = this.shadowSprite), !e.length || null == (i = n) || !i.node) return !1;
          var i,
              r,
              o,
              a = n === this.shadowSprite2;
          if ((a ? this.glowGroupId2 : this.glowGroupId) === t) return !0;
          a ? this.glowGroupId2 = t : this.glowGroupId = t;
          var s = null == (r = e[0]) ? void 0 : r.iconSprite,
              l = null == (o = n) ? void 0 : o.node.getComponent(w);
          n.node.setWorldPosition(s.node.worldPosition);
          var u = e.map(function (e) {
            var t = e.iconSprite,
                n = t.node.getComponent(w);
            return t.polygonPoints.map(function (e) {
              var t = n.convertToWorldSpaceAR(new T(e.x, e.y, 0)),
                  i = l.convertToNodeSpaceAR(t);
              return new m(i.x, i.y);
            });
          });
          return 1 === e.length ? (n.setPolygonPoints(u[0]), !0) : n.setCapturePolygons(u);
        }, M.setGroupLift = function (e, t) {
          for (var n, i = this, r = s(e); !(n = r()).done;) (function () {
            var e,
                r = n.value,
                o = i.selectionLifts.get(r);
            o || (o = {
              offset: 0,
              tween: null
            }, i.selectionLifts.set(r, o)), null == (e = o.tween) || e.stop(), o.tween = null;
            var a = Math.max(0, t);
            if (i.selectUpTime <= 0 || 1e-6 > Math.abs(o.offset - a)) return r.moveSelectedVisualsBy(a - o.offset), o.offset = a, 0 === a && i.selectionLifts.delete(r);
            var s = {
              value: o.offset
            };
            o.tween = S(s).to(i.selectUpTime, {
              value: a
            }, {
              onUpdate: function () {
                r.moveSelectedVisualsBy(s.value - o.offset), o.offset = s.value;
              }
            }).call(function () {
              r.moveSelectedVisualsBy(a - o.offset), o.offset = a, o.tween = null, 0 === a && i.selectionLifts.delete(r);
            }).start();
          })();
        }, M.resetSelectionLifts = function () {
          for (var e, t = s(this.selectionLifts); !(e = t()).done;) {
            var n,
                i = e.value,
                r = i[0],
                o = i[1];
            null == (n = o.tween) || n.stop(), r.node.isValid && r.moveSelectedVisualsBy(-o.offset);
          }

          this.selectionLifts.clear();
        }, M.bringGroupToFront = function (e) {
          var t = this.pieceGroupMap.get(e);
          if (t) t.node.setSiblingIndex(this.mapNode.children.length - 1);else for (var n, i = s(this.getGroupItems(e)); !(n = i()).done;) n.value.node.setSiblingIndex(this.mapNode.children.length - 1);
        }, M.attachGroupSprites = function (e, t) {
          var n = this.pieceGroupMap.get(e);

          if (!n) {
            var i = x(this.pieceGroupPrefab);
            this.mapNode.addChild(i), n = i.getComponent(j), this.pieceGroupMap.set(e, n);
          }

          for (var r, o = s(this.getGroupItems(e)); !(r = o()).done;) {
            var a = r.value;
            a.shadowSprite.node.parent !== n.shadows && a.shadowSprite.node.setParent(n.shadows, !0), a.numLabel.node.parent !== n.labels && a.numLabel.node.setParent(n.labels, !0), a.iconSprite.node.parent !== n.icons && a.iconSprite.node.setParent(n.icons, !0);
          }

          this.setGroupRenderParticipation(this.getGroupItems(e), !1);
          var l = this.pieceGroupMap.get(t);
          l && (l.node.destroy(), this.pieceGroupMap.delete(t));
        }, M.updateGroupVisibleEdges = function (e) {
          for (var t, n = this.getGroupItems(e), i = new Map(), r = new Map(), o = function (e, t) {
            return .01 > Math.abs(e.x - t.x) && .01 > Math.abs(e.y - t.y);
          }, a = s(n); !(t = a()).done;) {
            var l = t.value,
                u = l.getRenderMapPolygon();
            u.length < 3 || (i.set(l, u), r.set(l, Array(u.length).fill(1)));
          }

          for (var c, h = s(n); !(c = h()).done;) {
            var p = c.value,
                d = i.get(p);
            if (d) for (var f, g = s(p.neighborIds); !(f = g()).done;) {
              var m = f.value,
                  v = this.pieceItems[m];

              if (v && !(v.pieceId <= p.pieceId) && v.groupId === e) {
                var y = i.get(v);
                if (y) for (var b = 0; b < d.length; b++) for (var w = d[(b + d.length - 1) % d.length], I = d[b], P = 0; P < y.length; P++) {
                  var T = y[(P + y.length - 1) % y.length];

                  if (o(w, y[P]) && o(I, T)) {
                    r.get(p)[b] = .5, r.get(v)[P] = .5;
                    break;
                  }
                }
              }
            }
          }

          for (var x, S = s(r); !(x = S()).done;) {
            var M = x.value,
                C = M[0],
                _ = M[1];
            C.iconSprite.setPolygonEdgeWidths(_);
          }
        }, M.moveGroup = function (e, t) {
          for (var n, i = s(e); !(n = i()).done;) n.value.moveBy(t);
        }, M.findBestSnap = function (e, t) {
          for (var n, i = null, r = s(this.getGroupItems(e)); !(n = r()).done;) for (var o, a = n.value, l = s(a.neighborIds); !(o = l()).done;) {
            var u = o.value,
                c = this.pieceItems[u];

            if (c && c.groupId !== e && (void 0 === t || c.groupId === t)) {
              var h = new m(c.node.position.x - a.node.position.x, c.node.position.y - a.node.position.y),
                  p = h.length();
              (!i || p < i.distance) && (i = {
                movingItem: a,
                otherItem: c,
                otherGroupId: c.groupId,
                delta: h,
                distance: p
              });
            }
          }

          return i;
        }, M.trySnapGroup = function (e, t) {
          var n = this.mapNode.getComponent(w);
          if (!n) return {
            merged: !1,
            edgeCenterWorld: null
          };

          for (var i = this.adsorbDis, r = !1, o = null;;) {
            var a,
                l,
                u = this.findBestSnap(e, t);
            if (!u || u.distance > i) break;
            this.moveGroup(this.getGroupItems(e), u.delta);

            for (var c, h = s(this.getGroupItems(u.otherGroupId)); !(c = h()).done;) c.value.groupId = e;

            this.attachGroupSprites(e, u.otherGroupId);
            var p = this.getGroupItems(e),
                d = N.clampGroupDelta(p.map(function (e) {
              return e.getMapBounds();
            }), new m(), n);
            this.moveGroup(p, d), o = null != (a = null == (l = this.pieceGroupMap.get(e)) ? void 0 : l.getMergedEdgeCenterWorld(u.movingItem.getRenderMapPolygon(), u.otherItem.getRenderMapPolygon(), n)) ? a : o, r = !0;
          }

          if (!r) return {
            merged: !1,
            edgeCenterWorld: null
          };
          this.updateGroupVisibleEdges(e);
          var f = this.getGroupItems(e).length;
          return this.isCompleted = f === this.currentPieceCount, this.refreshLevelProgress(), this.playConnectSound(), H.vibrate(W.SHORT), this.glowGroupId = -1, this.glowGroupId2 = -1, this.isCompleted && (this.canInteract = !1), {
            merged: !0,
            edgeCenterWorld: o
          };
        }, M.playConnectSound = function () {
          var e,
              t = Date.now();
          0 === this.lastConnectSuccessAt || t - this.lastConnectSuccessAt > 1e3 * D.connectComboWindow ? this.connectSoundIdx = 0 : this.connectSoundIdx = Math.min(this.connectSoundIdx + 1, this.connectSounds.length - 1), this.lastConnectSuccessAt = t, O.play(null != (e = this.connectSounds[this.connectSoundIdx]) ? e : z.CONNECT);
        }, M.getGroupImageCenterWorld = function (e) {
          for (var t, n = new T(), i = 0, r = s(e); !(t = r()).done;) {
            var o,
                a = null == (o = t.value.iconSprite) ? void 0 : o.node,
                l = a ? this.getNodeContentCenterWorld(a) : null;
            l && (n.add(l), i++);
          }

          return 0 === i ? null : (n.multiplyScalar(1 / i), n);
        }, M.getNodeContentCenterWorld = function (e) {
          var t = null == e ? void 0 : e.getComponent(w);
          if (!t) return null;
          var n = t.anchorPoint;
          return t.convertToWorldSpaceAR(new T(t.width * (.5 - n.x), t.height * (.5 - n.y)));
        }, M.showWin = (g = l(function () {
          var e, t, n, i, o, a, s, l, u, c, h, p, d, f, g, m, v, y;
          return r._(this, function (r) {
            switch (r.label) {
              case 0:
                if (s = null != (e = null == (a = this.pieceItems[0]) ? void 0 : a.groupId) ? e : -1, l = this.pieceGroupMap.get(s), u = s >= 0 ? this.getGroupItems(s) : [], c = (null == l ? void 0 : l.node) || (null == (t = u[0]) ? void 0 : t.node), h = (null == (n = this.iconSprite) ? void 0 : n.node) || (null == (i = this.curLvl) ? void 0 : i.node), !(c && h && u.length > 0)) return [3, 5];
                if (this.resetSelectionLifts(), f = this.getGroupImageCenterWorld(u), g = this.getNodeContentCenterWorld(h), !(f && g)) return [3, 2];
                return m = new T(g.x - f.x, g.y - f.y), v = c.worldPosition.clone().add(m), [4, _.moveWorldTo(c, this.winMoveTime, v)];

              case 1:
                r.sent(), r.label = 2;

              case 2:
                if (null != (p = this.curLvl) && null != (p = p.icon) && p.node && (this.curLvl.icon.node.active = !0), !(y = null == (d = this.curLvl) ? void 0 : d.node.getComponent(I))) return [3, 4];
                return [4, _.opacityTo(y, this.winShowTime, 255)];

              case 3:
                r.sent(), r.label = 4;

              case 4:
                r.label = 5;

              case 5:
                return [4, R(1, this)];

              case 6:
                return r.sent(), null == k || null == (o = k.ins) || o.showWin(), [2];
            }
          });
        }), function () {
          return g.apply(this, arguments);
        }), M.showGuide = function () {
          var e = this,
              t = this.pieceItems.find(function (e) {
            return 5 === e.pieceId;
          }),
              n = this.pieceItems.find(function (e) {
            return 1 === e.pieceId;
          }),
              i = this.mapNode.getComponent(w);

          if (t && n && i && this.guide) {
            var r = t.getMapCenter(),
                o = n.getMapCenter(),
                a = i.convertToWorldSpaceAR(new T(r.x, r.y + this.selectUpY, 0)),
                s = i.convertToWorldSpaceAR(new T(o.x, o.y + this.selectUpY, 0));
            this.guide.showGuide(t.node, n.node, a, s, function (t) {
              return e.setGuideHighlight(t);
            });
          }
        }, M.updateLabelActive = function () {
          var e = B.getGmTab();
          this.pieceItems.forEach(function (t) {
            t.setLabelActive(e);
          });
        }, M.getMergeNum = function () {
          for (var e, t = new Set(), n = s(this.pieceItems); !(e = n()).done;) {
            var i = e.value;
            i && i.groupId >= 0 && t.add(i.groupId);
          }

          return Math.max(0, this.pieceItems.length - t.size);
        }, M.refreshLevelProgress = function () {
          if (this.currentPieceCount <= 1) B.levelProgress = this.isCompleted ? 100 : 0;else {
            var e = this.getMergeNum() / (this.currentPieceCount - 1) * 100;
            B.levelProgress = Math.round(100 * Math.min(100, Math.max(0, e))) / 100;
          }
        }, M.onEnable = function () {
          this.shadowSprite.node.active = !1, this.shadowSprite2.node.active = !1, this.mapNode.on(h.EventType.TOUCH_START, this.onTouchStart, this), this.mapNode.on(h.EventType.TOUCH_MOVE, this.onTouchMove, this), this.mapNode.on(h.EventType.TOUCH_END, this.onTouchEnd, this), this.mapNode.on(h.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
        }, M.onDisable = function () {
          this.isFinishWinPendingTouchEnd = !1, this.tipGlowGroupIds && this.finishTipGlow(this.tipGlowGroupIds[0], this.tipGlowGroupIds[1]), this.activeGroupId >= 0 && (this.setGroupGlowVisible(this.activeGroupId, !1), this.setGroupRenderParticipation(this.getGroupItems(this.activeGroupId), !0), this.activeGroupId = -1), Y(this.glowSprite.node, !0), this.shadowSprite.node.active = !1, this.shadowSprite2.node.active = !1, this.tipGlowGroupIds = null, this.resetSelectionLifts(), this.mapNode && (this.mapNode.off(h.EventType.TOUCH_START, this.onTouchStart, this), this.mapNode.off(h.EventType.TOUCH_MOVE, this.onTouchMove, this), this.mapNode.off(h.EventType.TOUCH_END, this.onTouchEnd, this), this.mapNode.off(h.EventType.TOUCH_CANCEL, this.onTouchEnd, this));
        }, M.onDestroy = function () {
          var e, t, n;
          (null == (e = this.glowCamera) ? void 0 : e.targetTexture) === this.glowTexture && (this.glowCamera.enabled = !1, this.glowCamera.targetTexture = null), this.glowSprite && (this.glowSprite.spriteFrame = null), null == (t = this.glowFrame) || t.destroy(), null == (n = this.glowTexture) || n.destroy();
        }, t;
      }(M)).prototype, "pieceNode", [Z], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), ey = t(em.prototype, "mapNode", [Q], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), eb = t(em.prototype, "itemPrefab", [$], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), ew = t(em.prototype, "curTime", [ee], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), eI = t(em.prototype, "glowSprite", [et], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), eP = t(em.prototype, "shadowSprite", [en], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), eT = t(em.prototype, "shadowSprite2", [ei], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), ex = t(em.prototype, "pieceGroupPrefab", [er], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), eS = t(em.prototype, "nameLabel", [eo], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), eM = t(em.prototype, "guide", [ea], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), eC = t(em.prototype, "labelNode", [es], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return null;
        }
      }), e_ = t(em.prototype, "adsorbDis", [el], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return 24;
        }
      }), eN = t(em.prototype, "selectUpY", [eu], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return 5;
        }
      }), eG = t(em.prototype, "selectUpTime", [ec], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return .1;
        }
      }), eL = t(em.prototype, "winMoveTime", [eh], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return .3;
        }
      }), eA = t(em.prototype, "winShowTime", [ep], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return .3;
        }
      }), eE = t(em.prototype, "hitDir", [ed], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return 80;
        }
      }), eR = t(em.prototype, "tipMoveTime", [ef], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return .45;
        }
      }), ek = t(em.prototype, "showMoveTime", [eg], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function () {
          return .45;
        }
      }), em)) || em)), u._RF.pop();
    }
  };
});
