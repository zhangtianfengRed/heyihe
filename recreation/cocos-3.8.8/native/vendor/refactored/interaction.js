window.__heyiheRuntimeModules = window.__heyiheRuntimeModules || {};
// chunks:///_virtual/moveIcon.ts
window.__heyiheRuntimeModules.registerModule030 = function (System, _input_23) {
  "use strict";

  System.register("chunks:///_virtual/moveIcon.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./tool.ts", "./common.ts"], function (_input_22) {
    var _local_21;
    var _local_22;
    var _local_23;
    var _local_24;
    var _local_25;
    var _local_26;
    var _local_27;
    var _local_28;
    var _local_29;
    var _local_30;
    var _local_31;
    var _local_32;
    var _local_33;
    var _local_34;
    return {
      setters: [function (_input_21) {
        _local_21 = _input_21.applyDecoratedDescriptor;
        _local_22 = _input_21.inheritsLoose;
        _local_23 = _input_21.initializerDefineProperty;
        _local_24 = _input_21.assertThisInitialized;
        _local_25 = _input_21.asyncToGenerator;
      }, function (_input_20) {
        _local_26 = _input_20.cclegacy;
        _local_27 = _input_20._decorator;
        _local_28 = _input_20.Vec3;
        _local_29 = _input_20.CCFloat;
        _local_30 = _input_20.Component;
        _local_31 = _input_20.instantiate;
        _local_32 = _input_20.Animation;
      }, function (_input_19) {
        _local_33 = _input_19.Tool;
      }, function (_input_18) {
        _local_34 = _input_18.sleep;
      }],
      execute: function () {
        _local_26._RF.push({}, "d148c2AWE5DhJjy2WGBf0Jj", "moveIcon", void 0);
        var _local_11;
        var _local_12;
        var _local_13;
        var _local_14;
        var _local_15;
        var _local_16;
        var _local_17;
        var _local_18;
        var _local_19 = _local_27.ccclass;
        var _local_20 = _local_27.property;
        _input_22("moveIcon", (_local_11 = _local_19("moveIcon"), _local_12 = _local_20(_local_28), _local_13 = _local_20([_local_29]), _local_14 = _local_20([_local_29]), _local_11((_local_16 = _local_21((_local_15 = function (_input_17) {
          function _startImplementation_() {}
          function _t_() {
            for (var _local_6, _local_7 = arguments.length, _local_8 = Array(_local_7), _local_9 = 0; _local_9 < _local_7; _local_9++) _local_8[_local_9] = arguments[_local_9];
            _local_6 = _input_17.call.apply(_input_17, [this].concat(_local_8)) || this;
            _local_23(_local_6, "useConPos", _local_16, _local_24(_local_6));
            _local_23(_local_6, "useMoveTimes", _local_17, _local_24(_local_6));
            _local_23(_local_6, "useScales", _local_18, _local_24(_local_6));
            return _local_6;
          }
          _local_22(_t_, _input_17);
          var _local_0;
          var _local_1;
          var _local_10 = _t_.prototype;
          _local_10.start = _startImplementation_;
          _local_10.moveIcon = (_local_0 = _local_25(function (_input_12, _input_13, _input_14, _input_15, _input_16) {
            var _local_;
            var _local_2;
            var _local_3;
            var _local_4;
            var _local_5;
            return _input_23._(this, function (_input_11) {
              switch (_input_11.label) {
                case 0:
                  if (void 0 === _input_14) {
                    _input_14 = !0;
                  }
                  if (void 0 === _input_15) {
                    _input_15 = 0;
                  }
                  _local_ = _input_12;
                  if (_input_14) {
                    (_local_ = _local_31(_input_12)).parent = this.node;
                    _local_.worldPosition = _input_12.worldPosition;
                    _local_.active = !0;
                  }
                  _local_2 = _local_.position.clone();
                  _local_3 = new _local_28(_local_2.x + this.useConPos.x, _local_2.y + this.useConPos.y);
                  _local_4 = _local_33.getParentPos(_input_13, this.node).clone();
                  return [4, _local_34(_input_15, this)];
                case 1:
                  _input_11.sent();
                  this.playMoveScale(_local_, this.useScales, this.useMoveTimes);
                  return [4, _local_33.bezierTo(_local_, _local_2, _local_3, _local_4, this.useMoveTimes[0])];
                case 2:
                  if (_input_11.sent(), !(this.isValid && this.node.isValid)) return [3, 5];
                  if (_local_33.destoryNode(_local_), !_input_13.getComponent(_local_32)) return [3, 4];
                  if (_input_16) {
                    _input_16();
                  }
                  return [4, _local_33.playAnim(_input_13.getComponent(_local_32), "ticket")];
                case 3:
                  _input_11.sent();
                  _input_11.label = 4;
                case 4:
                  _input_11.label = 5;
                case 5:
                  return [2];
              }
            });
          }), function (_input_8, _input_9, _input_0, _input_1, _input_10) {
            return _local_0.apply(this, arguments);
          });
          _local_10.playMoveScale = (_local_1 = _local_25(function (_input_5, _input_6, _input_7) {
            return _input_23._(this, function (_input_4) {
              switch (_input_4.label) {
                case 0:
                  return [4, _local_33.scaleTo(_input_5, _input_7[1], new _local_28(_input_6[0], _input_6[0]))];
                case 1:
                  _input_4.sent();
                  _local_33.scaleTo(_input_5, _input_7[2], new _local_28(_input_6[1], _input_6[1]));
                  return [2];
              }
            });
          }), function (_input_, _input_2, _input_3) {
            return _local_1.apply(this, arguments);
          });
          return _t_;
        }(_local_30)).prototype, "useConPos", [_local_12], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return new _local_28(50, 50);
          }
        }), _local_17 = _local_21(_local_15.prototype, "useMoveTimes", [_local_13], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return [.5, .1, .4];
          }
        }), _local_18 = _local_21(_local_15.prototype, "useScales", [_local_14], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return [1.2, 1];
          }
        }), _local_15)) || _local_15));
        _local_26._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/gameGuide.ts
window.__heyiheRuntimeModules.registerModule086 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/gameGuide.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (_input_13) {
    var _local_38;
    var _local_39;
    var _local_40;
    var _local_41;
    var _local_42;
    var _local_43;
    var _local_44;
    var _local_45;
    var _local_46;
    var _local_47;
    var _local_48;
    var _local_49;
    var _local_50;
    var _local_51;
    return {
      setters: [function (_input_12) {
        _local_38 = _input_12.applyDecoratedDescriptor;
        _local_39 = _input_12.inheritsLoose;
        _local_40 = _input_12.initializerDefineProperty;
        _local_41 = _input_12.assertThisInitialized;
      }, function (_input_11) {
        _local_42 = _input_11.cclegacy;
        _local_43 = _input_11._decorator;
        _local_44 = _input_11.Node;
        _local_45 = _input_11.Label;
        _local_46 = _input_11.CCFloat;
        _local_47 = _input_11.Vec3;
        _local_48 = _input_11.UITransform;
        _local_49 = _input_11.tween;
        _local_50 = _input_11.Sprite;
        _local_51 = _input_11.Component;
      }],
      execute: function () {
        _local_42._RF.push({}, "9ec09WBk4lOzay8FNx7zlRO", "gameGuide", void 0);
        var _local_26;
        var _local_27;
        var _local_28;
        var _local_29;
        var _local_30;
        var _local_31;
        var _local_32;
        var _local_33;
        var _local_34;
        var _local_35;
        var _local_36 = _local_43.ccclass;
        var _local_37 = _local_43.property;
        _input_13("gameGuide", (_local_26 = _local_36("gameGuide"), _local_27 = _local_37(_local_44), _local_28 = _local_37(_local_45), _local_29 = _local_37(_local_46), _local_30 = _local_37(_local_46), _local_26((_local_32 = _local_38((_local_31 = function (_input_10) {
          function _onDisableImplementation_() {
            this.unschedule(this.resumeHandGuide);
            this.stopHandGuide();
            this.isGuideActive = !1;
            this.onGuideTargetChanged = null;
          }
          function _stopHandGuideImplementation_() {
            if (!(null == (_local_20 = this.handTween))) {
              _local_20.stop();
            }
            this.handTween = null;
            if (!(null == (_local_21 = this.handPressTween))) {
              _local_21.stop();
            }
            this.handPressTween = null;
            var _local_20;
            var _local_21;
            var _local_22;
            var _local_23;
            var _local_24 = null == (_local_22 = this.handNode) ? void 0 : _local_22.children[0];
            if (null != _local_24 && _local_24.isValid) {
              _local_24.setScale(1, 1, 1);
            }
            this.setGuideTarget(null);
            if (null != (_local_23 = this.handNode) && _local_23.isValid) {
              this.handNode.setScale(1, 1, 1);
              this.handNode.active = !1;
            }
          }
          function _pressHandImplementation_() {
            var _local_18;
            var _local_19 = this.handNode.children[0];
            if (null != _local_19 && _local_19.isValid) {
              if (!(null == (_local_18 = this.handPressTween))) {
                _local_18.stop();
              }
              _local_19.setScale(1, 1, 1);
              this.handPressTween = _local_49(_local_19).to(.12, {
                scale: new _local_47(.82, .82, 1)
              }).to(.12, {
                scale: new _local_47(1, 1, 1)
              }).start();
            }
          }
          function _setGuideTargetImplementation_(_input_1) {
            var _local_17;
            if (this.activePieceId !== _input_1) {
              this.activePieceId = _input_1;
              if (!(null == (_local_17 = this.onGuideTargetChanged))) {
                _local_17.call(this, _input_1);
              }
            }
          }
          function _getHandTipOffsetImplementation_() {
            var _local_12 = this.handNode.children[0];
            var _local_13 = null == _local_12 ? void 0 : _local_12.getComponent(_local_50);
            var _local_14 = null == _local_12 ? void 0 : _local_12.getComponent(_local_48);
            if (!_local_12 || !_local_13 || !_local_14) return new _local_47();
            var _local_15 = new _local_47(-_local_14.width * _local_14.anchorPoint.x, _local_14.height * (1 - _local_14.anchorPoint.y), 0);
            var _local_16 = _local_12.position.clone();
            _local_16.x += _local_15.x * _local_12.scale.x;
            _local_16.y += _local_15.y * _local_12.scale.y;
            return _local_16;
          }
          function _getHandPositionImplementation_(_input_9, _input_0) {
            var _local_10 = _input_0.convertToNodeSpaceAR(_input_9);
            var _local_11 = this.getHandTipOffset();
            return new _local_47(_local_10.x - _local_11.x, _local_10.y - _local_11.y, 0);
          }
          function _runHandCycleImplementation_(_input_7, _input_8) {
            var _local_0;
            var _local_1 = this;
            if (this.isGuideActive && !this.hasMerged && null != (_local_0 = this.handNode) && _local_0.isValid) {
              this.handTween = _local_49(this.handNode).call(function () {
                return _local_1.pressHand();
              }).delay(.24).delay(this.moveTime).to(this.moveTime, {
                position: _input_8
              }, {
                easing: "sineInOut"
              }).delay(this.delayTime).to(this.moveTime, {
                position: _input_7
              }, {
                easing: "sineInOut"
              }).call(function () {
                _local_1.handTween = null;
                _local_1.runHandCycle(_input_7, _input_8);
              }).start();
            }
          }
          function _startHandGuideImplementation_() {
            var _local_5;
            var _local_6;
            if (this.isGuideActive && !this.hasMerged && null != (_local_5 = this.leftPiece) && _local_5.isValid && null != (_local_6 = this.rightPiece) && _local_6.isValid) {
              var _local_7 = this.node.getComponent(_local_48);
              if (_local_7) {
                var _local_8 = this.getHandPosition(this.leftCenterWorld, _local_7);
                var _local_9 = this.getHandPosition(this.rightCenterWorld, _local_7);
                if (_local_8 && _local_9) {
                  _local_9.x -= 140;
                  _local_9.y += 20;
                  this.stopHandGuide();
                  this.handNode.active = !0;
                  this.handNode.setPosition(_local_8);
                  this.handNode.setScale(1, 1, 1);
                  this.setGuideTarget(5);
                  this.runHandCycle(_local_8, _local_9);
                } else {
                  this.handNode.active = !1;
                }
              } else this.handNode.active = !1;
            } else this.handNode.active = !1;
          }
          function _onPieceReleasedImplementation_(_input_6) {
            if (this.isGuideActive && !this.hasMerged) {
              if (this.unschedule(this.resumeHandGuide), _input_6) {
                this.hasMerged = !0;
                this.stopHandGuide();
                return void (this.tipLabel.string = this.tips[1]);
              }
              this.scheduleOnce(this.resumeHandGuide, this.delayTime);
            }
          }
          function _onPieceSelectedImplementation_() {
            if (this.isGuideActive && !this.hasMerged) {
              this.unschedule(this.resumeHandGuide);
              this.stopHandGuide();
            }
          }
          function _showGuideImplementation_(_input_, _input_2, _input_3, _input_4, _input_5) {
            this.stopHandGuide();
            this.unschedule(this.resumeHandGuide);
            this.leftPiece = _input_;
            this.rightPiece = _input_2;
            this.leftCenterWorld.set(_input_3);
            this.rightCenterWorld.set(_input_4);
            this.onGuideTargetChanged = _input_5;
            this.isGuideActive = !0;
            this.hasMerged = !1;
            this.node.active = !0;
            this.tipLabel.string = this.tips[0];
            this.startHandGuide();
          }
          function _t_() {
            function _resumeHandGuideImplementation_() {
              _local_.startHandGuide();
            }
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_10.call.apply(_input_10, [this].concat(_local_3)) || this;
            _local_40(_local_, "handNode", _local_32, _local_41(_local_));
            _local_40(_local_, "tipLabel", _local_33, _local_41(_local_));
            _local_40(_local_, "delayTime", _local_34, _local_41(_local_));
            _local_40(_local_, "moveTime", _local_35, _local_41(_local_));
            _local_.tips = ["长按移动碎片。", "观察碎片的缺口、花纹，把瓷器还原。"];
            _local_.leftPiece = null;
            _local_.rightPiece = null;
            _local_.handTween = null;
            _local_.handPressTween = null;
            _local_.isGuideActive = !1;
            _local_.hasMerged = !1;
            _local_.leftCenterWorld = new _local_47();
            _local_.rightCenterWorld = new _local_47();
            _local_.activePieceId = null;
            _local_.onGuideTargetChanged = null;
            _local_.resumeHandGuide = _resumeHandGuideImplementation_;
            return _local_;
          }
          _local_39(_t_, _input_10);
          var _local_25 = _t_.prototype;
          _local_25.showGuide = _showGuideImplementation_;
          _local_25.onPieceSelected = _onPieceSelectedImplementation_;
          _local_25.onPieceReleased = _onPieceReleasedImplementation_;
          _local_25.startHandGuide = _startHandGuideImplementation_;
          _local_25.runHandCycle = _runHandCycleImplementation_;
          _local_25.getHandPosition = _getHandPositionImplementation_;
          _local_25.getHandTipOffset = _getHandTipOffsetImplementation_;
          _local_25.setGuideTarget = _setGuideTargetImplementation_;
          _local_25.pressHand = _pressHandImplementation_;
          _local_25.stopHandGuide = _stopHandGuideImplementation_;
          _local_25.onDisable = _onDisableImplementation_;
          return _t_;
        }(_local_51)).prototype, "handNode", [_local_27], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_33 = _local_38(_local_31.prototype, "tipLabel", [_local_28], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_34 = _local_38(_local_31.prototype, "delayTime", [_local_29], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return .5;
          }
        }), _local_35 = _local_38(_local_31.prototype, "moveTime", [_local_30], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return .6;
          }
        }), _local_31)) || _local_31));
        _local_42._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/gameItem.ts
window.__heyiheRuntimeModules.registerModule088 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/gameItem.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gamePiecePolygon.ts", "./PolygonSprite.ts", "./PolygonSpriteAssembler.ts"], function (_input_25) {
    var _local_81;
    var _local_82;
    var _local_83;
    var _local_84;
    var _local_85;
    var _local_86;
    var _local_87;
    var _local_88;
    var _local_89;
    var _local_90;
    var _local_91;
    var _local_92;
    var _local_93;
    var _local_94;
    var _local_95;
    var _local_96;
    var _local_97;
    return {
      setters: [function (_input_24) {
        _local_81 = _input_24.applyDecoratedDescriptor;
        _local_82 = _input_24.inheritsLoose;
        _local_83 = _input_24.initializerDefineProperty;
        _local_84 = _input_24.assertThisInitialized;
        _local_85 = _input_24.createForOfIteratorHelperLoose;
      }, function (_input_23) {
        _local_86 = _input_23.cclegacy;
        _local_87 = _input_23._decorator;
        _local_88 = _input_23.Label;
        _local_89 = _input_23.CCFloat;
        _local_90 = _input_23.Color;
        _local_91 = _input_23.Vec2;
        _local_92 = _input_23.UITransform;
        _local_93 = _input_23.Vec3;
        _local_94 = _input_23.Component;
      }, function (_input_22) {
        _local_95 = _input_22.MAX_PIECE_POLYGON_POINTS;
      }, function (_input_21) {
        _local_96 = _input_21.PolygonSprite;
      }, function (_input_20) {
        _local_97 = _input_20.getPolygonPoints;
      }],
      execute: function () {
        _local_86._RF.push({}, "8ff76L+arNCobbvFjqWQU6Q", "gameItem", void 0);
        var _local_61;
        var _local_62;
        var _local_63;
        var _local_64;
        var _local_65;
        var _local_66;
        var _local_67;
        var _local_68;
        var _local_69;
        var _local_70;
        var _local_71;
        var _local_72;
        var _local_73;
        var _local_74;
        var _local_75;
        var _local_76;
        var _local_77;
        var _local_78;
        var _local_79 = _local_87.ccclass;
        var _local_80 = _local_87.property;
        _input_25("gameItem", (_local_61 = _local_79("gameItem"), _local_62 = _local_80(_local_96), _local_63 = _local_80(_local_96), _local_64 = _local_80(_local_88), _local_65 = _local_80(_local_89), _local_66 = _local_80(_local_90), _local_67 = _local_80(_local_90), _local_68 = _local_80(_local_91), _local_69 = _local_80(_local_90), _local_61((_local_71 = _local_81((_local_70 = function (_input_19) {
          function _setLabelActiveImplementation_(_input_18) {
            this.numLabel.node.active = _input_18;
          }
          function _transformLocalPointImplementation_(_input_17) {
            var _local_55 = this.node.position;
            var _local_56 = this.node.scale;
            var _local_57 = this.node.angle * Math.PI / 180;
            var _local_58 = _input_17.x * _local_56.x;
            var _local_59 = _input_17.y * _local_56.y;
            return new _local_91(_local_55.x + _local_58 * Math.cos(_local_57) - _local_59 * Math.sin(_local_57), _local_55.y + _local_58 * Math.sin(_local_57) + _local_59 * Math.cos(_local_57));
          }
          function _moveSelectedVisualsByImplementation_(_input_16) {
            if (0 !== _input_16) for (var _local_48 = this.node.parent.getComponent(_local_92), _local_49 = _local_48.convertToWorldSpaceAR(_local_93.ZERO), _local_50 = _local_48.convertToWorldSpaceAR(new _local_93(0, _input_16, 0)), _local_51 = 0, _local_52 = [this.iconSprite.node, this.numLabel.node]; _local_51 < _local_52.length; _local_51++) {
              var _local_53 = _local_52[_local_51];
              var _local_54 = _local_53.worldPosition;
              _local_53.setWorldPosition(_local_54.x + _local_50.x - _local_49.x, _local_54.y + _local_50.y - _local_49.y, _local_54.z + _local_50.z - _local_49.z);
            }
          }
          function _moveByImplementation_(_input_15) {
            var _local_43 = this.node.position;
            this.node.setPosition(_local_43.x + _input_15.x, _local_43.y + _input_15.y, _local_43.z);
            for (var _local_44 = 0, _local_45 = [this.shadowSprite.node, this.iconSprite.node, this.numLabel.node]; _local_44 < _local_45.length; _local_44++) {
              var _local_46 = _local_45[_local_44];
              if (_local_46.parent !== this.node) {
                var _local_47 = _local_46.position;
                _local_46.setPosition(_local_47.x + _input_15.x, _local_47.y + _input_15.y, _local_47.z);
              }
            }
          }
          function _getRenderMapPolygonImplementation_() {
            for (var _local_35, _local_36, _local_37 = this, _local_38 = this.iconSprite.polygonPoints, _local_39 = this.polygon.map(function (_input_14) {
                return _local_37.transformLocalPoint(_input_14);
              }), _local_40 = _local_97(this.iconSprite), _local_41 = [], _local_42 = _local_85(_local_40); !(_local_36 = _local_42()).done;) if (_local_35 = function () {
              var _local_33 = _local_36.value;
              var _local_34 = _local_38.findIndex(function (_input_13) {
                return 1e-5 > Math.abs(_input_13.x - _local_33.x) && 1e-5 > Math.abs(_input_13.y - _local_33.y);
              });
              if (_local_34 < 0 || _local_34 >= _local_39.length) return {
                v: []
              };
              _local_41.push(_local_39[_local_34]);
            }()) return _local_35.v;
            return _local_41;
          }
          function _getMapBoundsImplementation_() {
            for (var _local_25, _local_26 = Number.POSITIVE_INFINITY, _local_27 = Number.NEGATIVE_INFINITY, _local_28 = Number.POSITIVE_INFINITY, _local_29 = Number.NEGATIVE_INFINITY, _local_30 = _local_85(this.polygon); !(_local_25 = _local_30()).done;) {
              var _local_31 = _local_25.value;
              var _local_32 = this.transformLocalPoint(_local_31);
              _local_26 = Math.min(_local_26, _local_32.x);
              _local_27 = Math.max(_local_27, _local_32.x);
              _local_28 = Math.min(_local_28, _local_32.y);
              _local_29 = Math.max(_local_29, _local_32.y);
            }
            return {
              minX: _local_26,
              maxX: _local_27,
              minY: _local_28,
              maxY: _local_29
            };
          }
          function _getMapCenterImplementation_() {
            return this.transformLocalPoint(this.polygonCenter);
          }
          function _containsMapPointImplementation_(_input_12) {
            for (var _local_13 = this.node.position, _local_14 = this.node.scale, _local_15 = this.node.angle * Math.PI / 180, _local_16 = _input_12.x - _local_13.x, _local_17 = _input_12.y - _local_13.y, _local_18 = (_local_16 * Math.cos(_local_15) + _local_17 * Math.sin(_local_15)) / (_local_14.x || 1), _local_19 = (-_local_16 * Math.sin(_local_15) + _local_17 * Math.cos(_local_15)) / (_local_14.y || 1), _local_20 = !1, _local_21 = 0, _local_22 = this.polygon.length - 1; _local_21 < this.polygon.length; _local_22 = _local_21++) {
              var _local_23 = this.polygon[_local_21];
              var _local_24 = this.polygon[_local_22];
              if (_local_23.y > _local_19 != _local_24.y > _local_19 && _local_18 < (_local_24.x - _local_23.x) * (_local_19 - _local_23.y) / (_local_24.y - _local_23.y || 1e-6) + _local_23.x) {
                _local_20 = !_local_20;
              }
            }
            return _local_20;
          }
          function _setPolygonSpriteImplementation_(_input_0, _input_1, _input_10, _input_11) {
            _input_0.setPolygonPoints(_input_1);
            _input_0.node.active = !0;
            _input_0.color = _input_10;
            _input_0.node.setPosition(_input_11.x, _input_11.y);
          }
          function _applySourceSpriteImplementation_(_input_8, _input_9) {
            this.iconSprite.spriteFrame = _input_8.spriteFrame;
            this.shadowSprite.spriteFrame = _input_8.spriteFrame;
            var _local_0;
            var _local_1;
            var _local_10 = null == (_local_0 = this.node.parent) ? void 0 : _local_0.getComponent(_local_92);
            var _local_11 = null == (_local_1 = this.iconSprite) ? void 0 : _local_1.node.getComponent(_local_92);
            if (!_local_10 || !_local_11 || _input_9.length < 3) return !1;
            var _local_12 = _input_9.map(function (_input_7) {
              var _local_8 = _local_10.convertToWorldSpaceAR(new _local_93(_input_7.x, _input_7.y, 0));
              var _local_9 = _local_11.convertToNodeSpaceAR(_local_8);
              return new _local_91(_local_9.x, _local_9.y);
            });
            this.iconSprite.setInnerStroke(this.innerStrokeDir, this.innerStrokeColor);
            this.iconSprite.setPolygonPoints(_local_12);
            this.setPolygonSprite(this.shadowSprite, _local_12, this.shadowColor, this.shadowOff);
            return !0;
          }
          function _setNumLabelImplementation_(_input_6) {
            this.numLabel.string = (_input_6 + 1).toString();
            this.numLabel.node.setPosition(this.polygonCenter.x, this.polygonCenter.y, 0);
          }
          function _initializeImplementation_(_input_2, _input_3, _input_4, _input_5) {
            if (!_input_2 || !_input_2.spriteFrame || _input_3.length < 3 || _input_3.length > _local_95 || !this.applySourceSprite(_input_2, _input_3)) return !1;
            this.pieceId = _input_4;
            this.neighborIds = Array.from(_input_5);
            this.groupId = _input_4;
            this.polygon = _input_3.map(function (_input_) {
              return _input_.clone();
            });
            this.polygonCenter.set(0, 0);
            for (var _local_5, _local_6 = _local_85(this.polygon); !(_local_5 = _local_6()).done;) {
              var _local_7 = _local_5.value;
              this.polygonCenter.x += _local_7.x;
              this.polygonCenter.y += _local_7.y;
            }
            this.polygonCenter.multiplyScalar(1 / this.polygon.length);
            return !0;
          }
          function _startImplementation_() {}
          function _t_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_19.call.apply(_input_19, [this].concat(_local_3)) || this;
            _local_83(_local_, "iconSprite", _local_71, _local_84(_local_));
            _local_83(_local_, "shadowSprite", _local_72, _local_84(_local_));
            _local_83(_local_, "numLabel", _local_73, _local_84(_local_));
            _local_83(_local_, "innerStrokeDir", _local_74, _local_84(_local_));
            _local_83(_local_, "innerStrokeColor", _local_75, _local_84(_local_));
            _local_83(_local_, "shadowColor", _local_76, _local_84(_local_));
            _local_83(_local_, "shadowOff", _local_77, _local_84(_local_));
            _local_83(_local_, "shadowColor2", _local_78, _local_84(_local_));
            _local_.pieceId = -1;
            _local_.neighborIds = [];
            _local_.groupId = -1;
            _local_.polygon = [];
            _local_.polygonCenter = new _local_91();
            return _local_;
          }
          _local_82(_t_, _input_19);
          var _local_60 = _t_.prototype;
          _local_60.start = _startImplementation_;
          _local_60.initialize = _initializeImplementation_;
          _local_60.setNumLabel = _setNumLabelImplementation_;
          _local_60.applySourceSprite = _applySourceSpriteImplementation_;
          _local_60.setPolygonSprite = _setPolygonSpriteImplementation_;
          _local_60.containsMapPoint = _containsMapPointImplementation_;
          _local_60.getMapCenter = _getMapCenterImplementation_;
          _local_60.getMapBounds = _getMapBoundsImplementation_;
          _local_60.getRenderMapPolygon = _getRenderMapPolygonImplementation_;
          _local_60.moveBy = _moveByImplementation_;
          _local_60.moveSelectedVisualsBy = _moveSelectedVisualsByImplementation_;
          _local_60.transformLocalPoint = _transformLocalPointImplementation_;
          _local_60.setLabelActive = _setLabelActiveImplementation_;
          return _t_;
        }(_local_94)).prototype, "iconSprite", [_local_62], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_72 = _local_81(_local_70.prototype, "shadowSprite", [_local_63], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_73 = _local_81(_local_70.prototype, "numLabel", [_local_64], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_74 = _local_81(_local_70.prototype, "innerStrokeDir", [_local_65], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return 4;
          }
        }), _local_75 = _local_81(_local_70.prototype, "innerStrokeColor", [_local_66], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return new _local_90(0, 0, 0);
          }
        }), _local_76 = _local_81(_local_70.prototype, "shadowColor", [_local_67], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return new _local_90(0, 0, 0);
          }
        }), _local_77 = _local_81(_local_70.prototype, "shadowOff", [_local_68], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return new _local_91(-3, -3);
          }
        }), _local_78 = _local_81(_local_70.prototype, "shadowColor2", [_local_69], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return new _local_90(0, 0, 0);
          }
        }), _local_70)) || _local_70));
        _local_86._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/gameMap.ts
window.__heyiheRuntimeModules.registerModule090 = function (System, _input_113, _input_114) {
  "use strict";

  System.register("chunks:///_virtual/gameMap.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gameItem.ts", "./tool.ts", "./gamePosition.ts", "./gamePiecePolygon.ts", "./gameLvl.ts", "./common.ts", "./game.ts", "./gameTime.ts", "./gameInfo.ts", "./player-info.ts", "./main.ts", "./sound.ts", "./platform.ts", "./platform-const.ts", "./LevelRender.ts", "./PolygonSprite.ts", "./pieceGroup.ts", "./gameGuide.ts", "./toast.ts", "./user-data.ts"], function (_input_112) {
    var _local_373;
    var _local_374;
    var _local_375;
    var _local_376;
    var _local_377;
    var _local_378;
    var _local_379;
    var _local_380;
    var _local_381;
    var _local_382;
    var _local_383;
    var _local_384;
    var _local_385;
    var _local_386;
    var _local_387;
    var _local_388;
    var _local_389;
    var _local_390;
    var _local_391;
    var _local_392;
    var _local_393;
    var _local_394;
    var _local_395;
    var _local_396;
    var _local_397;
    var _local_398;
    var _local_399;
    var _local_400;
    var _local_401;
    var _local_402;
    var _local_403;
    var _local_404;
    var _local_405;
    var _local_406;
    var _local_407;
    var _local_408;
    var _local_409;
    var _local_410;
    var _local_411;
    var _local_412;
    var _local_413;
    var _local_414;
    var _local_415;
    var _local_416;
    var _local_417;
    var _local_418;
    var _local_419;
    return {
      setters: [function (_input_111) {
        _local_373 = _input_111.applyDecoratedDescriptor;
        _local_374 = _input_111.inheritsLoose;
        _local_375 = _input_111.initializerDefineProperty;
        _local_376 = _input_111.assertThisInitialized;
        _local_377 = _input_111.createForOfIteratorHelperLoose;
        _local_378 = _input_111.asyncToGenerator;
      }, function (_input_110) {
        _local_379 = _input_110.cclegacy;
        _local_380 = _input_110._decorator;
        _local_381 = _input_110.Node;
        _local_382 = _input_110.Prefab;
        _local_383 = _input_110.Sprite;
        _local_384 = _input_110.Label;
        _local_385 = _input_110.CCFloat;
        _local_386 = _input_110.Vec2;
        _local_387 = _input_110.RenderTexture;
        _local_388 = _input_110.SpriteFrame;
        _local_389 = _input_110.screen;
        _local_390 = _input_110.UITransform;
        _local_391 = _input_110.UIOpacity;
        _local_392 = _input_110.Widget;
        _local_393 = _input_110.Vec3;
        _local_394 = _input_110.instantiate;
        _local_395 = _input_110.tween;
        _local_396 = _input_110.Component;
      }, function (_input_109) {
        _local_397 = _input_109.gameItem;
      }, function (_input_108) {
        _local_398 = _input_108.Tool;
      }, function (_input_107) {
        _local_399 = _input_107.gamePosition;
      }, function (_input_106) {
        _local_400 = _input_106.gamePiecePolygon;
      }, function (_input_105) {
        _local_401 = _input_105.gameLvl;
      }, function (_input_104) {
        _local_402 = _input_104.shuffleArr;
        _local_403 = _input_104.randomInt;
        _local_404 = _input_104.sleep;
      }, function (_input_103) {
        _local_405 = _input_103.game;
      }, function (_input_102) {
        _local_406 = _input_102.gameTime;
      }, function (_input_101) {
        _local_407 = _input_101.gameInfo;
      }, function (_input_100) {
        _local_408 = _input_100.playerInfo;
      }, function (_input_99) {
        _local_409 = _input_99.default;
      }, function (_input_98) {
        _local_410 = _input_98.Sound;
        _local_411 = _input_98.sound;
      }, function (_input_97) {
        _local_412 = _input_97.platform;
      }, function (_input_96) {
        _local_413 = _input_96.VibrateType;
      }, function (_input_95) {
        _local_414 = _input_95.setLevelRenderParticipation;
      }, function (_input_94) {
        _local_415 = _input_94.PolygonSprite;
      }, function (_input_93) {
        _local_416 = _input_93.pieceGroup;
      }, function (_input_92) {
        _local_417 = _input_92.gameGuide;
      }, function (_input_91) {
        _local_418 = _input_91.showToast;
      }, function (_input_90) {
        _local_419 = _input_90.userData;
      }],
      execute: function () {
        _local_379._RF.push({}, "2fe00AtcrVFIbtmDH1h0g64", "gameMap", void 0);
        var _local_331;
        var _local_332;
        var _local_333;
        var _local_334;
        var _local_335;
        var _local_336;
        var _local_337;
        var _local_338;
        var _local_339;
        var _local_340;
        var _local_341;
        var _local_342;
        var _local_343;
        var _local_344;
        var _local_345;
        var _local_346;
        var _local_347;
        var _local_348;
        var _local_349;
        var _local_350;
        var _local_351;
        var _local_352;
        var _local_353;
        var _local_354;
        var _local_355;
        var _local_356;
        var _local_357;
        var _local_358;
        var _local_359;
        var _local_360;
        var _local_361;
        var _local_362;
        var _local_363;
        var _local_364;
        var _local_365;
        var _local_366;
        var _local_367;
        var _local_368;
        var _local_369;
        var _local_370;
        var _local_371 = _local_380.ccclass;
        var _local_372 = _local_380.property;
        _input_112("gameMap", (_local_331 = _local_371("gameMap"), _local_332 = _local_372(_local_381), _local_333 = _local_372(_local_381), _local_334 = _local_372(_local_382), _local_335 = _local_372(_local_406), _local_336 = _local_372(_local_383), _local_337 = _local_372(_local_415), _local_338 = _local_372(_local_415), _local_339 = _local_372(_local_382), _local_340 = _local_372(_local_384), _local_341 = _local_372(_local_417), _local_342 = _local_372(_local_381), _local_343 = _local_372(_local_385), _local_344 = _local_372(_local_385), _local_345 = _local_372(_local_385), _local_346 = _local_372(_local_385), _local_347 = _local_372(_local_385), _local_348 = _local_372(_local_385), _local_349 = _local_372(_local_385), _local_350 = _local_372(_local_385), _local_331((_local_352 = _local_373((_local_351 = function (_input_89) {
          function _onDestroyImplementation_() {
            var _local_322;
            var _local_323;
            var _local_324;
            if ((null == (_local_322 = this.glowCamera) ? void 0 : _local_322.targetTexture) === this.glowTexture) {
              this.glowCamera.enabled = !1;
              this.glowCamera.targetTexture = null;
            }
            if (this.glowSprite) {
              this.glowSprite.spriteFrame = null;
            }
            if (!(null == (_local_323 = this.glowFrame))) {
              _local_323.destroy();
            }
            if (!(null == (_local_324 = this.glowTexture))) {
              _local_324.destroy();
            }
          }
          function _onDisableImplementation_() {
            this.isFinishWinPendingTouchEnd = !1;
            if (this.tipGlowGroupIds) {
              this.finishTipGlow(this.tipGlowGroupIds[0], this.tipGlowGroupIds[1]);
            }
            if (this.activeGroupId >= 0) {
              this.setGroupGlowVisible(this.activeGroupId, !1);
              this.setGroupRenderParticipation(this.getGroupItems(this.activeGroupId), !0);
              this.activeGroupId = -1;
            }
            _local_414(this.glowSprite.node, !0);
            this.shadowSprite.node.active = !1;
            this.shadowSprite2.node.active = !1;
            this.tipGlowGroupIds = null;
            this.resetSelectionLifts();
            if (this.mapNode) {
              this.mapNode.off(_local_381.EventType.TOUCH_START, this.onTouchStart, this);
              this.mapNode.off(_local_381.EventType.TOUCH_MOVE, this.onTouchMove, this);
              this.mapNode.off(_local_381.EventType.TOUCH_END, this.onTouchEnd, this);
              this.mapNode.off(_local_381.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
            }
          }
          function _onEnableImplementation_() {
            this.shadowSprite.node.active = !1;
            this.shadowSprite2.node.active = !1;
            this.mapNode.on(_local_381.EventType.TOUCH_START, this.onTouchStart, this);
            this.mapNode.on(_local_381.EventType.TOUCH_MOVE, this.onTouchMove, this);
            this.mapNode.on(_local_381.EventType.TOUCH_END, this.onTouchEnd, this);
            this.mapNode.on(_local_381.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
          }
          function _refreshLevelProgressImplementation_() {
            if (this.currentPieceCount <= 1) _local_408.levelProgress = this.isCompleted ? 100 : 0;else {
              var _local_321 = this.getMergeNum() / (this.currentPieceCount - 1) * 100;
              _local_408.levelProgress = Math.round(100 * Math.min(100, Math.max(0, _local_321))) / 100;
            }
          }
          function _getMergeNumImplementation_() {
            for (var _local_317, _local_318 = new Set(), _local_319 = _local_377(this.pieceItems); !(_local_317 = _local_319()).done;) {
              var _local_320 = _local_317.value;
              if (_local_320 && _local_320.groupId >= 0) {
                _local_318.add(_local_320.groupId);
              }
            }
            return Math.max(0, this.pieceItems.length - _local_318.size);
          }
          function _updateLabelActiveImplementation_() {
            var _local_316 = _local_408.getGmTab();
            this.pieceItems.forEach(function (_input_88) {
              _input_88.setLabelActive(_local_316);
            });
          }
          function _showGuideImplementation_() {
            var _local_308 = this;
            var _local_309 = this.pieceItems.find(function (_input_87) {
              return 5 === _input_87.pieceId;
            });
            var _local_310 = this.pieceItems.find(function (_input_86) {
              return 1 === _input_86.pieceId;
            });
            var _local_311 = this.mapNode.getComponent(_local_390);
            if (_local_309 && _local_310 && _local_311 && this.guide) {
              var _local_312 = _local_309.getMapCenter();
              var _local_313 = _local_310.getMapCenter();
              var _local_314 = _local_311.convertToWorldSpaceAR(new _local_393(_local_312.x, _local_312.y + this.selectUpY, 0));
              var _local_315 = _local_311.convertToWorldSpaceAR(new _local_393(_local_313.x, _local_313.y + this.selectUpY, 0));
              this.guide.showGuide(_local_309.node, _local_310.node, _local_314, _local_315, function (_input_85) {
                return _local_308.setGuideHighlight(_input_85);
              });
            }
          }
          function _getNodeContentCenterWorldImplementation_(_input_84) {
            var _local_306 = null == _input_84 ? void 0 : _input_84.getComponent(_local_390);
            if (!_local_306) return null;
            var _local_307 = _local_306.anchorPoint;
            return _local_306.convertToWorldSpaceAR(new _local_393(_local_306.width * (.5 - _local_307.x), _local_306.height * (.5 - _local_307.y)));
          }
          function _getGroupImageCenterWorldImplementation_(_input_83) {
            for (var _local_299, _local_300 = new _local_393(), _local_301 = 0, _local_302 = _local_377(_input_83); !(_local_299 = _local_302()).done;) {
              var _local_303;
              var _local_304 = null == (_local_303 = _local_299.value.iconSprite) ? void 0 : _local_303.node;
              var _local_305 = _local_304 ? this.getNodeContentCenterWorld(_local_304) : null;
              if (_local_305) {
                _local_300.add(_local_305);
                _local_301++;
              }
            }
            return 0 === _local_301 ? null : (_local_300.multiplyScalar(1 / _local_301), _local_300);
          }
          function _playConnectSoundImplementation_() {
            var _local_297;
            var _local_298 = Date.now();
            if (0 === this.lastConnectSuccessAt || _local_298 - this.lastConnectSuccessAt > 1e3 * _local_407.connectComboWindow) {
              this.connectSoundIdx = 0;
            } else {
              this.connectSoundIdx = Math.min(this.connectSoundIdx + 1, this.connectSounds.length - 1);
            }
            this.lastConnectSuccessAt = _local_298;
            _local_411.play(null != (_local_297 = this.connectSounds[this.connectSoundIdx]) ? _local_297 : _local_410.CONNECT);
          }
          function _trySnapGroupImplementation_(_input_81, _input_82) {
            var _local_285 = this.mapNode.getComponent(_local_390);
            if (!_local_285) return {
              merged: !1,
              edgeCenterWorld: null
            };
            for (var _local_286 = this.adsorbDis, _local_287 = !1, _local_288 = null;;) {
              var _local_289;
              var _local_290;
              var _local_291 = this.findBestSnap(_input_81, _input_82);
              if (!_local_291 || _local_291.distance > _local_286) break;
              this.moveGroup(this.getGroupItems(_input_81), _local_291.delta);
              for (var _local_292, _local_293 = _local_377(this.getGroupItems(_local_291.otherGroupId)); !(_local_292 = _local_293()).done;) _local_292.value.groupId = _input_81;
              this.attachGroupSprites(_input_81, _local_291.otherGroupId);
              var _local_294 = this.getGroupItems(_input_81);
              var _local_295 = _local_399.clampGroupDelta(_local_294.map(function (_input_80) {
                return _input_80.getMapBounds();
              }), new _local_386(), _local_285);
              this.moveGroup(_local_294, _local_295);
              _local_288 = null != (_local_289 = null == (_local_290 = this.pieceGroupMap.get(_input_81)) ? void 0 : _local_290.getMergedEdgeCenterWorld(_local_291.movingItem.getRenderMapPolygon(), _local_291.otherItem.getRenderMapPolygon(), _local_285)) ? _local_289 : _local_288;
              _local_287 = !0;
            }
            if (!_local_287) return {
              merged: !1,
              edgeCenterWorld: null
            };
            this.updateGroupVisibleEdges(_input_81);
            var _local_296 = this.getGroupItems(_input_81).length;
            this.isCompleted = _local_296 === this.currentPieceCount;
            this.refreshLevelProgress();
            this.playConnectSound();
            _local_412.vibrate(_local_413.SHORT);
            this.glowGroupId = -1;
            this.glowGroupId2 = -1;
            if (this.isCompleted) {
              this.canInteract = !1;
            }
            return {
              merged: !0,
              edgeCenterWorld: _local_288
            };
          }
          function _findBestSnapImplementation_(_input_78, _input_79) {
            for (var _local_275, _local_276 = null, _local_277 = _local_377(this.getGroupItems(_input_78)); !(_local_275 = _local_277()).done;) for (var _local_278, _local_279 = _local_275.value, _local_280 = _local_377(_local_279.neighborIds); !(_local_278 = _local_280()).done;) {
              var _local_281 = _local_278.value;
              var _local_282 = this.pieceItems[_local_281];
              if (_local_282 && _local_282.groupId !== _input_78 && (void 0 === _input_79 || _local_282.groupId === _input_79)) {
                var _local_283 = new _local_386(_local_282.node.position.x - _local_279.node.position.x, _local_282.node.position.y - _local_279.node.position.y);
                var _local_284 = _local_283.length();
                if (!_local_276 || _local_284 < _local_276.distance) {
                  _local_276 = {
                    movingItem: _local_279,
                    otherItem: _local_282,
                    otherGroupId: _local_282.groupId,
                    delta: _local_283,
                    distance: _local_284
                  };
                }
              }
            }
            return _local_276;
          }
          function _moveGroupImplementation_(_input_76, _input_77) {
            for (var _local_273, _local_274 = _local_377(_input_76); !(_local_273 = _local_274()).done;) _local_273.value.moveBy(_input_77);
          }
          function _updateGroupVisibleEdgesImplementation_(_input_75) {
            for (var _local_246, _local_247 = this.getGroupItems(_input_75), _local_248 = new Map(), _local_249 = new Map(), _local_250 = function (_input_73, _input_74) {
                return .01 > Math.abs(_input_73.x - _input_74.x) && .01 > Math.abs(_input_73.y - _input_74.y);
              }, _local_251 = _local_377(_local_247); !(_local_246 = _local_251()).done;) {
              var _local_252 = _local_246.value;
              var _local_253 = _local_252.getRenderMapPolygon();
              if (!(_local_253.length < 3)) {
                _local_248.set(_local_252, _local_253);
                _local_249.set(_local_252, Array(_local_253.length).fill(1));
              }
            }
            for (var _local_254, _local_255 = _local_377(_local_247); !(_local_254 = _local_255()).done;) {
              var _local_256 = _local_254.value;
              var _local_257 = _local_248.get(_local_256);
              if (_local_257) for (var _local_258, _local_259 = _local_377(_local_256.neighborIds); !(_local_258 = _local_259()).done;) {
                var _local_260 = _local_258.value;
                var _local_261 = this.pieceItems[_local_260];
                if (_local_261 && !(_local_261.pieceId <= _local_256.pieceId) && _local_261.groupId === _input_75) {
                  var _local_262 = _local_248.get(_local_261);
                  if (_local_262) for (var _local_263 = 0; _local_263 < _local_257.length; _local_263++) for (var _local_264 = _local_257[(_local_263 + _local_257.length - 1) % _local_257.length], _local_265 = _local_257[_local_263], _local_266 = 0; _local_266 < _local_262.length; _local_266++) {
                    var _local_267 = _local_262[(_local_266 + _local_262.length - 1) % _local_262.length];
                    if (_local_250(_local_264, _local_262[_local_266]) && _local_250(_local_265, _local_267)) {
                      _local_249.get(_local_256)[_local_263] = .5;
                      _local_249.get(_local_261)[_local_266] = .5;
                      break;
                    }
                  }
                }
              }
            }
            for (var _local_268, _local_269 = _local_377(_local_249); !(_local_268 = _local_269()).done;) {
              var _local_270 = _local_268.value;
              var _local_271 = _local_270[0];
              var _local_272 = _local_270[1];
              _local_271.iconSprite.setPolygonEdgeWidths(_local_272);
            }
          }
          function _attachGroupSpritesImplementation_(_input_71, _input_72) {
            var _local_240 = this.pieceGroupMap.get(_input_71);
            if (!_local_240) {
              var _local_241 = _local_394(this.pieceGroupPrefab);
              this.mapNode.addChild(_local_241);
              _local_240 = _local_241.getComponent(_local_416);
              this.pieceGroupMap.set(_input_71, _local_240);
            }
            for (var _local_242, _local_243 = _local_377(this.getGroupItems(_input_71)); !(_local_242 = _local_243()).done;) {
              var _local_244 = _local_242.value;
              if (_local_244.shadowSprite.node.parent !== _local_240.shadows) {
                _local_244.shadowSprite.node.setParent(_local_240.shadows, !0);
              }
              if (_local_244.numLabel.node.parent !== _local_240.labels) {
                _local_244.numLabel.node.setParent(_local_240.labels, !0);
              }
              if (_local_244.iconSprite.node.parent !== _local_240.icons) {
                _local_244.iconSprite.node.setParent(_local_240.icons, !0);
              }
            }
            this.setGroupRenderParticipation(this.getGroupItems(_input_71), !1);
            var _local_245 = this.pieceGroupMap.get(_input_72);
            if (_local_245) {
              _local_245.node.destroy();
              this.pieceGroupMap.delete(_input_72);
            }
          }
          function _bringGroupToFrontImplementation_(_input_70) {
            var _local_237 = this.pieceGroupMap.get(_input_70);
            if (_local_237) _local_237.node.setSiblingIndex(this.mapNode.children.length - 1);else for (var _local_238, _local_239 = _local_377(this.getGroupItems(_input_70)); !(_local_238 = _local_239()).done;) _local_238.value.node.setSiblingIndex(this.mapNode.children.length - 1);
          }
          function _resetSelectionLiftsImplementation_() {
            for (var _local_231, _local_232 = _local_377(this.selectionLifts); !(_local_231 = _local_232()).done;) {
              var _local_233;
              var _local_234 = _local_231.value;
              var _local_235 = _local_234[0];
              var _local_236 = _local_234[1];
              if (!(null == (_local_233 = _local_236.tween))) {
                _local_233.stop();
              }
              if (_local_235.node.isValid) {
                _local_235.moveSelectedVisualsBy(-_local_236.offset);
              }
            }
            this.selectionLifts.clear();
          }
          function _setGroupLiftImplementation_(_input_68, _input_69) {
            for (var _local_228, _local_229 = this, _local_230 = _local_377(_input_68); !(_local_228 = _local_230()).done;) (function () {
              var _local_223;
              var _local_224 = _local_228.value;
              var _local_225 = _local_229.selectionLifts.get(_local_224);
              if (!_local_225) {
                _local_225 = {
                  offset: 0,
                  tween: null
                };
                _local_229.selectionLifts.set(_local_224, _local_225);
              }
              if (!(null == (_local_223 = _local_225.tween))) {
                _local_223.stop();
              }
              _local_225.tween = null;
              var _local_226 = Math.max(0, _input_69);
              if (_local_229.selectUpTime <= 0 || 1e-6 > Math.abs(_local_225.offset - _local_226)) {
                _local_224.moveSelectedVisualsBy(_local_226 - _local_225.offset);
                _local_225.offset = _local_226;
                return 0 === _local_226 && _local_229.selectionLifts.delete(_local_224);
              }
              var _local_227 = {
                value: _local_225.offset
              };
              _local_225.tween = _local_395(_local_227).to(_local_229.selectUpTime, {
                value: _local_226
              }, {
                onUpdate: function () {
                  _local_224.moveSelectedVisualsBy(_local_227.value - _local_225.offset);
                  _local_225.offset = _local_227.value;
                }
              }).call(function () {
                _local_224.moveSelectedVisualsBy(_local_226 - _local_225.offset);
                _local_225.offset = _local_226;
                _local_225.tween = null;
                if (0 === _local_226) {
                  _local_229.selectionLifts.delete(_local_224);
                }
              }).start();
            })();
          }
          function _prepareGlowMaskImplementation_(_input_65, _input_66, _input_67) {
            if (void 0 === _input_67 && (_input_67 = this.shadowSprite), !_input_65.length || null == (_local_216 = _input_67) || !_local_216.node) return !1;
            var _local_216;
            var _local_217;
            var _local_218;
            var _local_219 = _input_67 === this.shadowSprite2;
            if ((_local_219 ? this.glowGroupId2 : this.glowGroupId) === _input_66) return !0;
            if (_local_219) {
              this.glowGroupId2 = _input_66;
            } else {
              this.glowGroupId = _input_66;
            }
            var _local_220 = null == (_local_217 = _input_65[0]) ? void 0 : _local_217.iconSprite;
            var _local_221 = null == (_local_218 = _input_67) ? void 0 : _local_218.node.getComponent(_local_390);
            _input_67.node.setWorldPosition(_local_220.node.worldPosition);
            var _local_222 = _input_65.map(function (_input_64) {
              var _local_214 = _input_64.iconSprite;
              var _local_215 = _local_214.node.getComponent(_local_390);
              return _local_214.polygonPoints.map(function (_input_63) {
                var _local_212 = _local_215.convertToWorldSpaceAR(new _local_393(_input_63.x, _input_63.y, 0));
                var _local_213 = _local_221.convertToNodeSpaceAR(_local_212);
                return new _local_386(_local_213.x, _local_213.y);
              });
            });
            return 1 === _input_65.length ? (_input_67.setPolygonPoints(_local_222[0]), !0) : _input_67.setCapturePolygons(_local_222);
          }
          function _alignGlowMaskImplementation_(_input_61, _input_62) {
            var _local_210;
            if (void 0 === _input_62 && (_input_62 = this.shadowSprite), _input_61 && null != (_local_210 = _input_62) && _local_210.node.active) {
              var _local_211 = _input_61.iconSprite.node;
              _input_62.node.setWorldPosition(_local_211.worldPosition);
            }
          }
          function _setGuideHighlightImplementation_(_input_60) {
            if (!(null === _input_60 || this.activeGroupId >= 0)) {
              var _local_209 = this.pieceItems.find(function (_input_59) {
                return _input_59.pieceId === _input_60;
              });
              if (_local_209) {
                this.setGroupGlowVisible(_local_209.groupId, !0);
              }
            }
          }
          function _finishTipGlowImplementation_(_input_57, _input_58) {
            var _local_208;
            this.tipGlowGroupIds = null;
            this.shadowSprite.node.active = !1;
            this.shadowSprite2.node.active = !1;
            this.glowSprite.node.active = !1;
            this.glowGroupId = -1;
            this.glowGroupId2 = -1;
            if ((null == (_local_208 = this.glowCamera) ? void 0 : _local_208.targetTexture) === this.glowTexture) {
              this.glowCamera.enabled = !1;
            }
            if (this.glowSprite.node.parent !== this.node) {
              this.glowSprite.node.setParent(this[_input_114("0x1")], !0);
              this.glowSprite.node.setSiblingIndex(this.mapNode.parent.getSiblingIndex());
            }
            if (_input_57 >= 0) {
              this.setGroupRenderParticipation(this.getGroupItems(_input_57), !0);
            }
            if (_input_58 >= 0 && _input_58 !== _input_57) {
              this.setGroupRenderParticipation(this.getGroupItems(_input_58), !0);
            }
            _local_414(this.glowSprite.node, !0);
          }
          function _setTipGlowVisibleImplementation_(_input_54, _input_55, _input_56) {
            var _local_198 = this.glowCamera && this.glowCamera.targetTexture === this.glowTexture;
            if (_input_56 && _local_198) {
              var _local_199 = this.getGroupItems(_input_54);
              var _local_200 = this.getGroupItems(_input_55);
              var _local_201 = this.prepareGlowMask(_local_199, _input_54, this.shadowSprite);
              var _local_202 = this.prepareGlowMask(_local_200, _input_55, this.shadowSprite2);
              var _local_203 = _local_201 && _local_202;
              if (_local_203) {
                if (this.tipGlowGroupIds = [_input_54, _input_55], this.shadowSprite.node.active = _local_203, this.shadowSprite2.node.active = _local_203, this.glowSprite.node.active = _local_203, _local_414(this.glowSprite.node, !1), _local_203) {
                  var _local_204 = this.pieceGroupMap.get(_input_54);
                  var _local_205 = _local_199[0];
                  var _local_206 = (null == _local_204 ? void 0 : _local_204.node) || (null == _local_205 ? void 0 : _local_205.node);
                  var _local_207 = (null == _local_204 ? void 0 : _local_204.icons) || (null == _local_205 ? void 0 : _local_205.iconSprite.node);
                  if (_local_206 && _local_207) {
                    this.glowSprite.node.setParent(_local_206, !0);
                    this.glowSprite.node.setSiblingIndex(_local_207.getSiblingIndex());
                    this.resizeGlowCapture();
                  }
                }
                this.glowCamera.enabled = _local_203;
              } else this.finishTipGlow(_input_54, _input_55);
            } else this.finishTipGlow(_input_54, _input_55);
          }
          function _setGroupGlowVisibleImplementation_(_input_52, _input_53) {
            if (!(_input_52 < 0)) {
              var _local_191 = this.glowCamera && this.glowCamera.targetTexture === this.glowTexture;
              var _local_192 = this.getGroupItems(_input_52);
              var _local_193 = _input_53 && !!_local_191 && this.prepareGlowMask(_local_192, _input_52);
              if (_local_193) {
                var _local_194 = this.pieceGroupMap.get(_input_52);
                var _local_195 = _local_192[0];
                var _local_196 = (null == _local_194 ? void 0 : _local_194.node) || (null == _local_195 ? void 0 : _local_195.node);
                var _local_197 = (null == _local_194 ? void 0 : _local_194.icons) || (null == _local_195 ? void 0 : _local_195.iconSprite.node);
                if (_local_196 && _local_197) {
                  this.glowSprite.node.setParent(_local_196, !0);
                  this.glowSprite.node.setSiblingIndex(_local_197.getSiblingIndex());
                  this.resizeGlowCapture();
                }
              } else {
                if (this.glowSprite.node.parent !== this.node) {
                  this.glowSprite.node.setParent(this.node, !0);
                  this.glowSprite.node.setSiblingIndex(this.mapNode.parent.getSiblingIndex());
                }
              }
              this.glowSprite.node.active = _local_193;
              this.shadowSprite.node.active = _local_193;
              this.shadowSprite2.node.active = !1;
              this.tipGlowGroupIds = null;
              if (_local_191) {
                this.glowCamera.enabled = _local_193;
              }
            }
          }
          function _getGroupItemsImplementation_(_input_51) {
            return this.pieceItems.filter(function (_input_50) {
              return _input_50.groupId === _input_51;
            });
          }
          function _hitTestImplementation_(_input_49) {
            for (var _local_180, _local_181 = this, _local_182 = [].concat(this.pieceItems).sort(function (_input_47, _input_48) {
                var _local_177;
                var _local_178;
                var _local_179 = (null == (_local_177 = _local_181.pieceGroupMap.get(_input_47.groupId)) ? void 0 : _local_177.node) || _input_47.node;
                return ((null == (_local_178 = _local_181.pieceGroupMap.get(_input_48.groupId)) ? void 0 : _local_178.node) || _input_48.node).getSiblingIndex() - _local_179.getSiblingIndex() || _input_48.iconSprite.node.getSiblingIndex() - _input_47.iconSprite.node.getSiblingIndex();
              }), _local_183 = _local_377(_local_182); !(_local_180 = _local_183()).done;) {
              var _local_184 = _local_180.value;
              if (_local_184.containsMapPoint(_input_49)) return _local_184;
            }
            for (var _local_185, _local_186 = null, _local_187 = Number.POSITIVE_INFINITY, _local_188 = _local_377(_local_182); !(_local_185 = _local_188()).done;) {
              var _local_189 = _local_185.value;
              var _local_190 = _local_386.distance(_input_49, _local_189.getMapCenter());
              if (_local_190 < _local_187) {
                _local_186 = _local_189;
                _local_187 = _local_190;
              }
            }
            return _local_187 <= this.hitDir ? _local_186 : null;
          }
          function _getTouchPositionImplementation_(_input_46) {
            var _local_175 = _input_46.getUILocation();
            var _local_176 = this.mapNode.getComponent(_local_390).convertToNodeSpaceAR(new _local_393(_local_175.x, _local_175.y, 0));
            return new _local_386(_local_176.x, _local_176.y);
          }
          function _setGroupRenderParticipationImplementation_(_input_44, _input_45) {
            for (var _local_171, _local_172 = _local_377(_input_44); !(_local_171 = _local_172()).done;) {
              var _local_173 = _local_171.value;
              var _local_174 = _input_45 && !this.pieceGroupMap.has(_local_173.groupId);
              _local_414(_local_173.shadowSprite.node, _local_174);
              _local_414(_local_173.numLabel.node, _local_174);
              _local_414(_local_173.iconSprite.node, _local_174);
            }
          }
          function _setInputBlockedImplementation_(_input_43) {
            this.isInputBlocked = _input_43;
            if (_input_43) {
              this.finishActiveTouch();
            }
          }
          function _blockInputAndEndTouchImplementation_() {
            this.isInputBlocked = !0;
            this.finishActiveTouch();
            return this.isCompleted;
          }
          function _onTouchEndImplementation_(_input_42) {
            if (this.isFinishWinPendingTouchEnd) {
              this.isFinishWinPendingTouchEnd = !1;
              return void this.showWin();
            }
            this.finishActiveTouch();
          }
          function _onTouchMoveImplementation_(_input_41) {
            if (!(this.isInputBlocked || this.isMergeAnimating || this.isCompleted)) {
              var _local_164 = this.getTouchPosition(_input_41);
              if (this.activeGroupId < 0) {
                var _local_165 = this.getTouchPosition(_input_41);
                var _local_166 = this.hitTest(_local_165);
                if (!_local_166) return;
                this.touchOneItem(_local_166, _local_165);
              }
              var _local_167 = this.mapNode.getComponent(_local_390);
              var _local_168 = new _local_386(_local_164.x - this.lastTouchPosition.x, _local_164.y - this.lastTouchPosition.y);
              var _local_169 = this.getGroupItems(this.activeGroupId);
              var _local_170 = _local_399.clampGroupDelta(_local_169.map(function (_input_40) {
                return _input_40.getMapBounds();
              }), _local_168, _local_167);
              this.moveGroup(_local_169, _local_170);
              this.alignGlowMask(_local_169[0]);
              this.lastTouchPosition.x += _local_170.x;
              this.lastTouchPosition.y += _local_170.y;
            }
          }
          function _onTouchStartImplementation_(_input_39) {
            if (!this.isInputBlocked && !this.isMergeAnimating && this.isBroken && !this.isCompleted && this.canInteract) {
              var _local_162 = this.getTouchPosition(_input_39);
              var _local_163 = this.hitTest(_local_162);
              if (_local_163) {
                this.touchOneItem(_local_163, _local_162);
              }
            }
          }
          function _getBoundsCenterOffsetImplementation_(_input_37, _input_38) {
            if (!_input_37.length) return new _local_386();
            for (var _local_155, _local_156 = Number.POSITIVE_INFINITY, _local_157 = Number.NEGATIVE_INFINITY, _local_158 = Number.POSITIVE_INFINITY, _local_159 = Number.NEGATIVE_INFINITY, _local_160 = _local_377(_input_37); !(_local_155 = _local_160()).done;) {
              var _local_161 = _local_155.value;
              _local_156 = Math.min(_local_156, _local_161.minX);
              _local_157 = Math.max(_local_157, _local_161.maxX);
              _local_158 = Math.min(_local_158, _local_161.minY);
              _local_159 = Math.max(_local_159, _local_161.maxY);
            }
            return new _local_386(_input_38.x - .5 * (_local_156 + _local_157), _input_38.y - .5 * (_local_158 + _local_159));
          }
          function _getMapCenterImplementation_(_input_36) {
            return new _local_386(_input_36.width * (.5 - _input_36.anchorPoint.x), _input_36.height * (.5 - _input_36.anchorPoint.y));
          }
          function _onFinishImplementation_() {
            var _local_141;
            var _local_142 = null == (_local_141 = this.mapNode) ? void 0 : _local_141.getComponent(_local_390);
            if (this.isBroken && this.pieceItems.length && _local_142 && !this.isMergeAnimating && !this.isInputBlocked) {
              this.resetSelectionLifts();
              if (this.activeGroupId >= 0) {
                this.setGroupGlowVisible(this.activeGroupId, !1);
                this.activeGroupId = -1;
              }
              _local_414(this.glowSprite.node, !0);
              for (var _local_143 = this.pieceItems.map(function (_input_35) {
                  var _local_139 = _input_35.getMapBounds();
                  var _local_140 = _input_35.node.position;
                  return {
                    minX: _local_139.minX - _local_140.x,
                    maxX: _local_139.maxX - _local_140.x,
                    minY: _local_139.minY - _local_140.y,
                    maxY: _local_139.maxY - _local_140.y
                  };
                }), _local_144 = this.getBoundsCenterOffset(_local_143, this.getMapCenter(_local_142)), _local_145 = this.pieceItems[0].groupId, _local_146 = 0, _local_147 = Array.from(new Set(this.pieceItems.map(function (_input_34) {
                  return _input_34.groupId;
                }))); _local_146 < _local_147.length; _local_146++) {
                var _local_148 = _local_147[_local_146];
                if (_local_148 !== _local_145) {
                  for (var _local_149, _local_150 = _local_377(this.getGroupItems(_local_148)); !(_local_149 = _local_150()).done;) _local_149.value.groupId = _local_145;
                  this.attachGroupSprites(_local_145, _local_148);
                }
              }
              for (var _local_151, _local_152 = _local_377(this.pieceItems); !(_local_151 = _local_152()).done;) {
                var _local_153 = _local_151.value;
                var _local_154 = _local_153.node.position;
                _local_153.moveBy(new _local_386(_local_144.x - _local_154.x, _local_144.y - _local_154.y));
              }
              this.updateGroupVisibleEdges(_local_145);
              this.setGroupRenderParticipation(this.pieceItems, !1);
              this.isCompleted = !0;
              this.refreshLevelProgress();
              this.canInteract = !1;
              this.isInputBlocked = !1;
              this.isFinishWinPendingTouchEnd = !0;
            }
          }
          function _findTipCandidateImplementation_() {
            for (var _local_129, _local_130 = null, _local_131 = _local_377(this.pieceItems); !(_local_129 = _local_131()).done;) for (var _local_132, _local_133 = _local_129.value, _local_134 = _local_377(_local_133.neighborIds); !(_local_132 = _local_134()).done;) {
              var _local_135 = _local_132.value;
              var _local_136 = this.pieceItems[_local_135];
              if (_local_136 && _local_133.groupId !== _local_136.groupId) {
                var _local_137 = new _local_386(_local_136.node.position.x - _local_133.node.position.x, _local_136.node.position.y - _local_133.node.position.y);
                var _local_138 = _local_137.length();
                if (!_local_130 || _local_138 < _local_130.distance) {
                  _local_130 = {
                    movingItem: _local_133,
                    otherItem: _local_136,
                    otherGroupId: _local_136.groupId,
                    delta: _local_137,
                    distance: _local_138
                  };
                }
              }
            }
            return _local_130;
          }
          function _moveTipItemImplementation_(_input_33) {
            var _local_114;
            var _local_115 = this;
            var _local_116 = null == (_local_114 = this.mapNode) ? void 0 : _local_114.getComponent(_local_390);
            var _local_117 = _input_33.movingItem.groupId;
            var _local_118 = _input_33.otherGroupId;
            var _local_119 = this.getGroupItems(_local_117);
            var _local_120 = this.getGroupItems(_local_118);
            if (!_local_116 || !_local_119.length || !_local_120.length) {
              this.isInputBlocked = !1;
              _local_418("计算提示位置失败");
              return !1;
            }
            var _local_121 = new _local_386(_input_33.otherItem.node.position.x - _input_33.movingItem.node.position.x, _input_33.otherItem.node.position.y - _input_33.movingItem.node.position.y);
            var _local_122 = [].concat(_local_119.map(function (_input_32) {
              var _local_113 = _input_32.getMapBounds();
              return {
                minX: _local_113.minX + _local_121.x,
                maxX: _local_113.maxX + _local_121.x,
                minY: _local_113.minY + _local_121.y,
                maxY: _local_113.maxY + _local_121.y
              };
            }), _local_120.map(function (_input_31) {
              return _input_31.getMapBounds();
            }));
            var _local_123 = this.getBoundsCenterOffset(_local_122, this.getMapCenter(_local_116));
            var _local_124 = _local_399.clampGroupDelta(_local_122, _local_123, _local_116);
            var _local_125 = new _local_386(_local_121.x + _local_124.x, _local_121.y + _local_124.y);
            var _local_126 = function (_input_30) {
              if (!(_input_30 <= 0)) {
                _local_115.moveGroup(_local_119, new _local_386(_local_125.x * _input_30, _local_125.y * _input_30));
                _local_115.moveGroup(_local_120, new _local_386(_local_124.x * _input_30, _local_124.y * _input_30));
              }
            };
            this.bringGroupToFront(_local_117);
            this.setGroupRenderParticipation(_local_119, !1);
            this.bringGroupToFront(_local_118);
            this.setGroupRenderParticipation(_local_120, !1);
            this.setGroupLift(_local_119, this.selectUpY);
            this.setGroupLift(_local_120, this.selectUpY);
            this.setTipGlowVisible(_local_117, _local_118, !0);
            var _local_127 = {
              value: 0
            };
            var _local_128 = 0;
            _local_395(_local_127).delay(Math.max(0, this.selectUpTime)).to(this.tipMoveTime, {
              value: 1
            }, {
              onUpdate: function () {
                _local_126(_local_127.value - _local_128);
                _local_128 = _local_127.value;
              }
            }).call(function () {
              _local_126(1 - _local_128);
              _local_115.setGroupLift(_local_119, 0);
              _local_115.setGroupLift(_local_120, 0);
            }).delay(Math.max(0, this.selectUpTime)).call(function () {
              _local_115.shadowSprite.node.active = !1;
              _local_115.shadowSprite2.node.active = !1;
              _local_115.touchTipMerge(_local_117, _local_118);
            }).start();
            return !0;
          }
          function _onTipImplementation_() {
            if (!this.isBroken || !this.canInteract || this.isCompleted || this.isInputBlocked || this.isMergeAnimating || this.activeGroupId >= 0) return !1;
            this.isInputBlocked = !0;
            var _local_112 = this.findTipCandidate();
            return _local_112 ? this.moveTipItem(_local_112) : (this.isInputBlocked = !1, _local_418("没有找到可合成的碎片"), !1);
          }
          function _touchOneItemImplementation_(_input_28, _input_29) {
            if (null == (_local_109 = this.guide) || _local_109.onPieceSelected(), this.activeGroupId >= 0) {
              this.setGroupGlowVisible(this.activeGroupId, !1);
              var _local_109;
              var _local_110 = this.getGroupItems(this.activeGroupId);
              this.setGroupRenderParticipation(_local_110, !0);
              this.setGroupLift(_local_110, 0);
            }
            this.activeGroupId = _input_28.groupId;
            this.lastTouchPosition.set(_input_29);
            this.bringGroupToFront(this.activeGroupId);
            this.setGroupGlowVisible(this.activeGroupId, !0);
            var _local_111 = this.getGroupItems(this.activeGroupId);
            this.setGroupRenderParticipation(_local_111, !1);
            _local_414(this.glowSprite.node, !1);
            this.setGroupLift(_local_111, this.selectUpY);
            _local_411.play(_local_410.PICK_UP);
            _local_412.vibrate(_local_413.SHORT);
          }
          function _createLevelSeedImplementation_() {
            var _local_107 = this.getSeeds();
            if ("number" == typeof _local_107) return _local_107;
            var _local_108 = _local_107.split("|");
            if (-1 === _local_407.seedIndex) {
              _local_407.seedIndex = _local_403(0, _local_108.length - 1);
            } else {
              _local_407.seedIndex++;
              if (_local_407.seedIndex >= _local_108.length) {
                _local_407.seedIndex = 0;
              }
            }
            return Number(_local_108[_local_407.seedIndex]);
          }
          function _clearBreakPiecesImplementation_() {
            this.setGuideHighlight(null);
            this.resetSelectionLifts();
            this.setGroupGlowVisible(this.activeGroupId, !1);
            if (this.activeGroupId >= 0) {
              this.setGroupRenderParticipation(this.getGroupItems(this.activeGroupId), !0);
            }
            _local_414(this[_input_114("0x4")].node, !0);
            this.pieceItems.forEach(function (_input_27) {
              return _input_27.node.destroy();
            });
            for (var _local_105, _local_106 = _local_377(this.pieceGroupMap.values()); !(_local_105 = _local_106()).done;) _local_105.value.node.destroy();
            this.pieceGroupMap.clear();
            this.pieceItems.length = 0;
            this.shadowSprite.node.active = !1;
            this.shadowSprite2.node.active = !1;
            this.tipGlowGroupIds = null;
            this.glowGroupId = -1;
            this.glowGroupId2 = -1;
            this.currentPieceCount = 0;
            _local_408.levelProgress = 0;
            this.activeGroupId = -1;
            this.canInteract = !1;
            this.isBroken = !1;
            this.isCompleted = !1;
            this.isFinishWinPendingTouchEnd = !1;
            this.connectSoundIdx = 0;
            this.lastConnectSuccessAt = 0;
          }
          function _getGuidePosImplementation_(_input_23, _input_24, _input_25, _input_26) {
            for (var _local_90, _local_91 = -_input_23.width * _input_23.anchorPoint.x + this.adsorbDis, _local_92 = _input_23.width * (1 - _input_23.anchorPoint.x) - this.adsorbDis, _local_93 = -_input_23.height * _input_23.anchorPoint.y + this.adsorbDis, _local_94 = _input_23.height * (1 - _input_23.anchorPoint.y) - this.adsorbDis, _local_95 = Number.POSITIVE_INFINITY, _local_96 = Number.NEGATIVE_INFINITY, _local_97 = Number.POSITIVE_INFINITY, _local_98 = Number.NEGATIVE_INFINITY, _local_99 = _local_377(_input_24.polygon); !(_local_90 = _local_99()).done;) {
              var _local_100 = _local_90.value;
              _local_95 = Math.min(_local_95, _local_100.x);
              _local_96 = Math.max(_local_96, _local_100.x);
              _local_97 = Math.min(_local_97, _local_100.y);
              _local_98 = Math.max(_local_98, _local_100.y);
            }
            var _local_101 = .5 * (_local_95 + _local_96);
            var _local_102 = .5 * (_local_97 + _local_98);
            var _local_103 = _local_91 + (_local_92 - _local_91) * _input_25.x - _local_101;
            var _local_104 = _local_93 + (_local_94 - _local_93) * _input_25.y - _local_102;
            return new _local_393(Math.max(_local_91 - _local_95, Math.min(_local_92 - _local_96, _local_103)), Math.max(_local_93 - _local_97, Math.min(_local_94 - _local_98, _local_104)), _input_26.z);
          }
          function _breakIconImplementation_() {
            var _local_69;
            if (!this.isBroken && this.mapNode && this.itemPrefab && this.iconSprite && this.iconSprite.spriteFrame) {
              var _local_70 = this.pieceNode.getComponent(_local_390);
              var _local_71 = _local_400.createBreakOutline(this.curLvl, _local_70);
              if (!(_local_71.length < 3)) {
                this.currentSeed = this.createLevelSeed();
                console.log("this.currentSeed.........", this.currentSeed);
                this.currentPieceCount = this.getPieceCount();
                var _local_72 = _local_400.createBreakHoles(this.curLvl, _local_70);
                var _local_73 = null == (_local_69 = _local_408.getLvlInfo()) ? void 0 : _local_69.prefab;
                var _local_74 = _local_400.createPiecesByOutline(this.currentPieceCount, _local_71, this.currentSeed, _local_72, "gameLvl1" !== _local_73 && "gameLvl2" !== _local_73);
                if (_local_74.length) {
                  this.currentPieceCount = _local_74.length;
                  var _local_75 = this.mapNode.getComponent(_local_390);
                  var _local_76 = new _local_393(1, 1, 1);
                  var _local_77 = _local_403(1, 1e7);
                  var _local_78 = _local_399.createBreakPositions(_local_74.map(function (_input_22) {
                    return _input_22.polygon;
                  }), _local_75, 0, _local_76, _local_77);
                  var _local_79 = _local_419.currentLevel;
                  if (1 === _local_79) {
                    this.adsorbDis = 40;
                  }
                  var _local_80 = {
                    1: new _local_386(.8, .2 + .101),
                    5: new _local_386(.2, .347)
                  };
                  var _local_81 = 1 === _local_79 ? [new _local_386(.2, .85), new _local_386(.8, .85), new _local_386(.2, .7), new _local_386(.8, .7)] : [];
                  [0, 2, 3, 4].forEach(function (_input_20, _input_21) {
                    _local_80[_input_20] = _local_81[_input_21];
                  });
                  for (var _local_82 = 0; _local_82 < _local_74.length; _local_82++) {
                    var _local_83 = _local_74[_local_82];
                    var _local_84 = _local_394(this.itemPrefab);
                    var _local_85 = _local_84.getComponent(_local_397);
                    if (!_local_85 || (this.mapNode.addChild(_local_84), !_local_85.initialize(this.iconSprite, _local_83.polygon, _local_82, _local_83.neighbors))) {
                      _local_84.destroy();
                      return void this.clearBreakPieces();
                    }
                    this.pieceItems.push(_local_85);
                    var _local_86 = _local_78[_local_82];
                    var _local_87 = 1 === _local_79 ? _local_80[_local_82] : null;
                    if (_local_87) {
                      _local_86 = this.getGuidePos(_local_75, _local_83, _local_87, _local_86);
                    }
                    _local_84.setPosition(_local_86);
                  }
                  var _local_88 = [].concat(this.pieceItems);
                  _local_402(_local_88);
                  for (var _local_89 = 0; _local_89 < _local_88.length; _local_89++) _local_88[_local_89].setNumLabel(_local_89);
                  if (this.pieceItems.length === this.currentPieceCount) {
                    this.isBroken = !0;
                    this.refreshLevelProgress();
                    this.iconSprite.node.active = !1;
                    _local_408.curTime = 0;
                    _local_407.addTimeCount = 0;
                    this.curTime.startTime();
                    this.canInteract = !0;
                    this.updateLabelActive();
                  }
                  return _local_74;
                }
              }
            }
          }
          function _getSeedsImplementation_() {
            return _local_408.getLvlInfo().seeds;
          }
          function _getPieceCountImplementation_() {
            var _local_68 = _local_408.getLvlInfo();
            this.nameLabel.string = _local_68.name;
            this.labelNode.active = 1 === (null == _local_68 ? void 0 : _local_68.text_show);
            return _local_68.block;
          }
          function _addMapByNodeImplementation_(_input_19) {
            _input_19.addComponent(_local_391).opacity = 0;
            _input_19.parent = this.node;
            this.curLvl = _input_19.getComponent(_local_401);
            this.iconSprite = null == (_local_65 = this.curLvl) ? void 0 : _local_65.icon;
            var _local_65;
            var _local_66 = _local_409.ins.safe.getComponent(_local_392);
            var _local_67 = this.mapNode.parent.getComponent(_local_392);
            _local_67.top = _local_66.top;
            _local_67.updateAlignment();
            this.mapNode.getComponent(_local_392).updateAlignment();
            this.shadowSprite.spriteFrame = this.iconSprite.spriteFrame;
            this.shadowSprite2.spriteFrame = this.iconSprite.spriteFrame;
          }
          function _lateUpdateImplementation_() {
            var _local_61;
            var _local_62;
            if (this.activeGroupId >= 0 && (null == (_local_61 = this.glowCamera) ? void 0 : _local_61.targetTexture) === this.glowTexture) {
              var _local_63 = this.canvasCamera.node.worldPosition;
              this.glowSprite.node.setWorldPosition(_local_63.x, _local_63.y, 0);
              this.alignGlowMask(this.getGroupItems(this.activeGroupId)[0]);
            }
            if (this.tipGlowGroupIds && (null == (_local_62 = this.glowCamera) ? void 0 : _local_62.targetTexture) === this.glowTexture) {
              var _local_64 = this.canvasCamera.node.worldPosition;
              this.glowSprite.node.setWorldPosition(_local_64.x, _local_64.y, 0);
              this.alignGlowMask(this.getGroupItems(this.tipGlowGroupIds[0])[0], this.shadowSprite);
              this.alignGlowMask(this.getGroupItems(this.tipGlowGroupIds[1])[0], this.shadowSprite2);
            }
          }
          function _resizeGlowCaptureImplementation_() {
            this.glowCamera.targetTexture = this.glowTexture;
            var _local_60 = this.canvasCamera.node.worldPosition;
            this.glowSprite.node.setWorldPosition(_local_60.x, _local_60.y, 0);
          }
          function _setupGlowCaptureImplementation_(_input_18) {
            this.glowCamera = _input_18;
            this.canvasCamera = _local_409.ins.mainCamera;
            this.glowCamera.enabled = !1;
            this.glowCamera.priority = _local_409.ins.mainCamera.priority - 1;
            this.glowSprite.node.active = !1;
            this.shadowSprite.node.active = !1;
            this.shadowSprite2.node.active = !1;
            _local_414(this.shadowSprite.node, !1);
            _local_414(this.shadowSprite2.node, !1);
            this.glowSprite.node.setSiblingIndex(this.mapNode.parent.getSiblingIndex());
            this.glowTexture = new _local_387();
            this.glowFrame = new _local_388();
            this.glowFrame.packable = !1;
            var _local_53;
            var _local_54 = _local_389.windowSize;
            var _local_55 = Math.min(1, 1024 / Math.max(_local_54.width, _local_54.height));
            var _local_56 = Math.max(1, Math.round(_local_54.width * _local_55));
            var _local_57 = Math.max(1, Math.round(_local_54.height * _local_55));
            if (this.glowTexture.window) {
              if (!(this.glowTexture.width === _local_56 && this.glowTexture.height === _local_57)) {
                this.glowTexture.resize(_local_56, _local_57);
                this.glowFrame.reset({
                  texture: this.glowTexture
                });
              }
            } else {
              this.glowTexture.reset({
                width: _local_56,
                height: _local_57
              });
            }
            this.resizeGlowCapture();
            this.glowFrame.texture = this.glowTexture;
            this.glowSprite.spriteFrame = this.glowFrame;
            this.glowSprite.sizeMode = _local_383.SizeMode.CUSTOM;
            if (!(null == (_local_53 = this.glowSprite.getMaterialInstance(0)))) {
              _local_53.recompileShaders({
                USE_TEXTURE: !0,
                SAMPLE_FROM_RT: !0
              });
            }
            var _local_58 = 2 * this.canvasCamera.orthoHeight;
            this.glowSprite.node.getComponent(_local_390).setContentSize(_local_58 * _local_56 / _local_57, _local_58);
            this.glowSprite.getMaterialInstance(0).setProperty("glowSpriteSize", new _local_386(_local_58 * _local_56 / _local_57, _local_58));
            var _local_59 = this.canvasCamera.node.worldPosition;
            this.glowCamera.node.setWorldPosition(_local_59);
          }
          function _startImplementation_() {
            this.guide.node.active = !1;
          }
          function _t_() {
            for (var _local_49, _local_50 = arguments.length, _local_51 = Array(_local_50), _local_52 = 0; _local_52 < _local_50; _local_52++) _local_51[_local_52] = arguments[_local_52];
            _local_49 = _input_89.call.apply(_input_89, [this].concat(_local_51)) || this;
            _local_375(_local_49, "pieceNode", _local_352, _local_376(_local_49));
            _local_375(_local_49, "mapNode", _local_353, _local_376(_local_49));
            _local_375(_local_49, "itemPrefab", _local_354, _local_376(_local_49));
            _local_375(_local_49, "curTime", _local_355, _local_376(_local_49));
            _local_375(_local_49, "glowSprite", _local_356, _local_376(_local_49));
            _local_375(_local_49, "shadowSprite", _local_357, _local_376(_local_49));
            _local_375(_local_49, "shadowSprite2", _local_358, _local_376(_local_49));
            _local_375(_local_49, "pieceGroupPrefab", _local_359, _local_376(_local_49));
            _local_375(_local_49, "nameLabel", _local_360, _local_376(_local_49));
            _local_375(_local_49, "guide", _local_361, _local_376(_local_49));
            _local_375(_local_49, "labelNode", _local_362, _local_376(_local_49));
            _local_375(_local_49, "adsorbDis", _local_363, _local_376(_local_49));
            _local_375(_local_49, "selectUpY", _local_364, _local_376(_local_49));
            _local_375(_local_49, "selectUpTime", _local_365, _local_376(_local_49));
            _local_375(_local_49, "winMoveTime", _local_366, _local_376(_local_49));
            _local_375(_local_49, "winShowTime", _local_367, _local_376(_local_49));
            _local_375(_local_49, "hitDir", _local_368, _local_376(_local_49));
            _local_375(_local_49, "tipMoveTime", _local_369, _local_376(_local_49));
            _local_375(_local_49, "showMoveTime", _local_370, _local_376(_local_49));
            _local_49.pieceItems = [];
            _local_49.pieceGroupMap = new Map();
            _local_49.selectionLifts = new Map();
            _local_49.isBroken = !1;
            _local_49.isCompleted = !1;
            _local_49.canInteract = !1;
            _local_49.currentPieceCount = 0;
            _local_49.currentSeed = 0;
            _local_49.activeGroupId = -1;
            _local_49.isInputBlocked = !1;
            _local_49.isMergeAnimating = !1;
            _local_49.isFinishWinPendingTouchEnd = !1;
            _local_49.lastTouchPosition = new _local_386();
            _local_49.iconSprite = null;
            _local_49.curLvl = null;
            _local_49.glowCamera = null;
            _local_49.canvasCamera = null;
            _local_49.glowTexture = null;
            _local_49.glowFrame = null;
            _local_49.connectSounds = [_local_410.CONNECT, _local_410.CONNECT2, _local_410.CONNECT3, _local_410.CONNECT4, _local_410.CONNECT5];
            _local_49.glowGroupId = -1;
            _local_49.glowGroupId2 = -1;
            _local_49.tipGlowGroupIds = null;
            _local_49.connectSoundIdx = 0;
            _local_49.lastConnectSuccessAt = 0;
            return _local_49;
          }
          _local_374(_t_, _input_89);
          var _local_325;
          var _local_326;
          var _local_327;
          var _local_328;
          var _local_329;
          var _local_330 = _t_.prototype;
          _local_330.start = _startImplementation_;
          _local_330.setupGlowCapture = _setupGlowCaptureImplementation_;
          _local_330.resizeGlowCapture = _resizeGlowCaptureImplementation_;
          _local_330.lateUpdate = _lateUpdateImplementation_;
          _local_330.addMapByNode = _addMapByNodeImplementation_;
          _local_330.getPieceCount = _getPieceCountImplementation_;
          _local_330.getSeeds = _getSeedsImplementation_;
          _local_330.playShow = (_local_325 = _local_378(function () {
            var _local_40;
            var _local_41;
            var _local_42;
            var _local_43;
            var _local_44;
            var _local_45;
            var _local_46;
            var _local_47;
            var _local_48;
            return _input_113._(this, function (_input_17) {
              switch (_input_17.label) {
                case 0:
                  if (!((_local_41 = null == (_local_40 = this.mapNode) ? void 0 : _local_40.getComponent(_local_390)) && this.pieceItems.length)) return [3, 4];
                  _local_42 = _local_41.width * (.5 - _local_41.anchorPoint.x);
                  _local_43 = _local_41.height * (.5 - _local_41.anchorPoint.y);
                  _local_44 = .5 * Math.min(300, _local_41.width);
                  _local_45 = .5 * Math.min(300, _local_41.height);
                  _local_46 = this.pieceItems.filter(function (_input_16) {
                    var _local_39;
                    return null == _input_16 || null == (_local_39 = _input_16.node) ? void 0 : _local_39.isValid;
                  }).map(function (_input_15) {
                    var _local_36 = _input_15.node;
                    var _local_37 = _local_36.position.clone();
                    var _local_38 = _input_15.getMapCenter();
                    _local_36.setPosition(_local_37.x + _local_42 + (2 * Math.random() - 1) * _local_44 - _local_38.x, _local_37.y + _local_43 + (2 * Math.random() - 1) * _local_45 - _local_38.y, _local_37.z);
                    return {
                      node: _local_36,
                      target: _local_37
                    };
                  });
                  _local_47 = Math.max(0, this.showMoveTime);
                  _local_48 = this.canInteract;
                  this.canInteract = !1;
                  _input_17.label = 1;
                case 1:
                  if (_input_17.trys.push([1,, 3, 4]), 0 === _local_47) return [2, void _local_46.forEach(function (_input_14) {
                    var _local_34 = _input_14.node;
                    var _local_35 = _input_14.target;
                    return _local_34.setPosition(_local_35);
                  })];
                  return [4, Promise.all(_local_46.map(function (_input_13) {
                    var _local_32 = _input_13.node;
                    var _local_33 = _input_13.target;
                    return new Promise(function (_input_12) {
                      _local_395(_local_32).to(_local_47, {
                        position: _local_33
                      }, {
                        easing: "quadOut"
                      }).call(function () {
                        return _input_12();
                      }).start();
                    });
                  }))];
                case 2:
                  _input_17.sent();
                  return [3, 4];
                case 3:
                  this.canInteract = _local_48;
                  return [7];
                case 4:
                  return [2];
              }
            });
          }), _local_325);
          _local_330.breakIcon = _breakIconImplementation_;
          _local_330.getGuidePos = _getGuidePosImplementation_;
          _local_330.clearBreakPieces = _clearBreakPiecesImplementation_;
          _local_330.createLevelSeed = _createLevelSeedImplementation_;
          _local_330.touchOneItem = _touchOneItemImplementation_;
          _local_330.onTip = _onTipImplementation_;
          _local_330.moveTipItem = _moveTipItemImplementation_;
          _local_330.touchTipMerge = (_local_326 = _local_378(function (_input_10, _input_11) {
            var _local_31;
            return _input_113._(this, function (_input_1) {
              switch (_input_1.label) {
                case 0:
                  if (!this.isBroken || this.isCompleted || _input_10 === _input_11 || !this.getGroupItems(_input_10).length || !this.getGroupItems(_input_11).length) return [2, (this.isInputBlocked = !1, void this.finishTipGlow(_input_10, _input_11))];
                  _input_1.label = 1;
                case 1:
                  if (_input_1.trys.push([1,, 3, 4]), !(_local_31 = this.trySnapGroup(_input_10, _input_11)).merged) return [2];
                  return [4, this.playMergeAnim(_input_10, _local_31)];
                case 2:
                  _input_1.sent();
                  return [3, 4];
                case 3:
                  this.finishTipGlow(_input_10, _input_11);
                  this.isInputBlocked = !1;
                  return [7];
                case 4:
                  return [2];
              }
            });
          }), function (_input_9, _input_0) {
            return _local_326.apply(this, arguments);
          });
          _local_330.findTipCandidate = _findTipCandidateImplementation_;
          _local_330.onFinish = _onFinishImplementation_;
          _local_330.getMapCenter = _getMapCenterImplementation_;
          _local_330.getBoundsCenterOffset = _getBoundsCenterOffsetImplementation_;
          _local_330.onTouchStart = _onTouchStartImplementation_;
          _local_330.onTouchMove = _onTouchMoveImplementation_;
          _local_330.onTouchEnd = _onTouchEndImplementation_;
          _local_330.blockInputAndEndTouch = _blockInputAndEndTouchImplementation_;
          _local_330.setInputBlocked = _setInputBlockedImplementation_;
          _local_330.finishActiveTouch = (_local_327 = _local_378(function () {
            var _local_26;
            var _local_27;
            var _local_28;
            var _local_29;
            var _local_30;
            return _input_113._(this, function (_input_8) {
              if (!(this.activeGroupId < 0)) {
                if (_local_28 = this.activeGroupId, _local_29 = this.getGroupItems(_local_28), _local_30 = this.trySnapGroup(_local_28), this.setGroupGlowVisible(_local_28, !1), this.setGroupRenderParticipation(_local_29, !0), _local_414(this.glowSprite.node, !0), this.activeGroupId = -1, !_local_30.merged) return [2, (this.setGroupLift(_local_29, 0), _local_411.play(_local_410.PUT_DOWN), void (null == (_local_27 = this.guide) || _local_27.onPieceReleased(!1)))];
                if (!(null == (_local_26 = this.guide))) {
                  _local_26.onPieceReleased(!0);
                }
                this.resetSelectionLifts();
                this.playMergeAnim(_local_28, _local_30);
              }
              return [2];
            });
          }), _local_327);
          _local_330.playMergeAnim = (_local_328 = _local_378(function (_input_6, _input_7) {
            var _local_17;
            var _local_18;
            var _local_19;
            var _local_20;
            var _local_21;
            var _local_22;
            var _local_23;
            var _local_24;
            var _local_25;
            return _input_113._(this, function (_input_5) {
              switch (_input_5.label) {
                case 0:
                  _local_17 = this.pieceGroupMap.get(_input_6);
                  this.isMergeAnimating = !0;
                  _input_5.label = 1;
                case 1:
                  if (_input_5.trys.push([1,, 6, 7]), !_local_17) return [3, 3];
                  if (_local_18 = this.getGroupItems(_input_6), _local_19 = this.mapNode.getComponent(_local_390), _local_20 = _local_18.map(function (_input_4) {
                    return _input_4.getRenderMapPolygon();
                  }), _local_21 = _local_17.getPolygonCenterWorld(_local_20, _local_19)) {
                    for (_local_23 = [], _local_24 = _local_377(_local_18); !(_local_22 = _local_24()).done;) {
                      _local_25 = _local_22.value;
                      _local_23.push(_local_25.iconSprite.node, _local_25.shadowSprite.node, _local_25.numLabel.node);
                    }
                    _local_17.setPivotWorldPosition(_local_21, _local_23);
                  }
                  return [4, _local_17.playAnim(_input_7.edgeCenterWorld)];
                case 2:
                  _input_5.sent();
                  _input_5.label = 3;
                case 3:
                  if (!this.isCompleted) return [3, 5];
                  return [4, this.showWin()];
                case 4:
                  _input_5.sent();
                  _input_5.label = 5;
                case 5:
                  return [3, 7];
                case 6:
                  this.isMergeAnimating = !1;
                  return [7];
                case 7:
                  return [2];
              }
            });
          }), function (_input_2, _input_3) {
            return _local_328.apply(this, arguments);
          });
          _local_330.setGroupRenderParticipation = _setGroupRenderParticipationImplementation_;
          _local_330.getTouchPosition = _getTouchPositionImplementation_;
          _local_330.hitTest = _hitTestImplementation_;
          _local_330.getGroupItems = _getGroupItemsImplementation_;
          _local_330.setGroupGlowVisible = _setGroupGlowVisibleImplementation_;
          _local_330.setTipGlowVisible = _setTipGlowVisibleImplementation_;
          _local_330.finishTipGlow = _finishTipGlowImplementation_;
          _local_330.setGuideHighlight = _setGuideHighlightImplementation_;
          _local_330.alignGlowMask = _alignGlowMaskImplementation_;
          _local_330.prepareGlowMask = _prepareGlowMaskImplementation_;
          _local_330.setGroupLift = _setGroupLiftImplementation_;
          _local_330.resetSelectionLifts = _resetSelectionLiftsImplementation_;
          _local_330.bringGroupToFront = _bringGroupToFrontImplementation_;
          _local_330.attachGroupSprites = _attachGroupSpritesImplementation_;
          _local_330.updateGroupVisibleEdges = _updateGroupVisibleEdgesImplementation_;
          _local_330.moveGroup = _moveGroupImplementation_;
          _local_330.findBestSnap = _findBestSnapImplementation_;
          _local_330.trySnapGroup = _trySnapGroupImplementation_;
          _local_330.playConnectSound = _playConnectSoundImplementation_;
          _local_330.getGroupImageCenterWorld = _getGroupImageCenterWorldImplementation_;
          _local_330.getNodeContentCenterWorld = _getNodeContentCenterWorldImplementation_;
          _local_330.showWin = (_local_329 = _local_378(function () {
            var _local_;
            var _local_2;
            var _local_3;
            var _local_4;
            var _local_5;
            var _local_6;
            var _local_7;
            var _local_8;
            var _local_9;
            var _local_0;
            var _local_1;
            var _local_10;
            var _local_11;
            var _local_12;
            var _local_13;
            var _local_14;
            var _local_15;
            var _local_16;
            return _input_113._(this, function (_input_) {
              switch (_input_.label) {
                case 0:
                  if (_local_7 = null != (_local_ = null == (_local_6 = this.pieceItems[0]) ? void 0 : _local_6.groupId) ? _local_ : -1, _local_8 = this.pieceGroupMap.get(_local_7), _local_9 = _local_7 >= 0 ? this.getGroupItems(_local_7) : [], _local_0 = (null == _local_8 ? void 0 : _local_8.node) || (null == (_local_2 = _local_9[0]) ? void 0 : _local_2.node), _local_1 = (null == (_local_3 = this.iconSprite) ? void 0 : _local_3.node) || (null == (_local_4 = this.curLvl) ? void 0 : _local_4.node), !(_local_0 && _local_1 && _local_9.length > 0)) return [3, 5];
                  if (this.resetSelectionLifts(), _local_12 = this.getGroupImageCenterWorld(_local_9), _local_13 = this.getNodeContentCenterWorld(_local_1), !(_local_12 && _local_13)) return [3, 2];
                  _local_14 = new _local_393(_local_13.x - _local_12.x, _local_13.y - _local_12.y);
                  _local_15 = _local_0.worldPosition.clone().add(_local_14);
                  return [4, _local_398.moveWorldTo(_local_0, this.winMoveTime, _local_15)];
                case 1:
                  _input_.sent();
                  _input_.label = 2;
                case 2:
                  if (null != (_local_10 = this.curLvl) && null != (_local_10 = _local_10.icon) && _local_10.node && (this.curLvl.icon.node.active = !0), !(_local_16 = null == (_local_11 = this.curLvl) ? void 0 : _local_11.node.getComponent(_local_391))) return [3, 4];
                  return [4, _local_398.opacityTo(_local_16, this.winShowTime, 255)];
                case 3:
                  _input_.sent();
                  _input_.label = 4;
                case 4:
                  _input_.label = 5;
                case 5:
                  return [4, _local_404(1, this)];
                case 6:
                  _input_.sent();
                  if (!(null == _local_405 || null == (_local_5 = _local_405.ins))) {
                    _local_5.showWin();
                  }
                  return [2];
              }
            });
          }), _local_329);
          _local_330.showGuide = _showGuideImplementation_;
          _local_330.updateLabelActive = _updateLabelActiveImplementation_;
          _local_330.getMergeNum = _getMergeNumImplementation_;
          _local_330.refreshLevelProgress = _refreshLevelProgressImplementation_;
          _local_330.onEnable = _onEnableImplementation_;
          _local_330.onDisable = _onDisableImplementation_;
          _local_330.onDestroy = _onDestroyImplementation_;
          return _t_;
        }(_local_396)).prototype, "pieceNode", [_local_332], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_353 = _local_373(_local_351.prototype, "mapNode", [_local_333], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_354 = _local_373(_local_351.prototype, "itemPrefab", [_local_334], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_355 = _local_373(_local_351.prototype, "curTime", [_local_335], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_356 = _local_373(_local_351.prototype, "glowSprite", [_local_336], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_357 = _local_373(_local_351.prototype, "shadowSprite", [_local_337], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_358 = _local_373(_local_351.prototype, "shadowSprite2", [_local_338], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_359 = _local_373(_local_351.prototype, "pieceGroupPrefab", [_local_339], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_360 = _local_373(_local_351.prototype, "nameLabel", [_local_340], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_361 = _local_373(_local_351.prototype, "guide", [_local_341], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_362 = _local_373(_local_351.prototype, "labelNode", [_local_342], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_363 = _local_373(_local_351.prototype, "adsorbDis", [_local_343], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return 24;
          }
        }), _local_364 = _local_373(_local_351.prototype, "selectUpY", [_local_344], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return 5;
          }
        }), _local_365 = _local_373(_local_351.prototype, "selectUpTime", [_local_345], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return .1;
          }
        }), _local_366 = _local_373(_local_351.prototype, "winMoveTime", [_local_346], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return .3;
          }
        }), _local_367 = _local_373(_local_351.prototype, "winShowTime", [_local_347], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return .3;
          }
        }), _local_368 = _local_373(_local_351.prototype, "hitDir", [_local_348], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return 80;
          }
        }), _local_369 = _local_373(_local_351.prototype, "tipMoveTime", [_local_349], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return .45;
          }
        }), _local_370 = _local_373(_local_351.prototype, "showMoveTime", [_local_350], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return .45;
          }
        }), _local_351)) || _local_351));
        _local_379._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/mergeParticle.ts
window.__heyiheRuntimeModules.registerModule101 = function (System, _input_7) {
  "use strict";

  System.register("chunks:///_virtual/mergeParticle.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./common.ts"], function (_input_6) {
    var _local_13;
    var _local_14;
    var _local_15;
    var _local_16;
    var _local_17;
    var _local_18;
    var _local_19;
    var _local_20;
    var _local_21;
    var _local_22;
    var _local_23;
    return {
      setters: [function (_input_5) {
        _local_13 = _input_5.applyDecoratedDescriptor;
        _local_14 = _input_5.inheritsLoose;
        _local_15 = _input_5.initializerDefineProperty;
        _local_16 = _input_5.assertThisInitialized;
        _local_17 = _input_5.asyncToGenerator;
      }, function (_input_4) {
        _local_18 = _input_4.cclegacy;
        _local_19 = _input_4._decorator;
        _local_20 = _input_4.Animation;
        _local_21 = _input_4.Component;
        _local_22 = _input_4.ParticleSystem2D;
      }, function (_input_3) {
        _local_23 = _input_3.sleep;
      }],
      execute: function () {
        _local_18._RF.push({}, "e5c075oFqpHQbKpGJLhtsE/", "mergeParticle", void 0);
        var _local_9;
        var _local_0;
        var _local_1;
        var _local_10;
        var _local_11 = _local_19.ccclass;
        var _local_12 = _local_19.property;
        _input_6("mergeParticle", (_local_9 = _local_11("mergeParticle"), _local_0 = _local_12(_local_20), _local_9((_local_10 = _local_13((_local_1 = function (_input_2) {
          function _startImplementation_() {}
          function _t_() {
            for (var _local_3, _local_4 = arguments.length, _local_5 = Array(_local_4), _local_6 = 0; _local_6 < _local_4; _local_6++) _local_5[_local_6] = arguments[_local_6];
            _local_3 = _input_2.call.apply(_input_2, [this].concat(_local_5)) || this;
            _local_15(_local_3, "anim", _local_10, _local_16(_local_3));
            return _local_3;
          }
          _local_14(_t_, _input_2);
          var _local_7;
          var _local_8 = _t_.prototype;
          _local_8.start = _startImplementation_;
          _local_8.playAnim = (_local_7 = _local_17(function () {
            var _local_;
            var _local_2;
            return _input_7._(this, function (_input_) {
              switch (_input_.label) {
                case 0:
                  for (this.node.active = !0, this.anim.play("lightcricle"), _local_ = this.node.getComponentsInChildren(_local_22), _local_2 = 0; _local_2 < _local_.length; _local_2++) _local_[_local_2].resetSystem();
                  return [4, _local_23(1, this)];
                case 1:
                  _input_.sent();
                  this.node.active = !1;
                  return [2];
              }
            });
          }), _local_7);
          return _t_;
        }(_local_21)).prototype, "anim", [_local_0], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_1)) || _local_1));
        _local_18._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/pieceGroup.ts
window.__heyiheRuntimeModules.registerModule102 = function (System, _input_18) {
  "use strict";

  System.register("chunks:///_virtual/pieceGroup.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./tool.ts", "./game.ts"], function (_input_17) {
    var _local_54;
    var _local_55;
    var _local_56;
    var _local_57;
    var _local_58;
    var _local_59;
    var _local_60;
    var _local_61;
    var _local_62;
    var _local_63;
    var _local_64;
    var _local_65;
    var _local_66;
    var _local_67;
    return {
      setters: [function (_input_16) {
        _local_54 = _input_16.applyDecoratedDescriptor;
        _local_55 = _input_16.inheritsLoose;
        _local_56 = _input_16.initializerDefineProperty;
        _local_57 = _input_16.assertThisInitialized;
        _local_58 = _input_16.createForOfIteratorHelperLoose;
        _local_59 = _input_16.asyncToGenerator;
      }, function (_input_15) {
        _local_60 = _input_15.cclegacy;
        _local_61 = _input_15._decorator;
        _local_62 = _input_15.Node;
        _local_63 = _input_15.CCFloat;
        _local_64 = _input_15.Vec3;
        _local_65 = _input_15.Component;
      }, function (_input_14) {
        _local_66 = _input_14.Tool;
      }, function (_input_13) {
        _local_67 = _input_13.game;
      }],
      execute: function () {
        _local_60._RF.push({}, "98dcea+qIJLv64hi6sO6f3r", "pieceGroup", void 0);
        var _local_36;
        var _local_37;
        var _local_38;
        var _local_39;
        var _local_40;
        var _local_41;
        var _local_42;
        var _local_43;
        var _local_44;
        var _local_45;
        var _local_46;
        var _local_47;
        var _local_48;
        var _local_49;
        var _local_50;
        var _local_51;
        var _local_52 = _local_61.ccclass;
        var _local_53 = _local_61.property;
        _input_17("pieceGroup", (_local_36 = _local_52("pieceGroup"), _local_37 = _local_53(_local_62), _local_38 = _local_53(_local_62), _local_39 = _local_53(_local_62), _local_40 = _local_53(_local_62), _local_41 = _local_53(_local_63), _local_42 = _local_53(_local_63), _local_43 = _local_53(_local_64), _local_36((_local_45 = _local_54((_local_44 = function (_input_12) {
          function _playAnimImplementation_(_input_11) {
            var _local_30;
            var _local_31 = this;
            if (null == (_local_30 = this.node) || !_local_30.isValid) return Promise.resolve();
            if (this.playingAnim) return this.playingAnim;
            var _local_32 = this.node.scale.clone();
            var _local_33 = this.upScale.clone();
            var _local_34 = _local_59(function () {
              var _local_27;
              var _local_28;
              var _local_29;
              return _input_18._(this, function (_input_10) {
                switch (_input_10.label) {
                  case 0:
                    _input_10.trys.push([0,, 3, 4]);
                    _local_28 = (null == _input_11 ? void 0 : _input_11.clone()) || _local_31.node.worldPosition.clone();
                    if (!(null == _local_67 || null == (_local_27 = _local_67.ins))) {
                      _local_27.playEffect(_local_28, 0);
                    }
                    return [4, _local_66.scaleTo(_local_31.node, _local_31.upTime, _local_33)];
                  case 1:
                    _input_10.sent();
                    return [4, _local_66.scaleTo(_local_31.node, _local_31.downTime, _local_32)];
                  case 2:
                    _input_10.sent();
                    return [3, 4];
                  case 3:
                    if (null != (_local_29 = _local_31.node) && _local_29.isValid) {
                      _local_31.node.setScale(_local_32);
                    }
                    _local_31.playingAnim = null;
                    return [7];
                  case 4:
                    return [2];
                }
              });
            })();
            this.playingAnim = _local_34;
            return _local_34;
          }
          function _setPivotWorldPositionImplementation_(_input_0, _input_1) {
            var _local_23 = _input_1.filter(function (_input_9) {
              return !!_input_9 && _input_9.isValid;
            }).map(function (_input_8) {
              return {
                node: _input_8,
                position: _input_8.worldPosition.clone()
              };
            });
            this.node.setWorldPosition(_input_0);
            for (var _local_24, _local_25 = _local_58(_local_23); !(_local_24 = _local_25()).done;) {
              var _local_26 = _local_24.value;
              _local_26.node.setWorldPosition(_local_26.position);
            }
          }
          function _getMergedEdgeCenterWorldImplementation_(_input_5, _input_6, _input_7) {
            if (!_input_7) return null;
            var _local_13 = function (_input_3, _input_4) {
              return .01 > Math.abs(_input_3.x - _input_4.x) && .01 > Math.abs(_input_3.y - _input_4.y);
            };
            var _local_14 = 0;
            var _local_15 = 0;
            var _local_16 = 0;
            if (_input_5.length < 2 || _input_6.length < 2) return null;
            for (var _local_17 = 0; _local_17 < _input_5.length; _local_17++) for (var _local_18 = _input_5[_local_17], _local_19 = _input_5[(_local_17 + 1) % _input_5.length], _local_20 = 0; _local_20 < _input_6.length; _local_20++) {
              var _local_21 = _input_6[_local_20];
              var _local_22 = _input_6[(_local_20 + 1) % _input_6.length];
              if (_local_13(_local_18, _local_22) && _local_13(_local_19, _local_21) || _local_13(_local_18, _local_21) && _local_13(_local_19, _local_22)) {
                _local_14 += (_local_18.x + _local_19.x) / 2;
                _local_15 += (_local_18.y + _local_19.y) / 2;
                _local_16++;
              }
            }
            return _local_16 ? _input_7.convertToWorldSpaceAR(new _local_64(_local_14 / _local_16, _local_15 / _local_16, 0)) : null;
          }
          function _getPolygonCenterWorldImplementation_(_input_, _input_2) {
            if (!_input_2) return null;
            for (var _local_5, _local_6 = 0, _local_7 = 0, _local_8 = 0, _local_9 = _local_58(_input_); !(_local_5 = _local_9()).done;) for (var _local_0, _local_1 = _local_5.value, _local_10 = _local_58(_local_1); !(_local_0 = _local_10()).done;) {
              var _local_11 = _local_0.value;
              _local_6 += _local_11.x;
              _local_7 += _local_11.y;
              _local_8++;
            }
            if (!_local_8) return null;
            var _local_12 = new _local_64(_local_6 / _local_8, _local_7 / _local_8, 0);
            return _input_2.convertToWorldSpaceAR(_local_12);
          }
          function _startImplementation_() {}
          function _t_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_12.call.apply(_input_12, [this].concat(_local_3)) || this;
            _local_56(_local_, "shadows", _local_45, _local_57(_local_));
            _local_56(_local_, "lands", _local_46, _local_57(_local_));
            _local_56(_local_, "icons", _local_47, _local_57(_local_));
            _local_56(_local_, "labels", _local_48, _local_57(_local_));
            _local_56(_local_, "upTime", _local_49, _local_57(_local_));
            _local_56(_local_, "downTime", _local_50, _local_57(_local_));
            _local_56(_local_, "upScale", _local_51, _local_57(_local_));
            _local_.playingAnim = null;
            return _local_;
          }
          _local_55(_t_, _input_12);
          var _local_35 = _t_.prototype;
          _local_35.start = _startImplementation_;
          _local_35.getPolygonCenterWorld = _getPolygonCenterWorldImplementation_;
          _local_35.getMergedEdgeCenterWorld = _getMergedEdgeCenterWorldImplementation_;
          _local_35.setPivotWorldPosition = _setPivotWorldPositionImplementation_;
          _local_35.playAnim = _playAnimImplementation_;
          return _t_;
        }(_local_65)).prototype, "shadows", [_local_37], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_46 = _local_54(_local_44.prototype, "lands", [_local_38], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_47 = _local_54(_local_44.prototype, "icons", [_local_39], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_48 = _local_54(_local_44.prototype, "labels", [_local_40], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_49 = _local_54(_local_44.prototype, "upTime", [_local_41], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return .1;
          }
        }), _local_50 = _local_54(_local_44.prototype, "downTime", [_local_42], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return .1;
          }
        }), _local_51 = _local_54(_local_44.prototype, "upScale", [_local_43], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return new _local_64(1.1, 1.1, 1.1);
          }
        }), _local_44)) || _local_44));
        _local_60._RF.pop();
      }
    };
  });
};
