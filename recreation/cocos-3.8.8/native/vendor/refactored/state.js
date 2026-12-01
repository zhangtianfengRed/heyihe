window.__heyiheRuntimeModules = window.__heyiheRuntimeModules || {};
// chunks:///_virtual/debug-view-runtime-control.ts
window.__heyiheRuntimeModules.registerModule001 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/debug-view-runtime-control.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (_input_12) {
    var _local_53;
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
    var _local_68;
    var _local_69;
    return {
      setters: [function (_input_11) {
        _local_53 = _input_11.applyDecoratedDescriptor;
        _local_54 = _input_11.inheritsLoose;
        _local_55 = _input_11.initializerDefineProperty;
        _local_56 = _input_11.assertThisInitialized;
      }, function (_input_10) {
        _local_57 = _input_10.cclegacy;
        _local_58 = _input_10._decorator;
        _local_59 = _input_10.Node;
        _local_60 = _input_10.Color;
        _local_61 = _input_10.Canvas;
        _local_62 = _input_10.UITransform;
        _local_63 = _input_10.instantiate;
        _local_64 = _input_10.Label;
        _local_65 = _input_10.RichText;
        _local_66 = _input_10.Toggle;
        _local_67 = _input_10.Button;
        _local_68 = _input_10.director;
        _local_69 = _input_10.Component;
      }],
      execute: function () {
        _local_57._RF.push({}, "b2bd1+njXxJxaFY3ymm06WU", "debug-view-runtime-control", void 0);
        var _local_43;
        var _local_44;
        var _local_45;
        var _local_46;
        var _local_47;
        var _local_48;
        var _local_49;
        var _local_50;
        var _local_51 = _local_58.ccclass;
        var _local_52 = _local_58.property;
        _input_12("DebugViewRuntimeControl", (_local_43 = _local_51("internal.DebugViewRuntimeControl"), _local_44 = _local_52(_local_59), _local_45 = _local_52(_local_59), _local_46 = _local_52(_local_59), _local_43((_local_48 = _local_53((_local_47 = function (_input_1) {
          function _updateImplementation_(_input_0) {}
          function _onLoadImplementation_() {}
          function _changeTextColorImplementation_(_input_9) {
            this._currentColorIndex++;
            if (this._currentColorIndex >= this.strColor.length) {
              this._currentColorIndex = 0;
            }
            for (var _local_40 = 0; _local_40 < this.textComponentList.length; _local_40++) this.textComponentList[_local_40].string = this.strColor[this._currentColorIndex] + this.textContentList[_local_40] + "</color>";
            for (var _local_41 = 0; _local_41 < this.labelComponentList.length; _local_41++) this.labelComponentList[_local_41].color = this.color[this._currentColorIndex];
          }
          function _hideUIImplementation_(_input_8) {
            var _local_38 = this.node.getChildByName("Titles");
            var _local_39 = !_local_38.active;
            this.singleModeToggleList[0].parent.active = _local_39;
            this.miscModeToggleList[0].parent.active = _local_39;
            this.compositeModeToggleList[0].parent.active = _local_39;
            this.EnableAllCompositeModeButton.parent.active = _local_39;
            _local_38.active = _local_39;
            this.hideButtonLabel.string = _local_39 ? "Hide UI" : "Show UI";
          }
          function _enableAllCompositeModeImplementation_(_input_7) {
            var _local_35 = _local_68.root.debugView;
            _local_35.enableAllCompositeMode(!0);
            for (var _local_36 = 0; _local_36 < this.compositeModeToggleList.length; _local_36++) this.compositeModeToggleList[_local_36].getComponent(_local_66).isChecked = !0;
            var _local_37 = this.miscModeToggleList[0].getComponent(_local_66);
            _local_37.isChecked = !1;
            _local_35.csmLayerColoration = !1;
            (_local_37 = this.miscModeToggleList[1].getComponent(_local_66)).isChecked = !0;
            _local_35.lightingWithAlbedo = !0;
          }
          function _toggleCSMColorationImplementation_(_input_6) {
            _local_68.root.debugView.csmLayerColoration = _input_6.isChecked;
          }
          function _toggleLightingWithAlbedoImplementation_(_input_5) {
            _local_68.root.debugView.lightingWithAlbedo = _input_5.isChecked;
          }
          function _toggleCompositeModeImplementation_(_input_4) {
            for (var _local_32 = _local_68.root.debugView, _local_33 = _input_4.getComponentInChildren(_local_65), _local_34 = 0; _local_34 < this.strComposite.length; _local_34++) {
              if (this.isTextMatched(_local_33.string, this.strComposite[_local_34])) {
                _local_32.enableCompositeMode(_local_34, _input_4.isChecked);
              }
            }
          }
          function _toggleSingleModeImplementation_(_input_3) {
            for (var _local_29 = _local_68.root.debugView, _local_30 = _input_3.getComponentInChildren(_local_65), _local_31 = 0; _local_31 < this.strSingle.length; _local_31++) {
              if (this.isTextMatched(_local_30.string, this.strSingle[_local_31])) {
                _local_29.singleMode = _local_31;
              }
            }
          }
          function _isTextMatchedImplementation_(_input_, _input_2) {
            var _local_27 = new String(_input_);
            var _local_28 = _local_27.search(">");
            return -1 === _local_28 ? _input_ === _input_2 : (_local_27 = (_local_27 = _local_27.substr(_local_28 + 1)).substr(0, _local_27.search("<"))) === _input_2;
          }
          function _startImplementation_() {
            if (this.node.parent.getComponent(_local_61)) {
              var _local_5 = this.node.parent.getComponent(_local_62);
              var _local_6 = .5 * _local_5.width;
              var _local_7 = .5 * _local_5.height;
              var _local_8 = .1 * _local_6 - _local_6;
              var _local_9 = _local_7 - .1 * _local_7;
              var _local_0 = this.node.getChildByName("MiscMode");
              var _local_1 = _local_63(_local_0);
              _local_1.parent = this.node;
              _local_1.name = "Buttons";
              var _local_10 = _local_63(_local_0);
              _local_10.parent = this.node;
              _local_10.name = "Titles";
              for (var _local_11 = 0; _local_11 < 2; _local_11++) {
                var _local_12 = _local_63(this.EnableAllCompositeModeButton.getChildByName("Label"));
                _local_12.setPosition(_local_8 + (_local_11 > 0 ? 450 : 150), _local_9, 0);
                _local_12.setScale(.75, .75, .75);
                _local_12.parent = _local_10;
                var _local_13 = _local_12.getComponent(_local_64);
                _local_13.string = _local_11 ? "----------Composite Mode----------" : "----------Single Mode----------";
                _local_13.color = _local_60.WHITE;
                _local_13.overflow = 0;
                this.labelComponentList[this.labelComponentList.length] = _local_13;
              }
              _local_9 -= 20;
              for (var _local_14 = 0, _local_15 = 0; _local_15 < this.strSingle.length; _local_15++, _local_14++) {
                if (_local_15 === this.strSingle.length >> 1) {
                  _local_8 += 200;
                  _local_14 = 0;
                }
                var _local_16 = _local_15 ? _local_63(this.singleModeToggle) : this.singleModeToggle;
                _local_16.setPosition(_local_8, _local_9 - 20 * _local_14, 0);
                _local_16.setScale(.5, .5, .5);
                _local_16.parent = this.singleModeToggle.parent;
                var _local_17 = _local_16.getComponentInChildren(_local_65);
                _local_17.string = this.strSingle[_local_15];
                this.textComponentList[this.textComponentList.length] = _local_17;
                this.textContentList[this.textContentList.length] = _local_17.string;
                _local_16.on(_local_66.EventType.TOGGLE, this.toggleSingleMode, this);
                this.singleModeToggleList[_local_15] = _local_16;
              }
              _local_8 += 200;
              this.EnableAllCompositeModeButton.setPosition(_local_8 + 15, _local_9, 0);
              this.EnableAllCompositeModeButton.setScale(.5, .5, .5);
              this.EnableAllCompositeModeButton.on(_local_67.EventType.CLICK, this.enableAllCompositeMode, this);
              this.EnableAllCompositeModeButton.parent = _local_1;
              var _local_18 = this.EnableAllCompositeModeButton.getComponentInChildren(_local_64);
              this.labelComponentList[this.labelComponentList.length] = _local_18;
              var _local_19 = _local_63(this.EnableAllCompositeModeButton);
              _local_19.setPosition(_local_8 + 90, _local_9, 0);
              _local_19.setScale(.5, .5, .5);
              _local_19.on(_local_67.EventType.CLICK, this.changeTextColor, this);
              _local_19.parent = _local_1;
              (_local_18 = _local_19.getComponentInChildren(_local_64)).string = "TextColor";
              this.labelComponentList[this.labelComponentList.length] = _local_18;
              var _local_20 = _local_63(this.EnableAllCompositeModeButton);
              _local_20.setPosition(_local_8 + 200, _local_9, 0);
              _local_20.setScale(.5, .5, .5);
              _local_20.on(_local_67.EventType.CLICK, this.hideUI, this);
              _local_20.parent = this.node.parent;
              (_local_18 = _local_20.getComponentInChildren(_local_64)).string = "Hide UI";
              this.labelComponentList[this.labelComponentList.length] = _local_18;
              this.hideButtonLabel = _local_18;
              _local_9 -= 40;
              for (var _local_21 = 0; _local_21 < this.strMisc.length; _local_21++) {
                var _local_22 = _local_63(this.compositeModeToggle);
                _local_22.setPosition(_local_8, _local_9 - 20 * _local_21, 0);
                _local_22.setScale(.5, .5, .5);
                _local_22.parent = _local_0;
                var _local_23 = _local_22.getComponentInChildren(_local_65);
                _local_23.string = this.strMisc[_local_21];
                this.textComponentList[this.textComponentList.length] = _local_23;
                this.textContentList[this.textContentList.length] = _local_23.string;
                _local_22.getComponent(_local_66).isChecked = !!_local_21;
                _local_22.on(_local_66.EventType.TOGGLE, _local_21 ? this.toggleLightingWithAlbedo : this.toggleCSMColoration, this);
                this.miscModeToggleList[_local_21] = _local_22;
              }
              _local_9 -= 150;
              for (var _local_24 = 0; _local_24 < this.strComposite.length; _local_24++) {
                var _local_25 = _local_24 ? _local_63(this.compositeModeToggle) : this.compositeModeToggle;
                _local_25.setPosition(_local_8, _local_9 - 20 * _local_24, 0);
                _local_25.setScale(.5, .5, .5);
                _local_25.parent = this.compositeModeToggle.parent;
                var _local_26 = _local_25.getComponentInChildren(_local_65);
                _local_26.string = this.strComposite[_local_24];
                this.textComponentList[this.textComponentList.length] = _local_26;
                this.textContentList[this.textContentList.length] = _local_26.string;
                _local_25.on(_local_66.EventType.TOGGLE, this.toggleCompositeMode, this);
                this.compositeModeToggleList[_local_24] = _local_25;
              }
            } else console.error("debug-view-runtime-control should be child of Canvas");
          }
          function _e_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_1.call.apply(_input_1, [this].concat(_local_3)) || this;
            _local_55(_local_, "compositeModeToggle", _local_48, _local_56(_local_));
            _local_55(_local_, "singleModeToggle", _local_49, _local_56(_local_));
            _local_55(_local_, "EnableAllCompositeModeButton", _local_50, _local_56(_local_));
            _local_._single = 0;
            _local_.strSingle = ["No Single Debug", "Vertex Color", "Vertex Normal", "Vertex Tangent", "World Position", "Vertex Mirror", "Face Side", "UV0", "UV1", "UV Lightmap", "Project Depth", "Linear Depth", "Fragment Normal", "Fragment Tangent", "Fragment Binormal", "Base Color", "Diffuse Color", "Specular Color", "Transparency", "Metallic", "Roughness", "Specular Intensity", "IOR", "Direct Diffuse", "Direct Specular", "Direct All", "Env Diffuse", "Env Specular", "Env All", "Emissive", "Light Map", "Shadow", "AO", "Fresnel", "Direct Transmit Diffuse", "Direct Transmit Specular", "Env Transmit Diffuse", "Env Transmit Specular", "Transmit All", "Direct Internal Specular", "Env Internal Specular", "Internal All", "Fog"];
            _local_.strComposite = ["Direct Diffuse", "Direct Specular", "Env Diffuse", "Env Specular", "Emissive", "Light Map", "Shadow", "AO", "Normal Map", "Fog", "Tone Mapping", "Gamma Correction", "Fresnel", "Transmit Diffuse", "Transmit Specular", "Internal Specular", "TT"];
            _local_.strMisc = ["CSM Layer Coloration", "Lighting With Albedo"];
            _local_.compositeModeToggleList = [];
            _local_.singleModeToggleList = [];
            _local_.miscModeToggleList = [];
            _local_.textComponentList = [];
            _local_.labelComponentList = [];
            _local_.textContentList = [];
            _local_.hideButtonLabel = void 0;
            _local_._currentColorIndex = 0;
            _local_.strColor = ["<color=#ffffff>", "<color=#000000>", "<color=#ff0000>", "<color=#00ff00>", "<color=#0000ff>"];
            _local_.color = [_local_60.WHITE, _local_60.BLACK, _local_60.RED, _local_60.GREEN, _local_60.BLUE];
            return _local_;
          }
          _local_54(_e_, _input_1);
          var _local_42 = _e_.prototype;
          _local_42.start = _startImplementation_;
          _local_42.isTextMatched = _isTextMatchedImplementation_;
          _local_42.toggleSingleMode = _toggleSingleModeImplementation_;
          _local_42.toggleCompositeMode = _toggleCompositeModeImplementation_;
          _local_42.toggleLightingWithAlbedo = _toggleLightingWithAlbedoImplementation_;
          _local_42.toggleCSMColoration = _toggleCSMColorationImplementation_;
          _local_42.enableAllCompositeMode = _enableAllCompositeModeImplementation_;
          _local_42.hideUI = _hideUIImplementation_;
          _local_42.changeTextColor = _changeTextColorImplementation_;
          _local_42.onLoad = _onLoadImplementation_;
          _local_42.update = _updateImplementation_;
          return _e_;
        }(_local_69)).prototype, "compositeModeToggle", [_local_44], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_49 = _local_53(_local_47.prototype, "singleModeToggle", [_local_45], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_50 = _local_53(_local_47.prototype, "EnableAllCompositeModeButton", [_local_46], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_47)) || _local_47));
        _local_57._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/internal
window.__heyiheRuntimeModules.registerModule002 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/internal", ["./debug-view-runtime-control.ts"], function () {
    return {
      setters: [null],
      execute: function () {}
    };
  });
};

// chunks:///_virtual/AudioMgr.ts
window.__heyiheRuntimeModules.registerModule003 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/AudioMgr.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (_input_12) {
    var _local_3;
    var _local_4;
    var _local_5;
    var _local_6;
    var _local_7;
    return {
      setters: [function (_input_11) {
        _local_3 = _input_11.createClass;
      }, function (_input_10) {
        _local_4 = _input_10.cclegacy;
        _local_5 = _input_10.Node;
        _local_6 = _input_10.director;
        _local_7 = _input_10.AudioSource;
      }],
      execute: function () {
        _local_4._RF.push({}, "9d4956fMJ5AConLXP+1g6qW", "AudioMgr", void 0);
        _input_12("AudioMgr", function () {
          function _isLongPlayingImplementation_() {
            return this._audioSource.playing;
          }
          function _resumeLongImplementation_() {
            if (!this._audioSource.playing) {
              this._audioSource.play();
            }
          }
          function _pauseLongImplementation_() {
            this._audioSource.pause();
          }
          function _stopLongImplementation_() {
            this._audioSource.stop();
          }
          function _playLongImplementation_(_input_8, _input_9, _input_0, _input_1) {
            if (void 0 === _input_0) {
              _input_0 = 1;
            }
            if (void 0 === _input_1) {
              _input_1 = !0;
            }
            _input_8.stop();
            _input_8.clip = _input_9;
            _input_8.play();
            _input_8.loop = _input_1;
            _input_8.volume = _input_0;
          }
          function _playLongSoundImplementation_(_input_5, _input_6, _input_7) {
            if (void 0 === _input_6) {
              _input_6 = !1;
            }
            if (void 0 === _input_7) {
              _input_7 = 1;
            }
            this.playLong(this._audioSource, _input_5, _input_7, _input_6);
          }
          function _resumeBgmImplementation_() {
            if (!this._audioMuisc.playing) {
              this._audioMuisc.play();
            }
          }
          function _pauseBgmImplementation_() {
            this._audioMuisc.pause();
          }
          function _stopBgmImplementation_() {
            this._audioMuisc.stop();
          }
          function _playBgmImplementation_(_input_3, _input_4) {
            if (void 0 === _input_4) {
              _input_4 = 1;
            }
            this.playLong(this._audioMuisc, _input_3, _input_4);
          }
          function _playOneShotImplementation_(_input_, _input_2) {
            if (void 0 === _input_2) {
              _input_2 = 1;
            }
            this._audioSource.playOneShot(_input_, _input_2);
          }
          function _e_() {
            this._audioMuisc = void 0;
            this._audioSource = void 0;
            var _local_ = new _local_5();
            _local_.name = "__audioMgr__";
            _local_6.getScene().addChild(_local_);
            _local_6.addPersistRootNode(_local_);
            this._audioMuisc = _local_.addComponent(_local_7);
            this._audioSource = _local_.addComponent(_local_7);
          }
          var _local_2 = _e_.prototype;
          _local_2.playOneShot = _playOneShotImplementation_;
          _local_2.playBgm = _playBgmImplementation_;
          _local_2.stopBgm = _stopBgmImplementation_;
          _local_2.pauseBgm = _pauseBgmImplementation_;
          _local_2.resumeBgm = _resumeBgmImplementation_;
          _local_2.playLongSound = _playLongSoundImplementation_;
          _local_2.playLong = _playLongImplementation_;
          _local_2.stopLong = _stopLongImplementation_;
          _local_2.pauseLong = _pauseLongImplementation_;
          _local_2.resumeLong = _resumeLongImplementation_;
          _local_2.isLongPlaying = _isLongPlayingImplementation_;
          _local_3(_e_, null, [{
            key: "inst",
            get: function () {
              if (null == this._inst) {
                this._inst = new _e_();
              }
              return this._inst;
            }
          }]);
          return _e_;
        }())._inst = void 0;
        _local_4._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/base-layer.ts
window.__heyiheRuntimeModules.registerModule004 = function (System, _input_15) {
  "use strict";

  System.register("chunks:///_virtual/base-layer.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./events.ts"], function (_input_14) {
    var _local_11;
    var _local_12;
    var _local_13;
    var _local_14;
    var _local_15;
    var _local_16;
    var _local_17;
    return {
      setters: [function (_input_13) {
        _local_11 = _input_13.inheritsLoose;
        _local_12 = _input_13.asyncToGenerator;
      }, function (_input_12) {
        _local_13 = _input_12.cclegacy;
        _local_14 = _input_12._decorator;
        _local_15 = _input_12.Component;
      }, function (_input_11) {
        _local_16 = _input_11.BEFORE_NODE_REMOVE;
        _local_17 = _input_11.ON_NODE_REMOVE;
      }],
      execute: function () {
        var _local_10;
        _local_13._RF.push({}, "928cd0GgKRFQqnTj99FxaSp", "base-layer", void 0);
        _input_14("default", (0, _local_14.ccclass)(_local_10 = function (_input_10) {
          function _onOperEventImplementation_(_input_1) {}
          function _onPanelEventImplementation_(_input_0) {}
          function _onPlatformEventImplementation_(_input_9) {}
          function _closeImplementation_() {
            var _local_5 = this.node;
            _local_5.emit(_local_16, _local_5);
            _local_5.active = !1;
            _local_5.removeFromParent();
            _local_5.emit(_local_17, _local_5);
          }
          function _onHideImplementation_() {}
          function _hideImplementation_() {
            this.onHide();
          }
          function _onShowImplementation_() {}
          function _showImplementation_() {
            this.onShow();
          }
          function _initImplementation_(_input_8) {
            this.options = _input_8;
          }
          function _r_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            (_local_ = _input_10.call.apply(_input_10, [this].concat(_local_3)) || this).options = void 0;
            return _local_;
          }
          _local_11(_r_, _input_10);
          var _local_6;
          var _local_7;
          var _local_8;
          var _local_9;
          var _local_0;
          var _local_1 = _r_.prototype;
          _local_1.init = _initImplementation_;
          _local_1.show = _showImplementation_;
          _local_1.onShow = _onShowImplementation_;
          _local_1.hide = _hideImplementation_;
          _local_1.onHide = _onHideImplementation_;
          _local_1.close = _closeImplementation_;
          _local_1.canShowBanner = (_local_6 = _local_12(function (_input_7) {
            return _input_15._(this, function (_input_6) {
              return [2, !1];
            });
          }), function (_input_5) {
            return _local_6.apply(this, arguments);
          });
          _local_1.showAnim = (_local_7 = _local_12(function () {
            return _input_15._(this, function (_input_4) {
              return [2];
            });
          }), _local_7);
          _local_1.hideAnim = (_local_8 = _local_12(function () {
            return _input_15._(this, function (_input_3) {
              return [2];
            });
          }), _local_8);
          _local_1.playShowAnim = (_local_9 = _local_12(function () {
            return _input_15._(this, function (_input_2) {
              switch (_input_2.label) {
                case 0:
                  return [4, this.showAnim()];
                case 1:
                  _input_2.sent();
                  return [2];
              }
            });
          }), _local_9);
          _local_1.playHideAnim = (_local_0 = _local_12(function () {
            return _input_15._(this, function (_input_) {
              switch (_input_.label) {
                case 0:
                  return [4, this.hideAnim()];
                case 1:
                  _input_.sent();
                  return [2];
              }
            });
          }), _local_0);
          _local_1.onPlatformEvent = _onPlatformEventImplementation_;
          _local_1.onPanelEvent = _onPanelEventImplementation_;
          _local_1.onOperEvent = _onOperEventImplementation_;
          return _r_;
        }(_local_15)) || _local_10);
        _local_13._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/base-panel.ts
window.__heyiheRuntimeModules.registerModule005 = function (System, _input_21) {
  "use strict";

  System.register("chunks:///_virtual/base-panel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./common.ts", "./platform.ts"], function (_input_20) {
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
    var _local_35;
    var _local_36;
    var _local_37;
    var _local_38;
    var _local_39;
    var _local_40;
    var _local_41;
    var _local_42;
    return {
      setters: [function (_input_19) {
        _local_25 = _input_19.applyDecoratedDescriptor;
        _local_26 = _input_19.inheritsLoose;
        _local_27 = _input_19.initializerDefineProperty;
        _local_28 = _input_19.assertThisInitialized;
        _local_29 = _input_19.asyncToGenerator;
      }, function (_input_18) {
        _local_30 = _input_18.cclegacy;
        _local_31 = _input_18._decorator;
        _local_32 = _input_18.Node;
        _local_33 = _input_18.UIOpacity;
        _local_34 = _input_18.tween;
        _local_35 = _input_18.easing;
        _local_36 = _input_18.Vec3;
        _local_37 = _input_18.view;
        _local_38 = _input_18.Widget;
        _local_39 = _input_18.Component;
      }, function (_input_17) {
        _local_40 = _input_17.tempDisableButton;
        _local_41 = _input_17.disableTouch;
      }, function (_input_16) {
        _local_42 = _input_16.platform;
      }],
      execute: function () {
        _local_30._RF.push({}, "71bdccoG0tMgY1icpl0OJlV", "base-panel", void 0);
        var _local_18;
        var _local_19;
        var _local_20;
        var _local_21;
        var _local_22 = _local_31.ccclass;
        var _local_23 = _local_31.property;
        var _local_24 = _local_31.disallowMultiple;
        _input_20("default", (_local_18 = _local_23(_local_32), _local_22(_local_19 = _local_24((_local_21 = _local_25((_local_20 = function (_input_15) {
          function _restoreWidgetsImplementation_() {
            this.widgetStates.forEach(function (_input_13, _input_14) {
              _input_14.enabled = _input_13;
            });
          }
          function _pauseWidgetsImplementation_() {
            this.widgetStates.forEach(function (_input_11, _input_12) {
              _input_12.enabled = !1;
            });
          }
          function _playPanelShowAnimImplementation_(_input_10) {
            var _local_13 = this;
            if (null != this.content) {
              var _local_14 = this.content;
              _local_14.active = !0;
              this.pauseWidgets();
              _local_14.scale = new _local_36(.5, .5, .5);
              _local_34(_local_14).to(_input_10, {
                scale: _local_36.ONE
              }, {
                easing: "backOut"
              }).call(function () {
                _local_13.restoreWidgets();
                if (_local_13.onShow) {
                  _local_13.onShow();
                }
              }).start();
              var _local_15 = this.content.getComponent(_local_33);
              if (!_local_15) {
                _local_15 = this.content.addComponent(_local_33);
              }
              _local_15.opacity = 0;
              _local_34(_local_15).to(_input_10, {
                opacity: 255
              }, {
                easing: "backOut"
              }).start();
            } else {
              if (this.onShow) {
                this.onShow();
              }
            }
          }
          function _setReturnValueImplementation_(_input_1) {
            this.returnValue = _input_1;
          }
          function _setFinishCallbackImplementation_(_input_0) {
            this.finishCallback = _input_0;
          }
          function _onHideImplementation_() {}
          function _onShowImplementation_() {}
          function _updateDisplayImplementation_(_input_9) {}
          function _adjustUIImplementation_() {
            if (_local_42.canShowBanner()) {
              var _local_8 = _local_42.getBannerSize().height / _local_42.getSystemData().windowHeight * _local_37.getVisibleSize().height;
              if (null != this.content) {
                var _local_9 = (_local_37.getVisibleSize().height - _local_37.getDesignResolutionSize().height) / 2;
                if (_local_9 < _local_8) {
                  var _local_0 = this.content.position;
                  this.content.setPosition(new _local_36(_local_0.x, _local_0.y + (_local_8 - _local_9), _local_0.z));
                }
              }
            }
            this.widgetStates.clear();
            var _local_1 = this.content.getComponent(_local_38);
            if (_local_1 && _local_1.enabled) {
              this.widgetStates.set(_local_1, _local_1.enabled);
              _local_1.updateAlignment();
            }
            var _local_10 = this.content.getComponentsInChildren(_local_38);
            if (_local_10) for (var _local_11 = 0; _local_11 < _local_10.length; _local_11++) {
              var _local_12 = _local_10[_local_11];
              if (_local_12.enabled) {
                _local_12.updateAlignment();
                this.widgetStates.set(_local_12, _local_12.enabled);
              }
            }
          }
          function _initImplementation_(_input_8) {}
          function _hideImplementation_(_input_7) {
            var _local_6 = this;
            _local_40(_input_7, 1);
            _local_41(this.node, !0);
            var _local_7 = this.node;
            return new Promise(function (_input_6) {
              var _local_5 = _local_6.content.getComponent(_local_33);
              if (!_local_5) {
                _local_5 = _local_6.content.addComponent(_local_33);
              }
              _local_34(_local_5).delay(.125).to(.25, {
                opacity: 0
              }, {
                easing: _local_35.quadIn
              }).start();
              _local_34(_local_6.content).to(.125, {
                scale: new _local_36(1.1, 1.1, 1.1)
              }, {
                easing: _local_35.quadOut
              }).to(.25, {
                scale: new _local_36(.5, .5, .5)
              }, {
                easing: _local_35.quadIn
              }).call(function () {
                _local_7.active = !1;
                if (_local_6.onHide) {
                  _local_6.onHide();
                }
                _local_41(_local_6.node, !1);
                if (_local_6.finishCallback) {
                  _local_6.finishCallback(_local_7, _local_6.returnValue);
                }
              }).call(function () {
                _input_6();
              }).start();
            });
          }
          function _showImplementation_(_input_4, _input_5) {
            if (void 0 === _input_5) {
              _input_5 = this.animDuration;
            }
            this.options = _input_4;
            this.node.active = !0;
            this.init(this.options);
            this.updateDisplay(this.options);
            this.adjustUI();
            this.playPanelShowAnim(_input_5);
          }
          function _t_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_15.call.apply(_input_15, [this].concat(_local_3)) || this;
            _local_27(_local_, "content", _local_21, _local_28(_local_));
            _local_.widgetStates = new Map();
            _local_.animDuration = .5;
            _local_.options = void 0;
            _local_.finishCallback = null;
            _local_.returnValue = null;
            return _local_;
          }
          _local_26(_t_, _input_15);
          var _local_16;
          var _local_17 = _t_.prototype;
          _local_17.show = _showImplementation_;
          _local_17.hide = _hideImplementation_;
          _local_17.init = _initImplementation_;
          _local_17.adjustUI = _adjustUIImplementation_;
          _local_17.updateDisplay = _updateDisplayImplementation_;
          _local_17.onShow = _onShowImplementation_;
          _local_17.onHide = _onHideImplementation_;
          _local_17.setFinishCallback = _setFinishCallbackImplementation_;
          _local_17.setReturnValue = _setReturnValueImplementation_;
          _local_17.canShowBanner = (_local_16 = _local_29(function (_input_3) {
            return _input_21._(this, function (_input_2) {
              return [2, !0];
            });
          }), function (_input_) {
            return _local_16.apply(this, arguments);
          });
          _local_17.playPanelShowAnim = _playPanelShowAnimImplementation_;
          _local_17.pauseWidgets = _pauseWidgetsImplementation_;
          _local_17.restoreWidgets = _restoreWidgetsImplementation_;
          return _t_;
        }(_local_39)).prototype, "content", [_local_18], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_19 = _local_20)) || _local_19) || _local_19));
        _local_30._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/bytedance.ts
window.__heyiheRuntimeModules.registerModule006 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/bytedance.ts", ["cc"], function (_input_2) {
    var _local_;
    return {
      setters: [function (_input_) {
        _local_ = _input_.cclegacy;
      }],
      execute: function () {
        _local_._RF.push({}, "b008fSqloBEQppRKWQAB/2M", "bytedance", void 0);
        _input_2("ByteDancePlatform", function () {});
        _local_._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/CCCExtension.ts
window.__heyiheRuntimeModules.registerModule007 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/CCCExtension.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./LevelRender.ts"], function (_input_19) {
    var _local_60;
    var _local_61;
    var _local_62;
    var _local_63;
    var _local_64;
    var _local_65;
    var _local_66;
    var _local_67;
    var _local_68;
    var _local_69;
    return {
      setters: [function (_input_18) {
        _local_60 = _input_18.createForOfIteratorHelperLoose;
      }, function (_input_17) {
        _local_61 = _input_17.cclegacy;
        _local_62 = _input_17.gfx;
        _local_63 = _input_17.clamp;
        _local_64 = _input_17.EditBox;
        _local_65 = _input_17.View;
        _local_66 = _input_17.approx;
        _local_67 = _input_17.EPSILON;
        _local_68 = _input_17.StencilManager;
      }, function (_input_16) {
        _local_69 = _input_16.LEVEL_RENDER_PARTICIPATION;
      }],
      execute: function () {
        _input_19("updateOpacity", _h_);
        _local_61._RF.push({}, "059a5fbWMRLSL6GAAgbqfqs", "CCCExtension", void 0);
        var _local_58;
        var _local_59 = ((_local_58 = _local_59 || {})[_local_58.DISABLED = 0] = "DISABLED", _local_58[_local_58.ENTER_LEVEL = 2] = "ENTER_LEVEL", _local_58[_local_58.ENTER_LEVEL_INVERTED = 6] = "ENTER_LEVEL_INVERTED", _local_58);
        function _h_(_input_14, _input_15) {
          for (var _local_48, _local_49, _local_50, _local_51 = _input_14.vertexFormat, _local_52 = _input_14.chunk.vb, _local_53 = 0, _local_54 = 0; _local_54 < _local_51.length; ++_local_54) {
            if (_local_48 = _local_51[_local_54], (_local_49 = _local_62.FormatInfos[_local_48.format]).hasAlpha) {
              if (_local_50 = _input_14.floatStride, _local_49.size / _local_49.count == 1) for (var _local_55 = ~~_local_63(Math.round(255 * _input_15), 0, 255), _local_56 = _local_53; _local_56 < _local_52.length; _local_56 += _local_50) _local_52[_local_56] = (4294967040 & _local_52[_local_56] | _local_55) >>> 0;else if (_local_49.size / _local_49.count == 4) for (var _local_57 = _local_53 + 3; _local_57 < _local_52.length; _local_57 += _local_50) _local_52[_local_57] = _input_15;
            }
            _local_53 += _local_49.size >> 2;
          }
        }
        _input_19("default", function () {
          function _extendEditBoxTempImplementation_() {
            function _onDestroyImplementation_() {
              if (this._impl) {
                _local_65.instance.targetOff(this._impl);
              }
              _local_47.call(this);
            }
            var _local_46 = _local_64.prototype;
            var _local_47 = _local_46.onDestroy;
            _local_46.onDestroy = _onDestroyImplementation_;
          }
          function _extendRender3_xImplementation_() {
            var _local_35 = _local_61.internal.Batcher2D;
            var _local_36 = _local_35.prototype.walk;
            var _local_37 = [];
            var _local_38 = 0;
            var _local_39 = [];
            var _local_40 = new WeakMap();
            var _local_41 = [];
            var _local_42 = function () {
              for (var _local_33 = 0; _local_33 < _local_38; _local_33++) {
                var _local_34 = _local_37[_local_33];
                if (_local_34) {
                  _local_34.length = 0;
                }
              }
              _local_38 = 0;
              _local_39.length = 0;
            };
            var _local_43 = function (_input_13) {
              var _local_31 = _input_13._uiProps.uiComp;
              if (!_local_31 || !_local_31.enabledInHierarchy) return !1;
              var _local_32 = _local_31.stencilStage;
              return _local_32 === _local_59.ENTER_LEVEL || _local_32 === _local_59.ENTER_LEVEL_INVERTED;
            };
            var _local_44 = function (_input_12) {
              var _local_29 = _input_12.__levelRenderVersion || 0;
              var _local_30 = _local_40.get(_input_12);
              if (!(_local_30 && _local_30.version === _local_29 && function (_input_10, _input_11) {
                var _local_27 = _input_10.children;
                if (_local_27.length !== _input_11.length) return !1;
                for (var _local_28 = 0; _local_28 < _local_27.length; _local_28++) if (_local_27[_local_28] !== _input_11[_local_28]) return !1;
                return !0;
              }(_input_12, _local_30.rootChildren))) {
                _local_30 = function (_input_1) {
                  for (var _local_24, _local_25 = {
                      rootChildren: Array.from(_input_1.children),
                      entries: [],
                      version: _input_1.__levelRenderVersion || 0
                    }, _local_26 = _local_60(_local_25.rootChildren); !(_local_24 = _local_26()).done;) (function _local_19(_input_8, _input_9, _input_0) {
                    var _local_20 = _local_25.entries.length;
                    _local_25.entries.push({
                      node: _input_8,
                      renderIndex: _input_9,
                      parentIndex: _input_0
                    });
                    for (var _local_21, _local_22 = _input_9 + 1, _local_23 = _local_60(_input_8.children); !(_local_21 = _local_23()).done;) _local_22 = _local_19(_local_21.value, _local_22, _local_20);
                    return _local_22;
                  })(_local_24.value, 0, -1);
                  return _local_25;
                }(_input_12);
                _local_40.set(_input_12, _local_30);
              }
              return _local_30;
            };
            var _local_45 = function (_input_4, _input_5, _input_6, _input_7) {
              if (_input_4.activeInHierarchy) {
                var _local_14 = _input_4._uiProps;
                var _local_15 = _local_14.uiComp;
                var _local_16 = void 0 === this._pOpacity ? 1 : this._pOpacity;
                var _local_17 = (_input_6 && _input_4.parent ? _input_4.parent._uiProps.opacity : _local_16) * (_local_15 && _local_15.color ? _local_15.color.a / 255 : 1) * _local_14.localOpacity;
                if (this._pOpacity = _local_17, _local_14.setOpacity(_local_17), !_local_66(_local_17, 0, _local_67)) {
                  if (_local_14.colorDirty && this._opacityDirty++, _local_15 && _local_15.enabledInHierarchy && _local_15.fillBuffers(this), this._opacityDirty && _local_15 && !_local_15.useVertexOpacity && _local_15.renderData && _local_15.renderData.vertexCount > 0) {
                    _h_(_local_15.renderData, _local_17);
                    var _local_18 = _local_15.renderData.getMeshBuffer();
                    if (_local_18) {
                      _local_18.setDirty();
                    }
                  }
                  if (!(null == _input_7)) {
                    _input_7();
                  }
                  if (_local_14.colorDirty) {
                    this._opacityDirty--;
                    _local_14.colorDirty = !1;
                  }
                }
                this._pOpacity = _local_16;
                if (_local_15 && _local_15.enabledInHierarchy) {
                  _local_15.postUpdateAssembler(this);
                  if (!(_local_15.stencilStage !== _local_59.ENTER_LEVEL && _local_15.stencilStage !== _local_59.ENTER_LEVEL_INVERTED)) {
                    if (_local_68.sharedManager.getMaskStackSize() > 0) {
                      this.autoMergeBatches(this._currComponent);
                      this.resetRenderStates();
                      _local_68.sharedManager.exitMask();
                    }
                  }
                }
              }
            };
            Object.defineProperty(_local_35.prototype, "walk", {
              configurable: !0,
              writable: !0,
              value: function (_input_2, _input_3) {
                var _local_12 = this;
                if (void 0 === _input_3 && (_input_3 = 0), _input_2.__enableLevelRender) {
                  if (_local_43(_input_2)) _local_36.call(this, _input_2, _input_3);else {
                    var _local_13 = _input_2.children;
                    _local_45.call(this, _input_2, _input_3, !1, function () {
                      if (0 !== _local_13.length && !_input_2._static) {
                        if (function (_input_) {
                          var _local_ = _local_44(_input_);
                          _local_42();
                          _local_41.length = _local_.entries.length;
                          for (var _local_2 = 0; _local_2 < _local_.entries.length; _local_2++) {
                            var _local_3 = _local_.entries[_local_2];
                            var _local_4 = _local_3.node;
                            var _local_5 = _local_37[_local_3.renderIndex];
                            if (_local_5 || (_local_5 = _local_37[_local_3.renderIndex] = []), _local_3.renderIndex >= _local_38 && (_local_38 = _local_3.renderIndex + 1), _local_4.activeInHierarchy) {
                              if (_local_43(_local_4)) {
                                _local_42();
                                return !1;
                              }
                              var _local_6 = _local_4._uiProps;
                              var _local_7 = _local_3.parentIndex >= 0 && 0 !== _local_41[_local_3.parentIndex];
                              if (_local_7) {
                                _local_6.colorDirty = !0;
                              }
                              _local_41[_local_2] = _local_7 || _local_6.colorDirty ? 1 : 0;
                              if (!1 === _local_4[_local_69]) {
                                _local_39.push(_local_4);
                              } else {
                                _local_5.push(_local_4);
                              }
                            } else _local_41[_local_2] = 0;
                          }
                          return !0;
                        }(_input_2)) {
                          for (var _local_8 = 0; _local_8 < _local_38; _local_8++) {
                            var _local_9 = _local_37[_local_8];
                            if (_local_9) for (var _local_0 = 0; _local_0 < _local_9.length; _local_0++) _local_45.call(_local_12, _local_9[_local_0], _input_3, !0);
                          }
                          for (var _local_1 = 0; _local_1 < _local_39.length; _local_1++) {
                            var _local_10 = _local_39[_local_1];
                            _local_45.call(_local_12, _local_10, _input_3, !0);
                          }
                          _local_42();
                        } else for (var _local_11 = 0; _local_11 < _local_13.length; _local_11++) _local_36.call(_local_12, _local_13[_local_11], _input_3);
                      }
                    });
                  }
                } else _local_36.call(this, _input_2, _input_3);
              }
            });
          }
          function _initImplementation_() {
            if (!this._initialized) {
              this._initialized = !0;
              this._extendRender3_x();
              this._extendEditBoxTemp();
            }
          }
          function _e_() {}
          _e_.init = _initImplementation_;
          _e_._extendRender3_x = _extendRender3_xImplementation_;
          _e_._extendEditBoxTemp = _extendEditBoxTempImplementation_;
          return _e_;
        }())._initialized = !1;
        _local_61._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/const.ts
window.__heyiheRuntimeModules.registerModule011 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/const.ts", ["cc"], function (_input_2) {
    var _local_3;
    return {
      setters: [function (_input_) {
        _local_3 = _input_.cclegacy;
      }],
      execute: function () {
        var _local_;
        var _local_2;
        _local_3._RF.push({}, "d8b69PSVONJXYSuCodZZgEj", "const", void 0);
        _input_2("AdEvent", ((_local_ = {})[_local_.VIDEO = 0] = "VIDEO", _local_[_local_.VIDEO_END = 1] = "VIDEO_END", _local_[_local_.VIDEO_SUC = 2] = "VIDEO_SUC", _local_[_local_.SHARE = 3] = "SHARE", _local_[_local_.SHARE_END = 4] = "SHARE_END", _local_[_local_.SHARE_SUC = 5] = "SHARE_SUC", _local_));
        _input_2("DyShareRecordEvent", ((_local_2 = {})[_local_2.START = 0] = "START", _local_2[_local_2.SUC = 1] = "SUC", _local_2[_local_2.FAILED = 2] = "FAILED", _local_2));
        _local_3._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/gameTicket.ts
window.__heyiheRuntimeModules.registerModule014 = function (System, _input_37) {
  "use strict";

  System.register("chunks:///_virtual/gameTicket.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./player-info.ts", "./time.ts", "./common.ts", "./panel-manager.ts", "./sound.ts", "./moveIcon.ts", "./http.ts", "./toast.ts", "./user-data.ts"], function (_input_36) {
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
    var _local_52;
    var _local_53;
    var _local_54;
    var _local_55;
    var _local_56;
    var _local_57;
    var _local_58;
    var _local_59;
    var _local_60;
    var _local_61;
    var _local_62;
    return {
      setters: [function (_input_35) {
        _local_39 = _input_35.applyDecoratedDescriptor;
        _local_40 = _input_35.inheritsLoose;
        _local_41 = _input_35.initializerDefineProperty;
        _local_42 = _input_35.assertThisInitialized;
        _local_43 = _input_35.asyncToGenerator;
      }, function (_input_34) {
        _local_44 = _input_34.cclegacy;
        _local_45 = _input_34._decorator;
        _local_46 = _input_34.Label;
        _local_47 = _input_34.Node;
        _local_48 = _input_34.Color;
        _local_49 = _input_34.Button;
        _local_50 = _input_34.Widget;
        _local_51 = _input_34.Component;
      }, function (_input_33) {
        _local_52 = _input_33.getPropType;
      }, function (_input_32) {
        _local_53 = _input_32.time;
      }, function (_input_31) {
        _local_54 = _input_31.disableAllTouch;
        _local_55 = _input_31.sleep;
      }, function (_input_30) {
        _local_56 = _input_30.PanelManager;
      }, function (_input_29) {
        _local_57 = _input_29.sound;
        _local_58 = _input_29.Sound;
      }, function (_input_28) {
        _local_59 = _input_28.moveIcon;
      }, function (_input_27) {
        _local_60 = _input_27.sendHttp;
      }, function (_input_26) {
        _local_61 = _input_26.showToast;
      }, function (_input_25) {
        _local_62 = _input_25.userData;
      }],
      execute: function () {
        _local_44._RF.push({}, "ac310scQJhBfqCpRCI4S2jG", "gameTicket", void 0);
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
        var _local_35;
        var _local_36;
        var _local_37 = _local_45.ccclass;
        var _local_38 = _local_45.property;
        _input_36("gameTicket", (_local_23 = _local_37("gameTicket"), _local_24 = _local_38(_local_46), _local_25 = _local_38(_local_47), _local_26 = _local_38(_local_46), _local_27 = _local_38(_local_47), _local_28 = _local_38(_local_47), _local_29 = _local_38([_local_48]), _local_23((_local_31 = _local_39((_local_30 = function (_input_24) {
          function _setPowerNodeWPosYImplementation_(_input_23) {
            var _local_16 = this.powerNode.getComponent(_local_50);
            if (_local_16) {
              _local_16.enabled = !1;
            }
            this.powerNode.setWorldPosition(_input_23);
          }
          function _updateImplementation_(_input_22) {
            this.curTime += _input_22;
            if (this.curTime > 1) {
              this.curTime = 0;
              this.updateView();
            }
          }
          function _finishReduceImplementation_(_input_21) {
            var _local_15 = this.endFunc;
            this.endFunc = null;
            if (_local_15) {
              _local_15(_input_21);
            }
          }
          function _reduceMoveIconImplementation_(_input_20) {
            var _local_14 = this;
            if (!_local_62.energy || _local_62.energy <= 0) {
              this.finishReduce(!1);
            } else {
              if (1 != this.miniGameId) {
                this.sendUseGameTicket(function (_input_19) {
                  if (_input_19) {
                    _local_14.useMoveIcon(_input_20);
                  } else {
                    _local_14.finishReduce(!1);
                  }
                });
              } else {
                if (_local_62.energy === _local_62.basic.gameConfig.maxEnergy) {
                  _local_62.energyUpdateAt = _local_53.serverTime;
                }
                _local_62.energy--;
                this.useMoveIcon(_input_20);
              }
            }
          }
          function _getTicketRestoreTimeImplementation_() {
            if (_local_62.energy >= _local_62.basic.gameConfig.maxEnergy) return 0;
            var _local_12 = _local_53.serverTime - _local_62.energyUpdateAt;
            if (_local_12 <= 0) return _local_62.basic.gameConfig.energyRecoverTime;
            var _local_13 = Math.floor(_local_12 / _local_62.basic.gameConfig.energyRecoverTime);
            if (_local_13 > 0) {
              if (_local_62.energy += _local_13, _local_62.energyUpdateAt += _local_13 * _local_62.basic.gameConfig.energyRecoverTime, _local_62.energy >= _local_62.basic.gameConfig.maxEnergy) {
                _local_62.energy = _local_62.basic.gameConfig.maxEnergy;
                return 0;
              }
              _local_12 -= _local_13 * _local_62.basic.gameConfig.energyRecoverTime;
            }
            return _local_62.basic.gameConfig.energyRecoverTime - _local_12;
          }
          function _updateViewImplementation_() {
            var _local_9 = this.getTicketRestoreTime();
            this.powerLabel.string = _local_62.energy.toString() + ";" + _local_62.basic.gameConfig.maxEnergy;
            var _local_0 = _local_62.energy >= _local_62.basic.gameConfig.maxEnergy;
            if (this.powerNode.getComponent(_local_49).interactable = 0 === _local_62.energy, this.powerTipLabel.node.active = !_local_0, !_local_0) {
              var _local_1 = _local_9 % 60;
              var _local_10 = Math.floor(_local_9 / 60);
              var _local_11 = (_local_10 < 10 ? "0" + _local_10 : _local_10.toString()) + ":" + (_local_1 < 10 ? "0" + _local_1 : _local_1.toString());
              this.powerTipLabel.string = _local_11;
            }
          }
          function _onPowerBtnClickImplementation_() {
            this.isStart = !1;
            this.showGetPower();
          }
          function _setTipColorByIdxImplementation_(_input_18) {
            if (this.tipColors[_input_18]) {
              this.powerTipLabel.color = this.tipColors[_input_18];
            }
          }
          function _startImplementation_() {
            this.bigIconNode.active = !1;
            if (_local_62.energy > 0 || _local_62.energyUpdateAt > 0) {
              this.updateView();
            } else {
              this.powerLabel.string = "";
              this.powerTipLabel.string = "";
            }
          }
          function _t_() {
            for (var _local_5, _local_6 = arguments.length, _local_7 = Array(_local_6), _local_8 = 0; _local_8 < _local_6; _local_8++) _local_7[_local_8] = arguments[_local_8];
            _local_5 = _input_24.call.apply(_input_24, [this].concat(_local_7)) || this;
            _local_41(_local_5, "powerLabel", _local_31, _local_42(_local_5));
            _local_41(_local_5, "powerNode", _local_32, _local_42(_local_5));
            _local_41(_local_5, "powerTipLabel", _local_33, _local_42(_local_5));
            _local_41(_local_5, "bigIconNode", _local_34, _local_42(_local_5));
            _local_41(_local_5, "iconNode", _local_35, _local_42(_local_5));
            _local_41(_local_5, "tipColors", _local_36, _local_42(_local_5));
            _local_5.curTime = 0;
            _local_5.isStart = !1;
            _local_5.startNode = null;
            _local_5.endFunc = null;
            _local_5.miniGameId = 0;
            _local_5.reduceAnimationTimeout = 3;
            return _local_5;
          }
          _local_40(_t_, _input_24);
          var _local_17;
          var _local_18;
          var _local_19;
          var _local_20;
          var _local_21;
          var _local_22 = _t_.prototype;
          _local_22.start = _startImplementation_;
          _local_22.setTipColorByIdx = _setTipColorByIdxImplementation_;
          _local_22.onPowerBtnClick = _onPowerBtnClickImplementation_;
          _local_22.updateView = _updateViewImplementation_;
          _local_22.getTicketRestoreTime = _getTicketRestoreTimeImplementation_;
          _local_22.playReduce = (_local_17 = _local_43(function (_input_15, _input_16, _input_17) {
            return _input_37._(this, function (_input_14) {
              return (void 0 === _input_17 && (_input_17 = 0), this.startNode = _input_15, this.endFunc = _input_16, this.miniGameId = _input_17, _local_62.energy <= 0) ? [2, (this.isStart = !0, _local_54(!1), void this.showGetPower())] : (this.reduceMoveIcon(this.startNode), [2]);
            });
          }), function (_input_11, _input_12, _input_13) {
            return _local_17.apply(this, arguments);
          });
          _local_22.showGetPower = (_local_18 = _local_43(function () {
            var _local_4;
            return _input_37._(this, function (_input_10) {
              switch (_input_10.label) {
                case 0:
                  return [4, _local_56.ins.open("prefab/panel/getEnergyPanel", {
                    nType: _local_52.ticket,
                    iconNode: this.bigIconNode,
                    gameId: this.miniGameId
                  })];
                case 1:
                  if ((_local_4 = _input_10.sent()) && _local_4.values && _local_4.values.suc) {
                    this.bigIconNode.worldPosition = _local_4.values.wPos;
                    this.getPowerCall(this.bigIconNode, !0);
                  } else {
                    this.getPowerCall(this.bigIconNode, !1);
                  }
                  return [2];
              }
            });
          }), _local_18);
          _local_22.getPowerCall = (_local_19 = _local_43(function (_input_0, _input_1) {
            return _input_37._(this, function (_input_9) {
              switch (_input_9.label) {
                case 0:
                  if (!_input_1) return [3, 3];
                  if (!(this.isValid && this.node.isValid)) return [3, 2];
                  return [4, this.getComponent(_local_59).moveIcon(_input_0, this.iconNode)];
                case 1:
                  _input_9.sent();
                  if (this.isValid && this.node.isValid) {
                    if (this.isStart) {
                      this.reduceMoveIcon(this.startNode);
                    } else {
                      this.updateView();
                    }
                  }
                  _input_9.label = 2;
                case 2:
                  return [3, 4];
                case 3:
                  this.finishReduce(!1);
                  _input_9.label = 4;
                case 4:
                  return [2];
              }
            });
          }), function (_input_7, _input_8) {
            return _local_19.apply(this, arguments);
          });
          _local_22.sendUseGameTicket = (_local_20 = _local_43(function (_input_6) {
            var _local_;
            var _local_2;
            var _local_3;
            return _input_37._(this, function (_input_5) {
              switch (_input_5.label) {
                case 0:
                  _local_ = {
                    miniGameId: this.miniGameId
                  };
                  return [4, _local_60("/game/player/mini_use_ticket", {
                    parameters: _local_,
                    model: 3
                  })];
                case 1:
                  if ((_local_2 = _input_5.sent()) && _local_2.ok && _local_2.data && this.isValid) {
                    if ((_local_3 = _local_2.data) && _local_3.errmsg) return [2, (_local_61(_local_3.errmsg), void (_input_6 && _input_6(!1)))];
                    _local_62.energy = _local_3.miniGameTicket;
                    _local_62.energyUpdateAt = _local_3.lastUseMGT;
                    if (_input_6) {
                      _input_6(!0);
                    }
                  } else {
                    if (_input_6) {
                      _input_6(!1);
                    }
                  }
                  return [2];
              }
            });
          }), function (_input_4) {
            return _local_20.apply(this, arguments);
          });
          _local_22.reduceMoveIcon = _reduceMoveIconImplementation_;
          _local_22.useMoveIcon = (_local_21 = _local_43(function (_input_3) {
            return _input_37._(this, function (_input_2) {
              switch (_input_2.label) {
                case 0:
                  _input_2.trys.push([0, 2, 3, 4]);
                  this.updateView();
                  _local_57.play(_local_58.USE_TICKET);
                  return [4, Promise.race([this.getComponent(_local_59).moveIcon(this.iconNode, _input_3).then(function () {
                    return "completed";
                  }), _local_55(this.reduceAnimationTimeout).then(function () {
                    return "timeout";
                  })])];
                case 1:
                  _input_2.sent();
                  return [3, 4];
                case 2:
                  console.error("funGameTicket reduce animation failed", _input_2.sent());
                  return [3, 4];
                case 3:
                  this.finishReduce(!0);
                  return [7];
                case 4:
                  return [2];
              }
            });
          }), function (_input_) {
            return _local_21.apply(this, arguments);
          });
          _local_22.finishReduce = _finishReduceImplementation_;
          _local_22.update = _updateImplementation_;
          _local_22.setPowerNodeWPosY = _setPowerNodeWPosYImplementation_;
          return _t_;
        }(_local_51)).prototype, "powerLabel", [_local_24], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_32 = _local_39(_local_30.prototype, "powerNode", [_local_25], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_33 = _local_39(_local_30.prototype, "powerTipLabel", [_local_26], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_34 = _local_39(_local_30.prototype, "bigIconNode", [_local_27], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_35 = _local_39(_local_30.prototype, "iconNode", [_local_28], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_36 = _local_39(_local_30.prototype, "tipColors", [_local_29], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return [];
          }
        }), _local_30)) || _local_30));
        _local_44._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/global.ts
window.__heyiheRuntimeModules.registerModule015 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/global.ts", ["cc", "./sound.ts"], function () {
    var _local_;
    var _local_2;
    var _local_3;
    var _local_4;
    var _local_5;
    return {
      setters: [function (_input_3) {
        _local_ = _input_3.cclegacy;
        _local_2 = _input_3.Button;
        _local_3 = _input_3.macro;
      }, function (_input_2) {
        _local_4 = _input_2.sound;
        _local_5 = _input_2.Sound;
      }],
      execute: function () {
        function _onTouchEndedImplementation_(_input_) {
          if (this.interactable && this.enabledInHierarchy && this._pressed && this.clickSoundEffect) {
            _local_4.play(_local_5.CLICK);
          }
          this.touchEndClone(_input_);
        }
        _local_._RF.push({}, "b97c1Mwt99Flb9rRRJsZ6JJ", "global", void 0);
        console.log("Global script initd");
        _local_2.prototype.touchEndClone = _local_2.prototype._onTouchEnded;
        _local_2.prototype.clickSoundEffect = !0;
        _local_2.prototype._onTouchEnded = _onTouchEndedImplementation_;
        _local_3.ENABLE_MULTI_TOUCH = !1;
        _local_3.ENABLE_WEBGL_ANTIALIAS = !0;
        _local_._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/LevelRender.ts
window.__heyiheRuntimeModules.registerModule021 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/LevelRender.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (_input_0) {
    var _local_21;
    var _local_22;
    var _local_23;
    var _local_24;
    var _local_25;
    var _local_26;
    return {
      setters: [function (_input_9) {
        _local_21 = _input_9.inheritsLoose;
        _local_22 = _input_9.createForOfIteratorHelperLoose;
      }, function (_input_8) {
        _local_23 = _input_8.cclegacy;
        _local_24 = _input_8._decorator;
        _local_25 = _input_8.NodeEventType;
        _local_26 = _input_8.Component;
      }],
      execute: function () {
        _input_0("setLevelRenderParticipation", function (_input_6, _input_7) {
          _input_6[_local_20] = _input_7;
        });
        _local_23._RF.push({}, "fe9d5rk/JpP/IW5BY5f2IqN", "LevelRender", void 0);
        var _local_17;
        var _local_18 = _local_24.ccclass;
        var _local_19 = _local_24.menu;
        var _local_20 = _input_0("LEVEL_RENDER_PARTICIPATION", "__levelRenderParticipation");
        _input_0("LevelRender", _local_18("LevelRender")(_local_17 = _local_19("性能优化/LevelRender")(_local_17 = function (_input_5) {
          function _invalidateImplementation_() {
            if (this.node && this.node.isValid) {
              this.node.__levelRenderVersion = (this.node.__levelRenderVersion || 0) + 1;
            }
          }
          function _unobserveAllImplementation_() {
            for (var _local_12, _local_13 = _local_22(this._observedNodes.keys()); !(_local_12 = _local_13()).done;) {
              var _local_14 = _local_12.value;
              var _local_15 = this._observedNodes.get(_local_14);
              if (_local_15) {
                _local_14.off(_local_25.CHILD_ADDED, _local_15.onChildAdded, this);
                _local_14.off(_local_25.CHILD_REMOVED, _local_15.onChildRemoved, this);
                _local_14.off(_local_25.CHILDREN_ORDER_CHANGED, _local_15.onChildrenOrderChanged, this);
                _local_14.off(_local_25.PARENT_CHANGED, _local_15.onParentChanged, this);
                _local_14.off(_local_25.NODE_DESTROYED, _local_15.onDestroyed, this);
              }
            }
            this._observedNodes.clear();
          }
          function _unobserveSubtreeImplementation_(_input_4) {
            if (_input_4) {
              for (var _local_0 = 0, _local_1 = [].concat(_input_4.children); _local_0 < _local_1.length; _local_0++) {
                var _local_10 = _local_1[_local_0];
                this.unobserveSubtree(_local_10);
              }
              var _local_11 = this._observedNodes.get(_input_4);
              if (_local_11) {
                _input_4.off(_local_25.CHILD_ADDED, _local_11.onChildAdded, this);
                _input_4.off(_local_25.CHILD_REMOVED, _local_11.onChildRemoved, this);
                _input_4.off(_local_25.CHILDREN_ORDER_CHANGED, _local_11.onChildrenOrderChanged, this);
                _input_4.off(_local_25.PARENT_CHANGED, _local_11.onParentChanged, this);
                _input_4.off(_local_25.NODE_DESTROYED, _local_11.onDestroyed, this);
                this._observedNodes.delete(_input_4);
              }
            }
          }
          function _observeSubtreeImplementation_(_input_3) {
            var _local_5 = this;
            if (_input_3 && !this._observedNodes.has(_input_3)) {
              var _local_6 = {
                onChildAdded: function (_input_2) {
                  _local_5.invalidate();
                  _local_5.observeSubtree(_input_2);
                },
                onChildRemoved: function (_input_) {
                  _local_5.invalidate();
                  _local_5.unobserveSubtree(_input_);
                },
                onChildrenOrderChanged: function () {
                  _local_5.invalidate();
                },
                onParentChanged: function () {
                  _local_5.invalidate();
                  if (!_input_3.isChildOf(_local_5.node)) {
                    _local_5.unobserveSubtree(_input_3);
                  }
                },
                onDestroyed: function () {
                  _local_5.invalidate();
                  _local_5.unobserveSubtree(_input_3);
                }
              };
              this._observedNodes.set(_input_3, _local_6);
              _input_3.on(_local_25.CHILD_ADDED, _local_6.onChildAdded, this);
              _input_3.on(_local_25.CHILD_REMOVED, _local_6.onChildRemoved, this);
              _input_3.on(_local_25.CHILDREN_ORDER_CHANGED, _local_6.onChildrenOrderChanged, this);
              _input_3.on(_local_25.PARENT_CHANGED, _local_6.onParentChanged, this);
              _input_3.on(_local_25.NODE_DESTROYED, _local_6.onDestroyed, this);
              for (var _local_7, _local_8 = _local_22(_input_3.children); !(_local_7 = _local_8()).done;) {
                var _local_9 = _local_7.value;
                this.observeSubtree(_local_9);
              }
            }
          }
          function _onDestroyImplementation_() {
            this.unobserveAll();
            delete this.node.__enableLevelRender;
            delete this.node.__levelRenderVersion;
          }
          function _onDisableImplementation_() {
            this.unobserveAll();
            this.node.__enableLevelRender = !1;
            this.invalidate();
          }
          function _onEnableImplementation_() {
            this.node.__enableLevelRender = !0;
            this.observeSubtree(this.node);
            this.invalidate();
          }
          function _r_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            (_local_ = _input_5.call.apply(_input_5, [this].concat(_local_3)) || this)._observedNodes = new Map();
            return _local_;
          }
          _local_21(_r_, _input_5);
          var _local_16 = _r_.prototype;
          _local_16.onEnable = _onEnableImplementation_;
          _local_16.onDisable = _onDisableImplementation_;
          _local_16.onDestroy = _onDestroyImplementation_;
          _local_16.observeSubtree = _observeSubtreeImplementation_;
          _local_16.unobserveSubtree = _unobserveSubtreeImplementation_;
          _local_16.unobserveAll = _unobserveAllImplementation_;
          _local_16.invalidate = _invalidateImplementation_;
          return _r_;
        }(_local_26)) || _local_17) || _local_17);
        _local_23._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/mini-layer.ts
window.__heyiheRuntimeModules.registerModule028 = function (System, _input_1) {
  "use strict";

  System.register("chunks:///_virtual/mini-layer.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-layer.ts", "./gm-base.ts"], function (_input_0) {
    var _local_16;
    var _local_17;
    var _local_18;
    var _local_19;
    var _local_20;
    var _local_21;
    var _local_22;
    var _local_23;
    var _local_24;
    var _local_25;
    var _local_26;
    var _local_27;
    return {
      setters: [function (_input_9) {
        _local_16 = _input_9.applyDecoratedDescriptor;
        _local_17 = _input_9.inheritsLoose;
        _local_18 = _input_9.initializerDefineProperty;
        _local_19 = _input_9.assertThisInitialized;
        _local_20 = _input_9.asyncToGenerator;
      }, function (_input_8) {
        _local_21 = _input_8.cclegacy;
        _local_22 = _input_8._decorator;
        _local_23 = _input_8.Node;
        _local_24 = _input_8.UIOpacity;
      }, function (_input_7) {
        _local_25 = _input_7.default;
      }, function (_input_6) {
        _local_26 = _input_6.gm_base;
        _local_27 = _input_6.miniToolBtnInfo;
      }],
      execute: function () {
        _local_21._RF.push({}, "4618dr+lChOeIsvbXjYoJRZ", "mini-layer", void 0);
        var _local_12;
        var _local_13;
        var _local_14;
        var _local_15 = _local_22.ccclass;
        _input_0("default", (_local_12 = (0, _local_22.property)([_local_23]), _local_15((_local_14 = _local_16((_local_13 = function (_input_5) {
          function _addToolButtonImplementation_(_input_3, _input_4) {
            var _local_1;
            if (!this.isCreateToolBtn) {
              (_local_1 = new _local_27()).label = "UI显隐";
              _local_1.onEvent = this.hideBtns.bind(this);
              this.miniToolBtnInfos.push(_local_1);
              this.isCreateToolBtn = !0;
            }
            (_local_1 = new _local_27()).label = _input_3;
            _local_1.onEvent = _input_4;
            this.miniToolBtnInfos.push(_local_1);
          }
          function _initDataImplementation_() {
            if (this.options && this.options.gameId) {
              this.m_gameId = this.options.gameId;
            }
          }
          function _addHideBtnImplementation_(_input_2) {
            this.hideButtons.push(_input_2);
          }
          function _hideBtnsImplementation_() {
            for (var _local_7 = 0; _local_7 < this.hideButtons.length; _local_7++) {
              var _local_8 = this.hideButtons[_local_7];
              var _local_9 = _local_8.getComponent(_local_24);
              if (!_local_9) {
                _local_9 = _local_8.addComponent(_local_24);
              }
              var _local_0 = _local_9.opacity;
              _local_9.opacity = _local_0 ? 0 : 255;
            }
          }
          function _onDisableImplementation_() {
            var _local_6;
            if (!(null == _local_26 || null == (_local_6 = _local_26.ins))) {
              _local_6.removeGmTool(this);
            }
          }
          function _onEnableImplementation_() {}
          function _onHideImplementation_() {
            _input_5.prototype.onHide.call(this);
          }
          function _onShowImplementation_() {
            _input_5.prototype.onShow.call(this);
            this.initData();
          }
          function _t_() {
            for (var _local_2, _local_3 = arguments.length, _local_4 = Array(_local_3), _local_5 = 0; _local_5 < _local_3; _local_5++) _local_4[_local_5] = arguments[_local_5];
            _local_2 = _input_5.call.apply(_input_5, [this].concat(_local_4)) || this;
            _local_18(_local_2, "hideButtons", _local_14, _local_19(_local_2));
            _local_2.m_gameId = 0;
            _local_2.miniToolBtnInfos = [];
            _local_2.isCreateToolBtn = !1;
            return _local_2;
          }
          _local_17(_t_, _input_5);
          var _local_10;
          var _local_11 = _t_.prototype;
          _local_11.onShow = _onShowImplementation_;
          _local_11.onHide = _onHideImplementation_;
          _local_11.onEnable = _onEnableImplementation_;
          _local_11.onDisable = _onDisableImplementation_;
          _local_11.hideBtns = _hideBtnsImplementation_;
          _local_11.addHideBtn = _addHideBtnImplementation_;
          _local_11.initData = _initDataImplementation_;
          _local_11.addToolButton = _addToolButtonImplementation_;
          _local_11.createBoolBtns = (_local_10 = _local_20(function () {
            var _local_;
            return _input_1._(this, function (_input_) {
              if (!(null == _local_26 || null == (_local_ = _local_26.ins))) {
                _local_.createGmTool(this.miniToolBtnInfos, this);
              }
              return [2];
            });
          }), _local_10);
          return _t_;
        }(_local_25)).prototype, "hideButtons", [_local_12], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return [];
          }
        }), _local_13)) || _local_13));
        _local_21._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/newOneLine.ts
window.__heyiheRuntimeModules.registerModule031 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/newOneLine.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./player-info.ts", "./platform.ts", "./user-data.ts"], function (_input_8) {
    var _local_10;
    var _local_11;
    var _local_12;
    var _local_13;
    var _local_14;
    var _local_15;
    var _local_16;
    return {
      setters: [function (_input_7) {
        _local_10 = _input_7.inheritsLoose;
      }, function (_input_6) {
        _local_11 = _input_6.cclegacy;
        _local_12 = _input_6._decorator;
        _local_13 = _input_6.Component;
      }, function (_input_5) {
        _local_14 = _input_5.playerInfo;
      }, function (_input_4) {
        _local_15 = _input_4.platform;
      }, function (_input_3) {
        _local_16 = _input_3.userData;
      }],
      execute: function () {
        _local_11._RF.push({}, "a9511qezN5LarJnZd+b7tIJ", "newOneLine", void 0);
        var _local_0;
        var _local_1 = _local_12.ccclass;
        _local_12.property;
        _input_8("newOneLine", _local_1("newOneLine")(_local_0 = function (_input_2) {
          function _updateImplementation_(_input_) {
            if (this.isUpdateTime) {
              this.curTime += _input_;
              if (this.curTime >= 1) {
                this.curTime = 0;
                this.updateTime();
              }
            }
          }
          function _updateTimeImplementation_() {
            if (this.isUpdateTime) {
              var _local_7 = _local_16.getLocalDataByKey("register_date");
              if (_local_7) {
                if (new Date().getTime() - _local_7 > 864e5) {
                  if (this.isUpdateTime) {
                    this.trackUserOneLineTime();
                  }
                  return void (this.isUpdateTime = !1);
                }
                var _local_8 = _local_14.getOnlineTime();
                _local_8++;
                _local_14.setOnlineTime(_local_8);
                if (!(1 !== _local_8 && _local_8 % 60 != 0)) {
                  this.trackUserOneLineTime();
                }
              }
            }
          }
          function _trackUserOneLineTimeImplementation_() {
            var _local_6 = _local_14.getOnlineTime();
            if (!(!_local_6 || _local_6 < 1)) {
              _local_15.trackUserSet({
                online_time: _local_6
              });
            }
          }
          function _startUpdateTimeImplementation_() {
            this.isUpdateTime = !0;
          }
          function _startImplementation_() {
            var _local_5 = _local_14.getOnlineTime();
            if (_local_5 && _local_5 > 0) {
              this.isUpdateTime = !0;
            }
          }
          function _n_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            (_local_ = _input_2.call.apply(_input_2, [this].concat(_local_3)) || this).curTime = 0;
            _local_.isUpdateTime = !1;
            return _local_;
          }
          _local_10(_n_, _input_2);
          var _local_9 = _n_.prototype;
          _local_9.start = _startImplementation_;
          _local_9.startUpdateTime = _startUpdateTimeImplementation_;
          _local_9.trackUserOneLineTime = _trackUserOneLineTimeImplementation_;
          _local_9.updateTime = _updateTimeImplementation_;
          _local_9.update = _updateImplementation_;
          return _n_;
        }(_local_13)) || _local_0);
        _local_11._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/player-info.ts
window.__heyiheRuntimeModules.registerModule035 = function (System, _input_33) {
  "use strict";

  System.register("chunks:///_virtual/player-info.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./const.ts", "./events.ts", "./http.ts", "./user-data.ts", "./resources.ts", "./common.ts", "./utf8.ts", "./platform.ts", "./level.mjs_cjs=&original=.js", "./env.ts", "./toast.ts", "./time.ts", "./level.js"], function (_input_32) {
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
    var _local_52;
    var _local_53;
    var _local_54;
    var _local_55;
    return {
      setters: [function (_input_31) {
        _local_41 = _input_31.asyncToGenerator;
      }, function (_input_30) {
        _local_42 = _input_30.cclegacy;
      }, function (_input_29) {
        _local_43 = _input_29.AdEvent;
      }, function (_input_28) {
        _local_44 = _input_28.platformEvent;
        _local_45 = _input_28.adEvent;
      }, function (_input_27) {
        _local_46 = _input_27.sendHttp;
      }, function (_input_26) {
        _local_47 = _input_26.userData;
      }, function (_input_25) {
        _local_48 = _input_25.res;
      }, function (_input_24) {
        _local_49 = _input_24.protoInt64ToNumber;
        _local_50 = _input_24.sleep;
      }, null, function (_input_23) {
        _local_51 = _input_23.platform;
      }, null, function (_input_22) {
        _local_52 = _input_22.env;
      }, function (_input_21) {
        _local_53 = _input_21.showToast;
      }, function (_input_20) {
        _local_54 = _input_20.time;
      }, function (_input_19) {
        _local_55 = _input_19.default;
      }],
      execute: function () {
        _local_42._RF.push({}, "1feb1ia5BhPWaWgxfXMiDkm", "player-info", void 0);
        _input_32("getPropType", ((_local_39 = {})[_local_39.none = 0] = "none", _local_39[_local_39.ticket = 1] = "ticket", _local_39[_local_39.tip = 2] = "tip", _local_39));
        _input_32("LevelInfo", function () {
          this.block = void 0;
          this.level = void 0;
          this.name = void 0;
          this.prefab = void 0;
          this.seeds = void 0;
          this.text = void 0;
          this.text_show = void 0;
          this.ver = void 0;
        });
        var _local_39;
        var _local_40 = _input_32("playerInfo", new (function () {
          function _clearDataImplementation_() {
            _local_47.clearCache();
            _local_51.clearStorage();
          }
          function _getLvlPrefabImplementation_() {
            return "prefab/game/" + this.getLvlInfo().prefab;
          }
          function _getLvlInfoImplementation_(_input_18) {
            if (!this.isReadLocal) {
              var _local_29;
              var _local_30 = this.getLvlData();
              if (_local_30) return _local_30;
            }
            if (!_input_18) {
              _input_18 = _local_47.currentLevel;
            }
            var _local_31 = null == (_local_29 = _local_40.level_arr) ? void 0 : _local_29.json;
            if (!_local_31 || 0 === _local_31.length) return null;
            var _local_32 = _local_31.length;
            var _local_33 = Math.max(1, Math.floor(_input_18 || 1));
            return _local_33 <= _local_32 ? _local_31[_local_33 - 1] : _local_32 >= 3 ? _local_31[2 + (_local_33 - _local_32 - 1) % (_local_32 - 2)] : _local_31[_local_32 - 1];
          }
          function _getLvlImplementation_() {
            var _local_28 = _local_47.getLocalData().lvl;
            return null == _local_28 ? 0 : _local_28;
          }
          function _setLvlImplementation_(_input_17) {
            var _local_27 = {};
            _local_27.lvl = _input_17;
            _local_47.setLocalData(_local_27, 0);
          }
          function _getShowTipImplementation_() {
            var _local_26 = _local_47.getLocalData().ShowTip;
            return null != _local_26 && _local_26;
          }
          function _setShowTipImplementation_(_input_16) {
            var _local_25 = {};
            _local_25.ShowTip = _input_16;
            _local_47.setLocalData(_local_25, 0);
          }
          function _getStopTimeImplementation_() {
            var _local_24 = _local_47.getLocalData().StopTime;
            return null != _local_24 && _local_24;
          }
          function _setStopTimeImplementation_(_input_15) {
            var _local_23 = {};
            _local_23.StopTime = _input_15;
            _local_47.setLocalData(_local_23, 0);
          }
          function _getGmTabImplementation_() {
            var _local_22 = _local_47.getLocalData().gmTab;
            return null != _local_22 && _local_22;
          }
          function _setGmTabImplementation_(_input_14) {
            var _local_21 = {};
            _local_21.gmTab = _input_14;
            _local_47.setLocalData(_local_21, 0);
          }
          function _getSkinNewImplementation_(_input_13) {
            var _local_20 = _local_47.getLocalData().skinNew;
            return null != _local_20 && null != _local_20[_input_13] && !!_local_20[_input_13];
          }
          function _setSkinNewImplementation_(_input_11, _input_12) {
            var _local_19 = _local_47.getLocalData().skinNew || {};
            _local_19[_input_11] = _input_12;
            _local_47.setLocalData({
              skinNew: _local_19
            }, 0);
          }
          function _endVideoOrShareImplementation_() {
            this.isVideoOrShare = !1;
          }
          function _onOperTapImplementation_(_input_10) {
            if (_local_43.VIDEO == _input_10 || _local_43.SHARE == _input_10) {
              this.isVideoOrShare = !0;
            } else {
              if (_local_43.VIDEO_END == _input_10 || _local_43.SHARE_END == _input_10) {
                setTimeout(this.endVideoOrShare.bind(this), 1e3);
              }
            }
          }
          function _onPlatformEventImplementation_(_input_1) {
            if (null != _input_1) {
              if (_input_1.onShow) {
                if (new Date().getTime() - this.onHideTime > 12e4 && !this.isVideoOrShare) {
                  this.syncSeverInfo();
                }
              } else {
                if (_input_1.onHide) {
                  this.onHideTime = new Date().getTime();
                }
              }
            }
          }
          function _getOnlineTimeImplementation_() {
            var _local_18 = _local_47.getLocalData().onlineT;
            return null == _local_18 ? 0 : Number(_local_18);
          }
          function _setOnlineTimeImplementation_(_input_0) {
            var _local_17 = {};
            _local_17.onlineT = _input_0;
            _local_47.setLocalData(_local_17, 0);
          }
          function _getLvlDataImplementation_() {
            var _local_16 = _local_47.getLocalData();
            return _local_16 && _local_16.lvlInfo ? JSON.parse(_local_16.lvlInfo) : null;
          }
          function _setLvlDataImplementation_(_input_9) {
            var _local_15 = {};
            _local_15.lvlInfo = JSON.stringify(_input_9);
            _local_47.setLocalData(_local_15, 0);
          }
          function _parseUtf8Implementation_(_input_8) {
            return null != _input_8 && _input_8.length ? JSON.parse(("undefined" != typeof globalThis ? globalThis : window).__jigsawUtf8.decode(_input_8, !0)) : null;
          }
          function _setCurLevelImplementation_(_input_7) {
            try {
              var _local_14 = this.parseUtf8(_input_7);
              if (_local_14) {
                this.setLvlData(_local_14);
                console.log("解析关卡信息", _local_14);
              }
            } catch (_local_13) {
              console.error("解析关卡信息失败", _local_13);
            }
          }
          function _e_() {
            this.onHideTime = 0;
            this.isVideoOrShare = !1;
            this.isReadLocal = !1;
            this.curTime = 0;
            this.levelProgress = 0;
            this.isGame = !1;
            this.level_arr = null;
            this.jsonConfArrs = ["level_arr"];
            _local_44.on(this.onPlatformEvent.bind(this));
            _local_45.on(this.onOperTap.bind(this));
          }
          var _local_34;
          var _local_35;
          var _local_36;
          var _local_37;
          var _local_38 = _e_.prototype;
          _local_38.sendStartLevel = (_local_34 = _local_41(function () {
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
            return _input_33._(this, function (_input_6) {
              switch (_input_6.label) {
                case 0:
                  _local_3 = _local_55.level.StartLevelRequest.create({
                    userId: _local_47.getUserId(),
                    lvl: _local_47.currentLevel,
                    allowLockedLevel: !0,
                    game: _local_52.game,
                    platform: _local_51.string(),
                    ver: _local_52.version,
                    allowCyclicLevel: !0
                  });
                  _local_4 = _local_55.level.StartLevelRequest.encode(_local_3).finish();
                  return [4, _local_46("/game/levelpb/start", {
                    buf: _local_4,
                    model: 2
                  })];
                case 1:
                  if ((_local_5 = _input_6.sent()) && _local_5.data) {
                    _local_0 = new Uint8Array(_local_5.data);
                    console.log(_local_1 = _local_55.level.StartLevelResponse.decode(_local_0));
                    if (null != (null == (_local_6 = _local_1.data) ? void 0 : _local_6.energy) && "number" == typeof _local_1.data.energy) {
                      _local_47.energy = _local_1.data.energy;
                    }
                    if (null !== (_local_10 = _local_49(null == (_local_7 = _local_1.data) ? void 0 : _local_7.energyUpdateAt))) {
                      _local_47.energyUpdateAt = _local_10;
                    }
                    if (null !== (_local_11 = _local_49(null == (_local_8 = _local_1.data) ? void 0 : _local_8.serverTime)) && _local_11 > 0 && (!Number.isFinite(_local_12 = _local_54.serverTime) || Math.abs(_local_11 - _local_12) >= 10)) {
                      _local_54.syncServerTime(_local_11);
                    }
                    return [2, _local_1.errmsg ? (_local_53(_local_1.errmsg), !1) : (this.setLvl(_local_47.currentLevel), this.trackStartEvent(), this.setCurLevel(null == (_local_9 = _local_1.data) ? void 0 : _local_9.level), !0)];
                  }
                  return [2, null];
              }
            });
          }), _local_34);
          _local_38.setCurLevel = _setCurLevelImplementation_;
          _local_38.parseUtf8 = _parseUtf8Implementation_;
          _local_38.setLvlData = _setLvlDataImplementation_;
          _local_38.getLvlData = _getLvlDataImplementation_;
          _local_38.setOnlineTime = _setOnlineTimeImplementation_;
          _local_38.getOnlineTime = _getOnlineTimeImplementation_;
          _local_38.trackStartEvent = (_local_35 = _local_41(function () {
            return _input_33._(this, function (_input_5) {
              switch (_input_5.label) {
                case 0:
                  _local_51.trackEvent("use_prop", {
                    prop: "ticket"
                  });
                  return [4, _local_50(.2)];
                case 1:
                  _input_5.sent();
                  _local_51.trackEvent("start_game", {
                    level: _local_47.currentLevel
                  });
                  return [2];
              }
            });
          }), _local_35);
          _local_38.onPlatformEvent = _onPlatformEventImplementation_;
          _local_38.syncSeverInfo = (_local_36 = _local_41(function () {
            return _input_33._(this, function (_input_4) {
              return [2];
            });
          }), _local_36);
          _local_38.onOperTap = _onOperTapImplementation_;
          _local_38.endVideoOrShare = _endVideoOrShareImplementation_;
          _local_38.setSkinNew = _setSkinNewImplementation_;
          _local_38.getSkinNew = _getSkinNewImplementation_;
          _local_38.setGmTab = _setGmTabImplementation_;
          _local_38.getGmTab = _getGmTabImplementation_;
          _local_38.setStopTime = _setStopTimeImplementation_;
          _local_38.getStopTime = _getStopTimeImplementation_;
          _local_38.setShowTip = _setShowTipImplementation_;
          _local_38.getShowTip = _getShowTipImplementation_;
          _local_38.setLvl = _setLvlImplementation_;
          _local_38.getLvl = _getLvlImplementation_;
          _local_38.getLvlInfo = _getLvlInfoImplementation_;
          _local_38.getLvlPrefab = _getLvlPrefabImplementation_;
          _local_38.clearData = _clearDataImplementation_;
          _local_38.loadJson = (_local_37 = _local_41(function () {
            var _local_;
            var _local_2;
            return _input_33._(this, function (_input_3) {
              switch (_input_3.label) {
                case 0:
                  _local_ = this;
                  return [4, _local_48.loadBundleJsons("config", this.jsonConfArrs)];
                case 1:
                  _local_2 = _input_3.sent();
                  this.jsonConfArrs.forEach(function (_input_, _input_2) {
                    _local_[_input_] = _local_2[_input_2];
                  });
                  return [2];
              }
            });
          }), _local_37);
          return _e_;
        }())());
        _local_42._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/prefab.ts
window.__heyiheRuntimeModules.registerModule038 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/prefab.ts", ["cc"], function () {
    var _local_;
    return {
      setters: [function (_input_) {
        _local_ = _input_.cclegacy;
      }],
      execute: function () {
        _local_._RF.push({}, "574d3kr2DdIh4xS2MvcwhDE", "prefab", void 0);
        _local_._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/router.ts
window.__heyiheRuntimeModules.registerModule040 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/router.ts", ["cc"], function () {
    var _local_;
    return {
      setters: [function (_input_) {
        _local_ = _input_.cclegacy;
      }],
      execute: function () {
        _local_._RF.push({}, "6f7c9oS3QBE2a5+c2I03YfK", "router", void 0);
        _local_._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/switch-button.ts
window.__heyiheRuntimeModules.registerModule043 = function (System, _input_8) {
  "use strict";

  System.register("chunks:///_virtual/switch-button.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./common.ts"], function (_input_7) {
    var _local_17;
    var _local_18;
    var _local_19;
    var _local_20;
    var _local_21;
    var _local_22;
    var _local_23;
    var _local_24;
    var _local_25;
    var _local_26;
    var _local_27;
    return {
      setters: [function (_input_6) {
        _local_17 = _input_6.applyDecoratedDescriptor;
        _local_18 = _input_6.inheritsLoose;
        _local_19 = _input_6.initializerDefineProperty;
        _local_20 = _input_6.assertThisInitialized;
      }, function (_input_5) {
        _local_21 = _input_5.cclegacy;
        _local_22 = _input_5._decorator;
        _local_23 = _input_5.Sprite;
        _local_24 = _input_5.Node;
        _local_25 = _input_5.SpriteFrame;
        _local_26 = _input_5.Component;
      }, function (_input_4) {
        _local_27 = _input_4.showNode;
      }],
      execute: function () {
        _local_21._RF.push({}, "4cd9crDoXdOKZjoFe7YxYvn", "switch-button", void 0);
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
        var _local_15 = _local_22.ccclass;
        var _local_16 = _local_22.property;
        _input_7("default", (_local_6 = _local_16(_local_23), _local_7 = _local_16(_local_24), _local_8 = _local_16(_local_24), _local_9 = _local_16(_local_25), _local_0 = _local_16(_local_25), _local_15((_local_10 = _local_17((_local_1 = function (_input_3) {
          function _updateStateImplementation_() {
            if (null != this.bg) {
              this.bg.spriteFrame = this.m_bOpen ? this.onBg : this.offBg;
            }
            _local_27(this.onSign, this.m_bOpen);
            _local_27(this.offSign, !this.m_bOpen);
          }
          function _setStateImplementation_(_input_2) {
            this.m_bOpen = _input_2;
            this.updateState();
          }
          function _getStateImplementation_(_input_) {
            return this.m_bOpen;
          }
          function _startImplementation_() {
            this.updateState();
          }
          function _t_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_3.call.apply(_input_3, [this].concat(_local_3)) || this;
            _local_19(_local_, "bg", _local_10, _local_20(_local_));
            _local_19(_local_, "offSign", _local_11, _local_20(_local_));
            _local_19(_local_, "onSign", _local_12, _local_20(_local_));
            _local_19(_local_, "offBg", _local_13, _local_20(_local_));
            _local_19(_local_, "onBg", _local_14, _local_20(_local_));
            _local_.m_bOpen = !0;
            return _local_;
          }
          _local_18(_t_, _input_3);
          var _local_5 = _t_.prototype;
          _local_5.start = _startImplementation_;
          _local_5.getState = _getStateImplementation_;
          _local_5.setState = _setStateImplementation_;
          _local_5.updateState = _updateStateImplementation_;
          return _t_;
        }(_local_26)).prototype, "bg", [_local_6], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_11 = _local_17(_local_1.prototype, "offSign", [_local_7], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_12 = _local_17(_local_1.prototype, _input_8("0x1"), [_local_8], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_13 = _local_17(_local_1.prototype, "offBg", [_local_9], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_14 = _local_17(_local_1.prototype, "onBg", [_local_0], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_1)) || _local_1));
        _local_21._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/time.ts
window.__heyiheRuntimeModules.registerModule046 = function (System, _input_18) {
  "use strict";

  System.register("chunks:///_virtual/time.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./typed-event.ts"], function (_input_17) {
    var _local_30;
    var _local_31;
    var _local_32;
    var _local_33;
    return {
      setters: [function (_input_16) {
        _local_30 = _input_16.createClass;
      }, function (_input_15) {
        _local_31 = _input_15.cclegacy;
        _local_32 = _input_15.macro;
      }, function (_input_14) {
        _local_33 = _input_14.TypedEvent;
      }],
      execute: function () {
        _input_17({
          addZero: _l_,
          formatTimeString: function (_input_12, _input_13) {
            if (_input_12 <= 0) return _input_13 ? "00:00:00" : "00:00";
            var _local_23 = _input_12 % 60;
            var _local_24 = (_input_12 = (_input_12 - _local_23) / 60) % 60;
            var _local_25 = (_input_12 - _local_24) / 60;
            var _local_26 = "";
            if (_local_25 > 0 || _input_13) {
              if (_local_25 < 10) {
                _local_25 = "0" + _local_25;
              }
              _local_26 += _local_25 + ":";
            }
            if (_local_24 < 10) {
              _local_24 = "0" + _local_24;
            }
            if (_local_23 < 10) {
              _local_23 = "0" + _local_23;
            }
            return (_local_26 += _local_24 + ":") + _local_23;
          },
          getFullDateString: function (_input_11) {
            var _local_22 = new Date(1e3 * _input_11);
            return _local_22.getFullYear() + "年" + _l_(_local_22.getMonth() + 1) + "月" + _l_(_local_22.getDate()) + "日";
          },
          getFullDisplayDate: _c_,
          getFullDisplayDateNum: function (_input_10) {
            var _local_21 = new Date(1e3 * _input_10);
            return Number(_local_21.getFullYear() + _l_(_local_21.getMonth() + 1) + _l_(_local_21.getDate()));
          },
          getFullDisplayDateTime: function (_input_1) {
            return _c_(_input_1) + " " + _u_(_input_1);
          },
          getFullDisplayTime: _u_,
          getLocalISOTime: function () {
            var _local_10 = new Date();
            var _local_11 = _local_10.getFullYear();
            var _local_12 = ("0" + (_local_10.getMonth() + 1)).slice(-2);
            var _local_13 = ("0" + _local_10.getDate()).slice(-2);
            var _local_14 = ("0" + _local_10.getHours()).slice(-2);
            var _local_15 = ("0" + _local_10.getMinutes()).slice(-2);
            var _local_16 = ("0" + _local_10.getSeconds()).slice(-2);
            var _local_17 = ("00" + _local_10.getMilliseconds()).slice(-3);
            var _local_18 = -_local_10.getTimezoneOffset();
            var _local_19 = ("0" + Math.floor(Math.abs(_local_18) / 60)).slice(-2);
            var _local_20 = ("0" + Math.abs(_local_18) % 60).slice(-2);
            return _local_11 + "-" + _local_12 + "-" + _local_13 + "T" + _local_14 + ":" + _local_15 + ":" + _local_16 + "." + _local_17 + (_local_18 >= 0 ? "+" : "-") + _local_19 + ":" + _local_20;
          },
          isSameDay: _a_,
          isToday: function (_input_0) {
            return _a_(_local_29.serverTime, _input_0);
          }
        });
        _local_31._RF.push({}, "56b5cN6aIRPb5ZB1yx+3tHz", "time", void 0);
        var _local_27 = function () {
          function _startGlobalTimerImplementation_(_input_9) {
            var _local_0 = this;
            _input_9.schedule(function (_input_8) {
              var _local_8 = _local_29.serverTime;
              var _local_9 = _local_8 > _local_0.dayChangeT && _local_0.dayChangeT > 0;
              if (_local_9) {
                _local_0.dayChangeT += 86400;
              }
              _local_28.emit({
                now: _local_8,
                dt: _input_8,
                dayChange: _local_9
              });
            }, 1, _local_32.REPEAT_FOREVER);
          }
          function _syncServerTimeImplementation_(_input_7) {
            this.serverStartT = 1e3 * _input_7;
            this.clientStartT = Date.now();
          }
          function _syncImplementation_(_input_6) {
            var _local_6;
            var _local_7;
            if (null == _input_6) {
              this.serverStartT = Date.now();
              this.clientStartT = Date.now();
              this.weekDay = -1;
              return void (this.dayChangeT = -1);
            }
            this.syncServerTime(_input_6.serverTime);
            this.weekDay = null != (_local_6 = _input_6[_input_18("0x6")]) ? _local_6 : -1;
            this.dayChangeT = null != (_local_7 = _input_6.dayChangeT) ? _local_7 : -1;
          }
          function _e_() {
            this.DaySeconds = 86400;
            this.weekDay = -1;
            this._cachedZoneOffset = null;
            this.clientStartT = void 0;
            this.serverStartT = void 0;
            this.dayChangeT = -1;
            this.initd = !1;
          }
          var _local_1 = _e_.prototype;
          _local_1.sync = _syncImplementation_;
          _local_1.syncServerTime = _syncServerTimeImplementation_;
          _local_1.startGlobalTimer = _startGlobalTimerImplementation_;
          _local_30(_e_, [{
            key: "serverTime",
            get: function () {
              return Math.floor((this.serverStartT + Date.now() - this.clientStartT) / 1e3);
            }
          }, {
            key: "timeZoneOffset",
            get: function () {
              if (null == this._cachedZoneOffset) {
                var _local_5 = Math.round(new Date().getTimezoneOffset() / 6);
                this._cachedZoneOffset = -_local_5 / 10;
              }
              return this._cachedZoneOffset;
            }
          }]);
          return _e_;
        }();
        function _a_(_input_4, _input_5) {
          var _local_3 = new Date(1e3 * _input_4);
          var _local_4 = new Date(1e3 * _input_5);
          return _local_3.getFullYear() == _local_4.getFullYear() && _local_3.getMonth() == _local_4.getMonth() && _local_3.getDate() == _local_4.getDate();
        }
        function _l_(_input_3) {
          return _input_3 < 10 ? "0" + _input_3 : _input_3 + "";
        }
        function _c_(_input_2) {
          var _local_2 = new Date(1e3 * _input_2);
          return _local_2.getFullYear() + "/" + _l_(_local_2.getMonth() + 1) + "/" + _l_(_local_2.getDate());
        }
        function _u_(_input_) {
          var _local_ = new Date(1e3 * _input_);
          return _l_(_local_.getHours()) + ":" + _l_(_local_.getMinutes()) + ":" + _l_(_local_.getSeconds());
        }
        var _local_28 = _input_17("timeEvent", new _local_33());
        var _local_29 = _input_17("time", new _local_27());
        _local_31._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/toast.ts
window.__heyiheRuntimeModules.registerModule047 = function (System, _input_15) {
  "use strict";

  System.register("chunks:///_virtual/toast.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./resources.ts", "./tool.ts", "./common.ts"], function (_input_14) {
    var _local_19;
    var _local_20;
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
      setters: [function (_input_13) {
        _local_19 = _input_13.asyncToGenerator;
        _local_20 = _input_13.applyDecoratedDescriptor;
        _local_21 = _input_13.inheritsLoose;
        _local_22 = _input_13.initializerDefineProperty;
        _local_23 = _input_13.assertThisInitialized;
      }, function (_input_12) {
        _local_24 = _input_12.cclegacy;
        _local_25 = _input_12._decorator;
        _local_26 = _input_12.Label;
        _local_27 = _input_12.UIOpacity;
        _local_28 = _input_12.director;
        _local_29 = _input_12.Canvas;
        _local_30 = _input_12.instantiate;
        _local_31 = _input_12.Component;
      }, function (_input_11) {
        _local_32 = _input_11.res;
      }, function (_input_10) {
        _local_33 = _input_10.Tool;
      }, function (_input_1) {
        _local_34 = _input_1.sleep;
      }],
      execute: function () {
        _input_14("showToast", function (_input_9, _input_0) {
          return _I_.apply(this, arguments);
        });
        _local_24._RF.push({}, "44018qeIjdFH74mopha/gbU", "toast", void 0);
        var _local_10;
        var _local_11;
        var _local_12;
        var _local_13;
        var _local_14;
        var _local_15;
        var _local_16 = _local_25.ccclass;
        var _local_17 = _local_25.property;
        function _I_() {
          return (_I_ = _local_19(function (_input_7, _input_8) {
            var _local_7;
            var _local_8;
            var _local_9;
            var _local_0;
            var _local_1;
            return _input_15._(this, function (_input_6) {
              switch (_input_6.label) {
                case 0:
                  if (!(null != _input_7 && "" != _input_7)) return [3, 2];
                  if (_local_8 = (_local_7 = _local_28.getScene().getComponentInChildren(_local_29)).node.getChildByName("toast")) {
                    _local_8.destroy();
                  }
                  return [4, _local_32.loadPrefab("prefab/toast/toast")];
                case 1:
                  _local_9 = _input_6.sent();
                  _local_0 = _local_30(_local_9);
                  _local_7.node.addChild(_local_0);
                  if (_local_1 = _local_0.getComponent(_local_18)) {
                    _local_1.setString(_input_7);
                    _local_1.playShow();
                  }
                  _input_6.label = 2;
                case 2:
                  return [2];
              }
            });
          })).apply(this, arguments);
        }
        var _local_18 = _input_14("toast", (_local_10 = _local_16("toast"), _local_11 = _local_17(_local_26), _local_12 = _local_17(_local_27), _local_10((_local_14 = _local_20((_local_13 = function (_input_5) {
          function _setStringImplementation_(_input_4) {
            this.curLabel.string = _input_4;
          }
          function _n_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_5.call.apply(_input_5, [this].concat(_local_3)) || this;
            _local_22(_local_, "curLabel", _local_14, _local_23(_local_));
            _local_22(_local_, "op", _local_15, _local_23(_local_));
            return _local_;
          }
          _local_21(_n_, _input_5);
          var _local_5;
          var _local_6 = _n_.prototype;
          _local_6.setString = _setStringImplementation_;
          _local_6.playShow = (_local_5 = _local_19(function (_input_3) {
            return _input_15._(this, function (_input_2) {
              switch (_input_2.label) {
                case 0:
                  if (void 0 === _input_3) {
                    _input_3 = 2500;
                  }
                  this.op.opacity = 0;
                  _local_33.opacityTo(this.op, .3, 255);
                  return [4, _local_34(.001 * _input_3, this)];
                case 1:
                  if (_input_2.sent(), !(this && this.isValid)) return [3, 3];
                  return [4, _local_33.opacityTo(this.op, .3, 0)];
                case 2:
                  _input_2.sent();
                  _local_33.destoryNode(this.node);
                  _input_2.label = 3;
                case 3:
                  return [2];
              }
            });
          }), function (_input_) {
            return _local_5.apply(this, arguments);
          });
          return _n_;
        }(_local_31)).prototype, "curLabel", [_local_11], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_15 = _local_20(_local_13.prototype, "op", [_local_12], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_13)) || _local_13));
        _local_24._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/typed-event.ts
window.__heyiheRuntimeModules.registerModule050 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/typed-event.ts", ["cc"], function (_input_0) {
    var _local_3;
    return {
      setters: [function (_input_9) {
        _local_3 = _input_9.cclegacy;
      }],
      execute: function () {
        _local_3._RF.push({}, "d9ff4mMpHZG8rLYhi37yJoQ", "typed-event", void 0);
        _input_0("TypedEvent", function () {
          function _clearImplementation_() {
            this.listeners = [];
            this.listenersOnce = [];
          }
          function _e_() {
            function _pipeImplementation_(_input_8) {
              return _local_2.on(function (_input_7) {
                return _input_8.emit(_input_7);
              });
            }
            function _emitImplementation_(_input_6) {
              _local_2.listeners.forEach(function (_input_5) {
                return _input_5(_input_6);
              });
              _local_2.listenersOnce.forEach(function (_input_4) {
                return _input_4(_input_6);
              });
              _local_2.listenersOnce = [];
            }
            function _offImplementation_(_input_3) {
              var _local_ = _local_2.listeners.indexOf(_input_3);
              if (_local_ > -1) {
                _local_2.listeners.splice(_local_, 1);
              }
              if ((_local_ = _local_2.listenersOnce.indexOf(_input_3)) > -1) {
                _local_2.listenersOnce.splice(_local_, 1);
              }
            }
            function _onceImplementation_(_input_2) {
              _local_2.listenersOnce.push(_input_2);
              return function () {
                return _local_2.off(_input_2);
              };
            }
            function _onImplementation_(_input_) {
              _local_2.listeners.push(_input_);
              return function () {
                return _local_2.off(_input_);
              };
            }
            var _local_2 = this;
            this.listeners = [];
            this.listenersOnce = [];
            this.on = _onImplementation_;
            this.once = _onceImplementation_;
            this.off = _offImplementation_;
            this.emit = _emitImplementation_;
            this.pipe = _pipeImplementation_;
          }
          _e_.prototype.clear = _clearImplementation_;
          return _e_;
        }());
        _local_3._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/user-data.ts
window.__heyiheRuntimeModules.registerModule051 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/user-data.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./common.ts", "./env.ts", "./events.ts", "./platform.ts", "./platform-const.ts", "./wechat-ad.ts", "./time.ts"], function (_input_36) {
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
    var _local_35;
    var _local_36;
    return {
      setters: [function (_input_35) {
        _local_25 = _input_35.extends;
        _local_26 = _input_35.createClass;
      }, function (_input_34) {
        _local_27 = _input_34.cclegacy;
      }, function (_input_33) {
        _local_28 = _input_33.mergeDeep;
      }, function (_input_32) {
        _local_29 = _input_32.env;
      }, function (_input_31) {
        _local_30 = _input_31.platformEvent;
        _local_31 = _input_31.userEvent;
      }, function (_input_30) {
        _local_32 = _input_30.platform;
      }, function (_input_29) {
        _local_33 = _input_29.PlatformCode;
      }, function (_input_28) {
        _local_34 = _input_28.VideoUnit;
        _local_35 = _input_28.VideoUnitType;
      }, function (_input_27) {
        _local_36 = _input_27.time;
      }],
      execute: function () {
        _local_27._RF.push({}, "3c16ct8qWpPS6LbsWFiABlf", "user-data", void 0);
        var _local_23 = {
          effectSound: !0,
          bgmSound: !0,
          vibrate: !0
        };
        var _local_24 = _input_36("UserData", function () {
          function _isBannerAdUserImplementation_() {
            return "banner" === this.getLocalDataByKey("ad_type");
          }
          function _onPlatformEventImplementation_(_input_26) {
            if (null != _input_26) {
              if (!_input_26.onShow) {
                _input_26.onHide;
              }
            }
          }
          function _getVideoCntImplementation_() {
            var _local_21 = this.getLocalData().video_cnt;
            if (null == _local_21) {
              _local_21 = 0;
            }
            return _local_21;
          }
          function _incVideoCntImplementation_() {
            var _local_20 = this.getVideoCnt();
            _local_20 += 1;
            this.setLocalData({
              video_cnt: _local_20
            }, 0);
            return _local_20;
          }
          function _delayFlushImplementation_(_input_23, _input_24, _input_25) {
            var _local_18 = this;
            if (void 0 === _input_25) {
              _input_25 = 0;
            }
            var _local_19 = this.flushTimeoutKeys[_input_24];
            if (_local_19) {
              if (0 === _input_25) {
                clearTimeout(_local_19);
                this.flushTimeoutKeys[_input_24] = null;
                _local_32.setStorage(_input_24, _input_23);
              }
            } else {
              if (0 !== _input_25) {
                this.flushTimeoutKeys[_input_24] = setTimeout(function () {
                  _local_18.flushTimeoutKeys[_input_24] = null;
                  _local_32.setStorage(_input_24, _input_23);
                }, 1e3 * _input_25);
              } else {
                _local_32.setStorage(_input_24, _input_23);
              }
            }
          }
          function _getLaunchParamImplementation_(_input_21, _input_22) {
            if (null == this.launchOption) return _input_22;
            var _local_17 = this.launchOption[_input_21];
            return null != _local_17 ? _local_17 : null != this.launchOption.query && null != this.launchOption.query[_input_21] ? _local_17 = this.launchOption.query[_input_21] : _input_22;
          }
          function _syncLaunchOptionImplementation_(_input_20) {
            if (console.log("<<<< syncLaunchOption:", _input_20), _local_32.string() != _local_33.Bytedance || _input_20.scene && ("021001" === _input_20.scene || "101001" === _input_20.scene || "021036" === _input_20.scene) && _local_32.trackEvent("follow_cbl", {
              success: !0
            }), this.launchOption.query = {}, this.launchOption = _local_25({}, this.launchOption, _input_20), null == this.getLocalDataByKey("register_date")) {
              var _local_14 = this.getLaunchParam("ad_type", "");
              if ("" !== _local_14) {
                this.setLocalData({
                  ad_type: _local_14
                });
                var _local_15 = this.getLaunchParam("addict_type", "");
                if ("" !== _local_15) {
                  this.setLocalData({
                    addict_type: _local_15
                  });
                }
                var _local_16 = this.getLaunchParam("clickid", "");
                if ("" !== _local_16) {
                  this.setLocalData({
                    clickid: _local_16
                  });
                }
              }
            }
          }
          function _setPropByKeyImplementation_(_input_18, _input_19) {
            if (this.basic.prop) {
              this.basic.prop[_input_18] = _input_19;
            }
          }
          function _getPropByKeyImplementation_(_input_17) {
            return this.basic.prop && this.basic.prop[_input_17] ? this.basic.prop[_input_17] : 0;
          }
          function _getPropImplementation_() {
            return this.basic.prop;
          }
          function _setPropImplementation_(_input_16) {
            this.basic.prop = _input_16;
          }
          function _setRegionImplementation_(_input_15) {
            this.basic.region = _input_15;
          }
          function _getRegionImplementation_() {
            var _local_13;
            return null == (_local_13 = this.basic) ? void 0 : _local_13.region;
          }
          function _getIsAuthImplementation_() {
            return this.basic.isAuth;
          }
          function _setIsAuthImplementation_(_input_14) {
            this.basic.isAuth = _input_14;
          }
          function _getHeadImgImplementation_() {
            return this.basic.headImg;
          }
          function _setHeadImgImplementation_(_input_13) {
            this.basic.headImg = _input_13;
          }
          function _getNameImplementation_() {
            return this.basic.name;
          }
          function _setNameImplementation_(_input_12) {
            this.basic.name = _input_12;
          }
          function _getOpenIdImplementation_() {
            return this.basic.openId;
          }
          function _setOpenIdImplementation_(_input_11) {
            this.basic.openId = _input_11;
          }
          function _getUidImplementation_() {
            return this.basic.uid;
          }
          function _getUserIdImplementation_() {
            return this.basic.userId;
          }
          function _setUserIdImplementation_(_input_10) {
            this.basic.userId = _input_10;
          }
          function _syncImplementation_(_input_1) {
            this.basic = _local_28(this.basic, _input_1);
            _local_31.emit({
              userData: this,
              kind: "local"
            });
          }
          function _getChannelImplementation_() {
            var _local_11 = this.getLaunchParam("channel", "");
            if (!_local_11) {
              var _local_12 = this.getLaunchParam("wxgamecid", "");
              if (_local_12) {
                _local_11 = _local_12;
              }
            }
            if (!_local_11) {
              _local_11 = "normal";
            }
            return _local_11;
          }
          function _clearCacheImplementation_() {
            for (var _local_1 in this.flushTimeoutKeys) if (Object.prototype.hasOwnProperty.call(this.flushTimeoutKeys, _local_1)) {
              var _local_10 = this.flushTimeoutKeys[_local_1];
              if (_local_10) {
                clearTimeout(_local_10);
              }
            }
            this.flushTimeoutKeys = {};
            this.localData = null;
            this.setting = _local_25({}, _local_23);
          }
          function _setLocalDataNullImplementation_() {
            this.localData = null;
            this.delayFlush({}, "localData", 0);
          }
          function _getLocalDataByKeyImplementation_(_input_0) {
            return null == this.localData ? null : this.localData[_input_0];
          }
          function _getLocalDataImplementation_() {
            if (null == this.localData) {
              this.localData = _local_32.getStorage("localData") || {};
            }
            return this.localData;
          }
          function _setLocalDataImplementation_(_input_8, _input_9) {
            if (void 0 === _input_9) {
              _input_9 = 10;
            }
            var _local_0 = this.getLocalData();
            this.localData = _local_25({}, _local_0, _input_8);
            this.delayFlush(this.localData, "localData", _input_9);
          }
          function _getSettingImplementation_() {
            return this.setting;
          }
          function _setSettingImplementation_(_input_6, _input_7) {
            if (void 0 === _input_7) {
              _input_7 = !0;
            }
            this.setting = _local_25({}, this.setting, _input_6);
            _local_31.emit({
              userData: this,
              kind: "setting"
            });
            if (_input_7) {
              this.delayFlush(this.setting, "setting");
              console.log("flush setting", this.setting);
            }
          }
          function _loadSettingImplementation_() {
            var _local_8 = this;
            var _local_9 = Object.keys(this.setting);
            this.setting = _local_32.getStorage("setting") || _local_23;
            _local_9.forEach(function (_input_5) {
              if (null == _local_8.setting[_input_5]) {
                _local_8.setting[_input_5] = _local_23[_input_5];
              }
            });
          }
          function _onLoginImplementation_(_input_4) {
            this.loadSetting();
            this.getLocalData();
            _local_36.sync(_input_4);
            this.sync(_input_4);
            this.loginAt = Date.now();
            var _local_4;
            var _local_5;
            var _local_6 = this.basic;
            if (_local_6.recordFlag = null != (_local_4 = _local_6.recordFlag) ? _local_4 : {}, _local_6.recordFlag.guide = null != (_local_5 = _local_6.recordFlag.guide) ? _local_5 : 0, null == this.getLocalDataByKey("register_date")) {
              var _local_7 = new Date();
              this.setLocalData({
                register_date: _local_7.getTime()
              }, 0);
              _local_32.uploadAdEvent("active_register", {});
              _local_32.trackUserSetOnce({
                register_date: _local_7,
                register_ver: _local_29.version,
                register_platform: _local_32.string(),
                register_channel: this.getLaunchParam("channel", ""),
                register_scene: this.getLaunchParam("scene", 0) + "",
                game: _local_29.game
              });
              _local_32.trackEvent("register", {
                ver: _local_29.version,
                channel: this.getLaunchParam("channel", ""),
                scene: this.getLaunchParam("scene", 0) + "",
                platform: _local_32.string()
              });
            }
            _local_32.trackUserSet({
              uid: _local_6.uid,
              userName: _local_6.name || "",
              device_model: _local_32.getSystemData().model,
              ver: _local_29.version,
              openID: _local_6.openId || "",
              platform: _local_32.string(),
              tailNum: _local_6.tailNum || 0
            });
            _local_32.preloadVideo(_local_34[_local_35.MEDIUM]);
            _local_30.on(this.onPlatformEvent.bind(this));
            console.log("onLogin...game:", _local_29.game);
          }
          function _e_() {
            this.basic = {
              uid: 0,
              userId: "123",
              openId: "test2",
              isNew: !1,
              envConf: {},
              subscribeCnt: {}
            };
            this.TotalLevel = 1;
            this.setting = {
              effectSound: !0,
              bgmSound: !0,
              vibrate: !0
            };
            this.localData = null;
            this.network = void 0;
            this.launchOption = {
              scene: 0,
              query: {}
            };
            this.flushTimeoutKeys = {};
            this.enterAt = Date.now();
            this.loginAt = null;
            this.clearCacheKey = "clearCache";
          }
          var _local_22 = _e_.prototype;
          _local_22.onLogin = _onLoginImplementation_;
          _local_22.loadSetting = _loadSettingImplementation_;
          _local_22.setSetting = _setSettingImplementation_;
          _local_22.getSetting = _getSettingImplementation_;
          _local_22.setLocalData = _setLocalDataImplementation_;
          _local_22.getLocalData = _getLocalDataImplementation_;
          _local_22.getLocalDataByKey = _getLocalDataByKeyImplementation_;
          _local_22.setLocalDataNull = _setLocalDataNullImplementation_;
          _local_22.clearCache = _clearCacheImplementation_;
          _local_22.getChannel = _getChannelImplementation_;
          _local_22.sync = _syncImplementation_;
          _local_22.setUserId = _setUserIdImplementation_;
          _local_22.getUserId = _getUserIdImplementation_;
          _local_22.getUid = _getUidImplementation_;
          _local_22.setOpenId = _setOpenIdImplementation_;
          _local_22.getOpenId = _getOpenIdImplementation_;
          _local_22.setName = _setNameImplementation_;
          _local_22.getName = _getNameImplementation_;
          _local_22.setHeadImg = _setHeadImgImplementation_;
          _local_22.getHeadImg = _getHeadImgImplementation_;
          _local_22.setIsAuth = _setIsAuthImplementation_;
          _local_22.getIsAuth = _getIsAuthImplementation_;
          _local_22.getRegion = _getRegionImplementation_;
          _local_22.setRegion = _setRegionImplementation_;
          _local_22.setProp = _setPropImplementation_;
          _local_22.getProp = _getPropImplementation_;
          _local_22.getPropByKey = _getPropByKeyImplementation_;
          _local_22.setPropByKey = _setPropByKeyImplementation_;
          _local_22.syncLaunchOption = _syncLaunchOptionImplementation_;
          _local_22.getLaunchParam = _getLaunchParamImplementation_;
          _local_22.delayFlush = _delayFlushImplementation_;
          _local_22.incVideoCnt = _incVideoCntImplementation_;
          _local_22.getVideoCnt = _getVideoCntImplementation_;
          _local_22.onPlatformEvent = _onPlatformEventImplementation_;
          _local_22.isBannerAdUser = _isBannerAdUserImplementation_;
          _local_26(_e_, [{
            key: "currentLevel",
            get: function () {
              var _local_3;
              return null != (_local_3 = this.basic.currentLevel) ? _local_3 : 1;
            },
            set: function (_input_3) {
              this.basic.currentLevel = _input_3;
            }
          }, {
            key: "energy",
            get: function () {
              var _local_2;
              return null != (_local_2 = this.basic.energy) ? _local_2 : 0;
            },
            set: function (_input_2) {
              this.basic.energy = _input_2;
            }
          }, {
            key: "energyUpdateAt",
            get: function () {
              var _local_;
              return null != (_local_ = this.basic.energyUpdateAt) ? _local_ : 0;
            },
            set: function (_input_) {
              this.basic.energyUpdateAt = _input_;
            }
          }]);
          return _e_;
        }());
        _input_36("userData", new _local_24());
        _local_27._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/utf8.ts
window.__heyiheRuntimeModules.registerModule052 = function (System, _input_0) {
  "use strict";

  System.register("chunks:///_virtual/utf8.ts", ["cc"], function () {
    var _local_10;
    return {
      setters: [function (_input_9) {
        _local_10 = _input_9.cclegacy;
      }],
      execute: function () {
        _local_10._RF.push({}, "c335eAZSR1Pi6lYW8Xbv2zw", "utf8", void 0);
        (function () {
          function _e_(_input_6, _input_7, _input_8) {
            if (void 0 === _input_7) {
              _input_7 = !1;
            }
            if (void 0 === _input_8) {
              _input_8 = !1;
            }
            for (var _local_ = [], _local_2 = [], _local_3 = 0; _local_3 < _input_6.length;) {
              var _local_4 = _local_3;
              var _local_5 = _input_6[_local_3];
              var _local_6 = 0;
              var _local_7 = 0;
              if (_local_5 < 128) {
                _local_6 = 1;
                _local_7 = _local_5;
              } else {
                if (_local_5 >= 194 && _local_5 <= 223) {
                  _local_6 = 2;
                  _local_7 = 31 & _local_5;
                } else {
                  if (_local_5 >= 224 && _local_5 <= 239) {
                    _local_6 = 3;
                    _local_7 = 15 & _local_5;
                  } else {
                    if (_local_5 >= 240 && _local_5 <= 244) {
                      _local_6 = 4;
                      _local_7 = 7 & _local_5;
                    }
                  }
                }
              }
              for (var _local_8 = 1; _local_8 < _local_6 && _local_4 + _local_8 < _input_6.length; ++_local_8) {
                var _local_9 = _input_6[_local_4 + _local_8];
                if (128 != (192 & _local_9) || 1 === _local_8 && (224 === _local_5 && _local_9 < 160 || 237 === _local_5 && _local_9 >= 160 || 240 === _local_5 && _local_9 < 144 || 244 === _local_5 && _local_9 >= 144)) break;
                _local_7 = _local_7 << 6 | 63 & _local_9;
              }
              if (_local_6 && _local_8 === _local_6) {
                _local_3 += _local_6;
                if (65279 !== _local_7 || _input_8 || 0 !== _local_4) {
                  if (_local_7 <= 65535) {
                    _local_2.push(_local_7);
                  } else {
                    _local_7 -= 65536;
                    _local_2.push(55296 + (_local_7 >> 10), 56320 + (1023 & _local_7));
                  }
                }
              } else {
                if (_input_7) throw TypeError("Invalid UTF-8 at byte " + _local_4);
                _local_2.push(65533);
                _local_3 += _local_6 ? _local_8 : 1;
              }
              if (_local_2.length >= 2048) {
                _local_.push(String.fromCharCode.apply(null, _local_2));
                _local_2.length = 0;
              }
            }
            if (_local_2.length) {
              _local_.push(String.fromCharCode.apply(null, _local_2));
            }
            return _local_.join("");
          }
          var _local_0 = function () {
            function _decodeImplementation_(_input_4, _input_5) {
              if (void 0 === _input_4 && (_input_4 = null), void 0 === _input_5 && (_input_5 = {
                stream: !1
              }), _input_5 && _input_5.stream) throw Error("Streaming UTF-8 decoding is not supported");
              return _e_(function (_input_3) {
                if (null == _input_3) return new Uint8Array(0);
                if (_input_0._(_input_3, ArrayBuffer)) return new Uint8Array(_input_3);
                if (ArrayBuffer.isView(_input_3)) return new Uint8Array(_input_3.buffer, _input_3.byteOffset, _input_3.byteLength);
                throw TypeError("TextDecoder input must be an ArrayBuffer or a view");
              }(_input_4), this.fatal, this.ignoreBOM);
            }
            function _t_(_input_, _input_2) {
              if (void 0 === _input_ && (_input_ = "utf-8"), void 0 === _input_2 && (_input_2 = {
                fatal: !1,
                ignoreBOM: !1
              }), !/^(utf-8|utf8)$/i.test(_input_)) throw RangeError("Only UTF-8 is supported");
              Object.assign(this, {
                encoding: "utf-8",
                fatal: !!_input_2.fatal,
                ignoreBOM: !!_input_2.ignoreBOM
              });
            }
            _t_.prototype.decode = _decodeImplementation_;
            return _t_;
          }();
          var _local_1 = "undefined" != typeof globalThis ? globalThis : window;
          Object.assign(_local_1, {
            __jigsawUtf8: {
              decode: _e_
            }
          });
          if ("function" != typeof _local_1.TextDecoder) {
            Object.assign(_local_1, {
              TextDecoder: _local_0
            });
          }
        })();
        _local_10._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/video-button.ts
window.__heyiheRuntimeModules.registerModule053 = function (System, _input_18) {
  "use strict";

  System.register("chunks:///_virtual/video-button.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./wechat-ad.ts", "./platform.ts", "./env.ts", "./common.ts", "./platform-const.ts", "./toast.ts", "./user-data.ts", "./player-info.ts"], function (_input_17) {
    var _local_28;
    var _local_29;
    var _local_30;
    var _local_31;
    var _local_32;
    var _local_33;
    var _local_34;
    var _local_35;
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
    var _local_52;
    return {
      setters: [function (_input_16) {
        _local_28 = _input_16.applyDecoratedDescriptor;
        _local_29 = _input_16.inheritsLoose;
        _local_30 = _input_16.initializerDefineProperty;
        _local_31 = _input_16.assertThisInitialized;
        _local_32 = _input_16.asyncToGenerator;
      }, function (_input_15) {
        _local_33 = _input_15.cclegacy;
        _local_34 = _input_15._decorator;
        _local_35 = _input_15.Button;
        _local_36 = _input_15.CCString;
        _local_37 = _input_15.Enum;
        _local_38 = _input_15.EventHandler;
        _local_39 = _input_15.Node;
        _local_40 = _input_15.Component;
      }, function (_input_14) {
        _local_41 = _input_14.VideoUnitType;
        _local_42 = _input_14.ButtonType;
        _local_43 = _input_14.VideoUnit;
      }, function (_input_13) {
        _local_44 = _input_13.platform;
      }, function (_input_12) {
        _local_45 = _input_12.env;
        _local_46 = _input_12.EnvMode;
      }, function (_input_11) {
        _local_47 = _input_11.tempDisableButton;
      }, function (_input_10) {
        _local_48 = _input_10.SDKConfig;
        _local_49 = _input_10.VideoFailCode;
      }, function (_input_1) {
        _local_50 = _input_1.showToast;
      }, function (_input_0) {
        _local_51 = _input_0.userData;
      }, function (_input_9) {
        _local_52 = _input_9.playerInfo;
      }],
      execute: function () {
        _local_33._RF.push({}, "e4829q2N/dOm7yCMugmtqda", "video-button", void 0);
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
        var _local_17;
        var _local_18;
        var _local_19;
        var _local_20;
        var _local_21;
        var _local_22;
        var _local_23 = _local_34.ccclass;
        var _local_24 = _local_34.property;
        var _local_25 = _local_34.requireComponent;
        var _local_26 = _local_34.disallowMultiple;
        var _local_27 = _local_34.menu;
        _input_17("default", (_local_9 = _local_25(_local_35), _local_0 = _local_27("button/VideoButton"), _local_1 = _local_24(_local_36), _local_10 = _local_24({
          type: _local_37(_local_41)
        }), _local_11 = _local_24([_local_38]), _local_12 = _local_24(_local_36), _local_13 = _local_24(_local_39), _local_14 = _local_24(_local_39), _local_23(_local_15 = _local_9(_local_15 = _local_26(_local_15 = _local_0((_local_17 = _local_28((_local_16 = function (_input_8) {
          function _setBeforeWatchCheckHandlerImplementation_(_input_7) {
            this.beforeWatchCheckHandler = _input_7;
          }
          function _setCurItemImplementation_(_input_6) {
            this.curItem = _input_6;
          }
          function _hideIconImplementation_() {
            if (this.videoIcon) {
              this.videoIcon.active = !1;
            }
            if (this.shareIcon) {
              this.shareIcon.active = !1;
            }
          }
          function _setButtonTypeImplementation_(_input_5) {
            this.buttonType = _input_5;
            if (this.videoIcon) {
              this.videoIcon.active = this.buttonType == _local_42.video;
            }
            if (this.shareIcon) {
              this.shareIcon.active = this.buttonType == _local_42.share;
            }
          }
          function _onLoadImplementation_() {
            this.node.on("click", this.onClick, this);
            _local_44.preloadVideo(_local_43[this.videoDuration]);
          }
          function _t_() {
            for (var _local_3, _local_4 = arguments.length, _local_5 = Array(_local_4), _local_6 = 0; _local_6 < _local_4; _local_6++) _local_5[_local_6] = arguments[_local_6];
            _local_3 = _input_8.call.apply(_input_8, [this].concat(_local_5)) || this;
            _local_30(_local_3, "videoSource", _local_17, _local_31(_local_3));
            _local_30(_local_3, "videoDuration", _local_18, _local_31(_local_3));
            _local_30(_local_3, "onWatchEndEvents", _local_19, _local_31(_local_3));
            _local_30(_local_3, "curItem", _local_20, _local_31(_local_3));
            _local_30(_local_3, "videoIcon", _local_21, _local_31(_local_3));
            _local_30(_local_3, "shareIcon", _local_22, _local_31(_local_3));
            _local_3.beforeWatchCheckHandler = null;
            _local_3.buttonType = _local_42.video;
            return _local_3;
          }
          _local_29(_t_, _input_8);
          var _local_7;
          var _local_8 = _t_.prototype;
          _local_8.onLoad = _onLoadImplementation_;
          _local_8.setButtonType = _setButtonTypeImplementation_;
          _local_8.hideIcon = _hideIconImplementation_;
          _local_8.setCurItem = _setCurItemImplementation_;
          _local_8.onClick = (_local_7 = _local_32(function (_input_4) {
            var _local_;
            var _local_2;
            return _input_18._(this, function (_input_3) {
              switch (_input_3.label) {
                case 0:
                  if (_local_ = this, !((!_input_4 || _input_4.interactable) && 0 != this.onWatchEndEvents.length && (null == this.beforeWatchCheckHandler || this.beforeWatchCheckHandler()))) return [3, 4];
                  if (!(_local_51.getPropByKey("zhubo") >= 1 || _local_45.mode === _local_46.TEST)) return [3, 1];
                  if (this.onWatchEndEvents.length > 0) {
                    _local_38.emitEvents(this.onWatchEndEvents, _input_4);
                  }
                  return [3, 4];
                case 1:
                  if (!(this.buttonType != _local_42.share)) return [3, 2];
                  _local_2 = _local_47(this.node, 1);
                  _local_44.doWatchAD({
                    videoSource: this.videoSource.toString(),
                    videoDuration: this.videoDuration,
                    sequenceInfo: null,
                    item: this.curItem,
                    videonum: _local_51.getVideoCnt(),
                    time: _local_52.curTime,
                    level: _local_51.currentLevel,
                    pro: _local_52.levelProgress
                  }).then(function () {
                    _local_2();
                    if (_local_.onWatchEndEvents.length > 0) {
                      _local_38.emitEvents(_local_.onWatchEndEvents, _input_4);
                    }
                  }).catch(function (_input_2) {
                    _local_2();
                    if (_input_2 == _local_49.NO_AD) {
                      _local_50("暂无视频可看");
                    }
                  });
                  return [3, 4];
                case 2:
                  return [4, _local_44.share(_local_48.shareData.title, _local_48.shareData.imageUrl, "type=game")];
                case 3:
                  if (_input_3.sent()) {
                    if (this.onWatchEndEvents.length > 0) {
                      _local_38.emitEvents(this.onWatchEndEvents, _input_4);
                    }
                  } else {
                    _local_50("分享失败!");
                  }
                  _input_3.label = 4;
                case 4:
                  return [2];
              }
            });
          }), function (_input_) {
            return _local_7.apply(this, arguments);
          });
          _local_8.setBeforeWatchCheckHandler = _setBeforeWatchCheckHandlerImplementation_;
          return _t_;
        }(_local_40)).prototype, "videoSource", [_local_1], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return "";
          }
        }), _local_18 = _local_28(_local_16.prototype, "videoDuration", [_local_10], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return _local_41.MEDIUM;
          }
        }), _local_19 = _local_28(_local_16.prototype, "onWatchEndEvents", [_local_11], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return [];
          }
        }), _local_20 = _local_28(_local_16.prototype, "curItem", [_local_12], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return "";
          }
        }), _local_21 = _local_28(_local_16.prototype, "videoIcon", [_local_13], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_22 = _local_28(_local_16.prototype, "shareIcon", [_local_14], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_15 = _local_16)) || _local_15) || _local_15) || _local_15) || _local_15));
        _local_33._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/web.ts
window.__heyiheRuntimeModules.registerModule054 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/web.ts", ["cc"], function (_input_2) {
    var _local_;
    return {
      setters: [function (_input_) {
        _local_ = _input_.cclegacy;
      }],
      execute: function () {
        _local_._RF.push({}, "e1cd8NqhY1B5biFrNBa3EP9", "web", void 0);
        _input_2("WebPlatform", function () {});
        _local_._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/wechat-ad.ts
window.__heyiheRuntimeModules.registerModule055 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/wechat-ad.ts", ["cc"], function (_input_3) {
    var _local_6;
    return {
      setters: [function (_input_2) {
        _local_6 = _input_2.cclegacy;
      }],
      execute: function () {
        _input_3({
          getBannerUnit: function () {
            return "adunit-31a7555886452bb4";
          },
          getInterstitialAdUnit: function () {
            return "adunit-b89bad03483fc0b3";
          },
          getTypeOfVideoAdUnit: function (_input_) {
            return _local_5[_input_] || "default";
          }
        });
        _local_6._RF.push({}, "44160g/6whIvIln/lPSUuUN", "wechat-ad", void 0);
        var _local_;
        var _local_2;
        var _local_3 = _input_3("VideoUnitType", ((_local_ = {})[_local_.SHORT = 15] = "SHORT", _local_[_local_.MEDIUM = 30] = "MEDIUM", _local_[_local_.LONG = 60] = "LONG", _local_));
        var _local_4 = _input_3("VideoUnit", {
          15: "adunit-2688ca25f90bd2f4",
          30: "adunit-2688ca25f90bd2f4",
          60: "adunit-2688ca25f90bd2f4"
        });
        var _local_5 = {};
        _local_5[_local_4[_local_3.SHORT]] = "15s";
        _local_5[_local_4[_local_3.MEDIUM]] = "30s";
        _local_5[_local_4[_local_3.LONG]] = "60s";
        _input_3("ButtonType", ((_local_2 = {})[_local_2.video = 1] = "video", _local_2[_local_2.share = 2] = "share", _local_2));
        _local_6._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/wechat.ts
window.__heyiheRuntimeModules.registerModule056 = function (System, _input_120, _input_121) {
  "use strict";

  System.register("chunks:///_virtual/wechat.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./common.ts", "./const.ts", "./env.ts", "./events.ts", "./user-data.ts", "./platform-const.ts", "./wechat-ad.ts", "./toast.ts", "./http.ts", "./time.ts"], function (_input_119) {
    var _local_71;
    var _local_72;
    var _local_73;
    var _local_74;
    var _local_75;
    var _local_76;
    var _local_77;
    var _local_78;
    var _local_79;
    var _local_80;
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
    var _local_98;
    var _local_99;
    return {
      setters: [function (_input_118) {
        _local_71 = _input_118.extends;
        _local_72 = _input_118.asyncToGenerator;
      }, function (_input_117) {
        _local_73 = _input_117.cclegacy;
        _local_74 = _input_117.view;
        _local_75 = _input_117.Rect;
        _local_76 = _input_117.Size;
      }, function (_input_116) {
        _local_77 = _input_116.compareVersion;
      }, function (_input_115) {
        _local_78 = _input_115.AdEvent;
      }, function (_input_114) {
        _local_79 = _input_114.env;
        _local_80 = _input_114.EnvMode;
      }, function (_input_113) {
        _local_81 = _input_113.platformEvent;
        _local_82 = _input_113.cheatEvent;
        _local_83 = _input_113.adEvent;
      }, function (_input_112) {
        _local_84 = _input_112.userData;
      }, function (_input_111) {
        _local_85 = _input_111.PlatformCode;
        _local_86 = _input_111.TgaConfig;
        _local_87 = _input_111.LogTag;
        _local_88 = _input_111.DefaultSystemInfo;
        _local_89 = _input_111.VibrateType;
        _local_90 = _input_111.SDKConfig;
        _local_91 = _input_111.DefaultSDKSwitch;
        _local_92 = _input_111.STDSeqType;
        _local_93 = _input_111.VideoFailCode;
      }, function (_input_110) {
        _local_94 = _input_110.getBannerUnit;
        _local_95 = _input_110.getInterstitialAdUnit;
        _local_96 = _input_110.VideoUnit;
      }, function (_input_109) {
        _local_97 = _input_109.showToast;
      }, function (_input_108) {
        _local_98 = _input_108.post;
      }, function (_input_107) {
        _local_99 = _input_107.isSameDay;
      }],
      execute: function () {
        _local_73._RF.push({}, "4db94dyby9Cy67ffRCPHnjX", "wechat", void 0);
        _input_119("WeChatPlatform", function () {
          function _clearCacheImplementation_() {
            return new Promise(_local_72(function (_input_105, _input_106) {
              return _input_120._(this, function (_input_104) {
                _input_105(null);
                return [2];
              });
            }));
          }
          function _tdLoginImplementation_(_input_103) {
            if (this.tgaInited) {
              TDAnalytics.login(_input_103);
            }
          }
          function _getFriendProfileImplementation_(_input_102) {
            var _local_57 = this;
            wx.getSetting({
              success: function (_input_101) {
                if (_input_101.authSetting["scope.WxFriendInteraction"]) {
                  _input_102();
                } else {
                  if (0 == _input_101.authSetting["scope.WxFriendInteraction"]) {
                    _local_57.showRefuseTip(_input_102, function () {}, "申请使用您的微信好友信息，展示好友排名。", "scope.WxFriendInteraction");
                  } else {
                    wx.authorize({
                      scope: "scope.WxFriendInteraction",
                      success: function () {
                        _input_102();
                      },
                      fail: function (_input_100) {
                        _input_102();
                      }
                    });
                  }
                }
              }
            });
          }
          function _getUserProfileImplementation_(_input_98, _input_99) {
            console.log("需要在上层直接特殊处理");
          }
          function _GetOpenDataContextImplementation_() {
            return null != wx.getOpenDataContext ? wx.getOpenDataContext() : null;
          }
          function _SetUserCloudStorageImplementation_(_input_95, _input_96, _input_97) {
            wx.setUserCloudStorage({
              KVDataList: [{
                key: "level",
                value: _input_95.toString() + "#" + _input_97.toString() + "#" + _input_96.toString()
              }],
              success: function (_input_94) {},
              fail: function (_input_93) {
                console.log("setUserCloudStorage....fail.....");
              }
            });
          }
          function _PostMessageImplementation_(_input_90, _input_91, _input_92) {
            var _local_56 = this.GetOpenDataContext();
            if (null != _local_56) {
              _local_56.postMessage({
                Even: _input_90,
                Value1: _input_91,
                Value2: _input_92
              });
            }
          }
          function _addShortcutImplementation_() {}
          function _uploadAdEvent_AddictImplementation_(_input_89) {}
          function _uploadAdEventImplementation_(_input_87, _input_88) {}
          function _shareVideoRecordImplementation_(_input_84, _input_85, _input_86) {}
          function _hasVideoRecordImplementation_() {
            return !1;
          }
          function _stopVideoRecordImplementation_() {}
          function _resumeVideoRecordImplementation_() {}
          function _pauseVideoRecordImplementation_() {}
          function _startVideoRecordImplementation_() {}
          function _hideBannerImplementation_() {
            if (this.m_bBannerShowed && null != this.m_banner) {
              this.m_banner.hide();
              this.m_bBannerShowed = !1;
            }
          }
          function _showBannerImplementation_() {
            var _local_49 = this.getSystemData().windowWidth;
            var _local_50 = this.getSystemData().windowHeight;
            var _local_51 = this.getBannerSize();
            var _local_52 = _local_50 - _local_51.height;
            var _local_53 = (_local_49 - _local_51.width) / 2;
            var _local_54 = wx.createBannerAd({
              adUnitId: _local_94(),
              adIntervals: 30,
              style: {
                left: _local_53,
                top: _local_52,
                width: _local_51.width
              }
            });
            var _local_55 = this;
            _local_54.show().then(function () {
              _local_55.m_bBannerShowed = !0;
              _local_55.trackEvent("banner", {
                step: "display",
                success: !0
              });
            });
            _local_55.m_banner = _local_54;
            _local_54.onError(function (_input_83) {
              _local_55.trackEvent("banner", {
                step: "display",
                success: !1
              });
            });
          }
          function _getBannerSizeImplementation_() {
            var _local_44 = new _local_76(0, 0);
            var _local_45 = this.getSystemData().windowWidth;
            var _local_46 = this.getSystemData().windowHeight;
            if (_local_45 < 300) return _local_44;
            var _local_47 = _local_45;
            var _local_48 = .35 * _local_47;
            if ((_local_46 - _local_48) / _local_46 < _local_74.getDesignResolutionSize().height / _local_74.getVisibleSize().height) {
              _local_47 = 300 / 105 * (_local_48 = _local_46 - _local_74.getDesignResolutionSize().height / _local_74.getVisibleSize().height * _local_46);
            }
            if (!(_local_47 < 300)) {
              if (_local_47 >= 600) {
                _local_48 = .35 * (_local_47 = 600);
              }
              _local_44.width = Math.ceil(_local_47);
              _local_44.height = Math.ceil(_local_48);
            }
            return _local_44;
          }
          function _canShowBannerImplementation_() {
            return null != this.m_bInitBanner ? this.m_bInitBanner : _local_84.isBannerAdUser() ? this.getBannerSize().height <= 0 ? (this.m_bInitBanner = !1, !1) : (this.m_bInitBanner = !0, !0) : (this.m_bInitBanner = !1, !1);
          }
          function _preloadInterstitialADImplementation_(_input_82) {
            if (_input_82 = _local_95(), _local_84.isBannerAdUser()) {
              var _local_43 = this;
              if (_local_43.canUse("2.6.0")) try {
                _local_43.interstitialAd = wx.createInterstitialAd({
                  adUnitId: _input_82
                });
                _local_43.interAdReady = !1;
                _local_43.interstitialAd.onLoad(function () {
                  _local_43.trackEvent("interstitial", {
                    step: "pull",
                    unit: _input_82,
                    bool: !0
                  });
                  _local_43.interAdReady = !0;
                });
                _local_43.interstitialAd.onError(function (_input_81) {
                  _local_43.trackEvent("interstitial", {
                    step: "pull",
                    unit: _input_82,
                    bool: !1,
                    message: _input_81.errMsg || ""
                  });
                  _local_43.interAdReady = !1;
                  _local_43.interstitialAd.destroy();
                  _local_43.interstitialAd = null;
                });
                _local_43.interstitialAd.load();
                _local_43.interstitialAd.onClose(function (_input_80) {
                  _local_43.interstitialAd = null;
                });
              } catch (_local_42) {
                console.error(_local_87, _local_42);
                _local_43.interAdReady = !1;
                _local_43.interstitialAd.destroy();
                _local_43.interstitialAd = null;
              }
            }
          }
          function _getMenuBoundingImplementation_() {
            if (null == this.menuBounding) {
              if (this.canUse("2.1.0")) {
                var _local_37 = wx.getMenuButtonBoundingClientRect();
                var _local_38 = this.getSystemData();
                var _local_39 = _local_74.getFrameSize();
                var _local_40 = _local_39.width / _local_38.screenWidth;
                var _local_41 = _local_39.height / _local_38.screenHeight;
                this.menuBounding = new _local_75(_local_37.left * _local_40, _local_37.top * _local_41, _local_37.width * _local_40, _local_37.height * _local_41);
              } else this.menuBounding = new _local_75(650, 0, 100, 50);
            }
            return this.menuBounding;
          }
          function _hideLoadingImplementation_() {
            if (this.canUse("1.1.0") && this.isLoading) {
              wx.hideLoading();
              this.isLoading = !1;
            }
          }
          function _showLoadingImplementation_(_input_79) {
            if (this.canUse("1.1.0")) {
              this.isLoading = !0;
              wx.showLoading({
                title: _input_79 || "加载中",
                mask: !0
              });
            }
          }
          function _refreshGameImplementation_() {
            wx.exitMiniProgram();
          }
          function _showModalImplementation_(_input_78) {
            return new Promise(function (_input_77) {
              wx.showModal(_local_71({}, _input_78, {
                success: function (_input_76) {
                  if (_input_76.confirm) {
                    _input_77(!0);
                  } else {
                    if (_input_76.cancel) {
                      _input_77(!1);
                    }
                  }
                },
                fail: function (_input_75) {
                  _input_77(!1);
                }
              }));
            });
          }
          function _preloadVideoImplementation_(_input_74) {
            if (!this.canUse("2.0.4")) return !1;
            var _local_32 = this.videoCheckedMap[_input_74];
            if (_local_32) return _local_32;
            var _local_33 = this.videoCheckedLastT[_input_74];
            var _local_34 = Date.now();
            if (!_local_32 && (null == _local_33 || _local_34 - _local_33 >= _local_90.videoCoolTime)) {
              var _local_35 = this.videoMap[_input_74];
              if (null == _local_35) {
                var _local_36 = this;
                _local_35 = wx.createRewardedVideoAd({
                  adUnitId: _input_74,
                  multiton: !0
                });
                this.videoMap[_input_74] = _local_35;
                _local_35.onLoad(function () {
                  console.log("<<<< preload video success");
                  _local_36.videoCheckedMap[_input_74] = !0;
                  _local_36.videoCheckedLastT[_input_74] = Date.now();
                });
                _local_35.onError(function (_input_73) {
                  console.log("<<<< preload video err: ", _input_73);
                  _local_36.videoMap[_input_74] = null;
                  _local_36.videoCheckedMap[_input_74] = !1;
                  _local_36.videoCheckedLastT[_input_74] = Date.now();
                  _local_35.destroy();
                });
              }
              if (null != _local_35) {
                _local_35.load();
              }
            }
            return !1;
          }
          function _vibrateImplementation_(_input_72) {
            if (_local_84.getSetting().vibrate) {
              if (_input_72 == _local_89.SHORT) {
                wx.vibrateShort({
                  type: "medium"
                });
              } else {
                if (_input_72 == _local_89.LONG) {
                  wx.vibrateLong({
                    success: function (_input_71) {},
                    fail: function (_input_70) {}
                  });
                }
              }
            }
          }
          function _getSwitchesImplementation_() {
            return this.sdkSwitch;
          }
          function _getSystemDataImplementation_() {
            if (null == this.systemInfoCache) try {
              this.systemInfoCache = wx.getSystemInfoSync();
            } catch (_local_31) {
              return _local_88;
            }
            return this.systemInfoCache;
          }
          function _canUseImplementation_(_input_69) {
            return _local_77(this.getSystemData().SDKVersion, _input_69) >= 0;
          }
          function _getSeqImplementation_() {
            throw Error("Method not implemented.");
          }
          function _trackEventImplementation_(_input_67, _input_68) {
            if (this.tgaInited) {
              var _local_30 = _local_71({
                runTime: _local_84.enterAt ? (Date.now() - _local_84.enterAt) / 1e3 : 0
              }, _input_68);
              TDAnalytics.track({
                eventName: _input_67,
                properties: _local_30
              });
            }
          }
          function _trackUserSetOnceImplementation_(_input_66) {
            if (null != _input_66 && this.tgaInited) {
              TDAnalytics.userSetOnce({
                properties: _input_66
              });
            }
          }
          function _trackUserSetImplementation_(_input_65) {
            if (this.tgaInited) {
              TDAnalytics.userSet({
                properties: _input_65
              });
            }
          }
          function _trackLoginImplementation_() {
            throw Error("Method not implemented.");
          }
          function _removeStorageImplementation_(_input_64) {
            try {
              wx.removeStorageSync(_input_64);
            } catch (_local_28) {
              var _local_29 = "";
              if (null != _local_28 && null != _local_28.message) {
                _local_29 = _local_28.message;
              }
              this.trackEvent("error", {
                type: "removeStorage",
                message: _local_29
              });
            }
          }
          function _clearStorageImplementation_() {
            try {
              wx.clearStorageSync();
            } catch (_local_26) {
              var _local_27 = "";
              if (null != _local_26 && null != _local_26.message) {
                _local_27 = _local_26.message;
              }
              this.trackEvent("error", {
                type: "cleanStorage",
                message: _local_27
              });
            }
          }
          function _setStorageImplementation_(_input_62, _input_63) {
            try {
              wx.setStorageSync(_input_62, JSON.stringify(_input_63));
              if (!_input_63) {
                this.trackEvent("error", {
                  type: "setStorage",
                  message: "value error:" + _input_63,
                  item: _input_62
                });
              }
            } catch (_local_24) {
              var _local_25 = "";
              if (null != _local_24 && null != _local_24.message) {
                _local_25 = _local_24.message;
              }
              this.trackEvent("error", {
                type: "setStorage",
                message: _local_25
              });
            }
          }
          function _getStorageImplementation_(_input_61) {
            try {
              var _local_22 = wx.getStorageSync(_input_61);
              return null == _local_22 || "" == _local_22 ? null : JSON.parse(_local_22);
            } catch (_local_21) {
              var _local_23 = "";
              if (null != _local_21 && null != _local_21.message) {
                _local_23 = _local_21.message;
              }
              this.trackEvent("error", {
                type: "getStorage",
                message: _local_23
              });
            }
          }
          function _reenterImplementation_() {}
          function _initCommonSettingImplementation_() {
            var _local_20 = this;
            _local_84.syncLaunchOption(wx.getLaunchOptionsSync());
            wx.getNetworkType().then(function (_input_60) {
              _local_84.network = _input_60;
            });
            _local_82.on(function (_input_59) {
              if ("noAd" == _input_59) {
                _local_20.noAd = !_local_20.noAd;
                _local_97("分享视频直接成功" + _local_20.noAd);
              } else {
                if ("switchVideo" == _input_59) {
                  _local_20.noVideo = !_local_20.noVideo;
                  _local_97("强制没有视频" + _local_20.noVideo);
                } else {
                  if ("clearStorage" == _input_59) {
                    _local_20.clearStorage();
                  }
                }
              }
            });
          }
          function _initWechatListenerImplementation_() {
            var _local_17 = this;
            wx.onShow(function (_input_58) {
              var _local_16 = Date.now();
              console.log(_local_87, "on show", _local_16);
              _local_81.emit({
                onShow: !0,
                isSharing: _local_17.isSharing
              });
              _local_84.syncLaunchOption(_input_58);
              if (!_local_17.isSharing) {
                _local_17.reenter();
              }
              if (_local_17._share_callback) {
                _local_17._share_callback();
              }
            });
            wx.onHide(function () {
              _local_17.onHideT = Date.now();
              console.log(_local_87, "on hide", _local_17.onHideT);
              _local_81.emit({
                onHide: !0
              });
            });
            wx.onError(function (_input_57) {
              if (_local_79.mode !== _local_80.PROD) {
                wx.showModal({
                  title: _input_57.message || "异常报错",
                  content: _input_57.stack || _input_57 + "",
                  showCancel: !1,
                  confirmText: "好的"
                });
              }
            });
            var _local_18 = this;
            wx.onShareAppMessage(function () {
              var _local_15 = _local_90.shareData;
              _local_18.trackEvent("share", {
                type: "default",
                picture: "default_share",
                result: "win"
              });
              return _local_15;
            });
            wx.showShareMenu({
              withShareTicket: !0
            });
            if (this.canUse("2.0.2")) {
              wx.onMemoryWarning(function () {
                wx.triggerGC();
              });
            }
            var _local_19 = wx.getUpdateManager();
            _local_19.onCheckForUpdate(function (_input_56) {
              console.log(_local_87, "update checked, hasUpdate=" + _input_56.hasUpdate);
            });
            _local_19.onUpdateFailed(function () {
              console.log(_local_87, "update Failed");
            });
            _local_19.onUpdateReady(function () {
              wx.showModal({
                title: "更新提示",
                content: "新版本已经准备好，是否重启应用？",
                success: function (_input_55) {
                  if (_input_55.confirm) {
                    _local_19.applyUpdate();
                  }
                }
              });
            });
          }
          function _isSwitchedInitdImplementation_() {
            return this.switchesInitd;
          }
          function _initTgaImplementation_() {
            var _local_13 = _local_84.getLocalDataByKey("register_date") || 0;
            var _local_14 = _local_99(_local_13 / 1e3, new Date().getTime() / 1e3) ? "new" : "old";
            TDAnalytics.init(_local_86);
            TDAnalytics.setSuperProperties({
              ver: _local_79.version,
              platform: this.string(),
              game: _local_79.game,
              appName: "wechat",
              status: _local_14
            });
            this.tgaInited = !0;
          }
          function _initSDKImplementation_() {
            this.initWechatListener();
            this.initCommonSetting();
            this.initTga();
          }
          function _stringImplementation_() {
            return _local_85.Wechat;
          }
          function _e_() {
            this.systemInfoCache = void 0;
            this.isSharing = !1;
            this.sdkSwitch = _local_91;
            this.videoCheckedMap = {};
            this.videoCheckedLastT = {};
            this.videoMap = {};
            this.menuBounding = void 0;
            this.isLoading = !1;
            this.isLoggedIn = !1;
            this.onHideT = 0;
            this.cacheCanvas = void 0;
            this.noAd = !1;
            this.noVideo = !1;
            this.switchesInitd = !1;
            this.tgaInited = !1;
            this._share_time = void 0;
            this._share_callback = null;
            this.interstitialAd = null;
            this.interAdReady = !1;
            this.m_bInitBanner = null;
            this.m_bBannerShowed = !1;
            this.m_banner = null;
          }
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
          var _local_68;
          var _local_69;
          var _local_70 = _e_.prototype;
          _local_70.string = _stringImplementation_;
          _local_70.initSDK = _initSDKImplementation_;
          _local_70.initTga = _initTgaImplementation_;
          _local_70.isSwitchedInitd = _isSwitchedInitdImplementation_;
          _local_70.initWechatListener = _initWechatListenerImplementation_;
          _local_70.initCommonSetting = _initCommonSettingImplementation_;
          _local_70.wechatLogin = (_local_58 = _local_72(function () {
            return _input_120._(this, function (_input_54) {
              return [2, new Promise(function (_input_52, _input_53) {
                wx.login({
                  success: function (_input_51) {
                    if (_input_51 && _input_51.code) {
                      console.log("微信登陆成功：", _input_51.code);
                      _input_52(_input_51.code);
                    } else {
                      console.warn("微信登陆失败：empty code");
                      _input_53({
                        errMsg: "empty code",
                        errno: -1
                      });
                    }
                  },
                  fail: function (_input_50) {
                    var _local_12 = "";
                    if (null != _input_50 && null != _input_50.errMsg) {
                      _local_12 = _input_50.errMsg;
                    }
                    console.warn("微信登陆失败：", _local_12);
                    _input_53(_input_50);
                  }
                });
              })];
            });
          }), _local_58);
          _local_70.login = (_local_59 = _local_72(function () {
            var _local_1;
            var _local_10;
            var _local_11;
            return _input_120._(this, function (_input_49) {
              switch (_input_49.label) {
                case 0:
                  return [4, this.wechatLogin()];
                case 1:
                  _local_10 = _input_49.sent();
                  return [4, _local_98("/game/entry/platform-login", {
                    parameters: {
                      scene: null != (_local_1 = _local_84.launchOption.scene) ? _local_1 : 0,
                      code: _local_10,
                      channel: _local_84.getChannel()
                    },
                    silence: !0,
                    maxAutoRetryCnt: 3
                  })];
                case 2:
                  return [2, (null != (_local_11 = _input_49.sent()) && null != _local_11.data && null != _local_11.data.uid && this.tgaInited && TDAnalytics.login(_local_11.data.uid.toString()), this.isLoggedIn = !0, null != _local_11 && null != _local_11.data ? _local_11.data : null)];
              }
            });
          }), _local_59);
          _local_70.reenter = _reenterImplementation_;
          _local_70.getStorage = _getStorageImplementation_;
          _local_70.setStorage = _setStorageImplementation_;
          _local_70.clearStorage = _clearStorageImplementation_;
          _local_70.removeStorage = _removeStorageImplementation_;
          _local_70.trackLogin = _trackLoginImplementation_;
          _local_70.trackUserSet = _trackUserSetImplementation_;
          _local_70.trackUserSetOnce = _trackUserSetOnceImplementation_;
          _local_70.trackEvent = _trackEventImplementation_;
          _local_70.getSeq = _getSeqImplementation_;
          _local_70.consumeSeq = (_local_60 = _local_72(function (_input_48) {
            return _input_120._(this, function (_input_47) {
              switch (_input_47.label) {
                case 0:
                  if (console.log(_local_87, "consume sequence", _input_48), _input_48.sequenceInfo.type != _local_92.VIDEO) return [3, 2];
                  return [4, this.doWatchAD(_input_48)];
                case 1:
                  _input_47.sent();
                  return [3, 4];
                case 2:
                  return [4, this.doShare(_input_48)];
                case 3:
                  _input_47.sent();
                  _input_47.label = 4;
                case 4:
                  return [2];
              }
            });
          }), function (_input_46) {
            return _local_60.apply(this, arguments);
          });
          _local_70.doWatchAD = (_local_61 = _local_72(function (_input_45) {
            var _local_7;
            var _local_8;
            var _local_9;
            var _local_0;
            return _input_120._(this, function (_input_44) {
              return this.noAd ? [2] : this.noVideo ? [2, Promise.reject(_local_93.NO_AD)] : (_local_83.emit(_local_78.VIDEO), _local_8 = _local_96[null != (_local_7 = _input_45.videoDuration) ? _local_7 : 30], this.preloadVideo(_local_8) && null != (_local_9 = this.videoMap[_local_8])) ? (this.showLoading(), _local_0 = this, [2, new Promise(function (_input_42, _input_43) {
                _local_9.onClose(function _local_6(_input_41) {
                  if (null != _local_9) {
                    _local_9.offClose(_local_6);
                  }
                  if (null != _input_41 && _input_41.isEnded) {
                    _local_83.emit(_local_78.VIDEO_END);
                    _local_0.trackEvent("video", {
                      step: "complete",
                      unit: _local_8,
                      prop: _input_45.item,
                      level_progress: _input_45.pro,
                      time: _input_45.time,
                      level: _input_45.level
                    });
                    _local_84.incVideoCnt();
                    _local_83.emit(_local_78.VIDEO_SUC);
                    _input_42();
                  } else {
                    _local_83.emit(_local_78.VIDEO_END);
                    _input_43(_local_93.CANCELED);
                  }
                });
                _local_9.show().then(function () {
                  _local_0.trackEvent("video", {
                    step: "display",
                    success: !0,
                    unit: _local_8,
                    prop: _input_45.item,
                    level_progress: _input_45.pro,
                    time: _input_45.time,
                    level: _input_45.level
                  });
                }).catch(function (_input_40) {
                  console.log("<<<< video err: ", _input_40);
                  _local_0.trackEvent("video", {
                    step: "display",
                    success: !1,
                    unit: _local_8,
                    prop: _input_45.item,
                    level_progress: _input_45.pro,
                    time: _input_45.time,
                    level: _input_45.level
                  });
                  _local_83.emit(_local_78.VIDEO_END);
                  _local_9.destroy();
                  _local_0.videoMap[_local_8] = null;
                  setTimeout(function () {
                    _local_0.preloadVideo(_local_8);
                  }, _local_90.videoCoolTime);
                  _input_43(_local_93.NO_AD);
                }).then(function () {
                  _local_0.hideLoading();
                });
              })]) : [2, (_local_83.emit(_local_78.VIDEO_END), Promise.reject(_local_93.NO_AD))];
            });
          }), function (_input_39) {
            return _local_61.apply(this, arguments);
          });
          _local_70.doShare = (_local_62 = _local_72(function (_input_38) {
            return _input_120._(this, function (_input_37) {
              throw Error("Method not implemented.");
            });
          }), function (_input_36) {
            return _local_62.apply(this, arguments);
          });
          _local_70._askReShare = (_local_63 = _local_72(function () {
            return _input_120._(this, function (_input_35) {
              return [2, new Promise(function (_input_34) {
                wx.showModal({
                  title: "提示",
                  content: "分享失败",
                  showCancel: !0,
                  cancelText: "取消",
                  confirmText: "去分享",
                  confirmColor: "#576B95",
                  success: function (_input_33) {
                    if (_input_33.confirm) {
                      _input_34(!0);
                    } else {
                      if (_input_33.cancel) {
                        _input_34(!1);
                      }
                    }
                  },
                  fail: function () {
                    _input_34(!1);
                  }
                });
              })];
            });
          }), _local_63);
          _local_70.canUse = _canUseImplementation_;
          _local_70.getSystemData = _getSystemDataImplementation_;
          _local_70.getSwitches = _getSwitchesImplementation_;
          _local_70.vibrate = _vibrateImplementation_;
          _local_70.preloadVideo = _preloadVideoImplementation_;
          _local_70.showModal = _showModalImplementation_;
          _local_70.refreshGame = _refreshGameImplementation_;
          _local_70.showLoading = _showLoadingImplementation_;
          _local_70.hideLoading = _hideLoadingImplementation_;
          _local_70.getMenuBounding = _getMenuBoundingImplementation_;
          _local_70.createShareImage = (_local_64 = _local_72(function (_input_32) {
            var _local_3;
            var _local_4;
            var _local_5;
            return _input_120._(this, function (_input_31) {
              if (null == this.cacheCanvas) {
                this.cacheCanvas = wx.createCanvas();
              }
              (_local_3 = this.cacheCanvas).width = 700;
              _local_3.height = 800;
              (_local_4 = _local_3.getContext("2d")).clearRect(0, 0, 700, 800);
              return [2, ((_local_5 = wx.createImage()).src = _input_32, new Promise(function (_input_30) {
                function _onerrorImplementation_(_input_29) {
                  console.error(_input_29);
                  _local_97("网络错误~", 1500);
                  _input_30(null);
                }
                function _onloadImplementation_() {
                  _local_4.clearRect(0, 0, 700, 800);
                  _local_4.drawImage(_local_5, 0, 0, 700, 800);
                  _input_30(_local_3.toTempFilePathSync({
                    x: 100,
                    y: 200,
                    width: 500,
                    height: 400,
                    destWidth: 500,
                    destHeight: 400
                  }));
                }
                _local_5.onload = _onloadImplementation_;
                _local_5.onerror = _onerrorImplementation_;
              }))];
            });
          }), function (_input_28) {
            return _local_64.apply(this, arguments);
          });
          _local_70.preloadInterstitialAD = _preloadInterstitialADImplementation_;
          _local_70.showInterstitialAD = (_local_65 = _local_72(function (_input_27) {
            var _local_2;
            return _input_120._(this, function (_input_26) {
              if (null != this.interstitialAd && this.interAdReady) {
                _local_2 = this;
                _local_2.interstitialAd.show().then(function () {
                  _local_2.trackEvent("interstitial", {
                    step: "display",
                    bool: !1
                  });
                }).catch(function (_input_25) {
                  _local_2.trackEvent("interstitial", {
                    step: "display",
                    bool: !1
                  });
                });
              }
              return [2];
            });
          }), function (_input_24) {
            return _local_65.apply(this, arguments);
          });
          _local_70.canShowBanner = _canShowBannerImplementation_;
          _local_70.getBannerSize = _getBannerSizeImplementation_;
          _local_70.showBanner = _showBannerImplementation_;
          _local_70.hideBanner = _hideBannerImplementation_;
          _local_70.getSubscribeCnt = (_local_66 = _local_72(function (_input_23) {
            return _input_120._(this, function (_input_22) {
              return [2, 0];
            });
          }), function (_input_21) {
            return _local_66.apply(this, arguments);
          });
          _local_70.subscribe = (_local_67 = _local_72(function (_input_20) {
            return _input_120._(this, function (_input_19) {
              throw Error("Method not implemented.");
            });
          }), function (_input_18) {
            return _local_67.apply(this, arguments);
          });
          _local_70.startVideoRecord = _startVideoRecordImplementation_;
          _local_70.pauseVideoRecord = _pauseVideoRecordImplementation_;
          _local_70.resumeVideoRecord = _resumeVideoRecordImplementation_;
          _local_70.stopVideoRecord = _stopVideoRecordImplementation_;
          _local_70.hasVideoRecord = _hasVideoRecordImplementation_;
          _local_70.shareVideoRecord = _shareVideoRecordImplementation_;
          _local_70.uploadAdEvent = _uploadAdEventImplementation_;
          _local_70.uploadAdEvent_Addict = _uploadAdEvent_AddictImplementation_;
          _local_70.addShortcut = _addShortcutImplementation_;
          _local_70.PostMessage = _PostMessageImplementation_;
          _local_70.SetUserCloudStorage = _SetUserCloudStorageImplementation_;
          _local_70.GetOpenDataContext = _GetOpenDataContextImplementation_;
          _local_70.share = (_local_68 = _local_72(function (_input_15, _input_16, _input_17) {
            var _local_;
            return _input_120._(this, function (_input_14) {
              _local_ = this;
              return [2, new Promise(function (_input_13) {
                function _share_callbackImplementation_() {
                  if (_local_._share_time > 0 && new Date().getTime() - _local_._share_time >= 1500) {
                    _input_13(!0);
                  } else {
                    _input_13(!1);
                  }
                  _local_._share_callback = null;
                  _local_._share_time = 0;
                  _local_83.emit(_local_78.SHARE_END);
                }
                _local_83.emit(_local_78.SHARE);
                wx[_input_121("0x7")]({
                  title: _input_15,
                  imageUrl: _input_16,
                  query: _input_17
                });
                _local_._share_time = new Date().getTime();
                _local_._share_callback = _share_callbackImplementation_;
              })];
            });
          }), function (_input_10, _input_11, _input_12) {
            return _local_68.apply(this, arguments);
          });
          _local_70.getUserProfile = _getUserProfileImplementation_;
          _local_70.getFriendProfile = _getFriendProfileImplementation_;
          _local_70.showRefuseTip = (_local_69 = _local_72(function (_input_8, _input_9, _input_0, _input_1) {
            return _input_120._(this, function (_input_7) {
              switch (_input_7.label) {
                case 0:
                  return [4, this.showModal({
                    title: "友情提示",
                    content: _input_0,
                    confirmText: "允许",
                    cancelText: "拒绝"
                  })];
                case 1:
                  if (_input_7.sent()) {
                    wx.openSetting({
                      success: function (_input_6) {
                        console.log(_input_6.authSetting);
                        if (_input_6.authSetting[_input_1]) {
                          _input_8();
                        }
                      },
                      fail: function (_input_5) {
                        _input_9();
                      }
                    });
                  } else {
                    _input_9();
                  }
                  return [2];
              }
            });
          }), function (_input_, _input_2, _input_3, _input_4) {
            return _local_69.apply(this, arguments);
          });
          _local_70.tdLogin = _tdLoginImplementation_;
          _local_70.clearCache = _clearCacheImplementation_;
          return _e_;
        }());
        _local_73._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/remote
window.__heyiheRuntimeModules.registerModule057 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/remote", [], function () {
    return {
      execute: function () {}
    };
  });
};

// chunks:///_virtual/main
window.__heyiheRuntimeModules.registerModule079 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/main", [], function () {
    return {
      execute: function () {}
    };
  });
};

// chunks:///_virtual/config
window.__heyiheRuntimeModules.registerModule081 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/config", [], function () {
    return {
      execute: function () {}
    };
  });
};

// chunks:///_virtual/animCallBack.ts
window.__heyiheRuntimeModules.registerModule083 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/animCallBack.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (_input_5) {
    var _local_8;
    var _local_9;
    var _local_0;
    var _local_1;
    return {
      setters: [function (_input_4) {
        _local_8 = _input_4.inheritsLoose;
      }, function (_input_3) {
        _local_9 = _input_3.cclegacy;
        _local_0 = _input_3._decorator;
        _local_1 = _input_3.Component;
      }],
      execute: function () {
        _local_9._RF.push({}, "4041d3yp5JP8qv7L2gCb/lT", "animCallBack", void 0);
        var _local_6;
        var _local_7 = _local_0.ccclass;
        _local_0.property;
        _input_5("animCallBack", _local_7("animCallBack")(_local_6 = function (_input_2) {
          function _callBackImplementation_() {
            if (this.callFunc) {
              this.callFunc();
            }
          }
          function _setCallFuncImplementation_(_input_) {
            this.callFunc = _input_;
          }
          function _startImplementation_() {}
          function _n_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            (_local_ = _input_2.call.apply(_input_2, [this].concat(_local_3)) || this).callFunc = null;
            return _local_;
          }
          _local_8(_n_, _input_2);
          var _local_5 = _n_.prototype;
          _local_5.start = _startImplementation_;
          _local_5.setCallFunc = _setCallFuncImplementation_;
          _local_5.callBack = _callBackImplementation_;
          return _n_;
        }(_local_1)) || _local_6);
        _local_9._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/gameInfo.ts
window.__heyiheRuntimeModules.registerModule087 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/gameInfo.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./platform.ts", "./user-data.ts"], function (_input_8) {
    var _local_6;
    var _local_7;
    var _local_8;
    var _local_9;
    return {
      setters: [function (_input_7) {
        _local_6 = _input_7.extends;
      }, function (_input_6) {
        _local_7 = _input_6.cclegacy;
      }, function (_input_5) {
        _local_8 = _input_5.platform;
      }, function (_input_4) {
        _local_9 = _input_4.userData;
      }],
      execute: function () {
        _local_7._RF.push({}, "4fd1bw5xhpLeISufrBAlZNw", "gameInfo", void 0);
        _input_8("gameInfo", new (function () {
          function _setTipNumImplementation_(_input_3) {
            var _local_4 = {};
            _local_4.tipNum = _input_3;
            this.setData(_local_4, 0);
          }
          function _getTipNumImplementation_() {
            var _local_3 = this.getData().tipNum;
            return null == _local_3 ? 0 : _local_3;
          }
          function _getDataImplementation_() {
            if (null == this.gameData) {
              this.gameData = _local_8.getStorage(this.gameDataKey) || {};
            }
            return this.gameData;
          }
          function _setDataImplementation_(_input_, _input_2) {
            if (void 0 === _input_2) {
              _input_2 = 10;
            }
            var _local_2 = this.getData();
            this.gameData = _local_6({}, _local_2, _input_);
            _local_9.delayFlush(this.gameData, this.gameDataKey, _input_2);
          }
          function _clearCacheImplementation_() {
            this.gameData = null;
          }
          function _saveDataImplementation_() {
            var _local_ = this.getData();
            if (null !== _local_) {
              _local_9.delayFlush(_local_, this.gameDataKey, 0);
            }
          }
          function _e_() {
            this.gameData = null;
            this.gameDataKey = "game";
            this.isEnd = !1;
            this.addTimeCount = 0;
            this.seedIndex = -1;
            this.connectComboWindow = 10;
          }
          var _local_5 = _e_.prototype;
          _local_5.saveData = _saveDataImplementation_;
          _local_5.clearCache = _clearCacheImplementation_;
          _local_5.setData = _setDataImplementation_;
          _local_5.getData = _getDataImplementation_;
          _local_5.getTipNum = _getTipNumImplementation_;
          _local_5.setTipNum = _setTipNumImplementation_;
          return _e_;
        }())());
        _local_7._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/gameLvl.ts
window.__heyiheRuntimeModules.registerModule089 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/gameLvl.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (_input_4) {
    var _local_17;
    var _local_18;
    var _local_19;
    var _local_20;
    var _local_21;
    var _local_22;
    var _local_23;
    var _local_24;
    var _local_25;
    var _local_26;
    return {
      setters: [function (_input_3) {
        _local_17 = _input_3.applyDecoratedDescriptor;
        _local_18 = _input_3.inheritsLoose;
        _local_19 = _input_3.initializerDefineProperty;
        _local_20 = _input_3.assertThisInitialized;
      }, function (_input_2) {
        _local_21 = _input_2.cclegacy;
        _local_22 = _input_2._decorator;
        _local_23 = _input_2.Sprite;
        _local_24 = _input_2.CircleCollider2D;
        _local_25 = _input_2.PolygonCollider2D;
        _local_26 = _input_2.Component;
      }],
      execute: function () {
        _local_21._RF.push({}, "f09373iHKlOd7cW4ufXFgr+", "gameLvl", void 0);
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
        var _local_15 = _local_22.ccclass;
        var _local_16 = _local_22.property;
        _input_4("gameLvl", (_local_5 = _local_15("gameLvl"), _local_6 = _local_16(_local_23), _local_7 = _local_16(_local_24), _local_8 = _local_16(_local_25), _local_9 = _local_16([_local_24]), _local_0 = _local_16([_local_25]), _local_5((_local_10 = _local_17((_local_1 = function (_input_) {
          function _startImplementation_() {}
          function _t_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_.call.apply(_input_, [this].concat(_local_3)) || this;
            _local_19(_local_, "icon", _local_10, _local_20(_local_));
            _local_19(_local_, "circleCollider", _local_11, _local_20(_local_));
            _local_19(_local_, "polygonCollider", _local_12, _local_20(_local_));
            _local_19(_local_, "holeCircleColliders", _local_13, _local_20(_local_));
            _local_19(_local_, "holePolygonColliders", _local_14, _local_20(_local_));
            return _local_;
          }
          _local_18(_t_, _input_);
          _t_.prototype.start = _startImplementation_;
          return _t_;
        }(_local_26)).prototype, "icon", [_local_6], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_11 = _local_17(_local_1.prototype, "circleCollider", [_local_7], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_12 = _local_17(_local_1.prototype, "polygonCollider", [_local_8], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_13 = _local_17(_local_1.prototype, "holeCircleColliders", [_local_9], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return [];
          }
        }), _local_14 = _local_17(_local_1.prototype, "holePolygonColliders", [_local_0], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return [];
          }
        }), _local_1)) || _local_1));
        _local_21._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/gamePosition.ts
window.__heyiheRuntimeModules.registerModule092 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/gamePosition.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (_input_30) {
    var _local_54;
    var _local_55;
    var _local_56;
    var _local_57;
    return {
      setters: [function (_input_29) {
        _local_54 = _input_29.createForOfIteratorHelperLoose;
      }, function (_input_28) {
        _local_55 = _input_28.cclegacy;
        _local_56 = _input_28.Vec2;
        _local_57 = _input_28.Vec3;
      }],
      execute: function () {
        _local_55._RF.push({}, "9f69eP+4sJL14e7bFa5s9rh", "gamePosition", void 0);
        _input_30("gamePosition", new (function () {
          function _createSeededRandomImplementation_(_input_27) {
            var _local_52 = _input_27 >>> 0;
            return function () {
              var _local_51 = Math.imul((_local_52 += 1831565813) ^ _local_52 >>> 15, 1 | _local_52);
              return (((_local_51 ^= _local_51 + Math.imul(_local_51 ^ _local_51 >>> 7, 61 | _local_51)) ^ _local_51 >>> 14) >>> 0) / 4294967296;
            };
          }
          function _clampPiecePositionImplementation_(_input_21, _input_22, _input_23, _input_24, _input_25, _input_26) {
            for (var _local_33, _local_34 = _input_23 * Math.PI / 180, _local_35 = Math.cos(_local_34), _local_36 = Math.sin(_local_34), _local_37 = Number.POSITIVE_INFINITY, _local_38 = Number.NEGATIVE_INFINITY, _local_39 = Number.POSITIVE_INFINITY, _local_40 = Number.NEGATIVE_INFINITY, _local_41 = _local_54(_input_22); !(_local_33 = _local_41()).done;) {
              var _local_42 = _local_33.value;
              var _local_43 = _local_42.x * _input_24.x;
              var _local_44 = _local_42.y * _input_24.y;
              var _local_45 = _local_43 * _local_35 - _local_44 * _local_36;
              var _local_46 = _local_43 * _local_36 + _local_44 * _local_35;
              _local_37 = Math.min(_local_37, _local_45);
              _local_38 = Math.max(_local_38, _local_45);
              _local_39 = Math.min(_local_39, _local_46);
              _local_40 = Math.max(_local_40, _local_46);
            }
            var _local_47 = -_input_25.width * _input_25.anchorPoint.x;
            var _local_48 = _input_25.width * (1 - _input_25.anchorPoint.x);
            var _local_49 = -_input_25.height * _input_25.anchorPoint.y;
            var _local_50 = _input_25.height * (1 - _input_25.anchorPoint.y) - Math.max(0, _input_26);
            return new _local_57(Math.max(_local_47 - _local_37, Math.min(_local_48 - _local_38, _input_21.x)), Math.max(_local_49 - _local_39, Math.min(_local_50 - _local_40, _input_21.y)), _input_21.z);
          }
          function _getPieceOriginPositionImplementation_(_input_17, _input_18, _input_19, _input_20) {
            var _local_29 = _input_18.reduce(function (_input_15, _input_16) {
              _input_15.x += _input_16.x;
              _input_15.y += _input_16.y;
              return _input_15;
            }, new _local_56());
            _local_29.multiplyScalar(1 / _input_18.length);
            var _local_30 = _input_19 * Math.PI / 180;
            var _local_31 = _local_29.x * _input_20.x;
            var _local_32 = _local_29.y * _input_20.y;
            return new _local_57(_input_17.x - (_local_31 * Math.cos(_local_30) - _local_32 * Math.sin(_local_30)), _input_17.y - (_local_31 * Math.sin(_local_30) + _local_32 * Math.cos(_local_30)), _input_17.z);
          }
          function _toMapPositionImplementation_(_input_13, _input_14) {
            var _local_27 = -_input_14.width * _input_14.anchorPoint.x;
            var _local_28 = _input_14.height * (1 - _input_14.anchorPoint.y);
            return new _local_57(_local_27 + _input_14.width * _input_13.x, _local_28 - _input_14.height * _input_13.y);
          }
          function _createGridPositionsImplementation_(_input_10, _input_11, _input_12) {
            for (var _local_14 = this.createSeededRandom(2654435769 ^ _input_12), _local_15 = Math.max(1, Math.ceil(Math.sqrt(_input_10 * _input_11.width / _input_11.height))), _local_16 = Math.ceil(_input_10 / _local_15), _local_17 = [], _local_18 = 0; _local_18 < _input_10; _local_18++) {
              var _local_19 = Math.floor(_local_18 / _local_15);
              var _local_20 = _local_18 % _local_15;
              var _local_21 = (_local_15 - Math.min(_local_15, _input_10 - _local_19 * _local_15)) / 2;
              var _local_22 = .3 * (_local_14() - .5) / _local_15;
              var _local_23 = .3 * (_local_14() - .5) / _local_16;
              _local_17.push(new _local_56(Math.max(.04, Math.min(.96, (_local_21 + _local_20 + .5) / _local_15 + _local_22)), Math.max(.04, Math.min(.96, (_local_19 + .5) / _local_16 + _local_23))));
            }
            for (var _local_24 = _local_17.length - 1; _local_24 > 0; _local_24--) {
              var _local_25 = Math.floor(_local_14() * (_local_24 + 1));
              var _local_26 = _local_17[_local_24];
              _local_17[_local_24] = _local_17[_local_25];
              _local_17[_local_25] = _local_26;
            }
            return _local_17;
          }
          function _clampGroupDeltaImplementation_(_input_9, _input_0, _input_1) {
            if (!_input_9.length) return new _local_56();
            for (var _local_5, _local_6 = -_input_1.width * _input_1.anchorPoint.x, _local_7 = _input_1.width * (1 - _input_1.anchorPoint.x), _local_8 = -_input_1.height * _input_1.anchorPoint.y, _local_9 = _input_1.height * (1 - _input_1.anchorPoint.y), _local_0 = Number.NEGATIVE_INFINITY, _local_1 = Number.POSITIVE_INFINITY, _local_10 = Number.NEGATIVE_INFINITY, _local_11 = Number.POSITIVE_INFINITY, _local_12 = _local_54(_input_9); !(_local_5 = _local_12()).done;) {
              var _local_13 = _local_5.value;
              _local_0 = Math.max(_local_0, _local_6 - _local_13.minX);
              _local_1 = Math.min(_local_1, _local_7 - _local_13.maxX);
              _local_10 = Math.max(_local_10, _local_8 - _local_13.minY);
              _local_11 = Math.min(_local_11, _local_9 - _local_13.maxY);
            }
            return new _local_56(Math.max(_local_0, Math.min(_local_1, _input_0.x)), Math.max(_local_10, Math.min(_local_11, _input_0.y)));
          }
          function _createBreakPositionsImplementation_(_input_3, _input_4, _input_5, _input_6, _input_7, _input_8) {
            var _local_3 = this;
            if (void 0 === _input_8) {
              _input_8 = 0;
            }
            var _local_4 = this.createGridPositions(_input_3.length, _input_4, _input_7);
            return _input_3.map(function (_input_, _input_2) {
              var _local_ = _local_3.toMapPosition(_local_4[_input_2], _input_4);
              var _local_2 = _local_3.getPieceOriginPosition(_local_, _input_, _input_5, _input_6);
              return _local_3.clampPiecePosition(_local_2, _input_, _input_5, _input_6, _input_4, _input_8);
            });
          }
          function _e_() {}
          var _local_53 = _e_.prototype;
          _local_53.createBreakPositions = _createBreakPositionsImplementation_;
          _local_53.clampGroupDelta = _clampGroupDeltaImplementation_;
          _local_53.createGridPositions = _createGridPositionsImplementation_;
          _local_53.toMapPosition = _toMapPositionImplementation_;
          _local_53.getPieceOriginPosition = _getPieceOriginPositionImplementation_;
          _local_53.clampPiecePosition = _clampPiecePositionImplementation_;
          _local_53.createSeededRandom = _createSeededRandomImplementation_;
          return _e_;
        }())());
        _local_55._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/gameTime.ts
window.__heyiheRuntimeModules.registerModule093 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/gameTime.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gameInfo.ts", "./game.ts", "./player-info.ts", "./user-data.ts"], function (_input_10) {
    var _local_15;
    var _local_16;
    var _local_17;
    var _local_18;
    var _local_19;
    var _local_20;
    var _local_21;
    var _local_22;
    var _local_23;
    var _local_24;
    var _local_25;
    var _local_26;
    return {
      setters: [function (_input_1) {
        _local_15 = _input_1.applyDecoratedDescriptor;
        _local_16 = _input_1.inheritsLoose;
        _local_17 = _input_1.initializerDefineProperty;
        _local_18 = _input_1.assertThisInitialized;
      }, function (_input_0) {
        _local_19 = _input_0.cclegacy;
        _local_20 = _input_0._decorator;
        _local_21 = _input_0.Label;
        _local_22 = _input_0.Component;
      }, function (_input_9) {
        _local_23 = _input_9.gameInfo;
      }, function (_input_8) {
        _local_24 = _input_8.game;
      }, function (_input_7) {
        _local_25 = _input_7.playerInfo;
      }, function (_input_6) {
        _local_26 = _input_6.userData;
      }],
      execute: function () {
        _local_19._RF.push({}, "c9952sG4SxIFLYGvO9fHzkr", "gameTime", void 0);
        var _local_1;
        var _local_10;
        var _local_11;
        var _local_12;
        var _local_13 = _local_20.ccclass;
        var _local_14 = _local_20.property;
        _input_10("gameTime", (_local_1 = _local_13("gameTime"), _local_10 = _local_14(_local_21), _local_1((_local_12 = _local_15((_local_11 = function (_input_5) {
          function _updateTimeImplementation_() {
            var _local_7 = _local_26.basic.gameConfig.levelTime + this.bonusTime - _local_25.curTime;
            if (_local_7 < 0) {
              _local_7 = 0;
            }
            this.timeLabel.node.active = !0;
            var _local_8 = Math.floor(_local_7 / 60);
            var _local_9 = Math.floor(_local_7 % 60);
            this.timeLabel.string = (_local_8 < 10 ? "0" + _local_8 : _local_8) + ":" + (_local_9 < 10 ? "0" + _local_9 : _local_9);
            return _local_7;
          }
          function _updateImplementation_(_input_4) {
            if (this.isRunning && !this.isStopped && !_local_23.isEnd) {
              this.curTime += _input_4;
              var _local_5;
              var _local_6 = Math.floor(this.curTime);
              if (_local_6 > 0) {
                this.curTime -= _local_6;
                _local_25.curTime += _local_6;
                if (0 >= this.updateTime()) {
                  _local_25.curTime = _local_26.basic.gameConfig.levelTime + this.bonusTime;
                  this.curTime = 0;
                  this.pauseTime();
                  if (!(null == _local_24 || null == (_local_5 = _local_24.ins))) {
                    _local_5.showAddTime();
                  }
                }
              }
            }
          }
          function _setRemainingTimeImplementation_(_input_3) {
            _local_25.curTime = _local_26.basic.gameConfig.levelTime + this.bonusTime - Math.max(0, _input_3);
            this.curTime = 0;
            this.updateTime();
          }
          function _addTimeImplementation_(_input_2) {
            this.bonusTime += _input_2;
            this.updateTime();
            this.resumeTime();
          }
          function _resumeTimeImplementation_() {
            this.isRunning = !0;
          }
          function _startTimeImplementation_() {
            this.updateTime();
            this.resumeTime();
          }
          function _pauseTimeImplementation_() {
            this.isRunning = !1;
          }
          function _setStopTimeImplementation_(_input_) {
            this.isStopped = _input_;
          }
          function _startImplementation_() {
            this.setStopTime(_local_25.getStopTime());
          }
          function _t_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_5.call.apply(_input_5, [this].concat(_local_3)) || this;
            _local_17(_local_, "timeLabel", _local_12, _local_18(_local_));
            _local_.curTime = 0;
            _local_.isRunning = !1;
            _local_.isStopped = !1;
            _local_.bonusTime = 0;
            return _local_;
          }
          _local_16(_t_, _input_5);
          var _local_0 = _t_.prototype;
          _local_0.start = _startImplementation_;
          _local_0.setStopTime = _setStopTimeImplementation_;
          _local_0.pauseTime = _pauseTimeImplementation_;
          _local_0.startTime = _startTimeImplementation_;
          _local_0.resumeTime = _resumeTimeImplementation_;
          _local_0.addTime = _addTimeImplementation_;
          _local_0.setRemainingTime = _setRemainingTimeImplementation_;
          _local_0.update = _updateImplementation_;
          _local_0.updateTime = _updateTimeImplementation_;
          return _t_;
        }(_local_22)).prototype, "timeLabel", [_local_10], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_11)) || _local_11));
        _local_19._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/GPRoundBoxAssembler.ts
window.__heyiheRuntimeModules.registerModule096 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/GPRoundBoxAssembler.ts", ["cc"], function (_input_16) {
    var _local_103;
    return {
      setters: [function (_input_15) {
        _local_103 = _input_15.cclegacy;
      }],
      execute: function () {
        _local_103._RF.push({}, "92c02oAHcdEy5zZUshAKc9z", "GPRoundBoxAssembler", void 0);
        var _local_101 = new Map();
        var _local_102 = new Map();
        function _r_(_input_14) {
          var _local_94 = _input_14.segments;
          var _local_95 = (_input_14.leftBottom ? 1 : 0) | (_input_14.leftTop ? 2 : 0) | (_input_14.rightTop ? 4 : 0) | (_input_14.rightBottom ? 8 : 0) | _local_94 << 4;
          var _local_96 = _local_101.get(_local_95);
          if (_local_96) return _local_96;
          var _local_97 = [0, 1, 2, 2, 3, 0, 4, 5, 6, 6, 7, 4, 8, 9, 10, 10, 11, 8];
          var _local_98 = 12;
          var _local_99 = function (_input_11, _input_12, _input_13) {
            for (var _local_91 = _input_12, _local_92 = 1; _local_92 < _local_94; _local_92++) {
              var _local_93 = _local_98++;
              _local_97.push(_input_11, _local_91, _local_93);
              _local_91 = _local_93;
            }
            _local_97.push(_input_11, _local_91, _input_13);
          };
          if (_input_14.leftBottom) {
            _local_99(3, 4, 0);
          }
          if (_input_14.leftTop) {
            _local_99(2, 1, 5);
          }
          if (_input_14.rightTop) {
            _local_99(9, 6, 10);
          }
          if (_input_14.rightBottom) {
            _local_99(8, 11, 7);
          }
          var _local_100 = {
            indices: Uint16Array.from(_local_97),
            vertexCount: _local_98
          };
          _local_101.set(_local_95, _local_100);
          return _local_100;
        }
        _input_16("GPRoundBoxAssembler", {
          createData: function (_input_10) {
            var _local_89 = _input_10.requestRenderData();
            var _local_90 = _r_(_input_10);
            _local_89.dataLength = _local_90.vertexCount;
            _local_89.resize(_local_90.vertexCount, _local_90.indices.length);
            _local_89.chunk.setIndexBuffer(_local_90.indices);
            return _local_89;
          },
          updateRenderData: function (_input_1) {
            var _local_86 = _input_1.spriteFrame;
            var _local_87 = _input_1.renderData;
            if (_local_86 && _local_87) {
              var _local_88 = _local_103.internal.dynamicAtlasManager;
              if (!(null == _local_88)) {
                _local_88.packToDynamicAtlas(_input_1, _local_86);
              }
              if (_local_87.vertDirty) {
                this.updateVertexData(_input_1);
              }
              this.updateUVs(_input_1);
              _local_87.updateRenderData(_input_1, _local_86);
            }
          },
          updateWorldVerts: function (_input_9, _input_0) {
            for (var _local_63 = _input_9.renderData, _local_64 = _local_63.data, _local_65 = _input_0.vb, _local_66 = _input_9.node.worldMatrix, _local_67 = _local_66.m00, _local_68 = _local_66.m01, _local_69 = _local_66.m02, _local_70 = _local_66.m03, _local_71 = _local_66.m04, _local_72 = _local_66.m05, _local_73 = _local_66.m06, _local_74 = _local_66.m07, _local_75 = _local_66.m12, _local_76 = _local_66.m13, _local_77 = _local_66.m14, _local_78 = _local_66.m15, _local_79 = _local_63.floatStride, _local_80 = 0; _local_80 < _local_64.length; _local_80++) {
              var _local_81 = _local_64[_local_80];
              var _local_82 = _local_81.x;
              var _local_83 = _local_81.y;
              var _local_84 = _local_70 * _local_82 + _local_74 * _local_83 + _local_78;
              _local_84 = _local_84 ? 1 / _local_84 : 1;
              var _local_85 = _local_80 * _local_79;
              _local_65[_local_85] = (_local_67 * _local_82 + _local_71 * _local_83 + _local_75) * _local_84;
              _local_65[_local_85 + 1] = (_local_68 * _local_82 + _local_72 * _local_83 + _local_76) * _local_84;
              _local_65[_local_85 + 2] = (_local_69 * _local_82 + _local_73 * _local_83 + _local_77) * _local_84;
            }
          },
          fillBuffers: function (_input_8) {
            var _local_55 = _input_8.renderData;
            if (_local_55) {
              var _local_56 = _local_55.chunk;
              if (_input_8._flagChangedVersion !== _input_8.node.flagChangedVersion || _local_55.vertDirty) {
                this.updateWorldVerts(_input_8, _local_56);
                _local_55.vertDirty = !1;
                _input_8._flagChangedVersion = _input_8.node.flagChangedVersion;
              }
              for (var _local_57 = _r_(_input_8).indices, _local_58 = _local_56.vertexOffset, _local_59 = _local_56.meshBuffer, _local_60 = _local_59.iData, _local_61 = _local_59.indexOffset, _local_62 = 0; _local_62 < _local_57.length; _local_62++) _local_60[_local_61++] = _local_58 + _local_57[_local_62];
              _local_59.indexOffset += _local_57.length;
            }
          },
          updateVertexData: function (_input_7) {
            var _local_36 = _input_7.renderData;
            if (_local_36) {
              var _local_37 = _input_7.node._uiProps.uiTransformComp;
              var _local_38 = _local_36.data;
              var _local_39 = _local_37.width;
              var _local_40 = _local_37.height;
              var _local_41 = _local_37.anchorX * _local_39;
              var _local_42 = _local_37.anchorY * _local_40;
              var _local_43 = Math.min(_input_7.radius, .5 * Math.abs(_local_39), .5 * Math.abs(_local_40));
              var _local_44 = -_local_41;
              var _local_45 = _local_39 - _local_41;
              var _local_46 = _local_40 - _local_42;
              var _local_47 = -_local_42;
              var _local_48 = _local_44 + _local_43;
              var _local_49 = _local_45 - _local_43;
              var _local_50 = _local_46 - _local_43;
              var _local_51 = _local_47 + _local_43;
              _local_38[0].x = _local_44;
              _local_38[0].y = _input_7.leftBottom ? _local_51 : _local_47;
              _local_38[1].x = _local_44;
              _local_38[1].y = _input_7.leftTop ? _local_50 : _local_46;
              _local_38[2].x = _local_48;
              _local_38[2].y = _input_7.leftTop ? _local_50 : _local_46;
              _local_38[3].x = _local_48;
              _local_38[3].y = _input_7.leftBottom ? _local_51 : _local_47;
              _local_38[4].x = _local_48;
              _local_38[4].y = _local_47;
              _local_38[5].x = _local_48;
              _local_38[5].y = _local_46;
              _local_38[6].x = _local_49;
              _local_38[6].y = _local_46;
              _local_38[7].x = _local_49;
              _local_38[7].y = _local_47;
              _local_38[8].x = _local_49;
              _local_38[8].y = _input_7.rightBottom ? _local_51 : _local_47;
              _local_38[9].x = _local_49;
              _local_38[9].y = _input_7.rightTop ? _local_50 : _local_46;
              _local_38[10].x = _local_45;
              _local_38[10].y = _input_7.rightTop ? _local_50 : _local_46;
              _local_38[11].x = _local_45;
              _local_38[11].y = _input_7.rightBottom ? _local_51 : _local_47;
              var _local_52 = function (_input_6) {
                var _local_31 = _local_102.get(_input_6);
                if (_local_31) return _local_31;
                for (var _local_32 = new Float32Array(2 * (_input_6 - 1)), _local_33 = 1; _local_33 < _input_6; _local_33++) {
                  var _local_34 = _local_33 / _input_6 * Math.PI * .5;
                  var _local_35 = 2 * (_local_33 - 1);
                  _local_32[_local_35] = Math.cos(_local_34);
                  _local_32[_local_35 + 1] = Math.sin(_local_34);
                }
                _local_102.set(_input_6, _local_32);
                return _local_32;
              }(_input_7.segments);
              var _local_53 = 12;
              var _local_54 = function (_input_3, _input_4, _input_5) {
                for (var _local_27 = 0; _local_27 < _local_52.length; _local_27 += 2) {
                  var _local_28 = _local_52[_local_27];
                  var _local_29 = _local_52[_local_27 + 1];
                  var _local_30 = _local_38[_local_53++];
                  _local_30.x = _input_3.x + (_input_4 * _local_28 + _input_5 * _local_29) * _local_43;
                  _local_30.y = _input_3.y + (_input_5 * _local_28 - _input_4 * _local_29) * _local_43;
                }
              };
              if (_input_7.leftBottom) {
                _local_54(_local_38[3], 0, -1);
              }
              if (_input_7.leftTop) {
                _local_54(_local_38[2], -1, 0);
              }
              if (_input_7.rightTop) {
                _local_54(_local_38[9], 0, 1);
              }
              if (_input_7.rightBottom) {
                _local_54(_local_38[8], 1, 0);
              }
              _local_36.vertDirty = !0;
            }
          },
          updateUVs: function (_input_2) {
            var _local_0 = _input_2.spriteFrame;
            var _local_1 = _input_2.renderData;
            if (_local_0 && _local_1) {
              var _local_10 = _input_2.node._uiProps.uiTransformComp;
              var _local_11 = _local_10.width;
              var _local_12 = _local_10.height;
              if (0 !== _local_11 && 0 !== _local_12) for (var _local_13 = _local_0.uv, _local_14 = _local_1.data, _local_15 = _local_1.chunk.vb, _local_16 = _local_10.anchorX * _local_11, _local_17 = _local_10.anchorY * _local_12, _local_18 = _local_1.floatStride, _local_19 = 0; _local_19 < _local_1.dataLength; _local_19++) {
                var _local_20 = (_local_14[_local_19].x + _local_16) / _local_11;
                var _local_21 = (_local_14[_local_19].y + _local_17) / _local_12;
                var _local_22 = _local_13[0] + (_local_13[2] - _local_13[0]) * _local_20;
                var _local_23 = _local_13[1] + (_local_13[3] - _local_13[1]) * _local_20;
                var _local_24 = _local_13[4] + (_local_13[6] - _local_13[4]) * _local_20;
                var _local_25 = _local_13[5] + (_local_13[7] - _local_13[5]) * _local_20;
                var _local_26 = _local_19 * _local_18 + 3;
                _local_15[_local_26] = _local_22 + (_local_24 - _local_22) * _local_21;
                _local_15[_local_26 + 1] = _local_23 + (_local_25 - _local_23) * _local_21;
              }
            }
          },
          updateColor: function (_input_) {
            var _local_ = _input_.renderData;
            if (_local_) for (var _local_2 = _local_.chunk.vb, _local_3 = _local_.floatStride, _local_4 = _input_.color, _local_5 = _local_4.r / 255, _local_6 = _local_4.g / 255, _local_7 = _local_4.b / 255, _local_8 = _local_4.a / 255, _local_9 = 5; _local_9 < _local_2.length; _local_9 += _local_3) {
              _local_2[_local_9] = _local_5;
              _local_2[_local_9 + 1] = _local_6;
              _local_2[_local_9 + 2] = _local_7;
              _local_2[_local_9 + 3] = _local_8;
            }
          }
        });
        _local_103._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/GPRoundBoxSprite.ts
window.__heyiheRuntimeModules.registerModule097 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/GPRoundBoxSprite.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GPRoundBoxAssembler.ts"], function (_input_1) {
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
      setters: [function (_input_0) {
        _local_24 = _input_0.applyDecoratedDescriptor;
        _local_25 = _input_0.inheritsLoose;
        _local_26 = _input_0.initializerDefineProperty;
        _local_27 = _input_0.assertThisInitialized;
        _local_28 = _input_0.createClass;
      }, function (_input_9) {
        _local_29 = _input_9.cclegacy;
        _local_30 = _input_9._decorator;
        _local_31 = _input_9.CCInteger;
        _local_32 = _input_9.CCFloat;
        _local_33 = _input_9.Sprite;
      }, function (_input_8) {
        _local_34 = _input_8.GPRoundBoxAssembler;
      }],
      execute: function () {
        _local_29._RF.push({}, "f50f6RTEPxC+555x54BzyDQ", "GPRoundBoxSprite", void 0);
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
        var _local_17;
        var _local_18;
        var _local_19;
        var _local_20;
        var _local_21;
        var _local_22 = _local_30.ccclass;
        var _local_23 = _local_30.property;
        _input_1("GPRoundBoxSprite", (_local_8 = _local_22("GPRoundBoxSprite"), _local_9 = _local_23({
          type: _local_31,
          serializable: !0
        }), _local_0 = _local_23({
          type: _local_31,
          min: 1,
          max: 64
        }), _local_1 = _local_23({
          type: _local_32,
          serializable: !0
        }), _local_10 = _local_23({
          type: _local_32,
          min: 0
        }), _local_11 = _local_23({
          serializable: !0
        }), _local_12 = _local_23({
          serializable: !0
        }), _local_13 = _local_23({
          serializable: !0
        }), _local_14 = _local_23({
          serializable: !0
        }), _local_8((_local_16 = _local_24((_local_15 = function (_input_7) {
          function _rebuildRenderDataImplementation_() {
            this._assembler = null;
            this._flushAssembler();
          }
          function _flushAssemblerImplementation_() {
            if (this._assembler !== _local_34) {
              this.destroyRenderData();
              this._assembler = _local_34;
            }
            if (!this._renderData && this._assembler.createData) {
              this._renderData = this._assembler.createData(this);
              this._renderData.material = this.getRenderMaterial(0);
              this.markForUpdateRenderData();
              this._updateColor();
            }
          }
          function _t_() {
            for (var _local_3, _local_4 = arguments.length, _local_5 = Array(_local_4), _local_6 = 0; _local_6 < _local_4; _local_6++) _local_5[_local_6] = arguments[_local_6];
            _local_3 = _input_7.call.apply(_input_7, [this].concat(_local_5)) || this;
            _local_26(_local_3, "_segments", _local_16, _local_27(_local_3));
            _local_26(_local_3, "_radius", _local_17, _local_27(_local_3));
            _local_26(_local_3, "_leftTop", _local_18, _local_27(_local_3));
            _local_26(_local_3, "_rightTop", _local_19, _local_27(_local_3));
            _local_26(_local_3, "_leftBottom", _local_20, _local_27(_local_3));
            _local_26(_local_3, "_rightBottom", _local_21, _local_27(_local_3));
            return _local_3;
          }
          _local_25(_t_, _input_7);
          var _local_7 = _t_.prototype;
          _local_7._flushAssembler = _flushAssemblerImplementation_;
          _local_7.rebuildRenderData = _rebuildRenderDataImplementation_;
          _local_28(_t_, [{
            key: "segments",
            get: function () {
              return Math.min(64, Math.max(1, Math.round(this._segments)));
            },
            set: function (_input_6) {
              var _local_2 = Math.min(64, Math.max(1, Math.round(_input_6)));
              if (this._segments !== _local_2) {
                this._segments = _local_2;
                this.rebuildRenderData();
              }
            }
          }, {
            key: "radius",
            get: function () {
              return Math.max(0, this._radius);
            },
            set: function (_input_5) {
              var _local_ = Math.max(0, _input_5);
              if (this._radius !== _local_) {
                this._radius = _local_;
                this.markForUpdateRenderData(!0);
              }
            }
          }, {
            key: "leftTop",
            get: function () {
              return this._leftTop;
            },
            set: function (_input_4) {
              if (this._leftTop !== _input_4) {
                this._leftTop = _input_4;
                this.rebuildRenderData();
              }
            }
          }, {
            key: "rightTop",
            get: function () {
              return this._rightTop;
            },
            set: function (_input_3) {
              if (this._rightTop !== _input_3) {
                this._rightTop = _input_3;
                this.rebuildRenderData();
              }
            }
          }, {
            key: "leftBottom",
            get: function () {
              return this._leftBottom;
            },
            set: function (_input_2) {
              if (this._leftBottom !== _input_2) {
                this._leftBottom = _input_2;
                this.rebuildRenderData();
              }
            }
          }, {
            key: "rightBottom",
            get: function () {
              return this._rightBottom;
            },
            set: function (_input_) {
              if (this._rightBottom !== _input_) {
                this._rightBottom = _input_;
                this.rebuildRenderData();
              }
            }
          }]);
          return _t_;
        }(_local_33)).prototype, "_segments", [_local_9], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return 10;
          }
        }), _local_24(_local_15.prototype, "segments", [_local_0], Object.getOwnPropertyDescriptor(_local_15.prototype, "segments"), _local_15.prototype), _local_17 = _local_24(_local_15.prototype, "_radius", [_local_1], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return 20;
          }
        }), _local_24(_local_15.prototype, "radius", [_local_10], Object.getOwnPropertyDescriptor(_local_15.prototype, "radius"), _local_15.prototype), _local_18 = _local_24(_local_15.prototype, "_leftTop", [_local_11], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return !0;
          }
        }), _local_24(_local_15.prototype, "leftTop", [_local_23], Object.getOwnPropertyDescriptor(_local_15.prototype, "leftTop"), _local_15.prototype), _local_19 = _local_24(_local_15.prototype, "_rightTop", [_local_12], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return !0;
          }
        }), _local_24(_local_15.prototype, "rightTop", [_local_23], Object.getOwnPropertyDescriptor(_local_15.prototype, "rightTop"), _local_15.prototype), _local_20 = _local_24(_local_15.prototype, "_leftBottom", [_local_13], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return !0;
          }
        }), _local_24(_local_15.prototype, "leftBottom", [_local_23], Object.getOwnPropertyDescriptor(_local_15.prototype, "leftBottom"), _local_15.prototype), _local_21 = _local_24(_local_15.prototype, "_rightBottom", [_local_14], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return !0;
          }
        }), _local_24(_local_15.prototype, "rightBottom", [_local_23], Object.getOwnPropertyDescriptor(_local_15.prototype, "rightBottom"), _local_15.prototype), _local_15)) || _local_15));
        _local_29._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/ListView.ts
window.__heyiheRuntimeModules.registerModule099 = function (System, _input_42) {
  "use strict";

  System.register("chunks:///_virtual/ListView.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (_input_41) {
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
    var _local_79;
    var _local_80;
    var _local_81;
    var _local_82;
    return {
      setters: [function (_input_40) {
        _local_68 = _input_40.inheritsLoose;
      }, function (_input_39) {
        _local_69 = _input_39.cclegacy;
        _local_70 = _input_39.Enum;
        _local_71 = _input_39._decorator;
        _local_72 = _input_39.Layout;
        _local_73 = _input_39.UITransform;
        _local_74 = _input_39.v2;
        _local_75 = _input_39.isValid;
        _local_76 = _input_39.instantiate;
        _local_77 = _input_39.v3;
        _local_78 = _input_39.Rect;
        _local_79 = _input_39.ScrollView;
        _local_80 = _input_39.Vec2;
        _local_81 = _input_39.Component;
        _local_82 = _input_39.size;
      }],
      execute: function () {
        _local_69._RF.push({}, "569acXWMq5GO4xNl5MiLerR", "ListView", void 0);
        var _local_64;
        var _local_65 = _input_41("listItem", function (_input_38) {
          function _initImplementation_(_input_36, _input_37) {}
          function _n_2() {
            return _input_38.apply(this, arguments) || this;
          }
          _local_68(_n_2, _input_38);
          _n_2.prototype.init = _initImplementation_;
          return _n_2;
        }(_local_81));
        var _local_66 = _local_70({
          HORIZONTAL: 0,
          VERTICAL: 1
        });
        var _local_67 = _local_71.ccclass;
        _local_71.property;
        _input_41("ListView", _local_67(_local_64 = function (_input_35) {
          function _updateItemsImplementation_(_input_34) {
            for (var _local_62 = 0; _local_62 < this.datas.length + 1; _local_62++) this.checkItem(_input_34);
          }
          function _onDestroyImplementation_() {
            this._nodePool.forEach(function (_input_33) {
              if (_local_75(_input_33)) {
                _input_33.destroy();
              }
            });
            this._nodePool = [];
          }
          function _removeAllVisableChildrenImplementation_() {
            for (var _local_59 = this._content.getComponentsInChildren(_local_65), _local_60 = _local_59.length - 1; _local_60 >= 0; _local_60--) {
              var _local_61 = _local_59[_local_60];
              if (_local_61.node.active) {
                _local_61.node.removeFromParent();
                this._nodePool.push(_local_61.node);
              }
            }
          }
          function _getItemPositionImplementation_(_input_31, _input_32) {
            var _local_55 = null;
            var _local_56 = _input_31.getComponent(_local_73);
            if (this.direction == _local_66.VERTICAL) {
              var _local_57 = this.datas.length * (this.getCellSize().height + this.spacing);
              _local_55 = _local_74(0, _local_57 - (_local_56.height + this.spacing) * (_input_32 + 1));
              var _local_58 = this._content.getComponent(_local_73);
              _local_55 = (_local_55 = _local_55.subtract(_local_74(_local_58.width * _local_58.anchorX, _local_58.height * _local_58.anchorY))).add(_local_74(_local_56.width * _local_56.anchorX, _local_56.height * _local_56.anchorY));
            } else {
              _local_58 = this._content.getComponent(_local_73);
              _local_55 = (_local_55 = (_local_55 = _local_74((_local_56.width + this.spacing) * _input_32, 0)).subtract(_local_74(_local_58.width * _local_58.anchorX, _local_58.height * _local_58.anchorY))).add(_local_74(_local_56.width * _local_56.anchorX, _local_56.height * _local_56.anchorY));
            }
            return _local_55.add(this.offPos);
          }
          function _getCellAtIndexImplementation_(_input_30) {
            for (var _local_54 = 0; _local_54 < this._items.length; _local_54++) if (this._items[_local_54]._index == _input_30) return this._items[_local_54]._item;
          }
          function _setCellSizeImplementation_(_input_29) {
            if (_input_29) {
              this.cellSize = _input_29;
            }
          }
          function _getCellSizeImplementation_() {
            if (0 == this.cellSize.height && this.template) {
              this.cellSize = this.template.getComponent(_local_73).contentSize;
            }
            return this.cellSize;
          }
          function _setCreateEndCellImplementation_(_input_28) {
            this._createEndFun = _input_28;
          }
          function _setTargetFuncImplementation_(_input_27) {
            this._targetFunc = _input_27;
          }
          function _setUpdateCellImplementation_(_input_26) {
            this._updateFunc = _input_26;
          }
          function _setCreateCellImplementation_(_input_25) {
            this._createFun = _input_25;
          }
          function _getContentOffsetImplementation_() {
            return this.scrollView.getScrollOffset();
          }
          function _setContentOffsetImplementation_(_input_24) {
            this.scrollView.scrollToOffset(_input_24, 2);
          }
          function _updateItemToIndexImplementation_(_input_23) {
            for (var _local_51 = 0; _local_51 < this._items.length; _local_51++) {
              var _local_52 = this._items[_local_51];
              var _local_53 = _local_52._item;
              _local_52._index = _input_23 + _local_51;
              this.updateItem(_local_53, this.datas[_local_52._index], _local_52._index);
            }
          }
          function _setCurrentIndexImplementation_(_input_22) {
            if (!(_input_22 >= this.datas.length)) {
              var _local_41 = _input_22 - Math.floor(this._items.length / 2);
              _local_41 = Math.min(_local_41 = Math.max(0, _local_41), this.datas.length - this._items.length);
              this.updateItemToIndex(_local_41);
              var _local_42 = this.getCellAtIndex(_input_22);
              if (_local_42 && _local_42.isValid) {
                var _local_43 = _local_42.getComponent(_local_73);
                var _local_44 = _local_42.getPosition().add(_local_77(_local_43.width * (.5 - _local_43.anchorX), _local_43.height * (.5 - _local_43.anchorY)));
                var _local_45 = this.scrollView.content;
                var _local_46 = this.scrollView.node.getComponent(_local_73);
                var _local_47 = _local_46.convertToWorldSpaceAR(_local_77(_local_46.width / 2, _local_46.height / 2));
                var _local_48 = _local_45.getComponent(_local_73).convertToNodeSpaceAR(_local_47).subtract(_local_44);
                var _local_49 = this.scrollView.getComponent(_local_79);
                var _local_50 = _local_49.getScrollOffset().add(new _local_80(_local_48.x, _local_48.y));
                _local_50.x = -_local_50.x;
                _local_49.scrollToOffset(_local_50);
              }
            }
          }
          function _checkItemImplementation_(_input_21) {
            var _local_28 = -1 == _input_21.x || 1 == _input_21.y ? 0 : this._items.length - 1;
            var _local_29 = this._items[_local_28];
            if (_local_29) {
              var _local_30 = _local_29._item;
              if (_local_30) {
                var _local_31 = _local_29._index;
                var _local_32 = this.getCellSize();
                var _local_33 = this._content.getComponent(_local_73);
                var _local_34 = _local_30.getComponent(_local_73);
                var _local_35 = _local_33.convertToWorldSpaceAR(_local_30.position);
                var _local_36 = _local_31 + this._items.length * (-1 == _input_21.x || 1 == _input_21.y ? 1 : -1);
                if (_local_36 >= 0 && _local_36 < this.datas.length) {
                  var _local_37 = this.getScrollRect();
                  if (this.temVec3[0].x = _local_35.x - _local_32.width * _local_34.anchorX - this.itemOffPos.x, this.temVec3[0].y = _local_35.y + _local_32.height * (1 - _local_34.anchorY) + this.itemOffPos.y, this.temVec3[1].x = _local_35.x + _local_32.width * (1 - _local_34.anchorX) + this.itemOffPos.x, this.temVec3[1].y = _local_35.y + _local_32.height * (1 - _local_34.anchorY) + this.itemOffPos.y, this.temVec3[2].x = _local_35.x - _local_32.width * _local_34.anchorX - this.itemOffPos.x, this.temVec3[2].y = _local_35.y - _local_32.height * _local_34.anchorY - this.itemOffPos.y, this.temVec3[3].x = _local_35.x + _local_32.width * (1 - _local_34.anchorX) + this.itemOffPos.x, this.temVec3[3].y = _local_35.y - _local_32.height * _local_34.anchorY - this.itemOffPos.y, !(_local_37.contains(this.temVec3[0]) || _local_37.contains(this.temVec3[1]) || _local_37.contains(this.temVec3[2]) || _local_37.contains(this.temVec3[3]))) {
                    _local_29._index = _local_36;
                    var _local_38 = _local_36;
                    if (-1 == _input_21.x || 1 == _input_21.y) {
                      var _local_39 = this._items.shift();
                      this._items.push(_local_39);
                    } else {
                      var _local_40 = this._items.pop();
                      this._items.unshift(_local_40);
                      _local_38 = _local_36 + this._items.length;
                    }
                    this.updateItem(_local_30, this.datas[_local_29._index], _local_29._index);
                    if (this._targetFunc) {
                      this._targetFunc(_local_38);
                    }
                    return !0;
                  }
                }
                return !1;
              }
            }
          }
          function _getScrollRectImplementation_() {
            if (this.scrollRect) return this.scrollRect;
            var _local_26 = this.scrollView.getComponent(_local_73);
            var _local_27 = _local_26.convertToWorldSpaceAR(_local_77(0, 0).subtract(_local_77(_local_26.anchorX * _local_26.width, _local_26.height * _local_26.anchorY)));
            this.scrollRect = new _local_78(_local_27.x - this.spacing, _local_27.y - this.spacing, _local_26.width + 2 * this.spacing, _local_26.height + 2 * this.spacing);
            return this.scrollRect;
          }
          function _onScrollImplementation_() {
            var _local_25 = _local_74(0, 0);
            for (this.direction == _local_66.VERTICAL ? _local_25.y = this._lastContentPos.y > this._content.position.y ? -1 : 1 : _local_25.x = this._lastContentPos.x > this._content.position.x ? -1 : 1; this.checkItem(_local_25););
            this._lastContentPos.x = this._content.position.x;
            this._lastContentPos.y = this._content.position.y;
          }
          function _scrollEventImplementation_(_input_19, _input_20) {
            this.onScroll();
          }
          function _getPositionInViewImplementation_(_input_18) {
            var _local_24 = _input_18.parent.getComponent(_local_73).convertToWorldSpaceAR(_input_18.position);
            return this.scrollView.node.getComponent(_local_73).convertToNodeSpaceAR(_local_24);
          }
          function _updateItemImplementation_(_input_15, _input_16, _input_17) {
            if (_input_15) {
              var _local_23 = this.getItemPosition(_input_15, _input_17);
              _input_15.setPosition(_local_23.x, _local_23.y);
              if (null != this._updateFunc) {
                this._updateFunc(_input_15, _input_16, _input_17);
              }
            }
          }
          function _hideAllItemImplementation_() {
            for (var _local_22 = 0; _local_22 < this._items.length; _local_22++) {
              if (this && this._items && this._items[_local_22] && this._items[_local_22]._item && this._items[_local_22]._item.active) {
                this._items[_local_22]._item.active = !1;
              }
            }
          }
          function _updateImplementation_(_input_14) {
            if (this.isValid) {
              if (this.generateArr.length > 0) {
                var _local_17 = this.generateArr.pop();
                if (!_local_17.next().done) {
                  this.generateArr.push(_local_17);
                }
              } else {
                if (!this.isCanUpdateActive) {
                  if (this.updateDirection) {
                    this.updateItems(this.updateDirection);
                  }
                  this.isCanUpdateActive = !0;
                  if (this._createEndFun) {
                    this._createEndFun();
                  }
                }
              }
              if (this._items.length > 2 && this.isCanUpdateActive && this.isNeedCheckHide) for (var _local_18 = this.scrollView.node.getComponent(_local_73).getBoundingBoxToWorld(), _local_19 = 0; _local_19 < this._items.length; _local_19++) {
                var _local_20 = this._items[_local_19]._item.getComponent(_local_73).getBoundingBoxToWorld();
                if (_local_18.containsRect(_local_20)) this._items[_local_19]._item.active = !0;else {
                  var _local_21 = _local_18.intersects(_local_20);
                  this._items[_local_19]._item.active = !!_local_21;
                }
              }
            }
          }
          function _addItemsImplementation_() {
            var _local_0;
            var _local_1;
            var _local_10;
            var _local_11;
            var _local_12;
            var _local_13;
            var _local_14;
            var _local_15;
            var _local_16;
            return _input_42._(this, function (_input_13) {
              switch (_input_13.label) {
                case 0:
                  for (_local_0 = this._items.length, _local_1 = 0; _local_1 < this.datas.length; _local_1++) {
                    if (this._items.length <= this.spawnCount) {
                      _local_10 = this._items.length;
                      this._items.push({
                        _item: null,
                        _index: _local_10
                      });
                    }
                  }
                  if (!(_local_0 != this._items.length)) return [3, 5];
                  _local_11 = new Date().getTime();
                  _local_12 = 0;
                  _input_13.label = 1;
                case 1:
                  if (!(_local_12 < this._items.length)) return [3, 5];
                  if (_local_13 = this._items[_local_12], !(new Date().getTime() - _local_11 > 8)) return [3, 3];
                  return [4];
                case 2:
                  _input_13.sent();
                  _local_11 = new Date().getTime();
                  _input_13.label = 3;
                case 3:
                  if (_local_13 && !_local_13._item && _local_75(this._content, !0)) {
                    _local_14 = _local_13._index;
                    _local_15 = this.datas[_local_14];
                    _local_16 = null;
                    _local_16 = this._nodePool.length > 0 ? this._nodePool.pop() : this._createFun ? this._createFun(_local_15, _local_14) : _local_76(this.template);
                    _local_13._item = _local_16;
                    this._content.addChild(_local_16);
                    this.updateItem(_local_16, _local_15, _local_14);
                  }
                  _input_13.label = 4;
                case 4:
                  _local_12++;
                  return [3, 1];
                case 5:
                  return [2];
              }
            });
          }
          function _bindDataImplementation_(_input_12) {
            if (null != _input_12) {
              this._items = [];
              this.datas = [];
              this.datas = _input_12;
              if (!this._inited) {
                this.initialize(this.scrollView, this.getCellSize());
              }
              this.removeAllVisableChildren();
              if (this.direction == _local_66.VERTICAL) {
                this._content.getComponent(_local_73).height = this.datas.length * (this.getCellSize().height + this.spacing) - this.spacing;
              } else {
                this._content.getComponent(_local_73).width = this.datas.length * (this.getCellSize().width + this.spacing) - this.spacing;
              }
              this.generateArr.push(this.addItems());
              this.scrollView.stopAutoScroll();
              this.scrollView.scrollToOffset(_local_74(0, 0));
              this.isCanUpdateActive = !1;
            }
          }
          function _bindEventImplementation_() {
            var _local_9 = this;
            if (this.scrollView) {
              this.scrollView.node.on("scrolling", function (_input_11) {
                _local_9.scrollEvent(_local_9.node, _input_11);
              });
            }
          }
          function _setSpacingImplementation_(_input_10) {
            this.spacing = _input_10;
          }
          function _initializeImplementation_(_input_0, _input_1) {
            this._inited = !0;
            this._nodePool = [];
            this.scrollView = _input_0 || this.scrollView;
            this.direction = this.scrollView.vertical ? _local_66.VERTICAL : _local_66.HORIZONTAL;
            this.setCellSize(_input_1);
            this._content = this.scrollView.content;
            var _local_6 = this._content.getComponent(_local_72);
            if (_local_6 && (_local_6.enabled = !1), this.direction == _local_66.VERTICAL) {
              var _local_7 = this.scrollView.node.getComponent(_local_73).height + 2 * (_input_1.height + this.spacing);
              this.spawnCount = Math.ceil(_local_7 / _input_1.height);
            } else {
              var _local_8 = this.scrollView.node.getComponent(_local_73).width + 2 * (_input_1.width + this.spacing);
              this.spawnCount = Math.ceil(_local_8 / _input_1.width);
            }
            this._lastContentPos.x = this._content.position.x;
            this._lastContentPos.y = this._content.position.y;
            this._bindEvent();
          }
          function _createImplementation_(_input_7, _input_8, _input_9) {
            var _local_5 = _input_7.addComponent(_n_);
            _local_5.scrollView = _input_8 || _local_5.scrollView;
            _local_5.cellSize = _input_9;
            _local_5.initialize(_input_8, _input_9);
            return _local_5;
          }
          function _setOffPosImplementation_(_input_5, _input_6) {
            this.offPos.x = _input_5;
            this.offPos.y = _input_6;
          }
          function _setUpdateDirectionImplementation_(_input_4) {
            this.updateDirection = _input_4;
          }
          function _setIsNeedCheckHideImplementation_(_input_3) {
            this.isNeedCheckHide = _input_3;
          }
          function _setItemOffPosImplementation_(_input_, _input_2) {
            this.itemOffPos.x = _input_;
            this.itemOffPos.y = _input_2;
          }
          function _startImplementation_() {}
          function _n_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            (_local_ = _input_35.call.apply(_input_35, [this].concat(_local_3)) || this).scrollView = null;
            _local_.template = null;
            _local_.cellSize = _local_82(0, 0);
            _local_.direction = _local_66.VERTICAL;
            _local_.spawnCount = 0;
            _local_.spacing = 0;
            _local_._createFun = null;
            _local_._updateFunc = null;
            _local_._targetFunc = null;
            _local_._createEndFun = null;
            _local_._items = [];
            _local_._content = null;
            _local_._lastContentPos = _local_74(0, 0);
            _local_._inited = !1;
            _local_._nodePool = [];
            _local_.datas = [];
            _local_.generateArr = [];
            _local_.temVec3 = [new _local_80(), new _local_80(), new _local_80(), new _local_80()];
            _local_.scrollRect = null;
            _local_.isCanUpdateActive = !1;
            _local_.offPos = new _local_80(0, 0);
            _local_.itemOffPos = new _local_80(0, 0);
            _local_.updateDirection = null;
            _local_.isNeedCheckHide = !0;
            return _local_;
          }
          _local_68(_n_, _input_35);
          var _local_63 = _n_.prototype;
          _local_63.start = _startImplementation_;
          _local_63.setItemOffPos = _setItemOffPosImplementation_;
          _local_63.setIsNeedCheckHide = _setIsNeedCheckHideImplementation_;
          _local_63.setUpdateDirection = _setUpdateDirectionImplementation_;
          _local_63.setOffPos = _setOffPosImplementation_;
          _n_.create = _createImplementation_;
          _local_63.initialize = _initializeImplementation_;
          _local_63.setSpacing = _setSpacingImplementation_;
          _local_63._bindEvent = _bindEventImplementation_;
          _local_63.bindData = _bindDataImplementation_;
          _local_63.addItems = _addItemsImplementation_;
          _local_63.update = _updateImplementation_;
          _local_63.hideAllItem = _hideAllItemImplementation_;
          _local_63.updateItem = _updateItemImplementation_;
          _local_63.getPositionInView = _getPositionInViewImplementation_;
          _local_63.scrollEvent = _scrollEventImplementation_;
          _local_63.onScroll = _onScrollImplementation_;
          _local_63.getScrollRect = _getScrollRectImplementation_;
          _local_63.checkItem = _checkItemImplementation_;
          _local_63.setCurrentIndex = _setCurrentIndexImplementation_;
          _local_63.updateItemToIndex = _updateItemToIndexImplementation_;
          _local_63.setContentOffset = _setContentOffsetImplementation_;
          _local_63.getContentOffset = _getContentOffsetImplementation_;
          _local_63.setCreateCell = _setCreateCellImplementation_;
          _local_63.setUpdateCell = _setUpdateCellImplementation_;
          _local_63.setTargetFunc = _setTargetFuncImplementation_;
          _local_63.setCreateEndCell = _setCreateEndCellImplementation_;
          _local_63.getCellSize = _getCellSizeImplementation_;
          _local_63.setCellSize = _setCellSizeImplementation_;
          _local_63.getCellAtIndex = _getCellAtIndexImplementation_;
          _local_63.getItemPosition = _getItemPositionImplementation_;
          _local_63.removeAllVisableChildren = _removeAllVisableChildrenImplementation_;
          _local_63.onDestroy = _onDestroyImplementation_;
          _local_63.updateItems = _updateItemsImplementation_;
          return _n_;
        }(_local_81)) || _local_64);
        _local_69._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/remoteSpritFrame.ts
window.__heyiheRuntimeModules.registerModule106 = function (System, _input_19) {
  "use strict";

  System.register("chunks:///_virtual/remoteSpritFrame.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./resources.ts"], function (_input_18) {
    var _local_12;
    var _local_13;
    var _local_14;
    var _local_15;
    var _local_16;
    var _local_17;
    var _local_18;
    return {
      setters: [function (_input_17) {
        _local_12 = _input_17.asyncToGenerator;
      }, function (_input_16) {
        _local_13 = _input_16.cclegacy;
        _local_14 = _input_16.isValid;
        _local_15 = _input_16.Node;
        _local_16 = _input_16.SpriteFrame;
        _local_17 = _input_16.Texture2D;
      }, function (_input_15) {
        _local_18 = _input_15.res;
      }],
      execute: function () {
        _local_13._RF.push({}, "47343qWDB1H2ZvjLbKG/BZP", "remoteSpritFrame", void 0);
        _input_18("remoteSpritFrame", new (function () {
          function _nodeDestroyCallImplementation_(_input_14) {
            if (_input_14 && "remoteLoadPath" in _input_14) {
              var _local_1 = _input_14.remoteLoadPath;
              if (_local_1 && "string" == typeof _local_1) {
                this.deletOldFrameByPath(_local_1);
              }
            }
          }
          function _registerNodeDestoryImplementation_(_input_12, _input_13) {
            _input_12.node.remoteLoadPath = _input_13;
            _input_12.node.on(_local_15.EventType.NODE_DESTROYED, this.nodeDestroyCall, this);
          }
          function _deletOldFrameByPathImplementation_(_input_10, _input_11) {
            if (void 0 === _input_11 && (_input_11 = !0), this.spriteFrameCacheMap.has(_input_10)) {
              var _local_9;
              var _local_0 = this.spriteFrameCacheMap.get(_input_10);
              if (!(null == (_local_9 = _local_0))) {
                _local_9.decRef(!0);
              }
              if (_local_0.refCount <= 0 && _input_11) {
                this.destroyFrame(_input_10, _local_0);
                _local_0 = null;
              }
            }
          }
          function _deletOldFrameBySpriteFrameImplementation_(_input_0, _input_1) {
            if (_input_0.node.hasEventListener(_local_15.EventType.NODE_DESTROYED, this.nodeDestroyCall, this) && _local_14(_input_0) && _input_0.spriteFrame && "remoteLoadPath" in _input_0.spriteFrame) {
              var _local_8 = _input_0.spriteFrame.remoteLoadPath;
              if (_local_8 && "string" == typeof _local_8) {
                this.deletOldFrameByPath(_local_8, _local_8 !== _input_1);
              }
            }
          }
          function _destroyFrameImplementation_(_input_8, _input_9) {
            this.spriteFrameCacheMap.delete(_input_8);
            var _local_5;
            var _local_6;
            var _local_7 = null == (_local_5 = _input_9.original) ? void 0 : _local_5._texture;
            if (!_local_7 && _input_9.packable) {
              _local_7 = _input_9.texture;
            }
            if (_local_7) {
              if (!(null == (_local_6 = _local_7.image))) {
                _local_6.decRef();
              }
              _local_7.destroy();
            }
            _input_9.destroy();
          }
          function _isLoadSamePathImplementation_(_input_6, _input_7) {
            if (this.spriteFrameCacheMap.has(_input_6) && _local_14(_input_7)) {
              this.deletOldFrameBySpriteFrame(_input_7, _input_6);
              var _local_4 = this.spriteFrameCacheMap.get(_input_6);
              _local_4.addRef();
              _input_7.spriteFrame = _local_4;
              this.registerNodeDestory(_input_7, _input_6);
              return !0;
            }
            return !1;
          }
          function _e_() {
            this.spriteFrameCacheMap = new Map();
          }
          var _local_10;
          var _local_11 = _e_.prototype;
          _local_11.load = (_local_10 = _local_12(function (_input_4, _input_5) {
            var _local_;
            var _local_2;
            var _local_3;
            return _input_19._(this, function (_input_3) {
              switch (_input_3.label) {
                case 0:
                  if (!(_input_5 && _input_5.isValid)) return [3, 5];
                  if (this.isLoadSamePath(_input_4, _input_5)) return [3, 4];
                  _input_3.label = 1;
                case 1:
                  _input_3.trys.push([1, 3,, 4]);
                  return [4, _local_18.loadRemote(_input_4)];
                case 2:
                  if (_local_ = _input_3.sent(), !_local_14(_input_5) || !_input_5.isValid) return [2];
                  if (_local_ && _local_.width > 0 && _local_.height > 0) {
                    if (this.isLoadSamePath(_input_4, _input_5)) return [2];
                    _local_2 = new _local_16();
                    (_local_3 = new _local_17()).image = _local_;
                    _local_2.texture = _local_3;
                    this.deletOldFrameBySpriteFrame(_input_5, _input_4);
                    _local_.addRef();
                    _local_2.addRef();
                    _local_2.remoteLoadPath = _input_4;
                    _input_5.spriteFrame = _local_2;
                    this.spriteFrameCacheMap.set(_input_4, _local_2);
                    this.registerNodeDestory(_input_5, _input_4);
                  }
                  return [3, 4];
                case 3:
                  console.error("remoteSpritFrame load:", _input_3.sent());
                  return [3, 4];
                case 4:
                  return [3, 6];
                case 5:
                  console.error("remoteSpritFrame load error");
                  _input_3.label = 6;
                case 6:
                  return [2];
              }
            });
          }), function (_input_, _input_2) {
            return _local_10.apply(this, arguments);
          });
          _local_11.isLoadSamePath = _isLoadSamePathImplementation_;
          _local_11.destroyFrame = _destroyFrameImplementation_;
          _local_11.deletOldFrameBySpriteFrame = _deletOldFrameBySpriteFrameImplementation_;
          _local_11.deletOldFrameByPath = _deletOldFrameByPathImplementation_;
          _local_11.registerNodeDestory = _registerNodeDestoryImplementation_;
          _local_11.nodeDestroyCall = _nodeDestroyCallImplementation_;
          return _e_;
        }())());
        _local_13._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/Script_bundle
window.__heyiheRuntimeModules.registerModule107 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/Script_bundle", ["./GPRoundBoxAssembler.ts", "./GPRoundBoxSprite.ts", "./ListView.ts", "./PolygonSprite.ts", "./PolygonSpriteAssembler.ts", "./animCallBack.ts", "./httpMsg.ts", "./remoteSpritFrame.ts", "./game.ts", "./gameGuide.ts", "./gameInfo.ts", "./gameItem.ts", "./gameLvl.ts", "./gameMap.ts", "./gamePiecePolygon.ts", "./gamePosition.ts", "./gameTime.ts", "./mergeParticle.ts", "./pieceGroup.ts", "./pieceHolePartition.ts", "./touchRoadTip.ts", "./addTimePanel.ts", "./developPanel.ts", "./getEnergyPanel.ts", "./getPropPanel.ts", "./losePanel.ts", "./settingPanel.ts", "./sidebarPanel.ts", "./transitionPanel.ts", "./winPanel.ts"], function () {
    return {
      setters: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      execute: function () {}
    };
  });
};

// chunks:///_virtual/touchRoadTip.ts
window.__heyiheRuntimeModules.registerModule110 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/touchRoadTip.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (_input_7) {
    var _local_20;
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
    return {
      setters: [function (_input_6) {
        _local_20 = _input_6.applyDecoratedDescriptor;
        _local_21 = _input_6.inheritsLoose;
        _local_22 = _input_6.initializerDefineProperty;
        _local_23 = _input_6.assertThisInitialized;
      }, function (_input_5) {
        _local_24 = _input_5.cclegacy;
        _local_25 = _input_5._decorator;
        _local_26 = _input_5.Node;
        _local_27 = _input_5.Vec3;
        _local_28 = _input_5.UITransform;
        _local_29 = _input_5.Widget;
        _local_30 = _input_5.Component;
      }],
      execute: function () {
        _local_24._RF.push({}, "e1c9b8LzqpK5qR/IdV13sk2", "touchRoadTip", void 0);
        var _local_14;
        var _local_15;
        var _local_16;
        var _local_17;
        var _local_18 = _local_25.ccclass;
        var _local_19 = _local_25.property;
        _input_7("touchRoadTip", (_local_14 = _local_18("touchRoadTip"), _local_15 = _local_19(_local_26), _local_14((_local_17 = _local_20((_local_16 = function (_input_4) {
          function _onTouchEndImplementation_(_input_3) {
            if (_input_3.getID() === this.touchId) {
              this.touchId = -1;
            }
          }
          function _onTouchMoveImplementation_(_input_2) {
            var _local_1;
            if (_input_2.getID() === this.touchId && this.tipNode) {
              var _local_10 = null == (_local_1 = this.tipNode.parent) ? void 0 : _local_1.getComponent(_local_28);
              if (_local_10) {
                var _local_11 = _input_2.getUILocation();
                var _local_12 = _local_10.convertToNodeSpaceAR(new _local_27(_local_11.x, _local_11.y, 0));
                this.tipNode.setPosition(_local_12.x + this.dragOffset.x, _local_12.y + this.dragOffset.y, this.dragOffset.z);
              }
            }
          }
          function _onTouchStartImplementation_(_input_) {
            var _local_5;
            if (-1 === this.touchId && this.tipNode) {
              var _local_6 = null == (_local_5 = this.tipNode.parent) ? void 0 : _local_5.getComponent(_local_28);
              if (_local_6) {
                var _local_7 = _input_.getUILocation();
                var _local_8 = _local_6.convertToNodeSpaceAR(new _local_27(_local_7.x, _local_7.y, 0));
                var _local_9 = this.tipNode.position;
                this.dragOffset.set(_local_9.x - _local_8.x, _local_9.y - _local_8.y, _local_9.z);
                this.touchId = _input_.getID();
                var _local_0 = this.tipNode.getComponent(_local_29);
                if (_local_0) {
                  _local_0.enabled = !1;
                }
              }
            }
          }
          function _onDisableImplementation_() {
            this.node.off(_local_26.EventType.TOUCH_START, this.onTouchStart, this);
            this.node.off(_local_26.EventType.TOUCH_MOVE, this.onTouchMove, this);
            this.node.off(_local_26.EventType.TOUCH_END, this.onTouchEnd, this);
            this.node.off(_local_26.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
            this.touchId = -1;
          }
          function _onEnableImplementation_() {
            this.node.on(_local_26.EventType.TOUCH_START, this.onTouchStart, this);
            this.node.on(_local_26.EventType.TOUCH_MOVE, this.onTouchMove, this);
            this.node.on(_local_26.EventType.TOUCH_END, this.onTouchEnd, this);
            this.node.on(_local_26.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
          }
          function _t_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_4.call.apply(_input_4, [this].concat(_local_3)) || this;
            _local_22(_local_, "tipNode", _local_17, _local_23(_local_));
            _local_.touchId = -1;
            _local_.dragOffset = new _local_27();
            return _local_;
          }
          _local_21(_t_, _input_4);
          var _local_13 = _t_.prototype;
          _local_13.onEnable = _onEnableImplementation_;
          _local_13.onDisable = _onDisableImplementation_;
          _local_13.onTouchStart = _onTouchStartImplementation_;
          _local_13.onTouchMove = _onTouchMoveImplementation_;
          _local_13.onTouchEnd = _onTouchEndImplementation_;
          return _t_;
        }(_local_30)).prototype, "tipNode", [_local_15], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_16)) || _local_16));
        _local_24._RF.pop();
      }
    };
  });
};
