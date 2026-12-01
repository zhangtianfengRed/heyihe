window.__heyiheRuntimeModules = window.__heyiheRuntimeModules || {};
// chunks:///_virtual/loading.ts
window.__heyiheRuntimeModules.registerModule022 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/loading.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (_input_6) {
    var _local_12;
    var _local_13;
    var _local_14;
    var _local_15;
    var _local_16;
    var _local_17;
    var _local_18;
    var _local_19;
    var _local_20;
    return {
      setters: [function (_input_5) {
        _local_12 = _input_5.applyDecoratedDescriptor;
        _local_13 = _input_5.inheritsLoose;
        _local_14 = _input_5.initializerDefineProperty;
        _local_15 = _input_5.assertThisInitialized;
      }, function (_input_4) {
        _local_16 = _input_4.cclegacy;
        _local_17 = _input_4._decorator;
        _local_18 = _input_4.Node;
        _local_19 = _input_4.Label;
        _local_20 = _input_4.Component;
      }],
      execute: function () {
        _local_16._RF.push({}, "8226egKoHtDkaW0f+MIR2lm", "loading", void 0);
        var _local_6;
        var _local_7;
        var _local_8;
        var _local_9;
        var _local_0;
        var _local_1;
        var _local_10 = _local_17.ccclass;
        var _local_11 = _local_17.property;
        _input_6("loading", (_local_6 = _local_10("loading"), _local_7 = _local_11(_local_18), _local_8 = _local_11(_local_19), _local_6((_local_0 = _local_12((_local_9 = function (_input_3) {
          function _updateImplementation_(_input_2) {
            this.loading_rotate += 220 * _input_2;
            this.loading.setRotationFromEuler(0, 0, -this.loading_rotate % 360);
            if (this.loading_rotate > 360) {
              this.loading_rotate -= 360;
            }
          }
          function _setStringImplementation_(_input_) {
            this.curLabel.string = _input_ && "string" == typeof _input_ ? _input_ : "加载中";
          }
          function _t_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_3.call.apply(_input_3, [this].concat(_local_3)) || this;
            _local_14(_local_, "loading", _local_0, _local_15(_local_));
            _local_14(_local_, "curLabel", _local_1, _local_15(_local_));
            _local_.loading_rotate = 0;
            return _local_;
          }
          _local_13(_t_, _input_3);
          var _local_5 = _t_.prototype;
          _local_5.setString = _setStringImplementation_;
          _local_5.update = _updateImplementation_;
          return _t_;
        }(_local_20)).prototype, "loading", [_local_7], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_1 = _local_12(_local_9.prototype, "curLabel", [_local_8], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_9)) || _local_9));
        _local_16._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/loadLayer.ts
window.__heyiheRuntimeModules.registerModule023 = function (System, _input_30, _input_31) {
  "use strict";

  System.register("chunks:///_virtual/loadLayer.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./platform.ts", "./env.ts", "./layer-manager.ts", "./base-layer.ts", "./CCCExtension.ts", "./user-data.ts", "./common.ts", "./resources.ts", "./main.ts", "./player-info.ts"], function (_input_29) {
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
    return {
      setters: [function (_input_28) {
        _local_32 = _input_28.inheritsLoose;
        _local_33 = _input_28.asyncToGenerator;
      }, function (_input_27) {
        _local_34 = _input_27.cclegacy;
        _local_35 = _input_27._decorator;
        _local_36 = _input_27.assetManager;
        _local_37 = _input_27.director;
        _local_38 = _input_27.Director;
        _local_39 = _input_27.Prefab;
      }, function (_input_26) {
        _local_40 = _input_26.platform;
      }, function (_input_25) {
        _local_41 = _input_25.EnvMode;
        _local_42 = _input_25.env;
      }, function (_input_24) {
        _local_43 = _input_24.LayerManager;
      }, function (_input_23) {
        _local_44 = _input_23.default;
      }, function (_input_22) {
        _local_45 = _input_22.default;
      }, function (_input_21) {
        _local_46 = _input_21.userData;
      }, function (_input_20) {
        _local_47 = _input_20.sleep;
      }, function (_input_19) {
        _local_48 = _input_19.res;
      }, function (_input_18) {
        _local_49 = _input_18.default;
      }, function (_input_17) {
        _local_50 = _input_17.playerInfo;
      }],
      execute: function () {
        _local_34._RF.push({}, "86d32ce+EtJLoc72TRP6kow", "loadLayer", void 0);
        var _local_30;
        var _local_31 = _local_35.ccclass;
        _local_35.property;
        _input_29("loadLayer", _local_31("loadLayer")(_local_30 = function (_input_16) {
          function _reportLoadErrorImplementation_(_input_13, _input_14, _input_15) {
            console.error("failed to initialize load layer", _input_15);
            _local_40.trackEvent("error", {
              type: _input_13,
              message: _input_14
            });
          }
          function _loadScriptBundleAfterFirstFrameImplementation_() {
            return _local_36.getBundle("Script_bundle") ? Promise.resolve() : new Promise(function (_input_11, _input_12) {
              _local_37.once(_local_38.EVENT_AFTER_DRAW, function () {
                if (_local_36.getBundle("Script_bundle")) _input_11();else try {
                  _local_36.loadBundle("Script_bundle", function (_input_1, _input_10) {
                    if (_input_1 || !_input_10) {
                      _input_12(null != _input_1 ? _input_1 : Error("Script_bundle load returned no bundle"));
                    } else {
                      _input_11();
                    }
                  });
                } catch (_local_23) {
                  _input_12(_local_23);
                }
              });
            });
          }
          function _startImplementation_() {
            this.login();
          }
          function _onLoadImplementation_() {
            function _logImplementation_() {}
            _local_45.init();
            if (_local_41.TEST !== _local_42.mode) {
              console.log = _logImplementation_;
            }
            _local_40.initSDK();
          }
          function _i_() {
            return _input_16.apply(this, arguments) || this;
          }
          _local_32(_i_, _input_16);
          var _local_24;
          var _local_25;
          var _local_26;
          var _local_27;
          var _local_28;
          var _local_29 = _i_.prototype;
          _local_29.onLoad = _onLoadImplementation_;
          _local_29.start = _startImplementation_;
          _local_29.login = (_local_24 = _local_33(function () {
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
            var _local_17;
            var _local_18;
            var _local_19;
            var _local_20;
            var _local_21;
            var _local_22;
            return _input_30._(this, function (_input_0) {
              switch (_input_0.label) {
                case 0:
                  return [4, Promise.all([(_local_6 = function (_input_9) {
                    return _input_9.then(function (_input_8) {
                      return {
                        status: "fulfilled",
                        value: _input_8
                      };
                    }, function (_input_7) {
                      return {
                        status: "rejected",
                        reason: _input_7
                      };
                    });
                  })(this.loginWithRetry()), _local_6(this.loadScriptBundleAfterFirstFrame()), _local_6(this.preloadMainLayer()), _local_6(this.loadJson())])];
                case 1:
                  if (_local_8 = (_local_7 = _input_0.sent())[0], _local_9 = _local_7[1], _local_0 = _local_7[2], _local_1 = _local_7[3], "rejected" !== _local_8.status) return [3, 3];
                  _local_10 = _local_8.reason;
                  this.reportLoadError("loginServer", _input_31._(_local_10, Error) ? _local_10.message : String(_local_10), _local_10);
                  return [4, this.showFailureModal("登录服务器失败，请稍后重试")];
                case 2:
                  return [2, void _input_0.sent()];
                case 3:
                  if (!(_local_11 = _local_8.value)) return [3, 9];
                  for (_local_12 = !1, _local_13 = 0, _local_14 = [{
                    type: "loadScriptBundle",
                    result: _local_9
                  }, {
                    type: "preloadMainLayer",
                    result: _local_0
                  }, {
                    type: "loadJson",
                    result: _local_1
                  }]; _local_13 < _local_14.length; _local_13++) {
                    _local_16 = (_local_15 = _local_14[_local_13]).type;
                    if ("rejected" === (_local_17 = _local_15.result).status) {
                      _local_18 = _local_17.reason;
                      this.reportLoadError(_local_16, _input_31._(_local_18, Error) ? _local_18.message : String(_local_18), _local_18);
                      _local_12 = !0;
                    }
                  }
                  if (!_local_12) return [3, 5];
                  return [4, this.showFailureModal("加载登录资源失败，请稍后重试")];
                case 4:
                case 8:
                  _input_0.sent();
                  return [3, 9];
                case 5:
                  _input_0.trys.push([5, 7,, 9]);
                  console.log("loginData....:", _local_11);
                  _local_46.onLogin(_local_11);
                  if (!(null == _local_49 || null == (_local_19 = _local_49.ins))) {
                    _local_19.updateId();
                  }
                  if (!(null == _local_49 || null == (_local_20 = _local_49.ins))) {
                    _local_20.addToolNode();
                  }
                  _local_40.trackUserSet({
                    level_num: _local_46.currentLevel - 1
                  });
                  _local_40.trackEvent("login", {
                    step: "end_load",
                    level_num: _local_46.currentLevel - 1,
                    scene: _local_46.getLaunchParam("scene", 0) + ""
                  });
                  return [4, _local_43.ins.open("prefab/layer/mainLayer", {}, {
                    mustOpen: !0
                  })];
                case 6:
                  if (!_input_0.sent()) throw Error("failed to open main layer");
                  return [3, 9];
                case 7:
                  _local_21 = _input_0.sent();
                  _local_22 = _input_31._(_local_21, Error) ? _local_21.message : String(_local_21);
                  this.reportLoadError("openMainLayer", _local_22, _local_21);
                  return [4, this.showFailureModal("加载登录资源失败，请稍后重试")];
                case 9:
                  return [2];
              }
            });
          }), _local_24);
          _local_29.loadScriptBundleAfterFirstFrame = _loadScriptBundleAfterFirstFrameImplementation_;
          _local_29.preloadMainLayer = (_local_25 = _local_33(function () {
            return _input_30._(this, function (_input_6) {
              switch (_input_6.label) {
                case 0:
                  return [4, _local_48.preloadBundleAssets("remote", ["prefab/layer/mainLayer"], _local_39)];
                case 1:
                  _input_6.sent();
                  return [2];
              }
            });
          }), _local_25);
          _local_29.loadJson = (_local_26 = _local_33(function () {
            return _input_30._(this, function (_input_5) {
              switch (_input_5.label) {
                case 0:
                  return [4, _local_50.loadJson()];
                case 1:
                  _input_5.sent();
                  return [2];
              }
            });
          }), _local_26);
          _local_29.loginWithRetry = (_local_27 = _local_33(function () {
            var _local_2;
            var _local_3;
            var _local_4;
            var _local_5;
            return _input_30._(this, function (_input_4) {
              switch (_input_4.label) {
                case 0:
                  _local_2 = Error("platform login returned empty data");
                  _local_3 = 0;
                  _input_4.label = 1;
                case 1:
                  if (!(_local_3 < 3)) return [3, 8];
                  _input_4.label = 2;
                case 2:
                  _input_4.trys.push([2, 4,, 7]);
                  return [4, _local_40.login()];
                case 3:
                  if (!(_local_4 = _input_4.sent())) throw Error("platform login returned empty data");
                  return [2, _local_4];
                case 4:
                  if (_local_2 = _input_4.sent(), !(_local_3 < 2)) return [3, 6];
                  return [4, _local_47(1)];
                case 5:
                  _input_4.sent();
                  _input_4.label = 6;
                case 6:
                  return [3, 7];
                case 7:
                  _local_3++;
                  return [3, 1];
                case 8:
                  _local_5 = _input_31._(_local_2, Error) ? _local_2.message : String(_local_2);
                  this.reportLoadError("loginServer", _local_5, _local_2);
                  return [4, this.showFailureModal("登录服务器失败，请稍后重试")];
                case 9:
                  return [2, (_input_4.sent(), null)];
              }
            });
          }), _local_27);
          _local_29.reportLoadError = _reportLoadErrorImplementation_;
          _local_29.showFailureModal = (_local_28 = _local_33(function (_input_3) {
            var _local_;
            return _input_30._(this, function (_input_2) {
              switch (_input_2.label) {
                case 0:
                  _input_2.trys.push([0, 4,, 5]);
                  return [4, _local_40.showModal({
                    title: "提示",
                    content: _input_3,
                    confirmText: "确定",
                    showClose: !1
                  })];
                case 1:
                  if (!_input_2.sent()) return [3, 3];
                  _local_40.setStorage(_local_46.clearCacheKey, !0);
                  return [4, _local_47(.6)];
                case 2:
                  _input_2.sent();
                  _local_40.refreshGame();
                  _input_2.label = 3;
                case 3:
                  return [3, 5];
                case 4:
                  _local_ = _input_2.sent();
                  this.reportLoadError("loadLayerFailureModal", _input_31._(_local_, Error) ? _local_.message : String(_local_), _local_);
                  return [3, 5];
                case 5:
                  return [2];
              }
            });
          }), function (_input_) {
            return _local_28.apply(this, arguments);
          });
          return _i_;
        }(_local_44)) || _local_30);
        _local_34._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/main.ts
window.__heyiheRuntimeModules.registerModule024 = function (System, _input_27) {
  "use strict";

  System.register("chunks:///_virtual/main.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./layer-manager.ts", "./env.ts", "./user-data.ts", "./common.ts", "./platform.ts", "./resources.ts", "./loading.ts", "./events.ts", "./toolGmNode.ts", "./newOneLine.ts", "./player-info.ts"], function (_input_26) {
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
    var _local_63;
    var _local_64;
    var _local_65;
    var _local_66;
    var _local_67;
    var _local_68;
    var _local_69;
    return {
      setters: [function (_input_25) {
        _local_41 = _input_25.applyDecoratedDescriptor;
        _local_42 = _input_25.inheritsLoose;
        _local_43 = _input_25.initializerDefineProperty;
        _local_44 = _input_25.assertThisInitialized;
        _local_45 = _input_25.asyncToGenerator;
      }, function (_input_24) {
        _local_46 = _input_24.cclegacy;
        _local_47 = _input_24._decorator;
        _local_48 = _input_24.Label;
        _local_49 = _input_24.Camera;
        _local_50 = _input_24.SafeArea;
        _local_51 = _input_24.view;
        _local_52 = _input_24.ResolutionPolicy;
        _local_53 = _input_24.Component;
        _local_54 = _input_24.assetManager;
      }, function (_input_23) {
        _local_55 = _input_23.LayerManager;
      }, function (_input_22) {
        _local_56 = _input_22.env;
        _local_57 = _input_22.EnvMode;
      }, function (_input_21) {
        _local_58 = _input_21.userData;
      }, function (_input_20) {
        _local_59 = _input_20.disableAllTouch;
        _local_60 = _input_20.sleep;
      }, function (_input_19) {
        _local_61 = _input_19.platform;
      }, function (_input_18) {
        _local_62 = _input_18.res;
      }, function (_input_17) {
        _local_63 = _input_17.loading;
      }, function (_input_16) {
        _local_64 = _input_16.platformEvent;
        _local_65 = _input_16.panelEvent;
        _local_66 = _input_16.operEvent;
      }, function (_input_15) {
        _local_67 = _input_15.toolGmNode;
      }, function (_input_14) {
        _local_68 = _input_14.newOneLine;
      }, function (_input_13) {
        _local_69 = _input_13.playerInfo;
      }],
      execute: function () {
        _local_46._RF.push({}, "a2cf4UedAJJ7J5NBCjQNKla", "main", void 0);
        var _local_30;
        var _local_31;
        var _local_32;
        var _local_33;
        var _local_34;
        var _local_35;
        var _local_36;
        var _local_37;
        var _local_38;
        var _local_39 = _local_47.ccclass;
        var _local_40 = _local_47.property;
        _input_26("default", (_local_30 = _local_40(_local_48), _local_31 = _local_40(_local_48), _local_32 = _local_40(_local_49), _local_33 = _local_40(_local_50), _local_39(((_local_38 = function (_input_12) {
          function _startUpdateTimeImplementation_() {
            var _local_23;
            if (!(null == (_local_23 = this.getComponent(_local_68)))) {
              _local_23.startUpdateTime();
            }
          }
          function _onOperEventImplementation_(_input_11) {
            var _local_22;
            if (_input_11) {
              if (!(null == (_local_22 = _local_55.ins) || null == (_local_22 = _local_22.getCurrentLayer()))) {
                _local_22.onOperEvent(_input_11);
              }
            }
          }
          function _onPanelEventImplementation_(_input_10) {
            var _local_21;
            if (_input_10) {
              if (!(null == (_local_21 = _local_55.ins) || null == (_local_21 = _local_21.getCurrentLayer()))) {
                _local_21.onPanelEvent(_input_10);
              }
            }
          }
          function _onPlatformEventImplementation_(_input_1) {
            var _local_19;
            var _local_20;
            if (_input_1) {
              if (!(null == (_local_19 = _local_55.ins) || null == (_local_19 = _local_19.getCurrentLayer()))) {
                _local_19.onPlatformEvent(_input_1);
              }
              if (!_input_1.onShow) {
                if (_input_1.onHide) {
                  if (!(null == (_local_20 = this.getComponent(_local_68)))) {
                    _local_20.trackUserOneLineTime();
                  }
                }
              }
            }
          }
          function _onDisableImplementation_() {
            var _local_16;
            var _local_17;
            var _local_18;
            if (!(null == (_local_16 = this.platformEventHandler))) {
              _local_16.call(this);
            }
            this.platformEventHandler = null;
            if (!(null == (_local_17 = this.panelEventHandler))) {
              _local_17.call(this);
            }
            this.panelEventHandler = null;
            if (!(null == (_local_18 = this.operEventHandler))) {
              _local_18.call(this);
            }
            this.operEventHandler = null;
          }
          function _onEnableImplementation_() {
            if (!this.platformEventHandler) {
              this.platformEventHandler = _local_64.on(this.onPlatformEvent.bind(this));
            }
            if (!this.panelEventHandler) {
              this.panelEventHandler = _local_65.on(this.onPanelEvent.bind(this));
            }
            if (!this.operEventHandler) {
              this.operEventHandler = _local_66.on(this.onOperEvent.bind(this));
            }
          }
          function _hideLoadingImplementation_() {
            this.isShowLoading = !1;
            if (this.curLoading) {
              this.curLoading.node.active = !1;
            }
          }
          function _showLoadingImplementation_(_input_0) {
            if (this.isShowLoading = !0, this.curLoading) {
              this.curLoading.setString(_input_0);
              return void (this.curLoading.node.active = !0);
            }
            this.loadLoading(_input_0);
          }
          function _onDestroyImplementation_() {
            _t_.ins = null;
          }
          function _updateIdImplementation_() {
            this.idLabel.string = "ID:" + _local_58.getUid();
          }
          function _resolutionImplementation_() {
            var _local_15 = _local_51.getVisibleSize();
            if (_local_15.width / _local_15.height <= 720 / 1560) {
              _local_51.setResolutionPolicy(_local_52.FIXED_WIDTH);
            } else {
              _local_51.setResolutionPolicy(_local_52.FIXED_HEIGHT);
            }
          }
          function _setToolGmImplementation_(_input_8, _input_9) {
            if (this.toolNode) {
              this.toolNode.active = _input_8;
              var _local_14 = this.toolNode.getComponent(_local_67);
              if (_local_14) {
                _local_14.showIds(_input_9);
              }
            }
          }
          function _isHaveToolNodeImplementation_() {
            return !!this.toolNode;
          }
          function _onLoadImplementation_() {
            var _local_13 = this;
            _local_59(!1, !0);
            _t_.ins = this;
            this.enabled = !0;
            this.verLabel.string = _local_56.version;
            this.updateId();
            this.scheduleOnce(function () {
              _local_13.resolution();
            }, 0);
          }
          function _t_() {
            for (var _local_1, _local_10 = arguments.length, _local_11 = Array(_local_10), _local_12 = 0; _local_12 < _local_10; _local_12++) _local_11[_local_12] = arguments[_local_12];
            _local_1 = _input_12.call.apply(_input_12, [this].concat(_local_11)) || this;
            _local_43(_local_1, "idLabel", _local_34, _local_44(_local_1));
            _local_43(_local_1, "verLabel", _local_35, _local_44(_local_1));
            _local_43(_local_1, "mainCamera", _local_36, _local_44(_local_1));
            _local_43(_local_1, "safe", _local_37, _local_44(_local_1));
            _local_1.isShowLoading = !1;
            _local_1.curLoading = null;
            _local_1.isLoad = !1;
            _local_1.platformEventHandler = null;
            _local_1.panelEventHandler = null;
            _local_1.operEventHandler = null;
            _local_1.toolNode = null;
            return _local_1;
          }
          _local_42(_t_, _input_12);
          var _local_24;
          var _local_25;
          var _local_26;
          var _local_27;
          var _local_28;
          var _local_29 = _t_.prototype;
          _local_29.onLoad = _onLoadImplementation_;
          _local_29.start = (_local_24 = _local_45(function () {
            var _local_0;
            return _input_27._(this, function (_input_7) {
              switch (_input_7.label) {
                case 0:
                  _input_7.trys.push([0, 2,, 3]);
                  return [4, this.clearCache()];
                case 1:
                  _input_7.sent();
                  return [3, 3];
                case 2:
                  _local_0 = _input_7.sent();
                  _local_61.trackEvent("error", {
                    type: "clearCache",
                    message: _local_62.stringifyError(_local_0)
                  });
                  return [3, 3];
                case 3:
                  _local_55.ins.open("prefab/layer/loadLayer", {}, {
                    mustOpen: !0
                  });
                  this.addGmNode();
                  this.addToolNode();
                  return [2];
              }
            });
          }), _local_24);
          _local_29.addGmNode = (_local_25 = _local_45(function () {
            var _local_9;
            return _input_27._(this, function (_input_6) {
              switch (_input_6.label) {
                case 0:
                  if (_local_56.mode !== _local_57.TEST) return [3, 3];
                  return [4, _local_60(1, this)];
                case 1:
                  _input_6.sent();
                  return [4, _local_62.loadNode("/prefab/gmManager", this, {
                    bundle: "gm"
                  })];
                case 2:
                  if ((_local_9 = _input_6.sent()) && _local_9.isValid) {
                    _local_9.parent = this.node;
                  }
                  _input_6.label = 3;
                case 3:
                  return [2];
              }
            });
          }), _local_25);
          _local_29.addToolNode = (_local_26 = _local_45(function () {
            var _local_4;
            var _local_5;
            var _local_6;
            var _local_7;
            var _local_8;
            return _input_27._(this, function (_input_5) {
              switch (_input_5.label) {
                case 0:
                  if (_local_4 = !(_local_56.mode === _local_57.TEST || _local_56.noAds), _local_58.getPropByKey("zhubo") >= 1 && (_local_4 = !1), _local_4 || this.toolNode) return [3, 2];
                  _local_6 = this;
                  _local_7 = "toolNode";
                  return [4, _local_62.loadNode("prefab/common/toolGmNode", this)];
                case 1:
                  if (_local_6[_local_7] = _input_5.sent(), !this.toolNode) return [2, (null == (_local_5 = this.toolNode) || _local_5.destroy(), void (this.toolNode = null))];
                  this.toolNode.parent = this.node;
                  _local_8 = this.toolNode.getComponent(_local_67);
                  if (_local_69.isGame) {
                    if (_local_8) {
                      _local_8.init([0, 1, 3, 4, 5, 6, 7]);
                    }
                  } else {
                    if (_local_8) {
                      _local_8.init([1]);
                    }
                  }
                  _input_5.label = 2;
                case 2:
                  return [2];
              }
            });
          }), _local_26);
          _local_29.isHaveToolNode = _isHaveToolNodeImplementation_;
          _local_29.setToolGm = _setToolGmImplementation_;
          _local_29.resolution = _resolutionImplementation_;
          _local_29.clearCache = (_local_27 = _local_45(function () {
            var _local_2;
            var _local_3;
            return _input_27._(this, function (_input_4) {
              switch (_input_4.label) {
                case 0:
                  if (!(null != _local_61 && _local_61.getStorage(_local_58.clearCacheKey))) return [3, 5];
                  _input_4.label = 1;
                case 1:
                  _input_4.trys.push([1, 3,, 4]);
                  _local_61.showLoading("资源检测中");
                  return [4, _local_61.clearCache()];
                case 2:
                  _input_4.sent();
                  return [3, 4];
                case 3:
                  _local_3 = _input_4.sent();
                  _local_61.trackEvent("error", {
                    type: "clearCache",
                    message: _local_62.stringifyError(_local_3)
                  });
                  return [3, 4];
                case 4:
                  if (!(null == (_local_2 = _local_54.cacheManager))) {
                    _local_2.clearCache();
                  }
                  _local_61.removeStorage(_local_58.clearCacheKey);
                  _local_61.hideLoading();
                  console.log("删除缓存数据");
                  _input_4.label = 5;
                case 5:
                  return [2];
              }
            });
          }), _local_27);
          _local_29.updateId = _updateIdImplementation_;
          _local_29.onDestroy = _onDestroyImplementation_;
          _local_29.loadLoading = (_local_28 = _local_45(function (_input_3) {
            var _local_;
            return _input_27._(this, function (_input_2) {
              switch (_input_2.label) {
                case 0:
                  if (this.isLoad) return [3, 2];
                  this.isLoad = !0;
                  return [4, _local_62.loadNode("prefab/loading", this)];
                case 1:
                  if ((_local_ = _input_2.sent()) && this.isValid) {
                    _local_.parent = this.node;
                    this.curLoading = _local_.getComponent(_local_63);
                    this.curLoading.setString(_input_3);
                    this.curLoading.node.active = this.isShowLoading;
                  } else {
                    this.isLoad = !1;
                  }
                  _input_2.label = 2;
                case 2:
                  return [2];
              }
            });
          }), function (_input_) {
            return _local_28.apply(this, arguments);
          });
          _local_29.showLoading = _showLoadingImplementation_;
          _local_29.hideLoading = _hideLoadingImplementation_;
          _local_29.onEnable = _onEnableImplementation_;
          _local_29.onDisable = _onDisableImplementation_;
          _local_29.onPlatformEvent = _onPlatformEventImplementation_;
          _local_29.onPanelEvent = _onPanelEventImplementation_;
          _local_29.onOperEvent = _onOperEventImplementation_;
          _local_29.startUpdateTime = _startUpdateTimeImplementation_;
          return _t_;
        }(_local_53)).ins = null, _local_34 = _local_41(_local_38.prototype, "idLabel", [_local_30], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_35 = _local_41(_local_38.prototype, "verLabel", [_local_31], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_36 = _local_41(_local_38.prototype, "mainCamera", [_local_32], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_37 = _local_41(_local_38.prototype, "safe", [_local_33], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_38)) || _local_38));
        _local_46._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/mainLayer.ts
window.__heyiheRuntimeModules.registerModule025 = function (System, _input_22) {
  "use strict";

  System.register("chunks:///_virtual/mainLayer.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-layer.ts", "./panel-manager.ts", "./layer-manager.ts", "./player-info.ts", "./platform.ts", "./platform-const.ts", "./resources.ts", "./gameTicket.ts", "./sound.ts", "./user-data.ts", "./common.ts", "./main.ts"], function (_input_21) {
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
    var _local_35;
    var _local_36;
    var _local_37;
    var _local_38;
    var _local_39;
    var _local_40;
    var _local_41;
    return {
      setters: [function (_input_20) {
        _local_22 = _input_20.applyDecoratedDescriptor;
        _local_23 = _input_20.inheritsLoose;
        _local_24 = _input_20.initializerDefineProperty;
        _local_25 = _input_20.assertThisInitialized;
        _local_26 = _input_20.asyncToGenerator;
      }, function (_input_19) {
        _local_27 = _input_19.cclegacy;
        _local_28 = _input_19._decorator;
        _local_29 = _input_19.Node;
      }, function (_input_18) {
        _local_30 = _input_18.default;
      }, function (_input_17) {
        _local_31 = _input_17.PanelManager;
      }, function (_input_16) {
        _local_32 = _input_16.LayerManager;
      }, function (_input_15) {
        _local_33 = _input_15.playerInfo;
      }, function (_input_14) {
        _local_34 = _input_14.platform;
      }, function (_input_13) {
        _local_35 = _input_13.PlatformCode;
      }, function (_input_12) {
        _local_36 = _input_12.res;
      }, function (_input_11) {
        _local_37 = _input_11.gameTicket;
      }, function (_input_10) {
        _local_38 = _input_10.sound;
      }, function (_input_1) {
        _local_39 = _input_1.userData;
      }, function (_input_0) {
        _local_40 = _input_0.sleep;
      }, function (_input_9) {
        _local_41 = _input_9.default;
      }],
      execute: function () {
        _local_27._RF.push({}, "0672ejcIUFNEKreqgWBUWis", "mainLayer", void 0);
        var _local_14;
        var _local_15;
        var _local_16;
        var _local_17;
        var _local_18;
        var _local_19;
        var _local_20 = _local_28.ccclass;
        var _local_21 = _local_28.property;
        _input_21("mainNode", (_local_14 = _local_20("mainNode"), _local_15 = _local_21(_local_29), _local_16 = _local_21(_local_29), _local_14((_local_18 = _local_22((_local_17 = function (_input_8) {
          function _sidebarImplementation_() {
            _local_31.ins.openOnce(this, "prefab/panel/sidebarPanel", {});
          }
          function _checkSidebarImplementation_() {
            var _local_9 = this;
            if (_local_34.string() == _local_35.Bytedance && tt.checkScene) {
              tt.checkScene({
                scene: "sidebar",
                success: function (_input_7) {
                  _local_9.sidebarBtn.active = !0;
                }
              });
            }
          }
          function _settingClickImplementation_() {
            _local_31.ins.openOnce(this, "prefab/panel/settingMainPanel", {
              isMain: !0
            });
          }
          function _startImplementation_() {
            this.sidebarBtn.active = !1;
            if (_local_33.getLvl() === _local_39.currentLevel) {
              this.toGame();
            } else {
              this.checkSidebar();
              this.loadFunGameTicket();
            }
            this.playBgm();
          }
          function _t_() {
            for (var _local_5, _local_6 = arguments.length, _local_7 = Array(_local_6), _local_8 = 0; _local_8 < _local_6; _local_8++) _local_7[_local_8] = arguments[_local_8];
            _local_5 = _input_8.call.apply(_input_8, [this].concat(_local_7)) || this;
            _local_24(_local_5, "sidebarBtn", _local_18, _local_25(_local_5));
            _local_24(_local_5, "iconNode", _local_19, _local_25(_local_5));
            _local_5.isGoGame = !1;
            _local_5.curTicket = null;
            return _local_5;
          }
          _local_23(_t_, _input_8);
          var _local_0;
          var _local_1;
          var _local_10;
          var _local_11;
          var _local_12;
          var _local_13 = _t_.prototype;
          _local_13.start = _startImplementation_;
          _local_13.playBgm = (_local_0 = _local_26(function () {
            return _input_22._(this, function (_input_6) {
              switch (_input_6.label) {
                case 0:
                  return [4, _local_40(.1, this)];
                case 1:
                  _input_6.sent();
                  _local_38.playBGM();
                  return [2];
              }
            });
          }), _local_0);
          _local_13.loadFunGameTicket = (_local_1 = _local_26(function () {
            var _local_3;
            var _local_4;
            return _input_22._(this, function (_input_5) {
              switch (_input_5.label) {
                case 0:
                  return [4, _local_36.loadNode("prefab/common/gameTicket", this, {
                    mustLoad: !0
                  })];
                case 1:
                  _local_3 = _input_5.sent();
                  if (this.isValid && _local_3 && _local_3.isValid) {
                    _local_4 = _local_3.getComponent(_local_37);
                    _local_3.parent = this.node;
                    _local_4.setTipColorByIdx(1);
                    this.curTicket = _local_4;
                  } else {
                    if (!(null == _local_3)) {
                      _local_3.destroy();
                    }
                  }
                  return [2];
              }
            });
          }), _local_1);
          _local_13.settingClick = _settingClickImplementation_;
          _local_13.goGame = (_local_10 = _local_26(function () {
            var _local_2;
            return _input_22._(this, function (_input_4) {
              _local_2 = this;
              if (!this.isGoGame && this.curTicket && this.curTicket.isValid) {
                this.isGoGame = !0;
                this.curTicket.playReduce(this.iconNode, function (_input_3) {
                  if (_input_3) {
                    _local_2.sendStartLevel();
                  } else {
                    _local_2.isGoGame = !1;
                  }
                }, 1);
              }
              return [2];
            });
          }), _local_10);
          _local_13.sendStartLevel = (_local_11 = _local_26(function () {
            return _input_22._(this, function (_input_2) {
              switch (_input_2.label) {
                case 0:
                  return [4, _local_33.sendStartLevel()];
                case 1:
                  if (!_input_2.sent()) return [2, (_local_39.energy++, void (this.isGoGame = !1))];
                  this.toGame();
                  return [2];
              }
            });
          }), _local_11);
          _local_13.toGame = (_local_12 = _local_26(function () {
            var _local_;
            return _input_22._(this, function (_input_) {
              switch (_input_.label) {
                case 0:
                  _local_41.ins.startUpdateTime();
                  _local_ = [_local_33.getLvlPrefab(), "prefab/panel/transitionPanel"];
                  return [4, _local_32.ins.open("prefab/layer/game", {
                    level: _local_39.currentLevel,
                    code: "game",
                    gameId: 1
                  }, {
                    mustOpen: !0,
                    prefabs: _local_
                  })];
                case 1:
                  if (!_input_.sent()) {
                    this.isGoGame = !1;
                  }
                  return [2];
              }
            });
          }), _local_12);
          _local_13.checkSidebar = _checkSidebarImplementation_;
          _local_13.sidebar = _sidebarImplementation_;
          return _t_;
        }(_local_30)).prototype, "sidebarBtn", [_local_15], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_19 = _local_22(_local_17.prototype, "iconNode", [_local_16], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_17)) || _local_17));
        _local_27._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/modalPanel.ts
window.__heyiheRuntimeModules.registerModule029 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/modalPanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts"], function (_input_6) {
    var _local_23;
    var _local_24;
    var _local_25;
    var _local_26;
    var _local_27;
    var _local_28;
    var _local_29;
    var _local_30;
    return {
      setters: [function (_input_5) {
        _local_23 = _input_5.applyDecoratedDescriptor;
        _local_24 = _input_5.inheritsLoose;
        _local_25 = _input_5.initializerDefineProperty;
        _local_26 = _input_5.assertThisInitialized;
      }, function (_input_4) {
        _local_27 = _input_4.cclegacy;
        _local_28 = _input_4._decorator;
        _local_29 = _input_4.Label;
      }, function (_input_3) {
        _local_30 = _input_3.default;
      }],
      execute: function () {
        _local_27._RF.push({}, "74e68yDTn5HWqvf9FDilM9X", "modalPanel", void 0);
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
        var _local_21 = _local_28.ccclass;
        var _local_22 = _local_28.property;
        _input_6("modalPanel", (_local_11 = _local_21("modalPanel"), _local_12 = _local_22(_local_29), _local_13 = _local_22(_local_29), _local_14 = _local_22(_local_29), _local_15 = _local_22(_local_29), _local_11((_local_17 = _local_23((_local_16 = function (_input_2) {
          function _onSureBtnClickImplementation_() {
            this.setReturnValue(!0);
            this.hide();
          }
          function _onCloseBtnClickImplementation_() {
            this.setReturnValue(!1);
            this.hide();
          }
          function _initImplementation_(_input_) {
            this.titleLabel.string = null != (_local_5 = null == _input_ ? void 0 : _input_.title) ? _local_5 : "提示";
            this.curLabel.string = null != (_local_6 = null == _input_ ? void 0 : _input_.content) ? _local_6 : "";
            this.closeBtnLabel.string = null != (_local_7 = null == _input_ ? void 0 : _input_.cancelText) ? _local_7 : "取消";
            this.sureBtnLabel.string = null != (_local_8 = null == _input_ ? void 0 : _input_.confirmText) ? _local_8 : "确定";
            var _local_5;
            var _local_6;
            var _local_7;
            var _local_8;
            var _local_9 = !1 !== (null == _input_ ? void 0 : _input_.showCancel) && !1 !== (null == _input_ ? void 0 : _input_.showClose);
            if (this.closeBtnLabel.node.parent.active = _local_9, !_local_9) {
              var _local_0 = this.sureBtnLabel.node.parent;
              var _local_1 = _local_0.position;
              _local_0.setPosition(0, _local_1.y, _local_1.z);
            }
          }
          function _t_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_2.call.apply(_input_2, [this].concat(_local_3)) || this;
            _local_25(_local_, "titleLabel", _local_17, _local_26(_local_));
            _local_25(_local_, "curLabel", _local_18, _local_26(_local_));
            _local_25(_local_, "closeBtnLabel", _local_19, _local_26(_local_));
            _local_25(_local_, "sureBtnLabel", _local_20, _local_26(_local_));
            return _local_;
          }
          _local_24(_t_, _input_2);
          var _local_10 = _t_.prototype;
          _local_10.init = _initImplementation_;
          _local_10.onCloseBtnClick = _onCloseBtnClickImplementation_;
          _local_10.onSureBtnClick = _onSureBtnClickImplementation_;
          return _t_;
        }(_local_30)).prototype, "titleLabel", [_local_12], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_18 = _local_23(_local_16.prototype, "curLabel", [_local_13], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_19 = _local_23(_local_16.prototype, "closeBtnLabel", [_local_14], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_20 = _local_23(_local_16.prototype, "sureBtnLabel", [_local_15], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_16)) || _local_16));
        _local_27._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/start-scene
window.__heyiheRuntimeModules.registerModule042 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/start-scene", ["./AudioMgr.ts", "./common.ts", "./const.ts", "./env.ts", "./events.ts", "./typed-event.ts", "./CCCExtension.ts", "./LevelRender.ts", "./http.ts", "./router.ts", "./bytedance.ts", "./platform-const.ts", "./platform.ts", "./tdanalytics.mg.cocoscreator.min.mjs_cjs=&original=.js", "./web.ts", "./wechat-ad.ts", "./wechat.ts", "./resources.ts", "./sound.ts", "./time.ts", "./toast.ts", "./tool.ts", "./user-data.ts", "./utf8.ts", "./base-layer.ts", "./base-panel.ts", "./switch-button.ts", "./video-button.ts", "./mini-layer.ts", "./prefab.ts", "./global.ts", "./gm-base.ts", "./loadLayer.ts", "./mainLayer.ts", "./layer-manager.ts", "./panel-manager.ts", "./modalPanel.ts", "./player-info.ts", "./config.mjs_cjs=&original=.js", "./level.mjs_cjs=&original=.js", "./message.mjs_cjs=&original=.js", "./player.mjs_cjs=&original=.js", "./loading.ts", "./main.ts", "./newOneLine.ts", "./toolGmNode.ts", "./gameTicket.ts", "./moveIcon.ts"], function () {
    return {
      setters: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      execute: function () {}
    };
  });
};

// chunks:///_virtual/addTimePanel.ts
window.__heyiheRuntimeModules.registerModule082 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/addTimePanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./sound.ts", "./platform.ts", "./platform-const.ts", "./user-data.ts"], function (_input_0) {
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
    var _local_24;
    var _local_25;
    var _local_26;
    return {
      setters: [function (_input_9) {
        _local_14 = _input_9.applyDecoratedDescriptor;
        _local_15 = _input_9.inheritsLoose;
        _local_16 = _input_9.initializerDefineProperty;
        _local_17 = _input_9.assertThisInitialized;
      }, function (_input_8) {
        _local_18 = _input_8.cclegacy;
        _local_19 = _input_8._decorator;
        _local_20 = _input_8.Label;
      }, function (_input_7) {
        _local_21 = _input_7.default;
      }, function (_input_6) {
        _local_22 = _input_6.sound;
        _local_23 = _input_6.Sound;
      }, function (_input_5) {
        _local_24 = _input_5.platform;
      }, function (_input_4) {
        _local_25 = _input_4.VibrateType;
      }, function (_input_3) {
        _local_26 = _input_3.userData;
      }],
      execute: function () {
        _local_18._RF.push({}, "6e674eJ5PpKmbp/Df/4zO6T", "addTimePanel", void 0);
        var _local_8;
        var _local_9;
        var _local_0;
        var _local_1;
        var _local_10;
        var _local_11;
        var _local_12 = _local_19.ccclass;
        var _local_13 = _local_19.property;
        _input_0("default", (_local_8 = _local_12("addTimePanel"), _local_9 = _local_13(_local_20), _local_0 = _local_13(_local_20), _local_8((_local_10 = _local_14((_local_1 = function (_input_2) {
          function _onNextImplementation_() {
            this.setReturnValue(!0);
            this.hide();
          }
          function _hideThisImplementation_() {
            this.setReturnValue(!1);
            this.hide();
          }
          function _startImplementation_() {
            _local_22.play(_local_23.SHOW_TIME);
            _local_24.vibrate(_local_25.SHORT);
            var _local_5 = this.count - 1;
            var _local_6 = _local_5 > 0 ? this.num / _local_5 * 100 : 0;
            this.tipLabel.string = Math.min(100, _local_6).toFixed(2) + "%";
            this.addLabel.string = _local_26.basic.gameConfig.levelTimeAd.toString();
          }
          function _initImplementation_(_input_) {
            if (null != _input_) {
              this.num = _input_.num;
              this.count = _input_.count;
            }
          }
          function _t_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_2.call.apply(_input_2, [this].concat(_local_3)) || this;
            _local_16(_local_, "tipLabel", _local_10, _local_17(_local_));
            _local_16(_local_, "addLabel", _local_11, _local_17(_local_));
            _local_.num = 0;
            _local_.count = 0;
            return _local_;
          }
          _local_15(_t_, _input_2);
          var _local_7 = _t_.prototype;
          _local_7.init = _initImplementation_;
          _local_7.start = _startImplementation_;
          _local_7.hideThis = _hideThisImplementation_;
          _local_7.onNext = _onNextImplementation_;
          return _t_;
        }(_local_21)).prototype, "tipLabel", [_local_9], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_11 = _local_14(_local_1.prototype, "addLabel", [_local_0], {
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

// chunks:///_virtual/developPanel.ts
window.__heyiheRuntimeModules.registerModule084 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/developPanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./panel-manager.ts", "./common.ts"], function (_input_11) {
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
    var _local_23;
    return {
      setters: [function (_input_10) {
        _local_12 = _input_10.applyDecoratedDescriptor;
        _local_13 = _input_10.inheritsLoose;
        _local_14 = _input_10.initializerDefineProperty;
        _local_15 = _input_10.assertThisInitialized;
      }, function (_input_1) {
        _local_16 = _input_1.cclegacy;
        _local_17 = _input_1._decorator;
        _local_18 = _input_1.Animation;
        _local_19 = _input_1.UIOpacity;
      }, function (_input_0) {
        _local_20 = _input_0.default;
      }, function (_input_9) {
        _local_21 = _input_9.PanelManager;
      }, function (_input_8) {
        _local_22 = _input_8.tempDisableButton;
        _local_23 = _input_8.disableTouch;
      }],
      execute: function () {
        _local_16._RF.push({}, "6ec34lXzx1N5osxUTOyZj4Q", "developPanel", void 0);
        var _local_8;
        var _local_9;
        var _local_0;
        var _local_1;
        var _local_10 = _local_17.ccclass;
        var _local_11 = _local_17.property;
        _input_11("default", (_local_8 = _local_10("developPanel"), _local_9 = _local_11(_local_18), _local_8((_local_1 = _local_12((_local_0 = function (_input_7) {
          function _playPanelShowAnimImplementation_(_input_6) {}
          function _hideImplementation_(_input_5) {
            var _local_5 = this;
            _local_22(_input_5, 1);
            _local_23(this.node, !0);
            var _local_6 = this.node;
            return new Promise(function (_input_4) {
              _local_6.active = !1;
              if (_local_5.onHide) {
                _local_5.onHide();
              }
              _local_23(_local_5.node, !1);
              if (_local_5.finishCallback) {
                _local_5.finishCallback(_local_6, _local_5.returnValue);
              }
              _input_4();
            });
          }
          function _animFinishFuncImplementation_(_input_2, _input_3) {
            if ("developer2" === _input_3.name) {
              this.hide();
              if (this.isMain) {
                _local_21.ins.open("prefab/panel/settingMainPanel", {
                  isMain: !0
                });
              } else {
                _local_21.ins.open("prefab/panel/settingPanel", {
                  isMain: !1
                });
              }
            }
          }
          function _hideThisImplementation_() {
            this.anim.on(_local_18.EventType.FINISHED, this.animFinishFunc.bind(this));
            this.anim.play("developer2");
          }
          function _startImplementation_() {
            this.anim.getComponent(_local_19).opacity = 0;
            this.anim.play("developer1");
          }
          function _initImplementation_(_input_) {
            if (null != _input_) {
              this.isMain = _input_.isMain;
            }
          }
          function _t_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_7.call.apply(_input_7, [this].concat(_local_3)) || this;
            _local_14(_local_, "anim", _local_1, _local_15(_local_));
            _local_.isMain = !1;
            return _local_;
          }
          _local_13(_t_, _input_7);
          var _local_7 = _t_.prototype;
          _local_7.init = _initImplementation_;
          _local_7.start = _startImplementation_;
          _local_7.hideThis = _hideThisImplementation_;
          _local_7.animFinishFunc = _animFinishFuncImplementation_;
          _local_7.hide = _hideImplementation_;
          _local_7.playPanelShowAnim = _playPanelShowAnimImplementation_;
          return _t_;
        }(_local_20)).prototype, "anim", [_local_9], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_0)) || _local_0));
        _local_16._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/game.ts
window.__heyiheRuntimeModules.registerModule085 = function (System, _input_63, _input_64) {
  "use strict";

  System.register("chunks:///_virtual/game.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./mini-layer.ts", "./panel-manager.ts", "./events.ts", "./layer-manager.ts", "./gameMap.ts", "./common.ts", "./player-info.ts", "./resources.ts", "./toast.ts", "./tool.ts", "./env.ts", "./gameInfo.ts", "./sound.ts", "./mergeParticle.ts", "./main.ts", "./user-data.ts", "./moveIcon.ts", "./httpMsg.ts", "./platform.ts"], function (_input_62) {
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
    var _local_100;
    var _local_101;
    var _local_102;
    var _local_103;
    var _local_104;
    var _local_105;
    var _local_106;
    var _local_107;
    var _local_108;
    var _local_109;
    var _local_110;
    var _local_111;
    var _local_112;
    var _local_113;
    var _local_114;
    var _local_115;
    var _local_116;
    var _local_117;
    var _local_118;
    return {
      setters: [function (_input_61) {
        _local_82 = _input_61.applyDecoratedDescriptor;
        _local_83 = _input_61.inheritsLoose;
        _local_84 = _input_61.initializerDefineProperty;
        _local_85 = _input_61.assertThisInitialized;
        _local_86 = _input_61.asyncToGenerator;
      }, function (_input_60) {
        _local_87 = _input_60.cclegacy;
        _local_88 = _input_60._decorator;
        _local_89 = _input_60.Node;
        _local_90 = _input_60.Prefab;
        _local_91 = _input_60.Label;
        _local_92 = _input_60.Camera;
        _local_93 = _input_60.instantiate;
        _local_94 = _input_60.UIOpacity;
        _local_95 = _input_60.Animation;
      }, function (_input_59) {
        _local_96 = _input_59.default;
      }, function (_input_58) {
        _local_97 = _input_58.PanelManager;
      }, function (_input_57) {
        _local_98 = _input_57.default;
      }, function (_input_56) {
        _local_99 = _input_56.LayerManager;
      }, function (_input_55) {
        _local_100 = _input_55.gameMap;
      }, function (_input_54) {
        _local_101 = _input_54.sleep;
        _local_102 = _input_54.disableAllTouch;
      }, function (_input_53) {
        _local_103 = _input_53.playerInfo;
        _local_104 = _input_53.getPropType;
      }, function (_input_52) {
        _local_105 = _input_52.res;
      }, function (_input_51) {
        _local_106 = _input_51.showToast;
      }, function (_input_50) {
        _local_107 = _input_50.Tool;
      }, function (_input_49) {
        _local_108 = _input_49.env;
        _local_109 = _input_49.EnvMode;
      }, function (_input_48) {
        _local_110 = _input_48.gameInfo;
      }, function (_input_47) {
        _local_111 = _input_47.sound;
        _local_112 = _input_47.Sound;
      }, function (_input_46) {
        _local_113 = _input_46.mergeParticle;
      }, function (_input_45) {
        _local_114 = _input_45.default;
      }, function (_input_44) {
        _local_115 = _input_44.userData;
      }, function (_input_43) {
        _local_116 = _input_43.moveIcon;
      }, function (_input_42) {
        _local_117 = _input_42.httpMsg;
      }, function (_input_41) {
        _local_118 = _input_41.platform;
      }],
      execute: function () {
        _local_87._RF.push({}, "c7256XJKGxI15i5JEGrZj20", "game", void 0);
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
        var _local_80 = _local_88.ccclass;
        var _local_81 = _local_88.property;
        _input_62("game", (_local_60 = _local_80("game"), _local_61 = _local_81(_local_89), _local_62 = _local_81(_local_90), _local_63 = _local_81(_local_91), _local_64 = _local_81(_local_92), _local_65 = _local_81([_local_90]), _local_66 = _local_81(_local_89), _local_67 = _local_81(_local_89), _local_68 = _local_81(_local_89), _local_69 = _local_81(_local_89), _local_60(((_local_79 = function (_input_40) {
          function _onPanelEventImplementation_(_input_39) {
            var _local_41;
            var _local_42;
            if (null != _input_39 && null == _input_39.comp) {
              if (!(_local_110[_input_64("0x3")] || null == this || null == (_local_41 = this.curMap) || null == (_local_41 = _local_41.curTime))) {
                _local_41.resumeTime();
              }
            } else {
              if (!(null == _input_39 || _local_110.isEnd || null == this || null == (_local_42 = this.curMap) || null == (_local_42 = _local_42.curTime))) {
                _local_42.pauseTime();
              }
            }
          }
          function _onOperEventImplementation_(_input_38) {
            var _local_36;
            switch (_input_38.action) {
              case _local_98.goMain:
                this.goMain();
                break;
              case _local_98.hideMap:
                if (this.isValid && this.curMap && this.curMap.isValid) {
                  this.curMap.node.active = !1;
                }
                break;
              case _local_98.upLevel:
                this.onPreLvl();
                break;
              case _local_98.downLevel:
                this.onNextLvl();
                break;
              case _local_98.selectLevel:
                var _local_37 = _input_38.data.lvl;
                this.onToLvel(_local_37);
                break;
              case _local_98.updatePos:
                var _local_38 = _local_103.getGmTab();
                _local_103.setGmTab(!_local_38);
                if (!(null == (_local_36 = this.curMap))) {
                  _local_36.updateLabelActive();
                }
                break;
              case _local_98.stopTime:
                var _local_39 = _local_103.getStopTime();
                _local_103.setStopTime(!_local_39);
                this.stopTime();
                break;
              case _local_98.roadTip:
                var _local_40 = _local_103.getShowTip();
                _local_103.setShowTip(!_local_40);
                this.showTip();
            }
          }
          function _showTipImplementation_() {
            var _local_35 = _local_103.getShowTip();
            this.roadTipNode.active = _local_35;
          }
          function _stopTimeImplementation_() {
            var _local_34;
            if (!(null == (_local_34 = this.curMap) || null == (_local_34 = _local_34.curTime))) {
              _local_34.setStopTime(_local_103.getStopTime());
            }
          }
          function _onPlatformEventImplementation_(_input_37) {
            if (null != _input_37) {
              if (!_input_37.onShow) {
                _input_37.onHide;
              }
            }
          }
          function _onDestroyImplementation_() {
            _local_103.isGame = !1;
            _local_114.ins.setToolGm(!0, [1]);
            _t_.ins = null;
          }
          function _updateTipBtnImplementation_() {
            var _local_32 = _local_110.getTipNum();
            var _local_33 = this.tipNode.getChildByName("numBg");
            if (!_local_33.active && _local_32 > 0) {
              _local_33.active = !0;
              _local_33.getComponent(_local_95).play("appear");
            }
            _local_33.active = _local_32 > 0;
            if (_local_33.active) {
              _local_33.getChildByName("num").getComponent(_local_91).string = _local_32.toString();
            }
          }
          function _onTipBtnClickImplementation_() {
            if (!_local_110.isEnd) {
              var _local_31 = _local_110.getTipNum();
              if (_local_31 > 0) {
                if (this.curMap.onTip()) {
                  _local_118.trackEvent("use_prop", {
                    prop: "tip"
                  });
                  _local_110.setTipNum(_local_31 - 1);
                  this.updateTipBtn();
                }
              } else {
                this.showGetProp();
              }
            }
          }
          function _onSetBtnClickImplementation_() {
            _local_97.ins.open("prefab/panel/settingPanel", {
              isMain: !1
            });
          }
          function _hideThisImplementation_() {
            _local_99.ins.open("prefab/layer/mainLayer", {}, {
              mustOpen: !0
            });
          }
          function _loadGameMapImplementation_(_input_36) {
            var _local_29 = _local_93(this.mapPrefab);
            if (_local_29.parent = this.mapParent, this.curMap = _local_29.getComponent(_local_100), _input_36 && _input_36.isValid) {
              if (this.glowCamera) {
                this.curMap.setupGlowCapture(this.glowCamera);
              }
              var _local_30 = _local_115.currentLevel;
              this.lvlLabel.string = _local_30.toString();
              this.curMap.addMapByNode(_input_36);
              this.showTransition(_input_36, _local_30);
              this.breakIcon();
            } else _local_29.destroy();
          }
          function _closeSettlementImplementation_() {
            var _local_27 = _local_97.ins.getPanelByPath("prefab/panel/winPanel");
            if (_local_27) {
              _local_27.setReturnValue(!0);
              _local_27.hide();
              return !0;
            }
            var _local_28 = _local_97.ins.getPanelByPath("prefab/panel/losePanel");
            return !!_local_28 && (_local_28.setReturnValue(!0), _local_28.hide(), !0);
          }
          function _setHideBtnActiveImplementation_(_input_35) {
            this.hideButtons.forEach(function (_input_34) {
              _input_34.active = _input_35;
            });
          }
          function _startImplementation_() {
            _local_97.ins.closeAllPanel();
            _t_.ins = this;
            this.startPrefabName = _local_103.getLvlPrefab();
            var _local_24;
            var _local_25 = null == (_local_24 = this.options) || null == (_local_24 = _local_24.lvlPrefabs) ? void 0 : _local_24[0];
            if (_local_25 && _local_25.isValid) {
              _local_110.isEnd = !1;
              _local_103.isGame = !0;
              this.setHideBtnActive(!1);
              this.bigIconNode.active = !1;
              var _local_26 = _local_93(_local_25);
              this.loadGameMap(_local_26);
              this.addTool();
              this.updateTipBtn();
              _local_114.ins.setToolGm(!0, [0, 1, 3, 4, 5, 6, 7]);
              this.tipNode.active = !1;
              this.getComponent(_local_94).opacity = 0;
            }
          }
          function _t_() {
            for (var _local_20, _local_21 = arguments.length, _local_22 = Array(_local_21), _local_23 = 0; _local_23 < _local_21; _local_23++) _local_22[_local_23] = arguments[_local_23];
            _local_20 = _input_40.call.apply(_input_40, [this].concat(_local_22)) || this;
            _local_84(_local_20, "mapParent", _local_70, _local_85(_local_20));
            _local_84(_local_20, "mapPrefab", _local_71, _local_85(_local_20));
            _local_84(_local_20, "lvlLabel", _local_72, _local_85(_local_20));
            _local_84(_local_20, "glowCamera", _local_73, _local_85(_local_20));
            _local_84(_local_20, "effectPrefabs", _local_74, _local_85(_local_20));
            _local_84(_local_20, "tipNode", _local_75, _local_85(_local_20));
            _local_84(_local_20, "bigIconNode", _local_76, _local_85(_local_20));
            _local_84(_local_20, "iconNode", _local_77, _local_85(_local_20));
            _local_84(_local_20, "roadTipNode", _local_78, _local_85(_local_20));
            _local_20.curMap = null;
            _local_20.startPrefabName = "";
            _local_20.isShowAddTime = !1;
            _local_20.effectNodes = [];
            _local_20.isShowTransition = !1;
            return _local_20;
          }
          _local_83(_t_, _input_40);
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
          var _local_59 = _t_.prototype;
          _local_59.start = _startImplementation_;
          _local_59.showAnim = (_local_43 = _local_86(function () {
            var _local_17;
            var _local_18;
            var _local_19;
            return _input_63._(this, function (_input_33) {
              switch (_input_33.label) {
                case 0:
                  (_local_17 = this.getComponent(_local_94)).opacity = 0;
                  _local_18 = Date.now() + 2e4;
                  _input_33.label = 1;
                case 1:
                  if (!(this.isValid && Date.now() < _local_18)) return [3, 4];
                  if (null != (_local_19 = _local_97.ins.getPanelByPath("prefab/panel/transitionPanel")) && _local_19.node.isValid && _local_19.node.activeInHierarchy) return [2, void (_local_17.opacity = 255)];
                  return [4, _local_101(.05)];
                case 2:
                  _input_33.sent();
                  _input_33.label = 3;
                case 3:
                  return [3, 1];
                case 4:
                  return [2];
              }
            });
          }), _local_43);
          _local_59.setHideBtnActive = _setHideBtnActiveImplementation_;
          _local_59.addTool = (_local_44 = _local_86(function () {
            var _local_16;
            return _input_63._(this, function (_input_32) {
              switch (_input_32.label) {
                case 0:
                  if (_local_16 = this, _local_108.mode !== _local_109.TEST) return [3, 2];
                  return [4, _local_101(1, this)];
                case 1:
                  _input_32.sent();
                  this.addToolButton("选择关卡", function (_input_31) {
                    var _local_15 = Number(_input_31.label);
                    if (_local_15) {
                      _local_16.onToLvel(_local_15);
                    }
                  });
                  this.addToolButton("下一关", this.onNextLvl.bind(this));
                  this.addToolButton("上一关", this.onPreLvl.bind(this));
                  this.addToolButton("减到3秒", function () {
                    var _local_14;
                    if (!(null == (_local_14 = _local_16.curMap) || null == (_local_14 = _local_14.curTime))) {
                      _local_14.setRemainingTime(3);
                    }
                  });
                  this.addToolButton("完成拼图", function () {
                    var _local_13;
                    if (!(null == (_local_13 = _local_16.curMap))) {
                      _local_13.onFinish();
                    }
                  });
                  this.addToolButton("重置数据", function () {
                    _local_103.clearData();
                    _local_106("清理数据成功,请重启应用!", 1e7);
                    _local_102(!0);
                  });
                  this.createBoolBtns();
                  _input_32.label = 2;
                case 2:
                  return [2];
              }
            });
          }), _local_44);
          _local_59.closeSettlement = _closeSettlementImplementation_;
          _local_59.onToLvel = (_local_45 = _local_86(function (_input_30) {
            return _input_63._(this, function (_input_29) {
              switch (_input_29.label) {
                case 0:
                  if (!(_input_30 >= 1)) return [3, 2];
                  return [4, _local_117.sendSetLevel(_input_30)];
                case 1:
                  _input_29.sent();
                  _input_29.label = 2;
                case 2:
                  if (!this.closeSettlement()) {
                    this.resetLevel();
                  }
                  return [2];
              }
            });
          }), function (_input_28) {
            return _local_45.apply(this, arguments);
          });
          _local_59.onNextLvl = (_local_46 = _local_86(function () {
            return _input_63._(this, function (_input_27) {
              switch (_input_27.label) {
                case 0:
                  return [4, _local_117.sendSetLevel(_local_115.currentLevel + 1)];
                case 1:
                  _input_27.sent();
                  if (!this.closeSettlement()) {
                    this.resetLevel();
                  }
                  return [2];
              }
            });
          }), _local_46);
          _local_59.onPreLvl = (_local_47 = _local_86(function () {
            return _input_63._(this, function (_input_26) {
              switch (_input_26.label) {
                case 0:
                  if (!(_local_115.currentLevel > 1)) return [3, 2];
                  return [4, _local_117.sendSetLevel(_local_115.currentLevel - 1)];
                case 1:
                  _input_26.sent();
                  _input_26.label = 2;
                case 2:
                  if (!this.closeSettlement()) {
                    this.resetLevel();
                  }
                  return [2];
              }
            });
          }), _local_47);
          _local_59.loadGameMap = _loadGameMapImplementation_;
          _local_59.breakIcon = (_local_48 = _local_86(function () {
            return _input_63._(this, function (_input_25) {
              switch (_input_25.label) {
                case 0:
                  return [4, _local_101(0, this)];
                case 1:
                  _input_25.sent();
                  this.curMap.breakIcon();
                  return [2];
              }
            });
          }), _local_48);
          _local_59.showTransition = (_local_49 = _local_86(function (_input_23, _input_24) {
            return _input_63._(this, function (_input_22) {
              switch (_input_22.label) {
                case 0:
                  this.isShowTransition = !0;
                  return [4, _local_97.ins.open("prefab/panel/transitionPanel", {
                    lvlNode: _input_23,
                    lvl: _input_24
                  }, {
                    hideMask: !0
                  })];
                case 1:
                  _input_22.sent();
                  this.showTip();
                  return [4, this.curMap.playShow()];
                case 2:
                  _input_22.sent();
                  if (1 === _input_24) {
                    this.curMap.showGuide();
                  }
                  this.setHideBtnActive(!0);
                  this.tipNode.active = 1 != _input_24;
                  this.isShowTransition = !1;
                  return [2];
              }
            });
          }), function (_input_20, _input_21) {
            return _local_49.apply(this, arguments);
          });
          _local_59.resetLevel = (_local_50 = _local_86(function () {
            var _local_1;
            var _local_10;
            var _local_11;
            var _local_12;
            return _input_63._(this, function (_input_19) {
              switch (_input_19.label) {
                case 0:
                  if (this[_input_64("0x6")]) return [3, 3];
                  if (_local_1 = _local_103.getLvlPrefab(), _local_10 = null, _local_1 === this.startPrefabName && (_local_12 = null == (_local_11 = this.options) || null == (_local_11 = _local_11.lvlPrefabs) ? void 0 : _local_11[0]) && (_local_10 = _local_93(_local_12)), _local_10) return [3, 2];
                  return [4, _local_105.loadNode(_local_1, this, {
                    timeOut: 30,
                    mustLoad: !0
                  })];
                case 1:
                  _local_10 = _input_19.sent();
                  _input_19.label = 2;
                case 2:
                  if (_local_10) {
                    if (this.curMap) {
                      _local_107.destoryNode(this.curMap.node);
                      this.curMap = null;
                    }
                    _local_110.isEnd = !1;
                    this.isShowAddTime = !1;
                    this.loadGameMap(_local_10);
                  } else {
                    _local_106("关卡资源加载失败！");
                    this.hideThis();
                  }
                  _input_19.label = 3;
                case 3:
                  return [2];
              }
            });
          }), _local_50);
          _local_59.hideThis = _hideThisImplementation_;
          _local_59.onSetBtnClick = _onSetBtnClickImplementation_;
          _local_59.onTipBtnClick = _onTipBtnClickImplementation_;
          _local_59.showGetProp = (_local_51 = _local_86(function () {
            var _local_0;
            return _input_63._(this, function (_input_18) {
              switch (_input_18.label) {
                case 0:
                  return [4, _local_97.ins.open("prefab/panel/getPropPanel", {
                    nType: _local_104.tip,
                    iconNode: this.bigIconNode,
                    gameId: 1
                  })];
                case 1:
                  if ((_local_0 = _input_18.sent()) && _local_0.values && _local_0.values.suc) {
                    _local_111.play(_local_112.SHOW_TIPS);
                    this.bigIconNode.worldPosition = _local_0.values.wPos;
                    this.getPowerCall(this.bigIconNode);
                  }
                  return [2];
              }
            });
          }), _local_51);
          _local_59.getPowerCall = (_local_52 = _local_86(function (_input_17) {
            return _input_63._(this, function (_input_16) {
              switch (_input_16.label) {
                case 0:
                  if (!(this.isValid && this.node.isValid)) return [3, 2];
                  return [4, this.getComponent(_local_116).moveIcon(_input_17, this.iconNode)];
                case 1:
                  _input_16.sent();
                  if (this.isValid && this.node.isValid) {
                    this.updateTipBtn();
                  }
                  _input_16.label = 2;
                case 2:
                  return [2];
              }
            });
          }), function (_input_15) {
            return _local_52.apply(this, arguments);
          });
          _local_59.updateTipBtn = _updateTipBtnImplementation_;
          _local_59.onDestroy = _onDestroyImplementation_;
          _local_59.goMain = (_local_53 = _local_86(function () {
            return _input_63._(this, function (_input_14) {
              switch (_input_14.label) {
                case 0:
                  _local_118.trackEvent("giveup_game", {
                    level: _local_115.currentLevel,
                    level_progress: _local_103.levelProgress,
                    time: _local_103.curTime
                  });
                  return [4, _local_117.sendCompleteLevel(!1)];
                case 1:
                  _input_14.sent();
                  _local_103.setLvl(0);
                  this.hideThis();
                  return [2];
              }
            });
          }), _local_53);
          _local_59.onPlatformEvent = _onPlatformEventImplementation_;
          _local_59.stopTime = _stopTimeImplementation_;
          _local_59.showTip = _showTipImplementation_;
          _local_59.onOperEvent = _onOperEventImplementation_;
          _local_59.onPanelEvent = _onPanelEventImplementation_;
          _local_59.showWin = (_local_54 = _local_86(function () {
            var _local_9;
            return _input_63._(this, function (_input_13) {
              switch (_input_13.label) {
                case 0:
                  if (_local_110.isEnd) return [3, 3];
                  _local_110.isEnd = !0;
                  return [4, _local_117.sendCompleteLevel(!0)];
                case 1:
                  _input_13.sent();
                  return [4, _local_97.ins.open("prefab/panel/winPanel", {
                    lvlNode: this.curMap.curLvl.node
                  }, {
                    hideMask: !0
                  })];
                case 2:
                  _local_9 = _input_13.sent();
                  if (this.isValid) {
                    if (_local_9 && _local_9.values) {
                      this.resetLevel();
                    } else {
                      this.hideThis();
                    }
                  }
                  _input_13.label = 3;
                case 3:
                  return [2];
              }
            });
          }), _local_54);
          _local_59.showLose = (_local_55 = _local_86(function () {
            var _local_8;
            return _input_63._(this, function (_input_12) {
              switch (_input_12.label) {
                case 0:
                  if (_local_110.isEnd) return [3, 3];
                  _local_110.isEnd = !0;
                  return [4, _local_117.sendCompleteLevel(!1)];
                case 1:
                  _input_12.sent();
                  return [4, _local_97.ins.open("prefab/panel/losePanel", {}, {
                    hideMask: !0
                  })];
                case 2:
                  _local_8 = _input_12.sent();
                  if (this.isValid) {
                    if (_local_8 && _local_8.values) {
                      this.resetLevel();
                    } else {
                      this.hideThis();
                    }
                  }
                  _input_12.label = 3;
                case 3:
                  return [2];
              }
            });
          }), _local_55);
          _local_59.showAddTime = (_local_56 = _local_86(function () {
            var _local_4;
            var _local_5;
            var _local_6;
            var _local_7;
            return _input_63._(this, function (_input_11) {
              switch (_input_11.label) {
                case 0:
                  if (!(!_local_110.isEnd && this.curMap && !this.isShowAddTime) || !(!(_local_4 = this.curMap).blockInputAndEndTouch() && !_local_110.isEnd && this.curMap === _local_4)) return [3, 4];
                  this.isShowAddTime = !0;
                  _local_4.curTime.pauseTime();
                  _input_11.label = 1;
                case 1:
                  _input_11.trys.push([1,, 3, 4]);
                  _local_5 = _local_4.currentPieceCount;
                  _local_6 = _local_4.getMergeNum();
                  return [4, _local_97.ins.open("prefab/panel/addTimePanel", {
                    num: _local_6,
                    count: _local_5
                  })];
                case 2:
                  if (_local_7 = _input_11.sent(), !this.isValid || this.curMap !== _local_4 || _local_110.isEnd) return [2];
                  if (_local_7 && _local_7.values) {
                    _local_111.play(_local_112.GET_TIME);
                    _local_110.addTimeCount += 1;
                    _local_118.trackEvent("use_prop", {
                      prop: "addTime"
                    });
                    _local_4.curTime.addTime(_local_115.basic.gameConfig.levelTimeAd);
                  } else {
                    this.showLose();
                  }
                  return [3, 4];
                case 3:
                  if (this.curMap === _local_4 && _local_4.isValid && !_local_110.isEnd) {
                    _local_4.setInputBlocked(!1);
                  }
                  this.isShowAddTime = !1;
                  return [7];
                case 4:
                  return [2];
              }
            });
          }), _local_56);
          _local_59.playEffect = (_local_57 = _local_86(function (_input_1, _input_10) {
            var _local_;
            var _local_2;
            var _local_3;
            return _input_63._(this, function (_input_0) {
              if (void 0 === _input_10 && (_input_10 = 0), this.curMap && this.curMap.isValid) {
                for (this.effectNodes[_input_10] || (this.effectNodes[_input_10] = []), _local_ = 0; _local_ < this.effectNodes[_input_10].length; _local_++) if ((_local_2 = this.effectNodes[_input_10][_local_]) && !_local_2.active) return [2, void this.setTipNode(_local_2, _input_1, _input_10)];
                (_local_3 = _local_93(this.effectPrefabs[0])).parent = this.node;
                this.effectNodes[_input_10].push(_local_3);
                this.setTipNode(_local_3, _input_1, _input_10);
              }
              return [2];
            });
          }), function (_input_8, _input_9) {
            return _local_57.apply(this, arguments);
          });
          _local_59.setTipNode = (_local_58 = _local_86(function (_input_5, _input_6, _input_7) {
            return _input_63._(this, function (_input_4) {
              switch (_input_4.label) {
                case 0:
                  _input_5.worldPosition = _input_6;
                  return [4, _input_5.getComponent(_local_113).playAnim()];
                case 1:
                  _input_4.sent();
                  return [2];
              }
            });
          }), function (_input_, _input_2, _input_3) {
            return _local_58.apply(this, arguments);
          });
          return _t_;
        }(_local_96)).ins = null, _local_70 = _local_82(_local_79.prototype, "mapParent", [_local_61], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_71 = _local_82(_local_79.prototype, "mapPrefab", [_local_62], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_72 = _local_82(_local_79.prototype, "lvlLabel", [_local_63], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_73 = _local_82(_local_79.prototype, "glowCamera", [_local_64], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_74 = _local_82(_local_79.prototype, "effectPrefabs", [_local_65], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return [];
          }
        }), _local_75 = _local_82(_local_79.prototype, "tipNode", [_local_66], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_76 = _local_82(_local_79.prototype, "bigIconNode", [_local_67], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_77 = _local_82(_local_79.prototype, "iconNode", [_local_68], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_78 = _local_82(_local_79.prototype, "roadTipNode", [_local_69], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_79)) || _local_79));
        _local_87._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/getEnergyPanel.ts
window.__heyiheRuntimeModules.registerModule094 = function (System, _input_1) {
  "use strict";

  System.register("chunks:///_virtual/getEnergyPanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./gameInfo.ts", "./player-info.ts", "./httpMsg.ts"], function (_input_0) {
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
      setters: [function (_input_9) {
        _local_15 = _input_9.applyDecoratedDescriptor;
        _local_16 = _input_9.inheritsLoose;
        _local_17 = _input_9.initializerDefineProperty;
        _local_18 = _input_9.assertThisInitialized;
        _local_19 = _input_9.asyncToGenerator;
      }, function (_input_8) {
        _local_20 = _input_8.cclegacy;
        _local_21 = _input_8._decorator;
        _local_22 = _input_8.Sprite;
      }, function (_input_7) {
        _local_23 = _input_7.default;
      }, function (_input_6) {
        _local_24 = _input_6.gameInfo;
      }, function (_input_5) {
        _local_25 = _input_5.getPropType;
      }, function (_input_4) {
        _local_26 = _input_4.httpMsg;
      }],
      execute: function () {
        _local_20._RF.push({}, "d4171ojcGFAw45K7+T4gMEV", "getEnergyPanel", void 0);
        var _local_1;
        var _local_10;
        var _local_11;
        var _local_12;
        var _local_13 = _local_21.ccclass;
        var _local_14 = _local_21.property;
        _input_0("default", (_local_1 = _local_13("getEnergyPanel"), _local_10 = _local_14(_local_22), _local_1((_local_12 = _local_15((_local_11 = function (_input_3) {
          function _getCountImplementation_() {
            return this.nType === _local_25.ticket ? 5 : 1;
          }
          function _hideThisImplementation_() {
            var _local_8 = this.icon.node.worldPosition.clone();
            this.setReturnValue({
              wPos: _local_8,
              suc: !1,
              count: 0
            });
            this.hide();
          }
          function _onDestroyImplementation_() {
            this.releaseIconFrame();
          }
          function _releaseIconFrameImplementation_() {
            if (this.retainedIconFrame) {
              this.retainedIconFrame.decRef(!0);
              this.retainedIconFrame = null;
            }
          }
          function _startImplementation_() {}
          function _initImplementation_(_input_2) {
            if (null != _input_2) {
              this.nType = _input_2.nType;
              this.gameId = _input_2.gameId;
              this.releaseIconFrame();
              var _local_7 = _input_2.iconNode.getComponent(_local_22).spriteFrame;
              if (_local_7) {
                _local_7.addRef();
                this.retainedIconFrame = _local_7;
              }
            }
          }
          function _t_() {
            for (var _local_3, _local_4 = arguments.length, _local_5 = Array(_local_4), _local_6 = 0; _local_6 < _local_4; _local_6++) _local_5[_local_6] = arguments[_local_6];
            _local_3 = _input_3.call.apply(_input_3, [this].concat(_local_5)) || this;
            _local_17(_local_3, "icon", _local_12, _local_18(_local_3));
            _local_3.titleStrs = ["获取体力", "提示"];
            _local_3.tipStrs = ["获取5个体力。", "提示两张能拼一起的碎片。"];
            _local_3.retainedIconFrame = null;
            _local_3.nType = _local_25.ticket;
            _local_3.gameId = 0;
            return _local_3;
          }
          _local_16(_t_, _input_3);
          var _local_9;
          var _local_0 = _t_.prototype;
          _local_0.init = _initImplementation_;
          _local_0.start = _startImplementation_;
          _local_0.releaseIconFrame = _releaseIconFrameImplementation_;
          _local_0.onDestroy = _onDestroyImplementation_;
          _local_0.hideThis = _hideThisImplementation_;
          _local_0.getCount = _getCountImplementation_;
          _local_0.onNext = (_local_9 = _local_19(function () {
            var _local_;
            var _local_2;
            return _input_1._(this, function (_input_) {
              switch (_input_.label) {
                case 0:
                  if (_local_ = this.getCount(), this.nType !== _local_25.ticket) return [3, 2];
                  return [4, _local_26.sendAdEnergy()];
                case 1:
                  _input_.sent();
                  return [3, 3];
                case 2:
                  if (this.nType === _local_25.tip) {
                    _local_24.setTipNum(_local_24.getTipNum() + 1);
                  }
                  _input_.label = 3;
                case 3:
                  _local_2 = this.icon.node.worldPosition.clone();
                  this.setReturnValue({
                    wPos: _local_2,
                    suc: !0,
                    count: _local_
                  });
                  this.hide();
                  return [2];
              }
            });
          }), _local_9);
          return _t_;
        }(_local_23)).prototype, "icon", [_local_10], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_11)) || _local_11));
        _local_20._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/getPropPanel.ts
window.__heyiheRuntimeModules.registerModule095 = function (System, _input_1) {
  "use strict";

  System.register("chunks:///_virtual/getPropPanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./gameInfo.ts", "./player-info.ts", "./httpMsg.ts"], function (_input_0) {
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
    return {
      setters: [function (_input_9) {
        _local_19 = _input_9.applyDecoratedDescriptor;
        _local_20 = _input_9.inheritsLoose;
        _local_21 = _input_9.initializerDefineProperty;
        _local_22 = _input_9.assertThisInitialized;
        _local_23 = _input_9.asyncToGenerator;
      }, function (_input_8) {
        _local_24 = _input_8.cclegacy;
        _local_25 = _input_8._decorator;
        _local_26 = _input_8.Sprite;
        _local_27 = _input_8.Label;
      }, function (_input_7) {
        _local_28 = _input_7.default;
      }, function (_input_6) {
        _local_29 = _input_6.gameInfo;
      }, function (_input_5) {
        _local_30 = _input_5.getPropType;
      }, function (_input_4) {
        _local_31 = _input_4.httpMsg;
      }],
      execute: function () {
        _local_24._RF.push({}, "cb14cEZQpdMHIlYaDNkSjme", "getPropPanel", void 0);
        var _local_1;
        var _local_10;
        var _local_11;
        var _local_12;
        var _local_13;
        var _local_14;
        var _local_15;
        var _local_16;
        var _local_17 = _local_25.ccclass;
        var _local_18 = _local_25.property;
        _input_0("default", (_local_1 = _local_17("getPropPanel"), _local_10 = _local_18(_local_26), _local_11 = _local_18(_local_27), _local_12 = _local_18(_local_27), _local_1((_local_14 = _local_19((_local_13 = function (_input_3) {
          function _getCountImplementation_() {
            return this.nType === _local_30.ticket ? 5 : 1;
          }
          function _hideThisImplementation_() {
            var _local_8 = this.icon.node.worldPosition.clone();
            this.setReturnValue({
              wPos: _local_8,
              suc: !1,
              count: 0
            });
            this.hide();
          }
          function _onDestroyImplementation_() {
            this.releaseIconFrame();
          }
          function _releaseIconFrameImplementation_() {
            if (this.retainedIconFrame) {
              this.retainedIconFrame.decRef(!0);
              this.retainedIconFrame = null;
            }
          }
          function _startImplementation_() {
            this.tipLabel.string = this.tipStrs[this.nType - 1];
          }
          function _initImplementation_(_input_2) {
            if (null != _input_2) {
              this.nType = _input_2.nType;
              this.gameId = _input_2.gameId;
              this.releaseIconFrame();
              var _local_7 = _input_2.iconNode.getComponent(_local_26).spriteFrame;
              if (_local_7) {
                _local_7.addRef();
                this.retainedIconFrame = _local_7;
              }
              this.icon.spriteFrame = _local_7;
            }
          }
          function _t_() {
            for (var _local_3, _local_4 = arguments.length, _local_5 = Array(_local_4), _local_6 = 0; _local_6 < _local_4; _local_6++) _local_5[_local_6] = arguments[_local_6];
            _local_3 = _input_3.call.apply(_input_3, [this].concat(_local_5)) || this;
            _local_21(_local_3, "icon", _local_14, _local_22(_local_3));
            _local_21(_local_3, "titleLabel", _local_15, _local_22(_local_3));
            _local_21(_local_3, "tipLabel", _local_16, _local_22(_local_3));
            _local_3.titleStrs = ["获取体力", "提示"];
            _local_3.tipStrs = ["获取5个体力。", "提示两张能拼一起的碎片。"];
            _local_3.retainedIconFrame = null;
            _local_3.nType = _local_30.ticket;
            _local_3.gameId = 0;
            return _local_3;
          }
          _local_20(_t_, _input_3);
          var _local_9;
          var _local_0 = _t_.prototype;
          _local_0.init = _initImplementation_;
          _local_0.start = _startImplementation_;
          _local_0.releaseIconFrame = _releaseIconFrameImplementation_;
          _local_0.onDestroy = _onDestroyImplementation_;
          _local_0.hideThis = _hideThisImplementation_;
          _local_0.getCount = _getCountImplementation_;
          _local_0.onNext = (_local_9 = _local_23(function () {
            var _local_;
            var _local_2;
            return _input_1._(this, function (_input_) {
              switch (_input_.label) {
                case 0:
                  if (_local_ = this.getCount(), this.nType !== _local_30.ticket) return [3, 2];
                  return [4, _local_31.sendAdEnergy()];
                case 1:
                  _input_.sent();
                  return [3, 3];
                case 2:
                  if (this.nType === _local_30.tip) {
                    _local_29.setTipNum(_local_29.getTipNum() + 1);
                  }
                  _input_.label = 3;
                case 3:
                  _local_2 = this.icon.node.worldPosition.clone();
                  this.setReturnValue({
                    wPos: _local_2,
                    suc: !0,
                    count: _local_
                  });
                  this.hide();
                  return [2];
              }
            });
          }), _local_9);
          return _t_;
        }(_local_28)).prototype, "icon", [_local_10], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_15 = _local_19(_local_13.prototype, "titleLabel", [_local_11], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_16 = _local_19(_local_13.prototype, "tipLabel", [_local_12], {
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

// chunks:///_virtual/losePanel.ts
window.__heyiheRuntimeModules.registerModule100 = function (System, _input_23, _input_24) {
  "use strict";

  System.register("chunks:///_virtual/losePanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./platform.ts", "./platform-const.ts", "./player-info.ts", "./gameInfo.ts", "./gm-base.ts", "./gameTicket.ts", "./resources.ts", "./common.ts", "./user-data.ts", "./sound.ts"], function (_input_22) {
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
    var _local_53;
    return {
      setters: [function (_input_21) {
        _local_30 = _input_21.applyDecoratedDescriptor;
        _local_31 = _input_21.inheritsLoose;
        _local_32 = _input_21.initializerDefineProperty;
        _local_33 = _input_21.assertThisInitialized;
        _local_34 = _input_21.asyncToGenerator;
      }, function (_input_20) {
        _local_35 = _input_20.cclegacy;
        _local_36 = _input_20._decorator;
        _local_37 = _input_20.Node;
        _local_38 = _input_20.Animation;
        _local_39 = _input_20.Label;
      }, function (_input_19) {
        _local_40 = _input_19.default;
      }, function (_input_18) {
        _local_41 = _input_18.platform;
      }, function (_input_17) {
        _local_42 = _input_17.VibrateType;
      }, function (_input_16) {
        _local_43 = _input_16.playerInfo;
      }, function (_input_15) {
        _local_44 = _input_15.gameInfo;
      }, function (_input_14) {
        _local_45 = _input_14[_input_23("0x2")];
      }, function (_input_13) {
        _local_46 = _input_13.gameTicket;
      }, function (_input_12) {
        _local_47 = _input_12.res;
      }, function (_input_11) {
        _local_48 = _input_11.randomInt;
        _local_49 = _input_11.tempDisableButton;
        _local_50 = _input_11.disableTouch;
      }, function (_input_10) {
        _local_51 = _input_10.userData;
      }, function (_input_1) {
        _local_52 = _input_1.sound;
        _local_53 = _input_1.Sound;
      }],
      execute: function () {
        _local_35._RF.push({}, "45ae8XEZKtDHriGDaG/rc7Q", "losePanel", void 0);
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
        var _local_28 = _local_36.ccclass;
        var _local_29 = _local_36.property;
        _input_22("default", (_local_18 = _local_28("losePanel"), _local_19 = _local_29(_local_37), _local_20 = _local_29(_local_38), _local_21 = _local_29(_local_38), _local_22 = _local_29(_local_39), _local_18((_local_24 = _local_30((_local_23 = function (_input_0) {
          function _playPanelShowAnimImplementation_(_input_9) {
            this.onShow();
          }
          function _hideImplementation_(_input_8) {
            var _local_13 = this;
            _local_49(_input_8, 1);
            _local_50(this.node, !0);
            var _local_14 = this.node;
            return new Promise(function (_input_7) {
              _local_14.active = !1;
              if (_local_13.onHide) {
                _local_13.onHide();
              }
              _local_50(_local_13.node, !1);
              if (_local_13.finishCallback) {
                _local_13.finishCallback(_local_14, _local_13.returnValue);
              }
              _input_7();
            });
          }
          function _hideThisImplementation_() {
            this.setReturnValue(!1);
            this.hide();
          }
          function _onDisableImplementation_() {
            var _local_12;
            if (!(null == _local_45 || null == (_local_12 = _local_45.ins))) {
              _local_12.removeCountTool();
            }
          }
          function _formatTimeImplementation_(_input_6) {
            var _local_10 = Math.floor((_input_6 = Math.max(0, Math.floor(_input_6))) / 3600);
            var _local_11 = Math.floor(_input_6 % 3600 / 60);
            return (_local_10 > 0 ? _local_10 + "小时" : "") + (_local_11 > 0 || _local_10 > 0 ? _local_11 + "分" : "") + _input_6 % 60 + "秒";
          }
          function _onEnableImplementation_() {
            var _local_0;
            var _local_1 = [];
            _local_1.push("关卡：" + _local_51.currentLevel);
            _local_1.push("通关时间：" + this.formatTime(_local_43.curTime));
            _local_1.push("加时次数：" + _local_44.addTimeCount + "次");
            if (!(null == _local_45 || null == (_local_0 = _local_45.ins))) {
              _local_0.createCountTool(_local_1);
            }
          }
          function _onShowImplementation_() {
            this.shouldShowTicket = !0;
            var _local_8;
            var _local_9 = null == (_local_8 = this.curTicket) ? void 0 : _local_8.node;
            if (null != _local_9 && _local_9.isValid) {
              _local_9.active = !0;
            }
          }
          function _startImplementation_() {
            _local_52.play(_local_53.LOSE);
            _local_41.vibrate(_local_42.LONG);
            this.tipLabel.string = this.tipStrs[_local_48(0, this.tipStrs.length - 1)];
            this.loadFunGameTicket();
            this.bgAnim.play("lose");
            this.btnAnim.play("quitbtn");
          }
          function _initImplementation_(_input_5) {}
          function _t_() {
            for (var _local_4, _local_5 = arguments.length, _local_6 = Array(_local_5), _local_7 = 0; _local_7 < _local_5; _local_7++) _local_6[_local_7] = arguments[_local_7];
            _local_4 = _input_0.call.apply(_input_0, [this].concat(_local_6)) || this;
            _local_32(_local_4, "iconNode", _local_24, _local_33(_local_4));
            _local_32(_local_4, "bgAnim", _local_25, _local_33(_local_4));
            _local_32(_local_4, "btnAnim", _local_26, _local_33(_local_4));
            _local_32(_local_4, "tipLabel", _local_27, _local_33(_local_4));
            _local_4.curTicket = null;
            _local_4.shouldShowTicket = !1;
            _local_4.gameId = 1;
            _local_4.isGet = !1;
            _local_4.tipStrs = ["拼不上碎片，罪名可就坐实咯！", "要是拼不好碎片，就得由你来赔偿了~喵", "人在做，喵在看，不拼好可是要挨板子的！", "碎片没法复原，这下没人相信你咯~", "爱拼才会赢呢，喵~", "本喵亲眼看见，是你碰倒的~~", "我只是一只无辜小猫，都是你打碎的！"];
            return _local_4;
          }
          _local_31(_t_, _input_0);
          var _local_15;
          var _local_16;
          var _local_17 = _t_.prototype;
          _local_17.init = _initImplementation_;
          _local_17.start = _startImplementation_;
          _local_17.loadFunGameTicket = (_local_15 = _local_34(function () {
            var _local_2;
            var _local_3;
            return _input_24._(this, function (_input_4) {
              switch (_input_4.label) {
                case 0:
                  return [4, _local_47.loadNode("prefab/common/gameTicket", this, {
                    mustLoad: !0
                  })];
                case 1:
                  _local_2 = _input_4.sent();
                  if (this.isValid && _local_2 && _local_2.isValid) {
                    _local_3 = _local_2.getComponent(_local_46);
                    _local_2.parent = this.node;
                    _local_2.active = !1;
                    this.curTicket = _local_3;
                    if (this.shouldShowTicket && this.node.activeInHierarchy) {
                      _local_2.active = !0;
                    }
                  } else {
                    if (!(null == _local_2)) {
                      _local_2.destroy();
                    }
                  }
                  return [2];
              }
            });
          }), _local_15);
          _local_17.onShow = _onShowImplementation_;
          _local_17.onEnable = _onEnableImplementation_;
          _local_17.formatTime = _formatTimeImplementation_;
          _local_17.onDisable = _onDisableImplementation_;
          _local_17.hideThis = _hideThisImplementation_;
          _local_17.onNext = (_local_16 = _local_34(function () {
            var _local_;
            return _input_24._(this, function (_input_3) {
              _local_ = this;
              if (!this.isGet && this.curTicket && this.curTicket.isValid) {
                this.isGet = !0;
                this.curTicket.playReduce(this.iconNode, _local_34(function (_input_2) {
                  return _input_24._(this, function (_input_) {
                    switch (_input_.label) {
                      case 0:
                        if (_local_.isGet = !1, !_input_2) return [3, 2];
                        return [4, _local_43.sendStartLevel()];
                      case 1:
                        if (!_input_.sent()) return [2, (_local_51.energy++, void (_local_.isGet = !1))];
                        _local_.setReturnValue(!0);
                        _local_.hide();
                        _input_.label = 2;
                      case 2:
                        return [2];
                    }
                  });
                }), this.gameId);
              }
              return [2];
            });
          }), _local_16);
          _local_17.hide = _hideImplementation_;
          _local_17.playPanelShowAnim = _playPanelShowAnimImplementation_;
          return _t_;
        }(_local_40)).prototype, "iconNode", [_local_19], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_25 = _local_30(_local_23.prototype, "bgAnim", [_local_20], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_26 = _local_30(_local_23.prototype, "btnAnim", [_local_21], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_27 = _local_30(_local_23.prototype, "tipLabel", [_local_22], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_23)) || _local_23));
        _local_35._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/settingPanel.ts
window.__heyiheRuntimeModules.registerModule108 = function (System, _input_13) {
  "use strict";

  System.register("chunks:///_virtual/settingPanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./switch-button.ts", "./env.ts", "./user-data.ts", "./events.ts", "./panel-manager.ts"], function (_input_12) {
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
    return {
      setters: [function (_input_11) {
        _local_32 = _input_11.applyDecoratedDescriptor;
        _local_33 = _input_11.inheritsLoose;
        _local_34 = _input_11.initializerDefineProperty;
        _local_35 = _input_11.assertThisInitialized;
        _local_36 = _input_11.asyncToGenerator;
      }, function (_input_10) {
        _local_37 = _input_10.cclegacy;
        _local_38 = _input_10._decorator;
        _local_39 = _input_10.Label;
        _local_40 = _input_10.Node;
      }, function (_input_1) {
        _local_41 = _input_1.default;
      }, function (_input_0) {
        _local_42 = _input_0.default;
      }, function (_input_9) {
        _local_43 = _input_9.env;
        _local_44 = _input_9.EnvMode;
      }, function (_input_8) {
        _local_45 = _input_8.userData;
      }, function (_input_7) {
        _local_46 = _input_7.operEvent;
        _local_47 = _input_7.default;
      }, function (_input_6) {
        _local_48 = _input_6.PanelManager;
      }],
      execute: function () {
        _local_37._RF.push({}, "db7fcP3xc1GNrmKSXKHqs+w", "settingPanel", void 0);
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
        var _local_23;
        var _local_24;
        var _local_25;
        var _local_26;
        var _local_27;
        var _local_28;
        var _local_29;
        var _local_30 = _local_38.ccclass;
        var _local_31 = _local_38.property;
        _input_12("default", (_local_0 = _local_30("SettingPanel"), _local_1 = _local_31(_local_42), _local_10 = _local_31(_local_42), _local_11 = _local_31(_local_42), _local_12 = _local_31(_local_39), _local_13 = _local_31(_local_39), _local_14 = _local_31(_local_40), _local_15 = _local_31(_local_40), _local_16 = _local_31(_local_40), _local_17 = _local_31(_local_40), _local_18 = _local_31(_local_40), _local_0((_local_20 = _local_32((_local_19 = function (_input_5) {
          function _replayGameImplementation_() {
            _local_46.emit({
              action: _local_47.restart,
              data: {}
            });
          }
          function _restartCallImplementation_() {
            this.hideThis();
            _local_46.emit({
              action: _local_47.restart,
              data: {}
            });
          }
          function _continueCallImplementation_() {
            this.hideThis();
          }
          function _mainCallImplementation_() {
            this.hideThis();
            _local_46.emit({
              action: _local_47.goMain,
              data: {}
            });
          }
          function _onPrivacyBtnTapImplementation_() {}
          function _onAgreementBtnTapImplementation_() {}
          function _updateVibrateBtnImplementation_() {
            if (null != this.vibrateBtn) {
              this.vibrateBtn.setState(this.m_bVibrateOn);
            }
          }
          function _onVibrateBtnTapImplementation_() {
            this.m_bVibrateOn = !this.m_bVibrateOn;
            this.updateVibrateBtn();
            _local_45.setSetting({
              vibrate: this.m_bVibrateOn
            });
          }
          function _updateMusicBtnImplementation_() {
            if (null != this.musicBtn) {
              this.musicBtn.setState(this.m_bMusicOn);
            }
          }
          function _updateAudioBtnImplementation_() {
            if (null != this.audioBtn) {
              this.audioBtn.setState(this.m_bAudioOn);
            }
          }
          function _onAudioBtnTapImplementation_() {
            this.m_bAudioOn = !this.m_bAudioOn;
            this.updateAudioBtn();
            _local_45.setSetting({
              effectSound: this.m_bAudioOn
            });
          }
          function _startImplementation_() {
            if (this.gmNode) {
              this.gmNode.active = _local_43.mode == _local_44.TEST || _local_43.noAds;
            }
            var _local_5 = _local_45.getSetting();
            this.m_bAudioOn = _local_5.effectSound;
            this.m_bMusicOn = _local_5.bgmSound;
            this.m_bVibrateOn = _local_5.vibrate;
            this.updateAudioBtn();
            this.updateMusicBtn();
            this.updateVibrateBtn();
            this.varsionLabel.string = "v" + _local_43.version;
            this.idLabel.string = "ID:" + _local_45.getUid();
          }
          function _initImplementation_(_input_4) {
            if (null != _input_4) {
              this.isMain = _input_4.isMain;
              this.btnNode.active = !this.isMain;
            }
          }
          function _t_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_5.call.apply(_input_5, [this].concat(_local_3)) || this;
            _local_34(_local_, "audioBtn", _local_20, _local_35(_local_));
            _local_34(_local_, "musicBtn", _local_21, _local_35(_local_));
            _local_34(_local_, "vibrateBtn", _local_22, _local_35(_local_));
            _local_34(_local_, "varsionLabel", _local_23, _local_35(_local_));
            _local_34(_local_, "idLabel", _local_24, _local_35(_local_));
            _local_34(_local_, "layoutNode", _local_25, _local_35(_local_));
            _local_34(_local_, "gmNode", _local_26, _local_35(_local_));
            _local_34(_local_, "bgNode", _local_27, _local_35(_local_));
            _local_34(_local_, "btnNode", _local_28, _local_35(_local_));
            _local_34(_local_, "gmBtnNode", _local_29, _local_35(_local_));
            _local_.m_bAudioOn = !0;
            _local_.m_bMusicOn = !0;
            _local_.m_bVibrateOn = !0;
            _local_.isMain = !1;
            return _local_;
          }
          _local_33(_t_, _input_5);
          var _local_6;
          var _local_7;
          var _local_8;
          var _local_9 = _t_.prototype;
          _local_9.init = _initImplementation_;
          _local_9.start = _startImplementation_;
          _local_9.onAudioBtnTap = _onAudioBtnTapImplementation_;
          _local_9.updateAudioBtn = _updateAudioBtnImplementation_;
          _local_9.onMusicBtnTap = (_local_6 = _local_36(function () {
            return _input_13._(this, function (_input_3) {
              this.m_bMusicOn = !this.m_bMusicOn;
              this.updateMusicBtn();
              _local_45.setSetting({
                bgmSound: this.m_bMusicOn
              });
              return [2];
            });
          }), _local_6);
          _local_9.updateMusicBtn = _updateMusicBtnImplementation_;
          _local_9.onVibrateBtnTap = _onVibrateBtnTapImplementation_;
          _local_9.updateVibrateBtn = _updateVibrateBtnImplementation_;
          _local_9.onAgreementBtnTap = _onAgreementBtnTapImplementation_;
          _local_9.onPrivacyBtnTap = _onPrivacyBtnTapImplementation_;
          _local_9.hideThis = (_local_7 = _local_36(function () {
            return _input_13._(this, function (_input_2) {
              switch (_input_2.label) {
                case 0:
                  return [4, this.hide()];
                case 1:
                  _input_2.sent();
                  return [2];
              }
            });
          }), _local_7);
          _local_9.mainCall = _mainCallImplementation_;
          _local_9.continueCall = _continueCallImplementation_;
          _local_9.restartCall = _restartCallImplementation_;
          _local_9.developCall = (_local_8 = _local_36(function () {
            return _input_13._(this, function (_input_) {
              switch (_input_.label) {
                case 0:
                  return [4, this.hideThis()];
                case 1:
                  _input_.sent();
                  _local_48.ins.open("prefab/panel/developPanel", {
                    isMain: this.isMain
                  }, {
                    hideMask: !0
                  });
                  return [2];
              }
            });
          }), _local_8);
          _local_9.replayGame = _replayGameImplementation_;
          return _t_;
        }(_local_41)).prototype, "audioBtn", [_local_1], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_21 = _local_32(_local_19.prototype, "musicBtn", [_local_10], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_22 = _local_32(_local_19.prototype, "vibrateBtn", [_local_11], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_23 = _local_32(_local_19.prototype, "varsionLabel", [_local_12], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_24 = _local_32(_local_19.prototype, "idLabel", [_local_13], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_25 = _local_32(_local_19.prototype, "layoutNode", [_local_14], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_26 = _local_32(_local_19.prototype, "gmNode", [_local_15], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_27 = _local_32(_local_19.prototype, "bgNode", [_local_16], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_28 = _local_32(_local_19.prototype, "btnNode", [_local_17], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_29 = _local_32(_local_19.prototype, "gmBtnNode", [_local_18], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_19)) || _local_19));
        _local_37._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/sidebarPanel.ts
window.__heyiheRuntimeModules.registerModule109 = function (System, _input_1) {
  "use strict";

  System.register("chunks:///_virtual/sidebarPanel.ts", [_input_1("0x5"), "cc", "./base-panel.ts", "./platform.ts", "./platform-const.ts"], function (_input_0) {
    var _local_4;
    var _local_5;
    var _local_6;
    var _local_7;
    var _local_8;
    var _local_9;
    return {
      setters: [function (_input_9) {
        _local_4 = _input_9.inheritsLoose;
      }, function (_input_8) {
        _local_5 = _input_8.cclegacy;
        _local_6 = _input_8._decorator;
      }, function (_input_7) {
        _local_7 = _input_7.default;
      }, function (_input_6) {
        _local_8 = _input_6.platform;
      }, function (_input_5) {
        _local_9 = _input_5.PlatformCode;
      }],
      execute: function () {
        _local_5._RF.push({}, "43f00MjRY9HBYhL7CRV7nRI", "sidebarPanel", void 0);
        var _local_2;
        var _local_3 = _local_6.ccclass;
        _local_6.property;
        _input_0("default", _local_3("sidebarPanel")(_local_2 = function (_input_4) {
          function _onAddImplementation_() {
            if (_local_8.string() == _local_9.Bytedance && tt.navigateToScene) {
              tt.navigateToScene({
                scene: "sidebar",
                success: function (_input_3) {
                  _local_8.trackEvent("click_button_cbl", {
                    success: !0
                  });
                },
                fail: function (_input_2) {
                  _local_8.trackEvent("click_button_cbl", {
                    success: !1
                  });
                }
              });
            }
          }
          function _hideThisImplementation_() {
            this.hide();
          }
          function _startImplementation_() {}
          function _initImplementation_(_input_) {}
          function _n_() {
            return _input_4.apply(this, arguments) || this;
          }
          _local_4(_n_, _input_4);
          var _local_ = _n_.prototype;
          _local_.init = _initImplementation_;
          _local_.start = _startImplementation_;
          _local_.hideThis = _hideThisImplementation_;
          _local_.onAdd = _onAddImplementation_;
          return _n_;
        }(_local_7)) || _local_2);
        _local_5._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/transitionPanel.ts
window.__heyiheRuntimeModules.registerModule111 = function (System, _input_18) {
  "use strict";

  System.register("chunks:///_virtual/transitionPanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./gameLvl.ts", "./common.ts", "./animCallBack.ts", "./tool.ts", "./player-info.ts", "./sound.ts"], function (_input_17) {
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
    var _local_63;
    return {
      setters: [function (_input_16) {
        _local_43 = _input_16.applyDecoratedDescriptor;
        _local_44 = _input_16.inheritsLoose;
        _local_45 = _input_16.initializerDefineProperty;
        _local_46 = _input_16.assertThisInitialized;
        _local_47 = _input_16.asyncToGenerator;
      }, function (_input_15) {
        _local_48 = _input_15.cclegacy;
        _local_49 = _input_15._decorator;
        _local_50 = _input_15.Sprite;
        _local_51 = _input_15.Animation;
        _local_52 = _input_15.Node;
        _local_53 = _input_15.CCFloat;
      }, function (_input_14) {
        _local_54 = _input_14.default;
      }, function (_input_13) {
        _local_55 = _input_13.gameLvl;
      }, function (_input_12) {
        _local_56 = _input_12.tempDisableButton;
        _local_57 = _input_12.disableTouch;
        _local_58 = _input_12.sleep;
      }, function (_input_11) {
        _local_59 = _input_11.animCallBack;
      }, function (_input_10) {
        _local_60 = _input_10.Tool;
      }, function (_input_1) {
        _local_61 = _input_1.playerInfo;
      }, function (_input_0) {
        _local_62 = _input_0.sound;
        _local_63 = _input_0.Sound;
      }],
      execute: function () {
        _local_48._RF.push({}, "ec350A0j0ZNe5KMBohq+kBi", "transitionPanel", void 0);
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
        var _local_41 = _local_49.ccclass;
        var _local_42 = _local_49.property;
        _input_17("default", (_local_17 = _local_41("transitionPanel"), _local_18 = _local_42(_local_50), _local_19 = _local_42(_local_51), _local_20 = _local_42(_local_51), _local_21 = _local_42(_local_52), _local_22 = _local_42(_local_52), _local_23 = _local_42(_local_53), _local_24 = _local_42(_local_53), _local_25 = _local_42(_local_53), _local_26 = _local_42(_local_53), _local_27 = _local_42(_local_53), _local_28 = _local_42(_local_53), _local_17((_local_30 = _local_43((_local_29 = function (_input_9) {
          function _playPanelShowAnimImplementation_(_input_8) {}
          function _hideImplementation_(_input_7) {
            var _local_11 = this;
            _local_56(_input_7, 1);
            _local_57(this.node, !0);
            var _local_12 = this.node;
            return new Promise(function (_input_6) {
              _local_12.active = !1;
              if (_local_11.onHide) {
                _local_11.onHide();
              }
              _local_57(_local_11.node, !1);
              if (_local_11.finishCallback) {
                _local_11.finishCallback(_local_12, _local_11.returnValue);
              }
              _input_6();
            });
          }
          function _onNextImplementation_() {}
          function _hideThisImplementation_() {
            this.hide();
          }
          function _setIconImplementation_() {
            var _local_6;
            var _local_7;
            var _local_8;
            var _local_9 = this.lvlNode.getComponent(_local_55);
            if (_local_9 && _local_9.isValid) {
              this.lvlIcon.spriteFrame = _local_9.icon.spriteFrame;
              var _local_0 = _local_61.getLvlInfo(this.lvl);
              this.labelNode.active = 1 === (null == _local_0 ? void 0 : _local_0.text_show);
              var _local_1 = Number(null == (_local_6 = /^gameLvl(\d+)$/.exec(null != (_local_7 = null == _local_0 ? void 0 : _local_0.prefab) ? _local_7 : "")) ? void 0 : _local_6[1]) || this.lvl;
              var _local_10 = null != (_local_8 = this.iconOffYs[_local_1 - 1]) ? _local_8 : this.iconOffYs[0];
              this.lvlIcon.node.setPosition(this.lvlIcon.node.position.x, _local_10);
            }
          }
          function _startImplementation_() {
            this.setIcon();
            this.delayHide();
          }
          function _initImplementation_(_input_5) {
            if (null != _input_5) {
              this.lvlNode = _input_5.lvlNode;
              this.lvl = _input_5.lvl;
            }
          }
          function _t_() {
            for (var _local_2, _local_3 = arguments.length, _local_4 = Array(_local_3), _local_5 = 0; _local_5 < _local_3; _local_5++) _local_4[_local_5] = arguments[_local_5];
            _local_2 = _input_9.call.apply(_input_9, [this].concat(_local_4)) || this;
            _local_45(_local_2, "lvlIcon", _local_30, _local_46(_local_2));
            _local_45(_local_2, "catAnim", _local_31, _local_46(_local_2));
            _local_45(_local_2, "iconAnim", _local_32, _local_46(_local_2));
            _local_45(_local_2, "shadowNode", _local_33, _local_46(_local_2));
            _local_45(_local_2, "labelNode", _local_34, _local_46(_local_2));
            _local_45(_local_2, "hideDelayTime", _local_35, _local_46(_local_2));
            _local_45(_local_2, "animTime", _local_36, _local_46(_local_2));
            _local_45(_local_2, "movePieceTime", _local_37, _local_46(_local_2));
            _local_45(_local_2, "pieceSpreadRatio", _local_38, _local_46(_local_2));
            _local_45(_local_2, "delayShowCat", _local_39, _local_46(_local_2));
            _local_45(_local_2, "delayBreak", _local_40, _local_46(_local_2));
            _local_2.lvlNode = null;
            _local_2.lvl = 0;
            _local_2.iconOffYs = [89, 76, 82, 113, 77, 158, 151, 150, 83, 143, 151, 145, 39, 143, 145, 91, 9, 93, 148, 143, 152, 100, 80, -3, 12, 68, 152, 89, 92, 148, 7, 60, 89, 67, 89, 99, 131, 150, 103, 139, 99, 145, 82, 146, 79, 145, 89, 80, 147, 129, 138, 154, 129, 102, 61, 138, 75, 101, 87, 89, 70, 148, 76, 96, 123, 74, 83, 77, 3, 101, 86, 98, 129, 147, 80, 137, 94, 147, 94, 148, 129, 142, 106, 136, 96, 143, 101, 134, 141, 152, 146, 138, 148, 101, 138, 100, 148, 126, 92, 90, 149, 92, 149, 91, 146, 154, 147, 106, 143, 115, 143, 90, 149, 75];
            return _local_2;
          }
          _local_44(_t_, _input_9);
          var _local_13;
          var _local_14;
          var _local_15;
          var _local_16 = _t_.prototype;
          _local_16.init = _initImplementation_;
          _local_16.start = _startImplementation_;
          _local_16.delayHide = (_local_13 = _local_47(function () {
            var _local_;
            return _input_18._(this, function (_input_4) {
              _local_ = this;
              this.catAnim.getComponent(_local_59).setCallFunc(_local_47(function () {
                return _input_18._(this, function (_input_3) {
                  switch (_input_3.label) {
                    case 0:
                      if (!_local_.isValid) return [3, 3];
                      _local_.shadowNode.active = !1;
                      _local_.delayPlayBreak();
                      return [4, _local_60.playAnim(_local_.iconAnim, "itemfall")];
                    case 1:
                      _input_3.sent();
                      return [4, _local_58(_local_.hideDelayTime, _local_)];
                    case 2:
                      _input_3.sent();
                      _local_.hide();
                      _input_3.label = 3;
                    case 3:
                      return [2];
                  }
                });
              }));
              this.delayPlayShowCat();
              this.catAnim.play("cat");
              return [2];
            });
          }), _local_13);
          _local_16.delayPlayShowCat = (_local_14 = _local_47(function () {
            return _input_18._(this, function (_input_2) {
              switch (_input_2.label) {
                case 0:
                  return [4, _local_58(this.delayShowCat, this)];
                case 1:
                  _input_2.sent();
                  _local_62.play(_local_63.SHOW_CAT);
                  return [2];
              }
            });
          }), _local_14);
          _local_16.delayPlayBreak = (_local_15 = _local_47(function () {
            return _input_18._(this, function (_input_) {
              switch (_input_.label) {
                case 0:
                  return [4, _local_58(this.delayBreak, this)];
                case 1:
                  _input_.sent();
                  _local_62.play(_local_63.BREAK);
                  return [2];
              }
            });
          }), _local_15);
          _local_16.setIcon = _setIconImplementation_;
          _local_16.hideThis = _hideThisImplementation_;
          _local_16.onNext = _onNextImplementation_;
          _local_16.hide = _hideImplementation_;
          _local_16.playPanelShowAnim = _playPanelShowAnimImplementation_;
          return _t_;
        }(_local_54)).prototype, "lvlIcon", [_local_18], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_31 = _local_43(_local_29.prototype, "catAnim", [_local_19], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_32 = _local_43(_local_29.prototype, "iconAnim", [_local_20], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_33 = _local_43(_local_29.prototype, "shadowNode", [_local_21], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_34 = _local_43(_local_29.prototype, "labelNode", [_local_22], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_35 = _local_43(_local_29.prototype, "hideDelayTime", [_local_23], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return 1.5;
          }
        }), _local_36 = _local_43(_local_29.prototype, "animTime", [_local_24], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return .35;
          }
        }), _local_37 = _local_43(_local_29.prototype, "movePieceTime", [_local_25], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return .2;
          }
        }), _local_38 = _local_43(_local_29.prototype, "pieceSpreadRatio", [_local_26], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return .08;
          }
        }), _local_39 = _local_43(_local_29.prototype, "delayShowCat", [_local_27], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return .08;
          }
        }), _local_40 = _local_43(_local_29.prototype, "delayBreak", [_local_28], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return .08;
          }
        }), _local_29)) || _local_29));
        _local_48._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/winPanel.ts
window.__heyiheRuntimeModules.registerModule112 = function (System, _input_26) {
  "use strict";

  System.register("chunks:///_virtual/winPanel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./base-panel.ts", "./platform.ts", "./platform-const.ts", "./gm-base.ts", "./user-data.ts", "./player-info.ts", "./gameInfo.ts", "./gameTicket.ts", "./resources.ts", "./gameLvl.ts", "./common.ts", "./events.ts", "./sound.ts"], function (_input_25) {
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
    var _local_63;
    var _local_64;
    var _local_65;
    var _local_66;
    var _local_67;
    var _local_68;
    var _local_69;
    var _local_70;
    return {
      setters: [function (_input_24) {
        _local_42 = _input_24.applyDecoratedDescriptor;
        _local_43 = _input_24.inheritsLoose;
        _local_44 = _input_24.initializerDefineProperty;
        _local_45 = _input_24.assertThisInitialized;
        _local_46 = _input_24.asyncToGenerator;
      }, function (_input_23) {
        _local_47 = _input_23.cclegacy;
        _local_48 = _input_23._decorator;
        _local_49 = _input_23.Node;
        _local_50 = _input_23.Sprite;
        _local_51 = _input_23.Animation;
        _local_52 = _input_23.Label;
        _local_53 = _input_23.CCFloat;
      }, function (_input_22) {
        _local_54 = _input_22.default;
      }, function (_input_21) {
        _local_55 = _input_21.platform;
      }, function (_input_20) {
        _local_56 = _input_20.VibrateType;
      }, function (_input_19) {
        _local_57 = _input_19.gm_base;
      }, function (_input_18) {
        _local_58 = _input_18.userData;
      }, function (_input_17) {
        _local_59 = _input_17.playerInfo;
      }, function (_input_16) {
        _local_60 = _input_16.gameInfo;
      }, function (_input_15) {
        _local_61 = _input_15.gameTicket;
      }, function (_input_14) {
        _local_62 = _input_14.res;
      }, function (_input_13) {
        _local_63 = _input_13.gameLvl;
      }, function (_input_12) {
        _local_64 = _input_12.tempDisableButton;
        _local_65 = _input_12.disableTouch;
        _local_66 = _input_12.sleep;
      }, function (_input_11) {
        _local_67 = _input_11.operEvent;
        _local_68 = _input_11.default;
      }, function (_input_10) {
        _local_69 = _input_10.sound;
        _local_70 = _input_10.Sound;
      }],
      execute: function () {
        _local_47._RF.push({}, "04945HLk+5IMKnBcG+uoSzJ", "winPanel", void 0);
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
        var _local_37;
        var _local_38;
        var _local_39;
        var _local_40 = _local_48.ccclass;
        var _local_41 = _local_48.property;
        _input_25("default", (_local_24 = _local_40("winPanel"), _local_25 = _local_41(_local_49), _local_26 = _local_41(_local_50), _local_27 = _local_41(_local_51), _local_28 = _local_41(_local_51), _local_29 = _local_41(_local_52), _local_30 = _local_41(_local_52), _local_31 = _local_41(_local_53), _local_24((_local_33 = _local_42((_local_32 = function (_input_1) {
          function _playPanelShowAnimImplementation_(_input_0) {
            this.onShow();
          }
          function _hideImplementation_(_input_9) {
            var _local_18 = this;
            _local_64(_input_9, 1);
            _local_65(this.node, !0);
            var _local_19 = this.node;
            return new Promise(function (_input_8) {
              _local_19.active = !1;
              if (_local_18.onHide) {
                _local_18.onHide();
              }
              _local_65(_local_18.node, !1);
              if (_local_18.finishCallback) {
                _local_18.finishCallback(_local_19, _local_18.returnValue);
              }
              _input_8();
            });
          }
          function _hideThisImplementation_() {
            this.setReturnValue(!1);
            this.hide();
          }
          function _onDisableImplementation_() {
            var _local_17;
            if (!(null == _local_57 || null == (_local_17 = _local_57.ins))) {
              _local_17.removeCountTool();
            }
          }
          function _formatTimeImplementation_(_input_7) {
            var _local_15 = Math.floor((_input_7 = Math.max(0, Math.floor(_input_7))) / 3600);
            var _local_16 = Math.floor(_input_7 % 3600 / 60);
            return (_local_15 > 0 ? _local_15 + "小时" : "") + (_local_16 > 0 || _local_15 > 0 ? _local_16 + "分" : "") + _input_7 % 60 + "秒";
          }
          function _onEnableImplementation_() {
            var _local_13;
            var _local_14 = [];
            _local_14.push("关卡：" + (_local_58.currentLevel - 1));
            _local_14.push("通关时间：" + this.formatTime(_local_59.curTime));
            _local_14.push("加时次数：" + _local_60.addTimeCount + "次");
            if (!(null == _local_57 || null == (_local_13 = _local_57.ins))) {
              _local_13.createCountTool(_local_14);
            }
          }
          function _onShowImplementation_() {
            this.shouldShowTicket = !0;
            var _local_11;
            var _local_12 = null == (_local_11 = this.curTicket) ? void 0 : _local_11.node;
            if (null != _local_12 && _local_12.isValid) {
              _local_12.active = !0;
            }
          }
          function _onDestroyImplementation_() {
            var _local_10;
            this.iconSprite.spriteFrame = null;
            if (!(null == (_local_10 = this.retainedIconFrame))) {
              _local_10.decRef(!0);
            }
            this.retainedIconFrame = null;
          }
          function _setIconImplementation_() {
            var _local_8 = this.lvlNode.getComponent(_local_63);
            if (_local_8 && _local_8.isValid) {
              var _local_9;
              var _local_0 = _local_8.icon.spriteFrame;
              if (_local_0 !== this.retainedIconFrame) {
                if (!(null == _local_0)) {
                  _local_0.addRef();
                }
                this.iconSprite.spriteFrame = _local_0;
                if (!(null == (_local_9 = this.retainedIconFrame))) {
                  _local_9.decRef(!0);
                }
                this.retainedIconFrame = _local_0;
              }
              var _local_1 = _local_59.getLvlInfo(_local_58.currentLevel - 1);
              this.nameLabel.string = _local_1.name;
              this.textLabel.string = _local_1.text;
              this.textLabel.node.parent.active = 1 === (null == _local_1 ? void 0 : _local_1.text_show);
            }
          }
          function _startImplementation_() {
            _local_69.play(_local_70.WIN);
            _local_55.vibrate(_local_56.LONG);
            this.setIcon();
            this.loadFunGameTicket();
            this.bgAnim.play("win");
            this.btnAnim.play("quitbtn");
            this.hideMap();
          }
          function _initImplementation_(_input_6) {
            if (null != _input_6) {
              this.lvlNode = _input_6.lvlNode;
            }
          }
          function _t_() {
            for (var _local_4, _local_5 = arguments.length, _local_6 = Array(_local_5), _local_7 = 0; _local_7 < _local_5; _local_7++) _local_6[_local_7] = arguments[_local_7];
            _local_4 = _input_1.call.apply(_input_1, [this].concat(_local_6)) || this;
            _local_44(_local_4, "iconNode", _local_33, _local_45(_local_4));
            _local_44(_local_4, "iconSprite", _local_34, _local_45(_local_4));
            _local_44(_local_4, "bgAnim", _local_35, _local_45(_local_4));
            _local_44(_local_4, "btnAnim", _local_36, _local_45(_local_4));
            _local_44(_local_4, "nameLabel", _local_37, _local_45(_local_4));
            _local_44(_local_4, "textLabel", _local_38, _local_45(_local_4));
            _local_44(_local_4, "hideMapDelay", _local_39, _local_45(_local_4));
            _local_4.curTicket = null;
            _local_4.shouldShowTicket = !1;
            _local_4.gameId = 1;
            _local_4.isGet = !1;
            _local_4.lvlNode = null;
            _local_4.retainedIconFrame = null;
            return _local_4;
          }
          _local_43(_t_, _input_1);
          var _local_20;
          var _local_21;
          var _local_22;
          var _local_23 = _t_.prototype;
          _local_23.init = _initImplementation_;
          _local_23.start = _startImplementation_;
          _local_23.hideMap = (_local_20 = _local_46(function () {
            return _input_26._(this, function (_input_5) {
              switch (_input_5.label) {
                case 0:
                  return [4, _local_66(this.hideMapDelay, this)];
                case 1:
                  _input_5.sent();
                  if (this.isValid) {
                    _local_67.emit({
                      action: _local_68.hideMap,
                      data: {}
                    });
                  }
                  return [2];
              }
            });
          }), _local_20);
          _local_23.setIcon = _setIconImplementation_;
          _local_23.onDestroy = _onDestroyImplementation_;
          _local_23.loadFunGameTicket = (_local_21 = _local_46(function () {
            var _local_2;
            var _local_3;
            return _input_26._(this, function (_input_4) {
              switch (_input_4.label) {
                case 0:
                  return [4, _local_62.loadNode("prefab/common/gameTicket", this, {
                    mustLoad: !0
                  })];
                case 1:
                  _local_2 = _input_4.sent();
                  if (this.isValid && _local_2 && _local_2.isValid) {
                    _local_3 = _local_2.getComponent(_local_61);
                    _local_2.parent = this.node;
                    _local_2.active = !1;
                    this.curTicket = _local_3;
                    if (this.shouldShowTicket && this.node.activeInHierarchy) {
                      _local_2.active = !0;
                    }
                  } else {
                    if (!(null == _local_2)) {
                      _local_2.destroy();
                    }
                  }
                  return [2];
              }
            });
          }), _local_21);
          _local_23.onShow = _onShowImplementation_;
          _local_23.onEnable = _onEnableImplementation_;
          _local_23.formatTime = _formatTimeImplementation_;
          _local_23.onDisable = _onDisableImplementation_;
          _local_23.hideThis = _hideThisImplementation_;
          _local_23.onNext = (_local_22 = _local_46(function () {
            var _local_;
            return _input_26._(this, function (_input_3) {
              _local_ = this;
              if (!this.isGet && this.curTicket && this.curTicket.isValid) {
                this.isGet = !0;
                this.curTicket.playReduce(this.iconNode, _local_46(function (_input_2) {
                  return _input_26._(this, function (_input_) {
                    switch (_input_.label) {
                      case 0:
                        if (_local_.isGet = !1, !_input_2) return [3, 2];
                        return [4, _local_59.sendStartLevel()];
                      case 1:
                        if (!_input_.sent()) return [2, (_local_58.energy++, void (_local_.isGet = !1))];
                        _local_.setReturnValue(!0);
                        _local_.hide();
                        _input_.label = 2;
                      case 2:
                        return [2];
                    }
                  });
                }), this.gameId);
              }
              return [2];
            });
          }), _local_22);
          _local_23.hide = _hideImplementation_;
          _local_23.playPanelShowAnim = _playPanelShowAnimImplementation_;
          return _t_;
        }(_local_54)).prototype, "iconNode", [_local_25], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_34 = _local_42(_local_32.prototype, "iconSprite", [_local_26], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_35 = _local_42(_local_32.prototype, "bgAnim", [_local_27], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_36 = _local_42(_local_32.prototype, "btnAnim", [_local_28], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_37 = _local_42(_local_32.prototype, "nameLabel", [_local_29], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_38 = _local_42(_local_32.prototype, "textLabel", [_local_30], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_39 = _local_42(_local_32.prototype, "hideMapDelay", [_local_31], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return .5;
          }
        }), _local_32)) || _local_32));
        _local_47._RF.pop();
      }
    };
  });
};
