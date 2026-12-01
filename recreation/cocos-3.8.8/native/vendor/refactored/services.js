window.__heyiheRuntimeModules = window.__heyiheRuntimeModules || {};
// chunks:///_virtual/common.ts
window.__heyiheRuntimeModules.registerModule008 = function (System, _input_32) {
  "use strict";

  System.register("chunks:///_virtual/common.ts", ["cc"], function (_input_31) {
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
      setters: [function (_input_30) {
        _local_23 = _input_30.cclegacy;
        _local_24 = _input_30.Vec3;
        _local_25 = _input_30.tween;
        _local_26 = _input_30.director;
        _local_27 = _input_30.Canvas;
        _local_28 = _input_30.BlockInputEvents;
        _local_29 = _input_30.EventTouch;
        _local_30 = _input_30.Button;
        _local_31 = _input_30.Node;
      }],
      execute: function () {
        _input_31({
          compareVersion: function (_input_28, _input_29) {
            for (var _local_16 = _input_28.split("."), _local_17 = _input_29.split("."), _local_18 = Math.max(_local_16.length, _local_17.length); _local_16.length < _local_18;) _local_16.push("0");
            for (; _local_17.length < _local_18;) _local_17.push("0");
            for (var _local_19 = 0; _local_19 < _local_18; _local_19++) {
              var _local_20 = parseInt(_local_16[_local_19]);
              var _local_21 = parseInt(_local_17[_local_19]);
              if (_local_20 > _local_21) return 1;
              if (_local_20 < _local_21) return -1;
            }
            return 0;
          },
          disableAllTouch: function (_input_26, _input_27) {
            if (void 0 === _input_27) {
              _input_27 = !1;
            }
            if (null == _local_22 || _input_27) {
              _local_22 = _local_26.getScene().getComponentInChildren(_local_27).node.getChildByName("highest").getComponent(_local_28);
            }
            _local_22.enabled = _input_26;
          },
          disableBtn: _d_,
          disableTouch: function (_input_24, _input_25) {
            if (_input_25) {
              _input_24.pauseSystemEvents(!0);
            } else {
              _input_24.resumeSystemEvents(!0);
            }
          },
          generateUUID: function () {
            var _local_15 = new Date().getTime().toString();
            return (_local_15 = _local_15.slice(_local_15.length - 11, _local_15.length)) + "-xxxx".replace(/[xy]/g, function (_input_23) {
              var _local_14 = 16 * Math.random() | 0;
              return ("x" === _input_23 ? _local_14 : 3 & _local_14 | 8).toString(16);
            });
          },
          isObject: _f_,
          limitNumber: function (_input_20, _input_21, _input_22) {
            if (void 0 === _input_21) {
              _input_21 = 1;
            }
            if (void 0 === _input_22) {
              _input_22 = 100;
            }
            return Math.min(Math.max(_input_20, _input_21), _input_22);
          },
          mergeDeep: function _local_8(_input_19) {
            for (var _local_9, _local_0, _local_1 = arguments.length, _local_10 = Array(_local_1 > 1 ? _local_1 - 1 : 0), _local_11 = 1; _local_11 < _local_1; _local_11++) _local_10[_local_11 - 1] = arguments[_local_11];
            if (!_local_10.length) return _input_19;
            var _local_12 = _local_10.shift();
            if (_f_(_input_19) && _f_(_local_12)) for (var _local_13 in _local_12) {
              if (_f_(_local_12[_local_13])) {
                if (!_input_19[_local_13]) {
                  Object.assign(_input_19, ((_local_9 = {})[_local_13] = {}, _local_9));
                }
                _local_8(_input_19[_local_13], _local_12[_local_13]);
              } else {
                Object.assign(_input_19, ((_local_0 = {})[_local_13] = _local_12[_local_13], _local_0));
              }
            }
            return _local_8.apply(void 0, [_input_19].concat(_local_10));
          },
          protoInt64ToNumber: function (_input_18) {
            if ("number" == typeof _input_18) return Number.isFinite(_input_18) ? _input_18 : null;
            if ("string" == typeof _input_18) {
              var _local_6 = Number(_input_18);
              return Number.isFinite(_local_6) ? _local_6 : null;
            }
            if (!_input_18 || "object" != typeof _input_18) return null;
            if ("function" == typeof _input_18.toNumber) {
              var _local_7 = _input_18.toNumber();
              return Number.isFinite(_local_7) ? _local_7 : null;
            }
            return "number" == typeof _input_18.low && "number" == typeof _input_18.high ? 4294967296 * _input_18.high + (_input_18.low >>> 0) : null;
          },
          random: function (_input_16, _input_17) {
            return Math.random() * (_input_17 - _input_16) + _input_16;
          },
          randomChoice: function (_input_14, _input_15) {
            return _h_(Object.assign([], _input_14)).slice(0, _input_15);
          },
          randomInt: function (_input_12, _input_13) {
            return Math.floor(Math.random() * (_input_13 - _input_12 + 1) + _input_12);
          },
          showNode: function (_input_0, _input_1, _input_10, _input_11) {
            if (void 0 === _input_11) {
              _input_11 = 0;
            }
            if (null != _input_0) {
              if (_input_10) {
                _input_0.scale = _local_24.ZERO;
                _local_25(_input_0).delay(_input_11).to(_input_10, {
                  scale: _local_24.ONE
                }).start();
              }
              if (null != _input_0) {
                _input_0.active = _input_1;
              }
            }
          },
          shuffleArr: _h_,
          sleep: function (_input_8, _input_9) {
            return new Promise(function (_input_7) {
              if (_input_9) {
                _input_9.scheduleOnce(function () {
                  _input_7();
                }, _input_8);
              } else {
                setTimeout(function () {
                  _input_7();
                }, 1e3 * _input_8);
              }
            });
          },
          tempDisableButton: function (_input_5, _input_6) {
            if (void 0 === _input_6 && (_input_6 = 0), null != _input_5) {
              if (_input_32._(_input_5, _local_29)) {
                _input_5 = _input_5.target;
              }
              var _local_4 = null;
              if (_input_32._(_input_5, _local_30) ? _local_4 = _input_5 : _input_32._(_input_5, _local_31) && (_local_4 = _input_5.getComponent(_local_30)), null != _local_4) {
                var _local_5 = function () {
                  _d_(_local_4, !1);
                };
                _d_(_local_4, !0);
                _local_4.scheduleOnce(_local_5, _input_6);
                return function () {
                  _local_5();
                  _local_4.unschedule(_local_5);
                };
              }
            }
          }
        });
        _local_23._RF.push({}, "019cdDl1/5C84V37TuQXznO", "common", void 0);
        var _local_22 = null;
        function _d_(_input_3, _input_4) {
          _input_3.interactable = !_input_4;
        }
        function _h_(_input_2) {
          for (var _local_ = _input_2.length - 1; _local_ >= 0; _local_--) {
            var _local_2 = Math.floor(Math.random() * (_local_ + 1));
            var _local_3 = _input_2[_local_2];
            _input_2[_local_2] = _input_2[_local_];
            _input_2[_local_] = _local_3;
          }
          return _input_2;
        }
        function _f_(_input_) {
          return _input_ && "object" == typeof _input_ && !Array.isArray(_input_);
        }
        _local_23._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/env.ts
window.__heyiheRuntimeModules.registerModule012 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/env.ts", ["cc", "./env"], function (_input_3) {
    var _local_4;
    var _local_5;
    var _local_6;
    var _local_7;
    return {
      setters: [function (_input_2) {
        _local_4 = _input_2.cclegacy;
        _local_5 = _input_2.sys;
      }, function (_input_) {
        _local_6 = _input_.DEV;
        _local_7 = _input_.JSB;
      }],
      execute: function () {
        _local_4._RF.push({}, "cd043R6Cw1C7Jlc2gDSR4JV", "env", void 0);
        _input_3("isDebug", _local_6);
        _input_3("isWX", _local_5.platform === _local_5.Platform.WECHAT_GAME);
        _input_3("isBytedance", _local_5.platform === _local_5.Platform.BYTEDANCE_MINI_GAME);
        var _local_;
        var _local_2 = _input_3("isAPP", _local_7);
        var _local_3 = (_input_3("isiOSApp", _local_5.os === _local_5.OS.IOS && _local_2), _input_3("isAndroidApp", _local_5.os === _local_5.OS.ANDROID && _local_2), _input_3("EnvMode", ((_local_ = {}).TEST = "Test", _local_.PROD = "Prod", _local_)));
        _input_3("env", {
          version: "1.0.0",
          mode: _local_3.PROD,
          network: {
            server: "https://jigsaw.kampfiregames.cn",
            retryT: 2,
            defaultRetryCnt: 3,
            resourceURL: ""
          },
          game: "wx_hyh",
          name: "合一合",
          logo: 1,
          noAds: !1,
          wechat: !0
        });
        _local_4._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/events.ts
window.__heyiheRuntimeModules.registerModule013 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/events.ts", ["cc", "./typed-event.ts"], function (_input_3) {
    var _local_2;
    var _local_3;
    return {
      setters: [function (_input_2) {
        _local_2 = _input_2.cclegacy;
      }, function (_input_) {
        _local_3 = _input_.TypedEvent;
      }],
      execute: function () {
        _local_2._RF.push({}, "36ffblQgqhK8JqukTi83k4n", "events", void 0);
        _input_3("BEFORE_NODE_REMOVE", "BEFORE_NODE_REMOVE");
        _input_3("ON_NODE_REMOVE", "ON_NODE_REMOVE");
        _input_3("cheatEvent", new _local_3());
        _input_3("platformEvent", new _local_3());
        _input_3("userEvent", new _local_3());
        _input_3("adEvent", new _local_3());
        _input_3("panelEvent", new _local_3());
        _input_3("operEvent", new _local_3());
        _input_3("shareRecordEvent", new _local_3());
        var _local_ = _input_3("default", function () {});
        _local_.goMain = "go_main";
        _local_.restart = "restart";
        _local_.updatePos = "update_pos";
        _local_.stopTime = "stop_time";
        _local_.upLevel = "up_level";
        _local_.downLevel = "down_level";
        _local_.selectLevel = "select_level";
        _local_.hideMap = "hide_map";
        _local_.roadTip = "road_tip";
        _local_2._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/gm-base.ts
window.__heyiheRuntimeModules.registerModule016 = function (System, _input_12) {
  "use strict";

  System.register("chunks:///_virtual/gm-base.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (_input_11) {
    var _local_6;
    var _local_7;
    var _local_8;
    var _local_9;
    var _local_0;
    return {
      setters: [function (_input_10) {
        _local_6 = _input_10.inheritsLoose;
        _local_7 = _input_10.asyncToGenerator;
      }, function (_input_1) {
        _local_8 = _input_1.cclegacy;
        _local_9 = _input_1._decorator;
        _local_0 = _input_1.Component;
      }],
      execute: function () {
        _local_8._RF.push({}, "0c1edkg14dEGKld5qqWWNyn", "gm-base", void 0);
        var _local_4;
        var _local_5 = _local_9.ccclass;
        _local_9.property;
        _input_11("miniToolBtnInfo", function () {
          this.label = void 0;
          this.onEvent = void 0;
        });
        _input_11("gm_base", _local_5("gm_base")(((_local_4 = function (_input_0) {
          function _removeCountToolImplementation_() {}
          function _removeGmToolImplementation_(_input_9) {}
          function _onLoadImplementation_() {
            _r_.ins = this;
          }
          function _r_() {
            return _input_0.apply(this, arguments) || this;
          }
          _local_6(_r_, _input_0);
          var _local_;
          var _local_2;
          var _local_3 = _r_.prototype;
          _local_3.onLoad = _onLoadImplementation_;
          _local_3.createGmTool = (_local_ = _local_7(function (_input_7, _input_8) {
            return _input_12._(this, function (_input_6) {
              return [2];
            });
          }), function (_input_4, _input_5) {
            return _local_.apply(this, arguments);
          });
          _local_3.removeGmTool = _removeGmToolImplementation_;
          _local_3.createCountTool = (_local_2 = _local_7(function (_input_3) {
            return _input_12._(this, function (_input_2) {
              return [2];
            });
          }), function (_input_) {
            return _local_2.apply(this, arguments);
          });
          _local_3.removeCountTool = _removeCountToolImplementation_;
          return _r_;
        }(_local_0)).ins = null, _local_4)) || _local_4);
        _local_8._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/http.ts
window.__heyiheRuntimeModules.registerModule017 = function (System, _input_64, _input_65) {
  "use strict";

  System.register("chunks:///_virtual/http.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./common.ts", "./env.ts", "./platform.ts", "./toast.ts", "./user-data.ts"], function (_input_63) {
    var _local_56;
    var _local_57;
    var _local_58;
    var _local_59;
    var _local_60;
    var _local_61;
    var _local_62;
    var _local_63;
    return {
      setters: [function (_input_62) {
        _local_56 = _input_62.asyncToGenerator;
        _local_57 = _input_62.extends;
      }, function (_input_61) {
        _local_58 = _input_61.cclegacy;
      }, function (_input_60) {
        _local_59 = _input_60.sleep;
      }, function (_input_59) {
        _local_60 = _input_59.env;
      }, function (_input_58) {
        _local_61 = _input_58.platform;
      }, function (_input_57) {
        _local_62 = _input_57.showToast;
      }, function (_input_56) {
        _local_63 = _input_56.userData;
      }],
      execute: function () {
        _input_63({
          get: function (_input_54, _input_55) {
            return _P_.apply(this, arguments);
          },
          makeRequest: _w_,
          post: function (_input_52, _input_53) {
            return _C_.apply(this, arguments);
          },
          sendHttp: function (_input_50, _input_51) {
            return _T_.apply(this, arguments);
          }
        });
        _local_58._RF.push({}, "c6f8cadnMVH/7qIIt9AAoS3", "http", void 0);
        var _local_49 = "post";
        var _local_50 = {
          Accept: "application/json, text/javascript, text/plain"
        };
        var _local_51 = 0;
        function _f_(_input_48, _input_49) {
          var _local_48 = null == _input_49 ? "" : Object.keys(_input_49).map(function (_input_47) {
            return encodeURIComponent(_input_47) + "=" + encodeURIComponent(_input_49[_input_47] + "");
          }).join("&");
          return _local_48.length > 0 ? _input_48 + (-1 === _input_48.indexOf("?") ? "?" : "&") + _local_48 : _input_48;
        }
        function _g_(_input_46) {
          if ("arraybuffer" === _input_46.responseType) return {
            ok: _input_46.status >= 200 && _input_46.status < 300,
            status: _input_46.status,
            statusText: _input_46.statusText,
            data: _input_46.response
          };
          var _local_45 = {
            ok: _input_46.status >= 200 && _input_46.status < 300,
            status: _input_46.status,
            statusText: _input_46.statusText,
            data: _input_46.responseText
          };
          if (_local_45.ok) try {
            var _local_46;
            var _local_47 = JSON.parse(_input_46.responseText);
            if (null != _local_47.errcode && _local_47.errcode > 0) {
              _local_45.ok = !1;
              _local_45.status = _local_47.errcode;
              _local_45.statusText = null != (_local_46 = _local_47.errmsg) ? _local_46 : _local_45.statusText;
            }
            _local_45.data = _local_47.data;
          } catch (_local_44) {
            console.error("failed to parse response text", _input_46.responseText, _local_44);
          }
          return _local_45;
        }
        function _v_(_input_45) {
          return _input_45.status >= 200 && _input_45.status <= 399 || _input_45.status >= 2e4;
        }
        function _m_(_input_42, _input_43, _input_44) {
          return new Promise(function (_input_40, _input_41) {
            var _local_41 = new XMLHttpRequest();
            var _local_42 = _f_(_input_43, {
              platform: _local_61.string(),
              ver: _local_60.version,
              uid: _local_63.basic.uid,
              game: _local_60.game
            });
            if (_input_44 && (_local_42 = _f_(_local_42, _input_44.parameters)), _local_41.open(_input_42, _local_42), _local_50 && Object.keys(_local_50).forEach(function (_input_39) {
              _local_41.setRequestHeader(_input_39, _local_50[_input_39]);
            }), _local_41.timeout = 5e3, _local_41.onload = function () {
              _input_40(_g_(_local_41));
            }, _local_41.onerror = function () {
              _input_40(_g_(_local_41));
            }, _local_41.ontimeout = function () {
              _input_41(Error("Time out"));
            }, "post" === _input_42 && _input_44.body) {
              _local_41.setRequestHeader("Content-Type", "application/json");
              _local_41.send(JSON.stringify(_input_44.body));
            } else if ("post" === _input_42 && _input_44.buf) {
              _local_41.responseType = "arraybuffer";
              _local_41.setRequestHeader("Content-Type", "application/x-protobuf");
              var _local_43 = 0 === _input_44.buf.byteOffset && _input_44.buf.byteLength === _input_44.buf.buffer.byteLength ? _input_44.buf.buffer : _input_44.buf.slice().buffer;
              _local_41.send(_local_43);
            } else _local_41.send();
          });
        }
        function _y_() {
          return _b_.apply(this, arguments);
        }
        function _b_() {
          return (_b_ = _local_56(function () {
            return _input_64._(this, function (_input_38) {
              switch (_input_38.label) {
                case 0:
                  return [4, _local_61.showModal({
                    title: "提示",
                    content: "网络发生故障, 是否重试？",
                    confirmText: "重试",
                    cancelText: "取消",
                    showClose: !1
                  })];
                case 1:
                  return [2, _input_38.sent()];
              }
            });
          })).apply(this, arguments);
        }
        function _value_(_input_35, _input_36, _input_37) {
          var _local_38 = function (_input_34) {
            try {
              var _local_37;
              return null != (_local_37 = JSON.stringify(_input_34)) ? _local_37 : String(_input_34);
            } catch (_local_36) {
              return "[unserializable: " + (_input_65._(_local_36, Error) ? _local_36.message : String(_local_36)) + "]";
            }
          };
          var _local_39 = "";
          if (_input_36 && _input_36.parameters) {
            _local_39 += _local_38(_input_36.parameters) + ", ";
          }
          if (_input_36 && _input_36.body) {
            _local_39 += _local_38(_input_36.body) + ", ";
          }
          var _local_40 = "";
          if (_input_65._(_input_37, Error)) {
            _local_40 = _local_38({
              name: _input_37.name,
              message: _input_37.message,
              stack: _input_37.stack
            });
          } else {
            if (null != _input_37) {
              _local_40 = _local_38(_input_37);
            }
          }
          _local_61.trackEvent("error", {
            url: _local_60.network.server,
            router: _input_35,
            option: _local_39,
            type: "network",
            message: _local_40
          });
        }
        function _w_(_input_31, _input_32, _input_33) {
          return _S_.apply(this, arguments);
        }
        function _S_() {
          return (_S_ = _local_56(function (_input_28, _input_29, _input_30) {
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
            return _input_64._(this, function (_input_27) {
              switch (_input_27.label) {
                case 0:
                  (_input_30 = null != (_local_25 = _input_30) ? _local_25 : {}).parameters = null != (_local_26 = _input_30.parameters) ? _local_26 : {};
                  _input_30.parameters.consistKey = _local_51++;
                  _local_29 = function () {
                    if (null != _local_28) {
                      clearTimeout(_local_28);
                      _local_61.hideLoading();
                    }
                  };
                  _local_30 = null == _input_30.askToRetry || 1 == _input_30.askToRetry;
                  _local_31 = Math.max(1, null != (_local_27 = _input_30.maxAutoRetryCnt) ? _local_27 : _local_60.network.defaultRetryCnt);
                  _local_32 = 0;
                  _input_27.label = 1;
                case 1:
                  if (!(_local_32 < _local_31 || _local_30)) return [3, 11];
                  _input_27.label = 2;
                case 2:
                  _input_27.trys.push([2, 4,, 10]);
                  if (!_input_30.silence) {
                    _local_28 = setTimeout(function () {
                      _local_61.showLoading();
                    }, 200);
                  }
                  return [4, _m_(_input_28, _input_29, _input_30)];
                case 3:
                  if (_local_33 = _input_27.sent(), _local_29(), _v_(_local_33)) return [2, _local_33];
                  throw _local_33;
                case 4:
                  if (_local_34 = _input_27.sent(), _local_29(), _local_32 == _local_31 - 1) throw _local_34;
                  if (!_input_30.silence) return [3, 6];
                  return [4, _local_59(.5)];
                case 5:
                  _input_27.sent();
                  return [3, 9];
                case 6:
                  if (_local_35 = !_local_30) return [3, 8];
                  return [4, _y_()];
                case 7:
                  _local_35 = !_input_27.sent();
                  _input_27.label = 8;
                case 8:
                  if (_local_35) throw _local_34;
                  _input_27.label = 9;
                case 9:
                  return [3, 10];
                case 10:
                  _local_32++;
                  return [3, 1];
                case 11:
                  return [2];
              }
            });
          })).apply(this, arguments);
        }
        var _local_52 = function () {
          function _handleErrorImplementation_(_input_25, _input_26) {
            console.log("handle error", _input_26);
            if (_input_65._(_input_26, Error)) {
              _input_25.onFailed(_input_26);
            } else {
              _input_25.onFailed(Error(_input_26.statusText));
            }
            _value_(_input_25.url, _input_25.request, _input_26);
            if (!_input_25.request.silence) {
              if (_input_65._(_input_26, Error)) {
                _local_62(_input_26.message);
              } else {
                if (_input_26.statusText) {
                  _local_62(_input_26.statusText);
                } else {
                  _local_62("网络请求失败");
                }
              }
            }
          }
          function _clearImplementation_() {
            for (; !this.isEmpty();) this.queue.pop().onFailed(Error("the queue of " + this.method + " was cleared"));
          }
          function _pushImplementation_(_input_24) {
            _input_24.request = _input_24.request || {};
            var _local_22 = this.isEmpty();
            this.queue.push(_input_24);
            if (_local_22) {
              this.consume();
            }
          }
          function _isEmptyImplementation_() {
            return 0 == this.queue.length;
          }
          function _e_(_input_23) {
            this.method = void 0;
            this.queue = void 0;
            this.method = _input_23;
            this.queue = [];
          }
          var _local_23;
          var _local_24 = _e_.prototype;
          _local_24.isEmpty = _isEmptyImplementation_;
          _local_24.push = _pushImplementation_;
          _local_24.clear = _clearImplementation_;
          _local_24.handleError = _handleErrorImplementation_;
          _local_24.consume = (_local_23 = _local_56(function () {
            var _local_19;
            var _local_20;
            var _local_21;
            return _input_64._(this, function (_input_22) {
              switch (_input_22.label) {
                case 0:
                  _local_19 = this.queue[0];
                  _input_22.label = 1;
                case 1:
                  _input_22.trys.push([1, 3,, 4]);
                  return [4, _w_(this.method, _local_60.network.server + _local_19.url, _local_19.request)];
                case 2:
                  if ((_local_20 = _input_22.sent()).ok) {
                    _local_19.onSuccess(_local_20);
                  } else {
                    this.handleError(_local_19, _local_20);
                  }
                  return [3, 4];
                case 3:
                  _local_21 = _input_22.sent();
                  this.handleError(_local_19, _local_21);
                  return [3, 4];
                case 4:
                  this.queue.shift();
                  if (!this.isEmpty()) {
                    this.consume();
                  }
                  return [2];
              }
            });
          }), _local_23);
          return _e_;
        }();
        var _local_53 = new _local_52("get");
        var _local_54 = new _local_52(_local_49);
        var _local_55 = {
          get: Promise.resolve(),
          post: Promise.resolve()
        };
        function _P_() {
          return (_P_ = _local_56(function (_input_20, _input_21) {
            var _local_18;
            return _input_64._(this, function (_input_19) {
              return [2, (_input_21 = null != (_local_18 = _input_21) ? _local_18 : {}, new Promise(function (_input_17, _input_18) {
                _local_53.push({
                  request: _input_21,
                  url: _input_20,
                  onSuccess: function (_input_16) {
                    _input_17(_input_16);
                  },
                  onFailed: function (_input_15) {
                    if (_input_21.safe) {
                      _input_17({
                        data: null,
                        ok: !1,
                        status: -1,
                        statusText: _input_15.message
                      });
                    } else {
                      _input_18(_input_15);
                    }
                  }
                });
              }))];
            });
          })).apply(this, arguments);
        }
        function _C_() {
          return (_C_ = _local_56(function (_input_13, _input_14) {
            var _local_17;
            return _input_64._(this, function (_input_12) {
              return [2, (_input_14 = null != (_local_17 = _input_14) ? _local_17 : {}, new Promise(function (_input_10, _input_11) {
                _local_54.push({
                  url: _input_13,
                  request: _input_14,
                  onSuccess: function (_input_1) {
                    _input_10(_input_1);
                  },
                  onFailed: function (_input_0) {
                    if (_input_14.safe) {
                      _input_10({
                        data: null,
                        ok: !1,
                        status: -1,
                        statusText: _input_0.message
                      });
                    } else {
                      _input_11(_input_0);
                    }
                  }
                });
              }))];
            });
          })).apply(this, arguments);
        }
        function _T_() {
          return (_T_ = _local_56(function (_input_8, _input_9) {
            var _local_13;
            var _local_14;
            var _local_15;
            var _local_16;
            return _input_64._(this, function (_input_7) {
              switch (_input_7.label) {
                case 0:
                  _local_16 = _local_55[_local_15 = null != (_local_13 = null == _input_9 ? void 0 : _input_9.method) ? _local_13 : _local_49];
                  _local_55[_local_15] = new Promise(function (_input_6) {
                    _local_14 = _input_6;
                  });
                  return [4, _local_16];
                case 1:
                  _input_7.sent();
                  _input_7.label = 2;
                case 2:
                  _input_7.trys.push([2,, 4, 5]);
                  return [4, function (_input_4, _input_5) {
                    return _A_.apply(this, arguments);
                  }(_input_8, _input_9)];
                case 3:
                  return [2, _input_7.sent()];
                case 4:
                  _local_14();
                  return [7];
                case 5:
                  return [2];
              }
            });
          })).apply(this, arguments);
        }
        function _A_() {
          return (_A_ = _local_56(function (_input_2, _input_3) {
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
            return _input_64._(this, function (_input_) {
              switch (_input_.label) {
                case 0:
                  _local_5 = null != (_local_2 = (_input_3 = null != (_local_ = _input_3) ? _local_ : {}).method) ? _local_2 : _local_49;
                  _local_6 = 2 === _input_3.model || 3 === _input_3.model ? _input_3.model : 1;
                  _local_7 = {
                    parameters: _local_57({}, null != (_local_3 = _input_3.parameters) ? _local_3 : {}, {
                      consistKey: _local_51++
                    }),
                    body: _input_3.body,
                    buf: _input_3.buf
                  };
                  _local_8 = _local_60.network.server + _input_2;
                  _local_9 = Error("网络请求失败");
                  _local_0 = function () {
                    if (null != _local_4) {
                      clearTimeout(_local_4);
                      _local_4 = void 0;
                      _local_61.hideLoading();
                    }
                  };
                  _input_.label = 1;
                case 1:
                  if (1 !== _local_6) {
                    _local_4 = setTimeout(function () {
                      _local_61.showLoading("链接服务器中");
                    }, 200);
                  }
                  _local_1 = 0;
                  _input_.label = 2;
                case 2:
                  if (!(_local_1 < 3)) return [3, 10];
                  _input_.label = 3;
                case 3:
                  _input_.trys.push([3, 5,, 6]);
                  return [4, _m_(_local_5, _local_8, _local_7)];
                case 4:
                  if (_v_(_local_10 = _input_.sent())) return [2, (_local_10.ok = !0, _local_0(), _local_10)];
                  _local_9 = _local_10;
                  return [3, 6];
                case 5:
                  _local_11 = _input_.sent();
                  _local_9 = _input_65._(_local_11, Error) ? _local_11 : Error(String(_local_11));
                  return [3, 6];
                case 6:
                  if (!(1 === _local_6 && _local_1 < 2)) return [3, 8];
                  return [4, _local_59(.5)];
                case 7:
                  _input_.sent();
                  _input_.label = 8;
                case 8:
                  _input_.label = 9;
                case 9:
                  _local_1++;
                  return [3, 2];
                case 10:
                  if (_local_0(), _value_(_input_2, _local_7, _local_9), _local_12 = 2 !== _local_6) return [3, 12];
                  return [4, _y_()];
                case 11:
                  _local_12 = !_input_.sent();
                  _input_.label = 12;
                case 12:
                  if (_local_12) throw 3 === _local_6 && _local_62("网络请求失败,请稍后!"), _input_65._(_local_9, Error) ? _local_9 : Error(_local_9.statusText || "网络请求失败");
                  _input_.label = 13;
                case 13:
                  return [3, 1];
                case 14:
                  return [2];
              }
            });
          })).apply(this, arguments);
        }
        _local_58._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/layer-manager.ts
window.__heyiheRuntimeModules.registerModule018 = function (System, _input_63, _input_64, _input_65) {
  "use strict";

  System.register("chunks:///_virtual/layer-manager.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./mini-layer.ts", "./base-layer.ts", "./events.ts", "./resources.ts", "./typed-event.ts", "./platform.ts", "./common.ts", "./toast.ts", "./user-data.ts"], function (_input_62) {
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
    var _local_80;
    var _local_81;
    var _local_82;
    var _local_83;
    var _local_84;
    return {
      setters: [function (_input_61) {
        _local_62 = _input_61.applyDecoratedDescriptor;
        _local_63 = _input_61.inheritsLoose;
        _local_64 = _input_61.initializerDefineProperty;
        _local_65 = _input_61.assertThisInitialized;
        _local_66 = _input_61.createClass;
        _local_67 = _input_61.asyncToGenerator;
      }, function (_input_60) {
        _local_68 = _input_60.cclegacy;
        _local_69 = _input_60._decorator;
        _local_70 = _input_60.Node;
        _local_71 = _input_60.director;
        _local_72 = _input_60.Component;
        _local_73 = _input_60.instantiate;
        _local_74 = _input_60.Widget;
      }, function (_input_59) {
        _local_75 = _input_59.default;
      }, function (_input_58) {
        _local_76 = _input_58.default;
      }, function (_input_57) {
        _local_77 = _input_57.BEFORE_NODE_REMOVE;
      }, function (_input_56) {
        _local_78 = _input_56.res;
      }, function (_input_55) {
        _local_79 = _input_55.TypedEvent;
      }, function (_input_54) {
        _local_80 = _input_54.platform;
      }, function (_input_53) {
        _local_81 = _input_53.disableAllTouch;
        _local_82 = _input_53.sleep;
      }, function (_input_52) {
        _local_83 = _input_52.showToast;
      }, function (_input_51) {
        _local_84 = _input_51.userData;
      }],
      execute: function () {
        _local_68._RF.push({}, "ae60bXn4L9NfYIrClk0m+W4", "layer-manager", void 0);
        var _local_52;
        var _local_53;
        var _local_54;
        var _local_55;
        var _local_56;
        var _local_57 = _local_69.ccclass;
        var _local_58 = _local_69.property;
        var _local_59 = _local_69.menu;
        var _local_60 = _local_69.disallowMultiple;
        var _local_61 = (_input_62("LayerManager", (_local_52 = _local_59("manager/layer-manager"), _local_53 = _local_58(_local_70), _local_57(_local_54 = _local_52(_local_54 = _local_60((_local_56 = _local_62((_local_55 = function (_input_50) {
          function _getCurrentLayerImplementation_() {
            var _local_43 = this.currentLayer;
            if (null == _local_43 || !_local_43.isValid || !_local_43.activeInHierarchy || _local_43.parent !== this[_input_65("0x4")]) return null;
            var _local_44 = _local_43.getComponent(_local_76);
            return null != _local_44 && _local_44.isValid && _local_44.enabledInHierarchy ? _local_44 : null;
          }
          function _releaseLayerResourcesImplementation_(_input_49) {
            this.releaseLayerPrefab(_input_49);
            this.releaseLayerExtraPrefabs(_input_49);
          }
          function _releaseLayerExtraPrefabsImplementation_(_input_48) {
            var _local_42 = this.layerExtraPrefabs.get(_input_48);
            if (_local_42) {
              this.layerExtraPrefabs.delete(_input_48);
              _local_42.forEach(function (_input_47) {
                return null == _input_47 ? void 0 : _input_47.decRef(!0);
              });
            }
          }
          function _releaseLayerPrefabImplementation_(_input_46) {
            var _local_41 = this.layerPrefabs.get(_input_46);
            if (_local_41) {
              this.layerPrefabs.delete(_input_46);
              if (!(null == _local_41)) {
                _local_41.decRef(!0);
              }
            }
          }
          function _hideLoadingImplementation_() {
            _local_81(!1);
            this.unschedule(this.showLoading);
            _local_80.hideLoading();
          }
          function _showLoadingImplementation_() {
            _local_80.showLoading("界面资源加载中");
          }
          function _reportOpenErrorImplementation_(_input_44, _input_45) {
            var _local_40 = _input_64._(_input_45, Error) ? _input_45.message : String(_input_45);
            _local_80.trackEvent("error", {
              type: "loadLayerPrefab",
              url: _input_44,
              message: _local_40
            });
            console.error("failed to open layer", _input_44, _input_45);
          }
          function _onLoadImplementation_() {
            this.layers = [];
          }
          function _t_() {
            for (var _local_36, _local_37 = arguments.length, _local_38 = Array(_local_37), _local_39 = 0; _local_39 < _local_37; _local_39++) _local_38[_local_39] = arguments[_local_39];
            _local_36 = _input_50.call.apply(_input_50, [this].concat(_local_38)) || this;
            _local_64(_local_36, "container", _local_56, _local_65(_local_36));
            _local_36.currentLayer = null;
            _local_36.layers = void 0;
            _local_36.isLoading = !1;
            _local_36.loadFailCount = 0;
            _local_36.layerPrefabs = new Map();
            _local_36.layerExtraPrefabs = new Map();
            return _local_36;
          }
          _local_63(_t_, _input_50);
          var _local_45;
          var _local_46;
          var _local_47;
          var _local_48;
          var _local_49;
          var _local_50;
          var _local_51 = _t_.prototype;
          _local_51.onLoad = _onLoadImplementation_;
          _local_51.openPrefab = (_local_45 = _local_67(function (_input_39, _input_40, _input_41, _input_42, _input_43) {
            var _local_27;
            var _local_28;
            var _local_29;
            var _local_30;
            var _local_31;
            var _local_32;
            var _local_33;
            var _local_34;
            var _local_35;
            return _input_63._(this, function (_input_38) {
              switch (_input_38.label) {
                case 0:
                  if (_local_27 = this, void 0 === _input_42 && (_input_42 = !1), _local_28 = _input_42 ? _local_75 : _local_76, !_input_39.isValid) return [2, (console.warn("invalid prefab", _input_39.nativeUrl), !1)];
                  if (this.layers.length >= 2) return [2, (console.warn("too many layers"), !1)];
                  if (!(_local_30 = (_local_29 = _local_73(_input_39)).getComponent(_local_28))) return [2, (console.warn("failed to load component of prefab", _input_39.nativeUrl), _local_29.destroy(), !1)];
                  this.layerPrefabs.set(_local_29, _input_39);
                  if (null != _input_43 && _input_43.length) {
                    this.layerExtraPrefabs.set(_local_29, _input_43);
                  }
                  _local_29.once(_local_70.EventType.NODE_DESTROYED, function () {
                    return _local_27.releaseLayerResources(_local_29);
                  });
                  _input_41();
                  _local_31 = this.currentLayer;
                  _input_38.label = 1;
                case 1:
                  _input_38.trys.push([1, 4,, 5]);
                  _local_30.init(_input_40);
                  if (!(_local_32 = _local_29.getComponent(_local_74))) {
                    _local_32 = _local_29.addComponent(_local_74);
                  }
                  _local_32.isAlignHorizontalCenter = _local_32.isAlignVerticalCenter = !1;
                  _local_32.isAlignRight = _local_32.isAlignLeft = _local_32.isAlignTop = _local_32.isAlignBottom = !0;
                  _local_32.left = _local_32.right = _local_32.top = _local_32.bottom = 0;
                  _local_29.setParent(this.container);
                  _local_33 = this.container.children.length;
                  _local_29.setSiblingIndex(_local_33);
                  _local_29.active = !0;
                  this.currentLayer = _local_29;
                  this.layers.push(_local_29);
                  _local_29.once(_local_77, function (_input_37) {
                    _local_27.releaseLayerResources(_input_37);
                    var _local_22 = _local_27.layers;
                    var _local_23 = _local_22.findIndex(function (_input_36) {
                      return _input_36 == _input_37;
                    });
                    if (-1 != _local_23) {
                      _local_22.splice(_local_23, 1);
                      var _local_24 = _local_22.length;
                      if (0 != _local_24) {
                        var _local_25 = _local_22[_local_24 - 1];
                        var _local_26 = _local_25.getComponent(_local_28);
                        if (!_local_25.active) {
                          _local_25.active = !0;
                          _local_26.show();
                        }
                        _local_61.emit({
                          comp: _local_26
                        });
                        _local_27.currentLayer = _local_25;
                      } else _local_61.emit({
                        comp: null
                      });
                    }
                  });
                  _local_30.show();
                  return [4, _local_30.playShowAnim()];
                case 2:
                  _input_38.sent();
                  return [4, this.destroyPreviousLayer(_local_30)];
                case 3:
                  return [2, (_input_38.sent() || _local_61.emit({
                    comp: _local_30
                  }), !0)];
                case 4:
                  throw _local_34 = _input_38.sent(), -1 !== (_local_35 = this.layers.indexOf(_local_29)) && this.layers.splice(_local_35, 1), this.currentLayer === _local_29 && (this.currentLayer = _local_31), this.releaseLayerResources(_local_29), _local_29.isValid && _local_29.destroy(), _local_34;
                case 5:
                  return [2];
              }
            });
          }), function (_input_31, _input_32, _input_33, _input_34, _input_35) {
            return _local_45.apply(this, arguments);
          });
          _local_51.open = (_local_46 = _local_67(function (_input_28, _input_29, _input_30) {
            var _local_15;
            var _local_16;
            var _local_17;
            var _local_18;
            var _local_19;
            var _local_20;
            var _local_21;
            return _input_63._(this, function (_input_27) {
              switch (_input_27.label) {
                case 0:
                  if (this.isLoading) return [2, !1];
                  this.isLoading = !0;
                  _input_27.label = 1;
                case 1:
                  _input_27.trys.push([1,, 11, 12]);
                  _local_15 = (null == _input_30 ? void 0 : _input_30.timeOut) || 15;
                  _local_16 = null == _input_30 ? void 0 : _input_30.bundle;
                  _local_17 = null == _input_30 ? void 0 : _input_30.mustOpen;
                  _local_18 = null == _input_30 ? void 0 : _input_30.prefabs;
                  _local_19 = 0;
                  _input_27.label = 2;
                case 2:
                  _input_27.trys.push([2, 4,, 7]);
                  return [4, this.tryOpenLayer(_input_28, _input_29, _local_15, _local_16, _local_18)];
                case 3:
                  if ((_local_20 = _input_27.sent()) || !_local_17) return [2, _local_20];
                  return [3, 7];
                case 4:
                  if (_local_21 = _input_27.sent(), this.reportOpenError(_input_28, _local_21), _local_17) return [3, 6];
                  return [4, this.showNormalLoadFailure()];
                case 5:
                  return [2, (_input_27.sent(), !1)];
                case 6:
                  return [3, 7];
                case 7:
                  _local_19++;
                  return [4, _local_78.handleRequiredLoadFailure(_local_19, "加载界面资源失败")];
                case 8:
                  if (!_input_27.sent()) return [2, !1];
                  _input_27.label = 9;
                case 9:
                  return [3, 2];
                case 10:
                  return [3, 12];
                case 11:
                  this.isLoading = !1;
                  return [7];
                case 12:
                  return [2];
              }
            });
          }), function (_input_24, _input_25, _input_26) {
            return _local_46.apply(this, arguments);
          });
          _local_51.tryOpenLayer = (_local_47 = _local_67(function (_input_19, _input_20, _input_21, _input_22, _input_23) {
            var _local_9;
            var _local_0;
            var _local_1;
            var _local_10;
            var _local_11;
            var _local_12;
            var _local_13;
            var _local_14;
            return _input_63._(this, function (_input_18) {
              switch (_input_18.label) {
                case 0:
                  _local_9 = null;
                  _local_0 = [];
                  _local_1 = !1;
                  _local_10 = !1;
                  _local_11 = !1;
                  _local_13 = (_local_12 = _input_20).lvlPrefabs;
                  _input_18.label = 1;
                case 1:
                  _input_18.trys.push([1,, 6, 7]);
                  _local_81(!0);
                  this.scheduleOnce(this.showLoading, 1);
                  return [4, _local_78.loadPrefab(_input_19, _input_22, _input_21)];
                case 2:
                  if (!(_local_9 = _input_18.sent()) || !_local_9.isValid) throw Error("Invalid layer prefab: " + _input_19);
                  if (_local_9.addRef(), _local_1 = !0, !(null != _input_23 && _input_23.length)) return [3, 4];
                  return [4, this.loadExtraPrefabs(_input_23, null, _input_21)];
                case 3:
                  (_local_0 = _input_18.sent()).forEach(function (_input_17) {
                    return _input_17.addRef();
                  });
                  _local_10 = !0;
                  _local_12.lvlPrefabs = _local_0;
                  _input_18.label = 4;
                case 4:
                  return [4, this.openPrefab(_local_9, _input_20, function () {
                    _local_1 = !1;
                    _local_10 = !1;
                  }, !1, _local_0)];
                case 5:
                  return [2, _input_18.sent() ? (_local_11 = !0, this.loadFailCount = 0, !0) : (_local_83("创建界面失败,请稍后重试"), _local_80.trackEvent("error", {
                    type: "openLayerPrefab",
                    url: _input_19,
                    message: "打开界面失败"
                  }), !1)];
                case 6:
                  this.hideLoading();
                  if (!_local_11 && null != _input_23 && _input_23.length) {
                    _local_12.lvlPrefabs = _local_13;
                  }
                  if (_local_1) {
                    if (!(null == (_local_14 = _local_9))) {
                      _local_14.decRef(!0);
                    }
                  }
                  if (_local_10) {
                    _local_0.forEach(function (_input_16) {
                      return null == _input_16 ? void 0 : _input_16.decRef(!0);
                    });
                  }
                  return [7];
                case 7:
                  return [2];
              }
            });
          }), function (_input_11, _input_12, _input_13, _input_14, _input_15) {
            return _local_47.apply(this, arguments);
          });
          _local_51.loadExtraPrefabs = (_local_48 = _local_67(function (_input_0, _input_1, _input_10) {
            var _local_6;
            var _local_7;
            var _local_8;
            return _input_63._(this, function (_input_9) {
              switch (_input_9.label) {
                case 0:
                  return [4, Promise.all(_input_0.map(function (_input_8) {
                    return _local_78.loadPrefab(_input_8, _input_1, _input_10);
                  }))];
                case 1:
                  _local_6 = _input_9.sent();
                  _local_7 = 0;
                  _input_9.label = 2;
                case 2:
                  if (!(_local_7 < _local_6.length)) return [3, 4];
                  if (!(_local_8 = _local_6[_local_7]) || !_local_8.isValid) throw Error("Invalid extra prefab: " + _input_0[_local_7]);
                  _input_9.label = 3;
                case 3:
                  _local_7++;
                  return [3, 2];
                case 4:
                  return [2, _local_6];
              }
            });
          }), function (_input_5, _input_6, _input_7) {
            return _local_48.apply(this, arguments);
          });
          _local_51.reportOpenError = _reportOpenErrorImplementation_;
          _local_51.showNormalLoadFailure = (_local_49 = _local_67(function () {
            return _input_63._(this, function (_input_4) {
              switch (_input_4.label) {
                case 0:
                  this.loadFailCount++;
                  _input_4.label = 1;
                case 1:
                  if (_input_4.trys.push([1, 6,, 7]), 1 === this.loadFailCount) return [2, void _local_83("加载界面失败,请稍后重试")];
                  return [4, _local_80.showModal({
                    title: "提示",
                    content: "加载界面资源失败",
                    confirmText: "重启修复",
                    cancelText: "重试"
                  })];
                case 2:
                  if (!_input_4.sent()) return [3, 4];
                  _local_80.setStorage(_local_84.clearCacheKey, !0);
                  return [4, _local_82(.6)];
                case 3:
                  _input_4.sent();
                  _local_80.refreshGame();
                  return [3, 5];
                case 4:
                  this.loadFailCount = 1;
                  _input_4.label = 5;
                case 5:
                  return [3, 7];
                case 6:
                  console.error("failed to show load error feedback", _input_4.sent());
                  return [3, 7];
                case 7:
                  return [2];
              }
            });
          }), _local_49);
          _local_51.showLoading = _showLoadingImplementation_;
          _local_51.hideLoading = _hideLoadingImplementation_;
          _local_51.releaseLayerPrefab = _releaseLayerPrefabImplementation_;
          _local_51.releaseLayerExtraPrefabs = _releaseLayerExtraPrefabsImplementation_;
          _local_51.releaseLayerResources = _releaseLayerResourcesImplementation_;
          _local_51.destroyPreviousLayer = (_local_50 = _local_67(function (_input_3) {
            var _local_2;
            var _local_3;
            var _local_4;
            var _local_5;
            return _input_63._(this, function (_input_2) {
              switch (_input_2.label) {
                case 0:
                  if (!(_local_2 = _input_3 || (this.currentLayer ? this.currentLayer.getComponent(_local_76) : null)) || !_local_2.node.isValid || (_local_3 = this.layers.indexOf(_local_2.node)) <= 0) return [2, !1];
                  if (!(_local_4 = this.layers[_local_3 - 1]).isValid) return [2, (this.releaseLayerResources(_local_4), this.layers.splice(_local_3 - 1, 1), _local_61.emit({
                    comp: _local_2
                  }), !0)];
                  if (!(_local_5 = _local_4.getComponent(_local_76))) return [3, 2];
                  _local_5.hide();
                  return [4, _local_5.playHideAnim()];
                case 1:
                  _input_2.sent();
                  _local_5.close();
                  return [3, 3];
                case 2:
                  this.releaseLayerResources(_local_4);
                  _local_4.removeFromParent();
                  this.layers.splice(_local_3 - 1, 1);
                  _local_61.emit({
                    comp: _local_2
                  });
                  _input_2.label = 3;
                case 3:
                  return [2, (_local_4.isValid && _local_4.destroy(), !0)];
              }
            });
          }), function (_input_) {
            return _local_50.apply(this, arguments);
          });
          _local_51.getCurrentLayer = _getCurrentLayerImplementation_;
          _local_66(_t_, null, [{
            key: "ins",
            get: function () {
              var _local_ = _local_71.getScene().getChildByName("Canvas");
              return _local_.getComponent(_t_) || _local_.getComponentInChildren(_t_);
            }
          }]);
          return _t_;
        }(_local_72)).prototype, "container", [_local_53], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_54 = _local_55)) || _local_54) || _local_54) || _local_54)), _input_62("layerEvent", new _local_79()));
        _local_68._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/panel-manager.ts
window.__heyiheRuntimeModules.registerModule032 = function (System, _input_44, _input_45) {
  "use strict";

  System.register("chunks:///_virtual/panel-manager.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./events.ts", "./base-panel.ts", "./resources.ts", "./common.ts", "./platform.ts", "./toast.ts", "./user-data.ts"], function (_input_43) {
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
    var _local_80;
    var _local_81;
    return {
      setters: [function (_input_42) {
        _local_61 = _input_42.applyDecoratedDescriptor;
        _local_62 = _input_42.inheritsLoose;
        _local_63 = _input_42.initializerDefineProperty;
        _local_64 = _input_42.assertThisInitialized;
        _local_65 = _input_42.createClass;
        _local_66 = _input_42.asyncToGenerator;
      }, function (_input_41) {
        _local_67 = _input_41.cclegacy;
        _local_68 = _input_41._decorator;
        _local_69 = _input_41.Node;
        _local_70 = _input_41.Widget;
        _local_71 = _input_41.director;
        _local_72 = _input_41.Component;
        _local_73 = _input_41.instantiate;
      }, function (_input_40) {
        _local_74 = _input_40.panelEvent;
      }, function (_input_39) {
        _local_75 = _input_39.default;
      }, function (_input_38) {
        _local_76 = _input_38.res;
      }, function (_input_37) {
        _local_77 = _input_37.disableAllTouch;
        _local_78 = _input_37.sleep;
      }, function (_input_36) {
        _local_79 = _input_36.platform;
      }, function (_input_35) {
        _local_80 = _input_35.showToast;
      }, function (_input_34) {
        _local_81 = _input_34.userData;
      }],
      execute: function () {
        _local_67._RF.push({}, "23c5a4++wFHVpiQgf7hNQFg", "panel-manager", void 0);
        var _local_51;
        var _local_52;
        var _local_53;
        var _local_54;
        var _local_55;
        var _local_56;
        var _local_57;
        var _local_58 = _local_68.ccclass;
        var _local_59 = _local_68.property;
        var _local_60 = _input_43("PanelShowResult", ((_local_51 = {})[_local_51.DONE = 0] = "DONE", _local_51[_local_51.FAILED = 1] = "FAILED", _local_51[_local_51.WAITING = 2] = "WAITING", _local_51));
        _input_43("PanelManager", (_local_52 = _local_58("PanelManager"), _local_53 = _local_59(_local_69), _local_54 = _local_59(_local_69), _local_52((_local_56 = _local_61((_local_55 = function (_input_33) {
          function _openOnceImplementation_(_input_29, _input_30, _input_31, _input_32) {
            var _local_41 = this;
            if (!this.isValid || "string" != typeof _input_29 && (null == _input_29 || !_input_29.isValid)) return Promise.resolve({
              panelResult: _local_60.FAILED
            });
            var _local_42 = "string" == typeof _input_29 ? _input_29 : _input_29.uuid;
            if (!_local_42) return Promise.reject(Error("openOnce requires a component or a non-empty source ID"));
            var _local_43 = JSON.stringify([_local_42, _input_30]);
            var _local_44 = this.uniquePanelOpens.get(_local_43);
            if (_local_44) return _local_44;
            if (null != _input_32 && _input_32.inQueue) return Promise.reject(Error("openOnce does not support inQueue"));
            var _local_45 = function () {
              if (_local_41.uniquePanelOpens.get(_local_43) === _local_46) {
                _local_41.uniquePanelOpens.delete(_local_43);
              }
            };
            var _local_46 = Promise.resolve().then(function () {
              return _local_41.open(_input_30, _input_31, _input_32);
            }).then(function (_input_28) {
              _local_45();
              return _input_28;
            }, function (_input_27) {
              throw _local_45(), _input_27;
            });
            this.uniquePanelOpens.set(_local_43, _local_46);
            return _local_46;
          }
          function _getPanelListLengthImplementation_() {
            return this.panelList ? this.panelList.length : 0;
          }
          function _hideMaskImplementation_() {
            this.mask.active = !1;
          }
          function _onMaskClickImplementation_() {
            var _local_36 = this.panelList;
            var _local_37 = _local_36.length;
            if (!(_local_37 <= 0)) {
              var _local_38 = _local_36[_local_37 - 1];
              var _local_39 = _local_38.opt;
              var _local_40 = _local_38.node;
              if (_local_39.clickMaskToClose) {
                _local_40.getComponent(_local_75).hide();
              }
            }
          }
          function _ensureMaskImplementation_() {
            var _local_29 = this.panelList;
            var _local_30 = _local_29.length;
            var _local_31 = this.container.children.length;
            var _local_32 = this.mask;
            if (_local_30 <= 0) _local_32.active = !1;else {
              var _local_33 = _local_29[_local_30 - 1];
              var _local_34 = _local_33.node;
              var _local_35 = _local_33.opt;
              _local_32.active = !0;
              if (_local_35.hideMask) {
                _local_32.active = !1;
              }
              _local_34.active = !0;
              _local_32.setSiblingIndex(_local_31);
              _local_34.setSiblingIndex(_local_31);
            }
          }
          function _onNextImplementation_() {
            if (!(this.panelList.length > 0) && null == this.currentPanel && 0 != this.panelQueue.length) {
              var _local_28 = this.panelQueue.shift();
              this.open(_local_28.prefab, _local_28.data, _local_28.opt);
            }
          }
          function _closeAllPanelImplementation_() {
            this.panelQueue = [];
            for (var _local_26 = this.panelList.length - 1; _local_26 >= 0; --_local_26) if (null != this.panelList[_local_26].node) {
              var _local_27 = this.panelList[_local_26].node.getComponent(_local_75);
              if (null != _local_27) {
                _local_27.hide();
              }
            }
          }
          function _closeImplementation_(_input_26) {
            for (var _local_24 = this.panelList.length - 1; _local_24 >= 0; --_local_24) if (this.panelList[_local_24].prefab === _input_26) {
              if (null != this.panelList[_local_24].node) {
                var _local_25 = this.panelList[_local_24].node.getComponent(_local_75);
                if (null != _local_25) {
                  _local_25.hide();
                }
              }
              break;
            }
          }
          function _getPanelByPathImplementation_(_input_25) {
            for (var _local_22 = this.panelList.length - 1; _local_22 >= 0; --_local_22) if (this.panelList[_local_22].prefab === _input_25 && null != this.panelList[_local_22].node) {
              var _local_23 = this.panelList[_local_22].node.getComponent(_local_75);
              if (null != _local_23) return _local_23;
            }
            return null;
          }
          function _removeFailedPanelImplementation_(_input_24) {
            var _local_19;
            var _local_20;
            var _local_21 = this.panelList.findIndex(function (_input_23) {
              return _input_23.node === _input_24;
            });
            if (-1 !== _local_21) {
              this.panelList.splice(_local_21, 1);
              if (this.currentPanel === _input_24) {
                this.currentPanel = null != (_local_19 = null == (_local_20 = this.panelList[this.panelList.length - 1]) ? void 0 : _local_20.node) ? _local_19 : null;
              }
              _input_24.removeFromParent();
              if (this.isValid) {
                this.ensureMask();
              }
            }
          }
          function _waitForPanelCloseImplementation_(_input_21, _input_22) {
            var _local_18 = this;
            return new Promise(function (_input_20) {
              _input_21.setFinishCallback(function (_input_18, _input_19) {
                _local_18.currentPanel = null;
                _input_18.parent = null;
                var _local_17 = _local_18.panelList.findIndex(function (_input_17) {
                  return _input_17.node === _input_18;
                });
                if (-1 !== _local_17) {
                  _local_18.panelList.splice(_local_17, 1);
                }
                _input_20({
                  panelResult: _local_60.DONE,
                  values: _input_19
                });
                _local_18.onNext();
                _local_18.scheduleOnce(function () {
                  _input_22.decRef(!0);
                  _local_18.ensureMask();
                  _local_74.emit({
                    comp: null
                  });
                  if (_input_18.isValid) {
                    _input_18.destroy();
                  }
                }, 0);
              });
            });
          }
          function _ensurePanelWidgetImplementation_(_input_16) {
            if (!_input_16.getComponent(_local_70)) {
              var _local_16 = _input_16.addComponent(_local_70);
              _local_16.verticalCenter = 0;
              _local_16.horizontalCenter = 0;
              _local_16.isAlignVerticalCenter = !0;
              _local_16.isAlignHorizontalCenter = !0;
            }
          }
          function _hideLoadingImplementation_() {
            _local_77(!1);
            this.unschedule(this.showLoading);
            _local_79.hideLoading();
          }
          function _showLoadingImplementation_() {
            _local_79.showLoading("弹窗资源加载中");
          }
          function _reportOpenErrorImplementation_(_input_14, _input_15) {
            var _local_15 = _input_45._(_input_15, Error) ? _input_15.message : String(_input_15);
            _local_79.trackEvent("error", {
              type: "loadPanelPrefab",
              url: _input_14,
              message: _local_15
            });
            console.error("failed to open layer", _input_14, _input_15);
          }
          function _onLoadImplementation_() {
            this.panelQueue = [];
            this.panelList = [];
            this.mask.active = !1;
          }
          function _t_() {
            for (var _local_11, _local_12 = arguments.length, _local_13 = Array(_local_12), _local_14 = 0; _local_14 < _local_12; _local_14++) _local_13[_local_14] = arguments[_local_14];
            _local_11 = _input_33.call.apply(_input_33, [this].concat(_local_13)) || this;
            _local_63(_local_11, "container", _local_56, _local_64(_local_11));
            _local_63(_local_11, "mask", _local_57, _local_64(_local_11));
            _local_11.panelQueue = void 0;
            _local_11.panelList = void 0;
            _local_11.currentPanel = void 0;
            _local_11.loadFailCount = 0;
            _local_11.uniquePanelOpens = new Map();
            return _local_11;
          }
          _local_62(_t_, _input_33);
          var _local_47;
          var _local_48;
          var _local_49;
          var _local_50 = _t_.prototype;
          _local_50.onLoad = _onLoadImplementation_;
          _local_50.open = (_local_47 = _local_66(function (_input_11, _input_12, _input_13) {
            var _local_9;
            var _local_0;
            var _local_1;
            var _local_10;
            return _input_44._(this, function (_input_10) {
              switch (_input_10.label) {
                case 0:
                  _input_13 = null != (_local_9 = _input_13) ? _local_9 : {};
                  _local_0 = 0;
                  _input_10.label = 1;
                case 1:
                  _input_10.trys.push([1, 3,, 6]);
                  return [4, this.tryOpenPanel(_input_11, _input_12, _input_13)];
                case 2:
                  if ((_local_1 = _input_10.sent()).panelResult !== _local_60.FAILED || !this.isValid || (_local_80("打开失败,请稍后重试"), _local_79.trackEvent("error", {
                    type: "openPanelPrefab",
                    url: _input_11,
                    message: "打开失败"
                  }), !_input_13.mustOpen)) return [2, _local_1];
                  return [3, 6];
                case 3:
                  if (console.error("failed to open panel", _input_11, _local_10 = _input_10.sent()), this.reportOpenError(_input_11, _local_10), _input_13.mustOpen) return [3, 5];
                  return [4, this.showNormalLoadFailure()];
                case 4:
                  return [2, (_input_10.sent(), {
                    panelResult: _local_60.FAILED
                  })];
                case 5:
                  return [3, 6];
                case 6:
                  if (!this.isValid) return [2, {
                    panelResult: _local_60.FAILED
                  }];
                  _local_0++;
                  return [4, _local_76.handleRequiredLoadFailure(_local_0, "加载资源失败")];
                case 7:
                  if (!_input_10.sent() || !this.isValid) return [2, {
                    panelResult: _local_60.FAILED
                  }];
                  _input_10.label = 8;
                case 8:
                  return [3, 1];
                case 9:
                  return [2];
              }
            });
          }), function (_input_9, _input_0, _input_1) {
            return _local_47.apply(this, arguments);
          });
          _local_50.reportOpenError = _reportOpenErrorImplementation_;
          _local_50.tryOpenPanel = (_local_48 = _local_66(function (_input_6, _input_7, _input_8) {
            var _local_2;
            var _local_3;
            var _local_4;
            var _local_5;
            var _local_6;
            var _local_7;
            var _local_8;
            return _input_44._(this, function (_input_5) {
              switch (_input_5.label) {
                case 0:
                  _local_77(!0);
                  _local_2 = null;
                  _local_3 = null;
                  _local_4 = !1;
                  _input_5.label = 1;
                case 1:
                  if (_input_5.trys.push([1, 3, 4, 5]), _input_8.inQueue && this.panelList.length > 0) return [2, (this.panelQueue.push({
                    prefab: _input_6,
                    data: _input_7,
                    opt: _input_8
                  }), {
                    panelResult: _local_60.WAITING
                  })];
                  this.scheduleOnce(this.showLoading, 1);
                  return [4, _local_76.loadPrefab(_input_6, _input_8.bundle, null != (_local_5 = _input_8.timeOut) ? _local_5 : 15)];
                case 2:
                  if (!(_local_2 = _input_5.sent()) || !_local_2.isValid) return [2, (console.warn("invalid prefab", _input_6), {
                    panelResult: _local_60.FAILED
                  })];
                  if (_local_2.addRef(), _local_4 = !0, !this.isValid) return [2, {
                    panelResult: _local_60.FAILED
                  }];
                  if (!(_local_6 = (_local_3 = _local_73(_local_2)).getComponent(_local_75))) return [2, (console.warn("failed to load component of prefab", _input_6), {
                    panelResult: _local_60.FAILED
                  })];
                  this.ensurePanelWidget(_local_3);
                  this.currentPanel = _local_3;
                  this.panelList.push({
                    prefab: _input_6,
                    data: _input_7,
                    opt: _input_8,
                    node: _local_3
                  });
                  _local_3.setParent(this.container);
                  _local_6.show(_input_7);
                  this.ensureMask();
                  if (_input_8.hideMask) {
                    this.mask.active = !1;
                  }
                  _local_74.emit({
                    comp: _local_6
                  });
                  _local_7 = this.waitForPanelClose(_local_6, _local_2);
                  return [2, (_local_4 = !1, this.loadFailCount = 0, _local_7)];
                case 3:
                  throw _local_8 = _input_5.sent(), _local_3 && _local_4 && this.removeFailedPanel(_local_3), _local_8;
                case 4:
                  if (_local_4) {
                    if (_local_3 && _local_3.isValid) {
                      _local_3.destroy();
                    }
                    _local_2.decRef(!0);
                  }
                  this.hideLoading();
                  return [7];
                case 5:
                  return [2];
              }
            });
          }), function (_input_2, _input_3, _input_4) {
            return _local_48.apply(this, arguments);
          });
          _local_50.showLoading = _showLoadingImplementation_;
          _local_50.hideLoading = _hideLoadingImplementation_;
          _local_50.ensurePanelWidget = _ensurePanelWidgetImplementation_;
          _local_50.waitForPanelClose = _waitForPanelCloseImplementation_;
          _local_50.removeFailedPanel = _removeFailedPanelImplementation_;
          _local_50.showNormalLoadFailure = (_local_49 = _local_66(function () {
            return _input_44._(this, function (_input_) {
              switch (_input_.label) {
                case 0:
                  this.loadFailCount++;
                  _input_.label = 1;
                case 1:
                  if (_input_.trys.push([1, 6,, 7]), 1 === this.loadFailCount) return [2, void _local_80("加载资源失败,请稍后重试")];
                  return [4, _local_79.showModal({
                    title: "提示",
                    content: "加载资源失败",
                    confirmText: "重启修复",
                    cancelText: "取消"
                  })];
                case 2:
                  if (!_input_.sent()) return [3, 4];
                  _local_79.setStorage(_local_81.clearCacheKey, !0);
                  return [4, _local_78(.6)];
                case 3:
                  _input_.sent();
                  _local_79.refreshGame();
                  return [3, 5];
                case 4:
                  this.loadFailCount = 1;
                  _input_.label = 5;
                case 5:
                  return [3, 7];
                case 6:
                  console.error("failed to show panel load error feedback", _input_.sent());
                  return [3, 7];
                case 7:
                  return [2];
              }
            });
          }), _local_49);
          _local_50.getPanelByPath = _getPanelByPathImplementation_;
          _local_50.close = _closeImplementation_;
          _local_50.closeAllPanel = _closeAllPanelImplementation_;
          _local_50.onNext = _onNextImplementation_;
          _local_50.ensureMask = _ensureMaskImplementation_;
          _local_50.onMaskClick = _onMaskClickImplementation_;
          _local_50.hideMask = _hideMaskImplementation_;
          _local_50.getPanelListLength = _getPanelListLengthImplementation_;
          _local_50.openOnce = _openOnceImplementation_;
          _local_65(_t_, null, [{
            key: "ins",
            get: function () {
              var _local_ = _local_71.getScene().getChildByName("Canvas");
              return _local_.getComponent(_t_) || _local_.getComponentInChildren(_t_);
            }
          }]);
          return _t_;
        }(_local_72)).prototype, "container", [_local_53], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_57 = _local_61(_local_55.prototype, "mask", [_local_54], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_55)) || _local_55));
        _local_67._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/platform-const.ts
window.__heyiheRuntimeModules.registerModule033 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/platform-const.ts", ["cc", "./env.ts"], function (_input_3) {
    var _local_6;
    var _local_7;
    return {
      setters: [function (_input_2) {
        _local_6 = _input_2.cclegacy;
      }, function (_input_) {
        _local_7 = _input_.env;
      }],
      execute: function () {
        var _local_;
        var _local_2;
        var _local_3;
        var _local_4;
        var _local_5;
        _local_6._RF.push({}, "102bfHsrg9CqobW7Jt+uH7I", "platform-const", void 0);
        _input_3("PlatformCode", {
          QQ: "qq",
          Wechat: "wechat",
          Bytedance: "DY",
          Web: "H5",
          Vivo: "vivo"
        });
        _input_3("STDSeqType", ((_local_ = {})[_local_.VIDEO = 0] = "VIDEO", _local_[_local_.SHARE = 1] = "SHARE", _local_));
        _input_3("VideoFailCode", ((_local_2 = {})[_local_2.NO_AD = 0] = "NO_AD", _local_2[_local_2.IS_AUDIT = 1] = "IS_AUDIT", _local_2[_local_2.LOW_SDK_VERSION = 2] = "LOW_SDK_VERSION", _local_2[_local_2.CANCELED = 3] = "CANCELED", _local_2));
        _input_3("SDKConfig", {
          env: "Prod",
          gameId: "hQuiz",
          gameVersion: _local_7.version,
          useApm: !1,
          useWall: !0,
          key: "aVXInz98OiXvsfRd",
          useCross: !1,
          getUserInfoBtn: {
            type: "image",
            image: "http://wxmini-resource.hortorgames.com/background-image/btn_enter.png",
            style: {
              width: 200,
              height: 70,
              top: 200,
              left: 80
            }
          },
          shareData: {
            title: "天青色等烟雨，我在拼图里等你！",
            query: "type=default",
            imageUrl: "https://ares.kampfiregames.cn/jigsaw/share/hyh_share.png"
          },
          shareSuccessDiff: 2e3,
          exitOnAppProfileClick: !1,
          reportSubscribeMessage: !0,
          stdAutoUpload: !0,
          tgaAutoUpload: !1,
          videoCoolTime: 6e4
        });
        _input_3("DefaultSystemInfo", {
          SDKVersion: "1.0.0",
          benchmarkLevel: 1,
          brand: "devtools",
          pixelRatio: 2,
          fontSizeSetting: 16,
          language: "zh_CN",
          model: "iPhone",
          platform: "devtools",
          screenHeight: 568,
          screenWidth: 325,
          statusBarHeight: 20,
          system: "iOS 10.0.1",
          version: "6.6.3",
          windowHeight: 667,
          windowWidth: 375
        });
        _input_3("DefaultSDKSwitch", {
          isAudit: !0,
          closeAD: !1
        });
        _input_3("LogTag", "[Platform]");
        _input_3("SHARE_FAIL_MAX_CNT", 3);
        _input_3("VIDEO_RECORD_LIMIT", 28e4);
        _input_3("VibrateType", ((_local_3 = {})[_local_3.SHORT = 0] = "SHORT", _local_3[_local_3.LONG = 1] = "LONG", _local_3));
        _input_3("ShareResult", ((_local_4 = {})[_local_4.SUCCESS = 0] = "SUCCESS", _local_4[_local_4.FAILED = 1] = "FAILED", _local_4[_local_4.ERROR = 2] = "ERROR", _local_4));
        _input_3("TgaConfig", {
          appId: "c9f393dc1640451d8e835c695cfb2e85",
          serverUrl: "https://receiver-ta.kampfiregames.cn",
          autoTrack: {
            appShow: !0,
            appHide: !0
          }
        });
        _input_3("GameAddictType", ((_local_5 = {}).Start_Lvl = "start_lvl", _local_5.Video_1 = "video_1", _local_5.Video_2 = "video_2", _local_5.Video_3 = "video_3", _local_5));
        _local_6._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/platform.ts
window.__heyiheRuntimeModules.registerModule034 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/platform.ts", ["cc", "./wechat.ts"], function (_input_3) {
    var _local_;
    var _local_2;
    return {
      setters: [function (_input_2) {
        _local_ = _input_2.cclegacy;
      }, function (_input_) {
        _local_2 = _input_.WeChatPlatform;
      }],
      execute: function () {
        _local_._RF.push({}, "fb293zSQIpJbrbOmRVHJNZB", "platform", void 0);
        _input_3("VideoCoolTime", 12e4);
        _input_3("platform", new _local_2());
        _local_._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/resources.ts
window.__heyiheRuntimeModules.registerModule039 = function (System, _input_149, _input_150) {
  "use strict";

  System.register("chunks:///_virtual/resources.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./env.ts", "./platform-const.ts", "./platform.ts", "./common.ts", "./user-data.ts"], function (_input_148) {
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
    var _local_71;
    var _local_72;
    var _local_73;
    var _local_74;
    return {
      setters: [function (_input_147) {
        _local_55 = _input_147.inheritsLoose;
        _local_56 = _input_147.wrapNativeSuper;
        _local_57 = _input_147.asyncToGenerator;
      }, function (_input_146) {
        _local_58 = _input_146.cclegacy;
        _local_59 = _input_146.instantiate;
        _local_60 = _input_146.Node;
        _local_61 = _input_146.resources;
        _local_62 = _input_146.assetManager;
        _local_63 = _input_146.Prefab;
        _local_64 = _input_146.AnimationClip;
        _local_65 = _input_146.SpriteFrame;
        _local_66 = _input_146.dragonBones;
        _local_67 = _input_146.TextAsset;
        _local_68 = _input_146.AudioClip;
        _local_69 = _input_146.JsonAsset;
      }, function (_input_145) {
        _local_70 = _input_145.env;
      }, function (_input_144) {
        _local_71 = _input_144.PlatformCode;
      }, function (_input_143) {
        _local_72 = _input_143.platform;
      }, function (_input_142) {
        _local_73 = _input_142.sleep;
      }, function (_input_141) {
        _local_74 = _input_141.userData;
      }],
      execute: function () {
        _local_58._RF.push({}, "541b9CkdXJLGph2L0dr1j1D", "resources", void 0);
        var _local_54 = _input_148("PrefabLoadError", function (_input_140) {
          function _n_(_input_136, _input_137, _input_138, _input_139) {
            var _local_53;
            (_local_53 = _input_140.call(this, (_input_136 ? "Bundle" : "Prefab") + " 加载 " + _input_138 + " " + (_input_137 ? "超时" : "失败") + ": " + _input_139) || this).isBundle = _input_136;
            _local_53.isTimeOut = _input_137;
            _local_53.target = _input_138;
            _local_53.detail = _input_139;
            return _local_53;
          }
          _local_55(_n_, _input_140);
          return _n_;
        }(_local_56(Error)));
        _input_148("res", new (function () {
          function _pathToUUIDImplementation_(_input_133, _input_134, _input_135) {
            var _local_35 = _local_62.bundles;
            return function _local_33(_input_132) {
              if (!_local_35.has(_input_132)) return null;
              var _local_34 = _local_35.get(_input_132).getInfoWithPath(_input_134, _input_135);
              return _local_34 ? _local_34.redirect ? _local_33(_local_34.redirect) : _local_34.uuid : null;
            }(_input_133);
          }
          function _loadLocalResImplementation_(_input_130, _input_131) {
            return new Promise(function (_input_128, _input_129) {
              _local_61.load(_input_130, _input_131, function (_input_126, _input_127) {
                if (_input_127) {
                  _input_128(_input_127);
                } else {
                  _input_129("Local RES load failed, pls check out path!" + _input_126);
                }
              });
            });
          }
          function _stringifyErrorImplementation_(_input_125) {
            return _input_125 ? ["string" == typeof (null == _input_125 ? void 0 : _input_125.name) ? _input_125.name : "", null == _input_125 ? void 0 : _input_125.message, null == _input_125 ? void 0 : _input_125.stack, null == _input_125 ? void 0 : _input_125.errMsg, null == _input_125 ? void 0 : _input_125.errmsg, null == _input_125 ? void 0 : _input_125.errcode, null == _input_125 ? void 0 : _input_125.errno, null == _input_125 ? void 0 : _input_125.errorCode, "string" == typeof _input_125 ? _input_125 : ""].filter(Boolean).join("\n") : "";
          }
          function _instantiatePrefabImplementation_(_input_123, _input_124) {
            if (void 0 === _input_124) {
              _input_124 = !0;
            }
            if (_input_124) {
              _input_123.addRef();
            }
            var _local_31;
            var _local_32 = null;
            try {
              _local_32 = _local_59(_input_123);
              if (_input_124) {
                _local_32.once(_local_60.EventType.NODE_DESTROYED, function () {
                  _input_123.decRef(!0);
                });
              }
              return _local_32;
            } catch (_local_30) {
              throw null != (_local_31 = _local_32) && _local_31.isValid && _local_32.destroy(), _input_124 && _input_123.decRef(!0), _local_30;
            }
          }
          function _trackNodeLoadFailureImplementation_(_input_121, _input_122) {
            _local_72.trackEvent("error", {
              type: "openNodePrefab",
              url: _input_121,
              message: _input_122
            });
          }
          function _e_() {}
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
          var _local_52 = _e_.prototype;
          _local_52.loadPrefab = (_local_36 = _local_57(function (_input_117, _input_118, _input_119, _input_120) {
            var _local_25;
            var _local_26;
            var _local_27;
            var _local_28;
            var _local_29;
            return _input_149._(this, function (_input_116) {
              switch (_input_116.label) {
                case 0:
                  if (_local_25 = this, void 0 === _input_120 && (_input_120 = 9), _local_27 = !1, _local_28 = _input_117, _local_29 = this.loadRes(_input_117, _local_63, _input_118, function (_input_114, _input_115) {
                    _local_28 = _input_115;
                    _local_27 = _input_114;
                  }, _input_120).catch(function (_input_113) {
                    var _local_24 = _local_25.stringifyError(_input_113);
                    throw new _local_54(_local_27, !1, _local_28, _local_24);
                  }), !(_input_119 > 0)) return [2, _local_29];
                  _input_116.label = 1;
                case 1:
                  _input_116.trys.push([1,, 3, 4]);
                  return [4, Promise.race([_local_29, new Promise(function (_input_111, _input_112) {
                    _local_26 = setTimeout(function () {
                      return _input_112(new _local_54(_local_27, !0, _local_28, _input_117 + " (" + _input_119 + "s)"));
                    }, 1e3 * _input_119);
                  })])];
                case 2:
                  return [2, _input_116.sent()];
                case 3:
                  clearTimeout(_local_26);
                  return [7];
                case 4:
                  return [2];
              }
            });
          }), function (_input_107, _input_108, _input_109, _input_110) {
            return _local_36.apply(this, arguments);
          });
          _local_52.loadNode = (_local_37 = _local_57(function (_input_104, _input_105, _input_106) {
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
            return _input_149._(this, function (_input_103) {
              switch (_input_103.label) {
                case 0:
                  if (_local_14 = (_input_106 = null != (_local_11 = _input_106) ? _local_11 : {}).bundle, _local_15 = null != (_local_12 = _input_106.timeOut) ? _local_12 : 15, _local_16 = null != (_local_13 = _input_106.priority) ? _local_13 : 8, _local_17 = !_input_106.isNoMRef, _local_18 = !0 === _input_106.mustLoad, _local_19 = 0, !_input_105 || !_input_105.isValid) return [2, null];
                  _input_103.label = 1;
                case 1:
                  _local_20 = void 0;
                  _input_103.label = 2;
                case 2:
                  _input_103.trys.push([2, 4,, 6]);
                  return [4, this.loadPrefab(_input_104, _local_14, _local_15, _local_16)];
                case 3:
                  if (!(_local_20 = _input_103.sent()) || !_local_20.isValid) throw Error("Invalid node prefab: " + _input_104);
                  if (!_input_105 || !_input_105.isValid) return [2, null];
                  return [3, 6];
                case 4:
                  if (_local_21 = _input_103.sent(), _local_22 = _input_150._(_local_21, Error) ? _local_21.message : String(_local_21), !_local_18) return [2, (this.trackNodeLoadFailure(_input_104, _local_22), null)];
                  _local_19++;
                  return [4, this.handleRequiredLoadFailure(_local_19, "加载节点资源失败")];
                case 5:
                  if (!_input_103.sent()) return [2, null];
                  return [3, 7];
                case 6:
                  if (!_input_105.isValid) return [2, null];
                  try {
                    return [2, this.instantiatePrefab(_local_20, _local_17)];
                  } catch (_local_10) {
                    _local_23 = _input_150._(_local_10, Error) ? _local_10.message : String(_local_10);
                    return [2, (this.trackNodeLoadFailure(_input_104, _local_23), null)];
                  }
                  _input_103.label = 7;
                case 7:
                  return [3, 1];
                case 8:
                  return [2];
              }
            });
          }), function (_input_100, _input_101, _input_102) {
            return _local_37.apply(this, arguments);
          });
          _local_52.trackNodeLoadFailure = _trackNodeLoadFailureImplementation_;
          _local_52.instantiatePrefab = _instantiatePrefabImplementation_;
          _local_52.handleRequiredLoadFailure = (_local_38 = _local_57(function (_input_98, _input_99) {
            var _local_0;
            var _local_1;
            return _input_149._(this, function (_input_97) {
              switch (_input_97.label) {
                case 0:
                  if (_input_97.trys.push([0, 7,, 8]), 1 !== _input_98) return [3, 2];
                  return [4, _local_72.showModal({
                    title: "提示",
                    content: _input_99 + ",请重试!",
                    confirmText: "重试",
                    showCancel: !1
                  })];
                case 1:
                  _local_0 = _input_97.sent();
                  return [3, 6];
                case 2:
                  return [4, _local_72.showModal({
                    title: "提示",
                    content: _input_99,
                    confirmText: "重启修复",
                    cancelText: "重试"
                  })];
                case 3:
                  if (_local_1 = !_input_97.sent()) return [3, 5];
                  _local_72.setStorage(_local_74.clearCacheKey, !0);
                  return [4, _local_73(.6)];
                case 4:
                  _input_97.sent();
                  _local_72.refreshGame();
                  _local_1 = !1;
                  _input_97.label = 5;
                case 5:
                  _local_0 = _local_1;
                  _input_97.label = 6;
                case 6:
                  return [2, _local_0];
                case 7:
                  return [2, (console.error("failed to show required load error feedback", _input_97.sent()), !1)];
                case 8:
                  return [2];
              }
            });
          }), function (_input_95, _input_96) {
            return _local_38.apply(this, arguments);
          });
          _local_52.stringifyError = _stringifyErrorImplementation_;
          _local_52.loadAnimaClip = (_local_39 = _local_57(function (_input_94) {
            return _input_149._(this, function (_input_93) {
              switch (_input_93.label) {
                case 0:
                  return [4, this.loadRes(_input_94, _local_64)];
                case 1:
                  return [2, _input_93.sent()];
              }
            });
          }), function (_input_92) {
            return _local_39.apply(this, arguments);
          });
          _local_52.loadLocalRes = _loadLocalResImplementation_;
          _local_52.loadSpritFrame = (_local_40 = _local_57(function (_input_91) {
            return _input_149._(this, function (_input_90) {
              switch (_input_90.label) {
                case 0:
                  return [4, this.loadRes(_input_91, _local_65)];
                case 1:
                  return [2, _input_90.sent()];
              }
            });
          }), function (_input_89) {
            return _local_40.apply(this, arguments);
          });
          _local_52.loadRemote = (_local_41 = _local_57(function (_input_87, _input_88) {
            return _input_149._(this, function (_input_86) {
              return _input_87 ? [2, (_local_72.string() !== _local_71.Wechat && /\.(jpg|jpeg|png|gif|webp)(\?.*)?$/i.test(_input_87) || (_input_87 += "?aaa=aa.jpg"), new Promise(function (_input_84, _input_85) {
                _local_62.loadRemote(_local_70.network.resourceURL + _input_87, function (_input_82, _input_83) {
                  _input_84(_input_83);
                  if (_input_82) {
                    _input_85(_input_82);
                  } else {
                    _input_84(_input_83);
                  }
                });
              }))] : [2];
            });
          }), function (_input_80, _input_81) {
            return _local_41.apply(this, arguments);
          });
          _local_52.loadRes = (_local_42 = _local_57(function (_input_75, _input_76, _input_77, _input_78, _input_79) {
            var _local_7;
            var _local_8;
            var _local_9;
            return _input_149._(this, function (_input_74) {
              switch (_input_74.label) {
                case 0:
                  if (void 0 === _input_79 && (_input_79 = 1), !_input_75) return [3, 5];
                  if (_local_7 = _local_61, _local_8 = _input_77 || "resources", !_input_77 && _local_7.getInfoWithPath(_input_75)) return [3, 3];
                  if (_local_8 = _input_77 || "remote", null == _input_78 || _input_78(!0, _local_8), _local_7 = _local_62.getBundle(_local_8)) return [3, 2];
                  return [4, new Promise(function (_input_72, _input_73) {
                    _local_62.loadBundle(_local_8, {
                      priority: _input_79
                    }, function (_input_70, _input_71) {
                      if (_input_70) {
                        _input_73(_input_70);
                      } else {
                        _input_72(_input_71);
                      }
                    });
                  })];
                case 1:
                  _local_7 = _input_74.sent();
                  _input_74.label = 2;
                case 2:
                  _input_74.label = 3;
                case 3:
                  if (!(null == _input_78)) {
                    _input_78(!1, _input_75);
                  }
                  return [4, this.getResFromBundle(_local_8, _input_75, _input_76)];
                case 4:
                  return [2, _input_74.sent() || new Promise(function (_input_68, _input_69) {
                    _local_62.loadAny(_input_75, {
                      __requestType__: "path",
                      type: _input_76,
                      bundle: _local_8,
                      priority: _input_79
                    }, function (_input_66, _input_67) {
                      if (_input_66) {
                        _input_69(_input_66);
                      } else {
                        _input_68(_input_67);
                      }
                    });
                  })];
                case 5:
                  return [2];
              }
            });
          }), function (_input_61, _input_62, _input_63, _input_64, _input_65) {
            return _local_42.apply(this, arguments);
          });
          _local_52.getResFromBundle = (_local_43 = _local_57(function (_input_58, _input_59, _input_60) {
            var _local_6;
            return _input_149._(this, function (_input_57) {
              return _input_59 && (_local_6 = this.pathToUUID(_input_58, _input_59, _input_60)) ? [2, _local_62.assets.get(_local_6) || null] : [2, null];
            });
          }), function (_input_54, _input_55, _input_56) {
            return _local_43.apply(this, arguments);
          });
          _local_52.pathToUUID = _pathToUUIDImplementation_;
          _local_52.loadDragonBoneAtlas = (_local_44 = _local_57(function (_input_53) {
            return _input_149._(this, function (_input_52) {
              return [2, this.loadRes(_input_53, _local_66.DragonBonesAtlasAsset)];
            });
          }), function (_input_51) {
            return _local_44.apply(this, arguments);
          });
          _local_52.loadDragonBone = (_local_45 = _local_57(function (_input_50) {
            return _input_149._(this, function (_input_49) {
              return [2, this.loadRes(_input_50, _local_66.DragonBonesAsset)];
            });
          }), function (_input_48) {
            return _local_45.apply(this, arguments);
          });
          _local_52.loadString = (_local_46 = _local_57(function (_input_47) {
            return _input_149._(this, function (_input_46) {
              switch (_input_46.label) {
                case 0:
                  return [4, this.loadRes(_input_47, _local_67)];
                case 1:
                  return [2, _input_46.sent().text];
              }
            });
          }), function (_input_45) {
            return _local_46.apply(this, arguments);
          });
          _local_52.loadAudioClip = (_local_47 = _local_57(function (_input_44) {
            return _input_149._(this, function (_input_43) {
              switch (_input_43.label) {
                case 0:
                  return [4, this.loadRes(_input_44, _local_68)];
                case 1:
                  return [2, _input_43.sent()];
              }
            });
          }), function (_input_42) {
            return _local_47.apply(this, arguments);
          });
          _local_52.loadJson = (_local_48 = _local_57(function (_input_41) {
            return _input_149._(this, function (_input_40) {
              switch (_input_40.label) {
                case 0:
                  return [4, this.loadRes(_input_41, _local_69)];
                case 1:
                  return [2, _input_40.sent()];
              }
            });
          }), function (_input_39) {
            return _local_48.apply(this, arguments);
          });
          _local_52.loadBundleJsons = (_local_49 = _local_57(function (_input_37, _input_38) {
            var _local_5;
            return _input_149._(this, function (_input_36) {
              switch (_input_36.label) {
                case 0:
                  if (!_input_37) throw Error("Bundle name is required for loading JSON assets");
                  if (!_input_38.length) return [2, []];
                  if (_local_5 = "resources" === _input_37 ? _local_61 : _local_62.getBundle(_input_37)) return [3, 2];
                  return [4, new Promise(function (_input_34, _input_35) {
                    _local_62.loadBundle(_input_37, function (_input_32, _input_33) {
                      if (_input_32) {
                        _input_35(_input_32);
                      } else {
                        _input_34(_input_33);
                      }
                    });
                  })];
                case 1:
                  _local_5 = _input_36.sent();
                  _input_36.label = 2;
                case 2:
                  return [2, new Promise(function (_input_30, _input_31) {
                    _local_5.load(_input_38, _local_69, function (_input_28, _input_29) {
                      if (_input_28) {
                        _input_31(_input_28);
                      } else {
                        if (!_input_29 || _input_29.length !== _input_38.length || _input_29.some(function (_input_27) {
                          return !_input_27;
                        })) {
                          _input_31(Error("Incomplete JSON assets loaded from bundle " + _input_37));
                        } else {
                          _input_30(_input_29);
                        }
                      }
                    });
                  })];
              }
            });
          }), function (_input_25, _input_26) {
            return _local_49.apply(this, arguments);
          });
          _local_52.preloadRes = (_local_50 = _local_57(function (_input_23, _input_24) {
            var _local_2;
            var _local_3;
            var _local_4;
            return _input_149._(this, function (_input_22) {
              switch (_input_22.label) {
                case 0:
                  if (!_input_23) return [3, 5];
                  if (_local_3 = "resources", (_local_2 = _local_61).getInfoWithPath(_input_23)) return [3, 3];
                  if (_local_3 = "remote", _local_2 = _local_62.getBundle(_local_3)) return [3, 2];
                  return [4, new Promise(function (_input_20, _input_21) {
                    _local_62.loadBundle(_local_3, function (_input_18, _input_19) {
                      if (_input_18) {
                        _input_21(_input_18);
                      } else {
                        _input_20(_input_19);
                      }
                    });
                  })];
                case 1:
                  _local_2 = _input_22.sent();
                  _input_22.label = 2;
                case 2:
                  _input_22.label = 3;
                case 3:
                  return [4, this.getResFromBundle(_local_3, _input_23, _input_24)];
                case 4:
                  return [2, _input_22.sent() || new Promise(function (_input_16, _input_17) {
                    _local_2.preload(_input_23, _input_24, function (_input_15) {
                      if (_input_15) {
                        _input_17(_input_15);
                      } else {
                        _input_16(null);
                      }
                    });
                  })];
                case 5:
                  return [2];
              }
            });
          }), function (_input_13, _input_14) {
            return _local_50.apply(this, arguments);
          });
          _local_52.preloadBundleAssets = (_local_51 = _local_57(function (_input_10, _input_11, _input_12) {
            var _local_;
            return _input_149._(this, function (_input_1) {
              switch (_input_1.label) {
                case 0:
                  if (!_input_10) throw Error("Bundle name is required for preloading");
                  if (!_input_11.length) return [3, 4];
                  if (_local_ = "resources" === _input_10 ? _local_61 : _local_62.getBundle(_input_10)) return [3, 2];
                  return [4, new Promise(function (_input_9, _input_0) {
                    _local_62.loadBundle(_input_10, function (_input_7, _input_8) {
                      if (_input_7) {
                        _input_0(_input_7);
                      } else {
                        _input_9(_input_8);
                      }
                    });
                  })];
                case 1:
                  _local_ = _input_1.sent();
                  _input_1.label = 2;
                case 2:
                  return [4, new Promise(function (_input_5, _input_6) {
                    _local_.load(_input_11, _input_12, function (_input_4) {
                      if (_input_4) {
                        _input_6(_input_4);
                      } else {
                        _input_5();
                      }
                    });
                  })];
                case 3:
                  _input_1.sent();
                  _input_1.label = 4;
                case 4:
                  return [2];
              }
            });
          }), function (_input_, _input_2, _input_3) {
            return _local_51.apply(this, arguments);
          });
          return _e_;
        }())());
        _local_58._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/sound.ts
window.__heyiheRuntimeModules.registerModule041 = function (System, _input_31, _input_32) {
  "use strict";

  System.register("chunks:///_virtual/sound.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./const.ts", "./events.ts", "./user-data.ts", "./resources.ts", "./AudioMgr.ts"], function (_input_30) {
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
      setters: [function (_input_29) {
        _local_17 = _input_29.asyncToGenerator;
      }, function (_input_28) {
        _local_18 = _input_28.cclegacy;
        _local_19 = _input_28.assetManager;
        _local_20 = _input_28.AudioClip;
      }, function (_input_27) {
        _local_21 = _input_27.AdEvent;
      }, function (_input_26) {
        _local_22 = _input_26.userEvent;
        _local_23 = _input_26.platformEvent;
        _local_24 = _input_26.adEvent;
      }, function (_input_25) {
        _local_25 = _input_25.userData;
      }, function (_input_24) {
        _local_26 = _input_24.res;
      }, function (_input_23) {
        _local_27 = _input_23.AudioMgr;
      }],
      execute: function () {
        _local_18._RF.push({}, "1dfd7/QcLFMzLP9nNs6gHkC", "sound", void 0);
        var _local_15;
        var _local_16 = _input_30("Sound", ((_local_15 = {}).CLICK = "sound/click", _local_15.PICK_UP = "sound/pick_up", _local_15.PUT_DOWN = "sound/put_down", _local_15.CONNECT = "sound/connect", _local_15.CONNECT2 = "sound/connect2", _local_15.CONNECT3 = "sound/connect3", _local_15.CONNECT4 = "sound/connect4", _local_15.CONNECT5 = "sound/connect5", _local_15.USE_TICKET = "sound/use_ticket", _local_15.SHOW_CAT = "sound/show_cat", _local_15.SHOW_TIPS = "sound/show_tips", _local_15.SHOW_TIME = "sound/show_time", _local_15.GET_TIME = "sound/get_time", _local_15.LOSE = "sound/lose", _local_15.WIN = "sound/win", _local_15.BREAK = "sound/break", _local_15.BGM = "sound/bgm", _local_15));
        _input_30("sound", new (function () {
          function _resumeLongImplementation_() {
            _local_27.inst.resumeLong();
          }
          function _pauseLongImplementation_() {
            _local_27.inst.pauseLong();
          }
          function _stopLongImplementation_() {
            if (!1 !== _local_25.getSetting().effectSound) {
              _local_27.inst.stopLong();
            }
          }
          function _onBGMSwitchChangeImplementation_() {
            var _local_0 = 1 == this.bgmID;
            if (_local_25.getSetting().bgmSound) {
              if (_local_0) {
                _local_27.inst.resumeBgm();
              }
            } else {
              if (_local_0) {
                _local_27.inst.stopBgm();
              }
            }
          }
          function _playBundleImplementation_(_input_21, _input_22) {
            var _local_8 = this;
            var _local_9 = _local_19.getBundle(_input_21);
            if (null != _local_9) {
              _local_9.load(_input_22, _local_20, function (_input_19, _input_20) {
                if (null == _input_19 && null != _input_20) {
                  _local_8.play(_input_20);
                }
              });
            }
          }
          function _stopAllImplementation_() {
            _local_27.inst.stopBgm();
          }
          function _resumeAllImplementation_() {
            this.onBGMSwitchChange();
          }
          function _onSoundChangeImplementation_() {
            clearTimeout(this.delayKey);
            var _local_7 = this;
            this.delayKey = setTimeout(function () {
              clearTimeout(_local_7.delayKey);
              _local_7.delayKey = null;
              if (_local_7.isSharing || _local_7.isHiding) {
                _local_7.stopAll();
              } else {
                _local_7.resumeAll();
              }
            }, 100);
          }
          function _e_() {
            var _local_6 = this;
            this.bgmID = void 0;
            this.clips = void 0;
            this.isSharing = !1;
            this.isHiding = !1;
            this.delayKey = null;
            _local_22.on(function (_input_18) {
              if (null != _input_18 && "setting" === _input_18.kind) {
                _local_6.onBGMSwitchChange();
              }
            });
            _local_23.on(function (_input_17) {
              if (_input_17.onShow) {
                _local_6.isHiding = !1;
                _local_6.onSoundChange();
              } else {
                if (_input_17.onHide) {
                  _local_6.isHiding = !0;
                  _local_6.onSoundChange();
                }
              }
            });
            _local_24.on(function (_input_16) {
              _local_6.isSharing = _input_16 == _local_21.SHARE || _input_16 == _local_21.VIDEO;
              _local_6.onSoundChange();
            });
            this.clips = {};
          }
          var _local_1;
          var _local_10;
          var _local_11;
          var _local_12;
          var _local_13;
          var _local_14 = _e_.prototype;
          _local_14.onSoundChange = _onSoundChangeImplementation_;
          _local_14.resumeAll = _resumeAllImplementation_;
          _local_14.stopAll = _stopAllImplementation_;
          _local_14.play = (_local_1 = _local_17(function (_input_14, _input_15) {
            var _local_4;
            var _local_5;
            return _input_31._(this, function (_input_13) {
              switch (_input_13.label) {
                case 0:
                  if (void 0 === _input_15 && (_input_15 = 1), !(!1 !== _local_25.getSetting().effectSound)) return [3, 7];
                  if (!(null != _input_14)) return [3, 6];
                  if (_input_15 = Math.max(1, Math.min(0, _input_15)), !_input_32._(_input_14, _local_20)) return [3, 1];
                  _local_4 = _input_14;
                  return [3, 5];
                case 1:
                  if (!(null != this.clips[_input_14])) return [3, 2];
                  _local_4 = this.clips[_input_14];
                  return [3, 4];
                case 2:
                  return [4, _local_26.loadAudioClip(_input_14)];
                case 3:
                  _local_4 = _input_13.sent();
                  this.clips[_input_14] = _local_4;
                  _input_13.label = 4;
                case 4:
                  _input_13.label = 5;
                case 5:
                  if (_local_4) {
                    console.log("sound play ", _input_14);
                    _local_27.inst.playOneShot(_local_4, _input_15);
                  }
                  _input_13.label = 6;
                case 6:
                  _input_13.label = 7;
                case 7:
                  return [2];
              }
            });
          }), function (_input_11, _input_12) {
            return _local_1.apply(this, arguments);
          });
          _local_14.playBundle = _playBundleImplementation_;
          _local_14.playBGM = (_local_10 = _local_17(function () {
            var _local_3;
            return _input_31._(this, function (_input_10) {
              switch (_input_10.label) {
                case 0:
                  if (!(!1 !== _local_25.getSetting().bgmSound)) return [3, 2];
                  this.bgmID = 0;
                  return [4, _local_26.loadAudioClip(_local_16.BGM)];
                case 1:
                  if (_local_3 = _input_10.sent()) {
                    this.bgmID = 1;
                    _local_27.inst.playBgm(_local_3, 1);
                  }
                  _input_10.label = 2;
                case 2:
                  return [2];
              }
            });
          }), _local_10);
          _local_14.stopBGM = (_local_11 = _local_17(function () {
            return _input_31._(this, function (_input_1) {
              if (!1 !== _local_25.getSetting().bgmSound && 0 !== this.bgmID) {
                _local_27.inst.stopBgm();
                this.bgmID = 0;
              }
              return [2];
            });
          }), _local_11);
          _local_14.playSpecificBGM = (_local_12 = _local_17(function (_input_0) {
            var _local_2;
            return _input_31._(this, function (_input_9) {
              switch (_input_9.label) {
                case 0:
                  if (!(!1 !== _local_25.getSetting().bgmSound)) return [3, 6];
                  if (!_input_32._(_input_0, _local_20)) return [3, 1];
                  _local_2 = _input_0;
                  return [3, 5];
                case 1:
                  if (!(null != this.clips[_input_0])) return [3, 2];
                  _local_2 = this.clips[_input_0];
                  return [3, 4];
                case 2:
                  return [4, _local_26.loadAudioClip(_input_0)];
                case 3:
                  _local_2 = _input_9.sent();
                  this.clips[_input_0] = _local_2;
                  _input_9.label = 4;
                case 4:
                  _input_9.label = 5;
                case 5:
                  if (_local_2) {
                    _local_27.inst.playBgm(_local_2, 1);
                    this.bgmID = 1;
                  }
                  _input_9.label = 6;
                case 6:
                  return [2];
              }
            });
          }), function (_input_8) {
            return _local_12.apply(this, arguments);
          });
          _local_14.onBGMSwitchChange = _onBGMSwitchChangeImplementation_;
          _local_14.playLongSound = (_local_13 = _local_17(function (_input_5, _input_6, _input_7) {
            var _local_;
            return _input_31._(this, function (_input_4) {
              switch (_input_4.label) {
                case 0:
                  if (void 0 === _input_6 && (_input_6 = !1), void 0 === _input_7 && (_input_7 = 1), console.log("sound-stalk-long", _input_5), !(!1 !== _local_25.getSetting().effectSound)) return [3, 6];
                  if (!_input_32._(_input_5, _local_20)) return [3, 1];
                  _local_ = _input_5;
                  return [3, 5];
                case 1:
                  if (!(null != this.clips[_input_5])) return [3, 2];
                  _local_ = this.clips[_input_5];
                  return [3, 4];
                case 2:
                  return [4, _local_26.loadAudioClip(_input_5)];
                case 3:
                  _local_ = _input_4.sent();
                  this.clips[_input_5] = _local_;
                  _input_4.label = 4;
                case 4:
                  _input_4.label = 5;
                case 5:
                  if (_local_) {
                    _local_27.inst.playLongSound(_local_, _input_6, _input_7);
                  }
                  _input_4.label = 6;
                case 6:
                  return [2];
              }
            });
          }), function (_input_, _input_2, _input_3) {
            return _local_13.apply(this, arguments);
          });
          _local_14.stopLong = _stopLongImplementation_;
          _local_14.pauseLong = _pauseLongImplementation_;
          _local_14.resumeLong = _resumeLongImplementation_;
          return _e_;
        }())());
        _local_18._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/tool.ts
window.__heyiheRuntimeModules.registerModule048 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/tool.ts", ["cc"], function (_input_73) {
    var _local_22;
    var _local_23;
    var _local_24;
    var _local_25;
    var _local_26;
    var _local_27;
    var _local_28;
    return {
      setters: [function (_input_72) {
        _local_22 = _input_72.cclegacy;
        _local_23 = _input_72.Vec3;
        _local_24 = _input_72.isValid;
        _local_25 = _input_72.UITransform;
        _local_26 = _input_72.tween;
        _local_27 = _input_72.view;
        _local_28 = _input_72.Animation;
      }],
      execute: function () {
        _local_22._RF.push({}, "4e0d1QX+nRLlo6PO136WY03", "tool", void 0);
        _input_73("Tool", new (function () {
          function _playAnimImplementation_(_input_70, _input_71) {
            return new Promise(function (_input_69) {
              if (_input_70 && _input_70.isValid) {
                var _local_20 = !1;
                if (_input_70.clips.forEach(function (_input_68) {
                  if (_input_68.name === _input_71) {
                    _local_20 = !0;
                  }
                }), _local_20) {
                  _input_70.on(_local_28.EventType.FINISHED, function (_input_66, _input_67) {
                    if (_input_67.name == _input_71) {
                      _input_69();
                    }
                  }, _input_70, !0);
                  _input_70.play(_input_71);
                } else {
                  _input_69();
                }
              } else _input_69();
            });
          }
          function _destoryNodeImplementation_(_input_65) {
            if (_input_65) {
              _input_65.active = !1;
              _input_65.removeFromParent();
              _input_65.destroy();
              _input_65 = null;
            }
          }
          function _calculateIntersectionPointsImplementation_(_input_60, _input_61, _input_62, _input_63, _input_64) {
            var _local_16 = -1 / ((_input_63 - _input_61) / (_input_62 - _input_60));
            var _local_17 = (_input_60 + _input_62) / 2;
            var _local_18 = (_input_61 + _input_63) / 2;
            var _local_19 = Math.sqrt(1 + _local_16 * _local_16);
            return [{
              x: _local_17 + _input_64 / _local_19,
              y: _local_18 + _input_64 * _local_16 / _local_19
            }, {
              x: _local_17 - _input_64 / _local_19,
              y: _local_18 - _input_64 * _local_16 / _local_19
            }];
          }
          function _bezierToImplementation_(_input_54, _input_55, _input_56, _input_57, _input_58, _input_59) {
            var _local_15 = this;
            if (void 0 === _input_59) {
              _input_59 = 0;
            }
            return new Promise(function (_input_53) {
              _local_26(_input_54).delay(_input_59).to(_input_58, {
                position: _input_57
              }, {
                onUpdate: function (_input_51, _input_52) {
                  _local_15.quadraticCurve(_input_52, _input_55, _input_56, _input_57, _local_15.bezierTempVec3);
                  _input_54.setPosition(_local_15.bezierTempVec3);
                }
              }).call(function () {
                _input_53();
              }).start();
            });
          }
          function _getStyleImplementation_(_input_50) {
            if (_input_50 && _input_50.isValid) {
              var _local_5 = window;
              var _local_6 = _local_5.wx || _local_5.tt;
              var _local_7 = _input_50.worldPosition;
              var _local_8 = _local_6.getSystemInfoSync();
              var _local_9 = _local_8.screenWidth;
              var _local_0 = _local_8.screenHeight;
              var _local_1 = _local_27.getVisibleSize();
              var _local_10 = _input_50.getComponent(_local_25);
              if (_local_10) {
                var _local_11 = _local_10.width;
                var _local_12 = _local_10.height;
                var _local_13 = _local_11 / _local_1.width * _local_9;
                var _local_14 = _local_12 / _local_1.height * _local_0;
                return {
                  left: _local_7.x / _local_1.width * _local_9 - _local_13 / 2,
                  top: _local_0 - _local_7.y / _local_1.height * _local_0 - _local_14 / 2,
                  width: _local_13,
                  height: _local_14
                };
              }
            }
          }
          function _authUersInfoImplementation_(_input_49) {
            var _local_3 = null;
            if (!_input_49 || !_local_24(_input_49)) return null;
            var _local_4 = {
              left: (_local_3 = this.getStyle(_input_49)).left,
              top: _local_3.top,
              width: _local_3.width,
              height: _local_3.height,
              lineHeight: 40,
              backgroundColor: "#00000000",
              color: "#ffffff",
              textAlign: "center",
              fontSize: 16,
              borderRadius: 4
            };
            return wx.createUserInfoButton({
              type: "text",
              text: "",
              style: _local_4
            });
          }
          function _moveWorldAndScaleToImplementation_(_input_43, _input_44, _input_45, _input_46, _input_47, _input_48) {
            if (void 0 === _input_47) {
              _input_47 = 0;
            }
            _input_48 = _input_48 || "linear";
            return new Promise(function (_input_42) {
              _local_26(_input_43).delay(_input_47).to(_input_44, {
                worldPosition: _input_45,
                scale: _input_46
              }, {
                easing: _input_48
              }).call(function () {
                _input_42();
              }).start();
            });
          }
          function _moveAndScaleToImplementation_(_input_36, _input_37, _input_38, _input_39, _input_40, _input_41) {
            if (void 0 === _input_40) {
              _input_40 = 0;
            }
            _input_41 = _input_41 || "linear";
            return new Promise(function (_input_35) {
              _local_26(_input_36).delay(_input_40).to(_input_37, {
                position: _input_38,
                scale: _input_39
              }, {
                easing: _input_41
              }).call(function () {
                _input_35();
              }).start();
            });
          }
          function _opacityToImplementation_(_input_30, _input_31, _input_32, _input_33, _input_34) {
            if (void 0 === _input_33) {
              _input_33 = 0;
            }
            _input_34 = _input_34 || "linear";
            return new Promise(function (_input_29) {
              _local_26(_input_30).delay(_input_33).to(_input_31, {
                opacity: _input_32
              }, {
                easing: _input_34
              }).call(function () {
                _input_29();
              }).start();
            });
          }
          function _scaleToImplementation_(_input_23, _input_24, _input_25, _input_26, _input_27, _input_28) {
            if (void 0 === _input_26) {
              _input_26 = 0;
            }
            if (void 0 === _input_28) {
              _input_28 = !1;
            }
            _input_27 = _input_27 || "linear";
            return new Promise(function (_input_22) {
              _local_26(_input_23).delay(_input_26).to(_input_24, {
                scale: _input_25
              }, {
                easing: _input_27
              }).call(function () {
                if (_input_23 && _input_28) {
                  _input_23.active = !_input_28;
                }
                _input_22();
              }).start();
            });
          }
          function _moveWorldToImplementation_(_input_16, _input_17, _input_18, _input_19, _input_20, _input_21) {
            if (void 0 === _input_19) {
              _input_19 = 0;
            }
            if (void 0 === _input_20) {
              _input_20 = !1;
            }
            _input_21 = _input_21 || "linear";
            return new Promise(function (_input_15) {
              _local_26(_input_16).delay(_input_19).to(_input_17, {
                worldPosition: _input_18
              }, {
                easing: _input_21
              }).call(function () {
                if (_input_16) {
                  _input_16.active = !_input_20;
                }
                _input_15();
              }).start();
            });
          }
          function _moveToImplementation_(_input_1, _input_10, _input_11, _input_12, _input_13, _input_14) {
            if (void 0 === _input_12) {
              _input_12 = 0;
            }
            if (void 0 === _input_13) {
              _input_13 = !1;
            }
            _input_14 = _input_14 || "linear";
            return new Promise(function (_input_0) {
              _local_26(_input_1).delay(_input_12).to(_input_10, {
                position: _input_11
              }, {
                easing: _input_14
              }).call(function () {
                if (_input_1) {
                  _input_1.active = !_input_13;
                }
                _input_0();
              }).start();
            });
          }
          function _changeParentImplementation_(_input_8, _input_9) {
            if (_local_24(_input_9) && _input_8.parent != _input_9) {
              var _local_2 = this.getParentPos(_input_8, _input_9);
              _input_8.removeFromParent();
              _input_8.parent = _input_9;
              _input_8.setPosition(_local_2);
            }
          }
          function _getParentPosImplementation_(_input_6, _input_7) {
            if (!(_input_6 && _local_24(_input_6) && _input_7 && _local_24(_input_7))) return _local_23.ZERO;
            var _local_ = _input_6.getComponent(_local_25).convertToWorldSpaceAR(_local_23.ZERO);
            return _input_7.getComponent(_local_25).convertToNodeSpaceAR(_local_);
          }
          function _e_() {
            function _quadraticCurveImplementation_(_input_, _input_2, _input_3, _input_4, _input_5) {
              _input_5.x = (1 - _input_) * (1 - _input_) * _input_2.x + 2 * _input_ * (1 - _input_) * _input_3.x + _input_ * _input_ * _input_4.x;
              _input_5.y = (1 - _input_) * (1 - _input_) * _input_2.y + 2 * _input_ * (1 - _input_) * _input_3.y + _input_ * _input_ * _input_4.y;
              _input_5.z = (1 - _input_) * (1 - _input_) * _input_2.z + 2 * _input_ * (1 - _input_) * _input_3.z + _input_ * _input_ * _input_4.z;
            }
            this.bezierTempVec3 = new _local_23();
            this.quadraticCurve = _quadraticCurveImplementation_;
          }
          var _local_21 = _e_.prototype;
          _local_21.getParentPos = _getParentPosImplementation_;
          _local_21.changeParent = _changeParentImplementation_;
          _local_21.moveTo = _moveToImplementation_;
          _local_21.moveWorldTo = _moveWorldToImplementation_;
          _local_21.scaleTo = _scaleToImplementation_;
          _local_21.opacityTo = _opacityToImplementation_;
          _local_21.moveAndScaleTo = _moveAndScaleToImplementation_;
          _local_21.moveWorldAndScaleTo = _moveWorldAndScaleToImplementation_;
          _local_21.authUersInfo = _authUersInfoImplementation_;
          _local_21.getStyle = _getStyleImplementation_;
          _local_21.bezierTo = _bezierToImplementation_;
          _local_21.calculateIntersectionPoints = _calculateIntersectionPointsImplementation_;
          _local_21.destoryNode = _destoryNodeImplementation_;
          _local_21.playAnim = _playAnimImplementation_;
          return _e_;
        }())());
        _local_22._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/toolGmNode.ts
window.__heyiheRuntimeModules.registerModule049 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/toolGmNode.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./player-info.ts", "./toast.ts", "./common.ts", "./events.ts"], function (_input_1) {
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
    return {
      setters: [function (_input_0) {
        _local_29 = _input_0.applyDecoratedDescriptor;
        _local_30 = _input_0.inheritsLoose;
        _local_31 = _input_0.initializerDefineProperty;
        _local_32 = _input_0.assertThisInitialized;
      }, function (_input_9) {
        _local_33 = _input_9.cclegacy;
        _local_34 = _input_9._decorator;
        _local_35 = _input_9.Node;
        _local_36 = _input_9.Label;
        _local_37 = _input_9.CCFloat;
        _local_38 = _input_9.EditBox;
        _local_39 = _input_9.Component;
      }, function (_input_8) {
        _local_40 = _input_8.playerInfo;
      }, function (_input_7) {
        _local_41 = _input_7.showToast;
      }, function (_input_6) {
        _local_42 = _input_6.disableAllTouch;
      }, function (_input_5) {
        _local_43 = _input_5.operEvent;
        _local_44 = _input_5.default;
      }],
      execute: function () {
        _local_33._RF.push({}, "efea3PYVxVL0rYHEtKWgtM7", "toolGmNode", void 0);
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
        var _local_23;
        var _local_24;
        var _local_25;
        var _local_26;
        var _local_27 = _local_34.ccclass;
        var _local_28 = _local_34.property;
        _input_1("toolGmNode", (_local_9 = _local_27("toolGmNode"), _local_0 = _local_28([_local_35]), _local_1 = _local_28(_local_36), _local_10 = _local_28(_local_35), _local_11 = _local_28(_local_37), _local_12 = _local_28(_local_35), _local_13 = _local_28(_local_35), _local_14 = _local_28(_local_38), _local_15 = _local_28(_local_36), _local_16 = _local_28(_local_36), _local_9((_local_18 = _local_29((_local_17 = function (_input_4) {
          function _onLevelBtnCallImplementation_() {
            var _local_7 = Number(this.lvlEditBox.string);
            if (Number.isInteger(_local_7)) {
              _local_43.emit({
                action: _local_44.selectLevel,
                data: {
                  lvl: _local_7
                }
              });
            }
          }
          function _downLevelBtnCallImplementation_() {
            _local_43.emit({
              action: _local_44.downLevel,
              data: {}
            });
          }
          function _upLevelBtnCallImplementation_() {
            _local_43.emit({
              action: _local_44.upLevel,
              data: {}
            });
          }
          function _unlockMatchImplementation_(_input_3) {}
          function _onRoadTipImplementation_() {
            _local_43.emit({
              action: _local_44.roadTip,
              data: {}
            });
            this.updatePosLabel();
          }
          function _onStopTimeImplementation_() {
            _local_43.emit({
              action: _local_44.stopTime,
              data: {}
            });
            this.updatePosLabel();
          }
          function _hiedMinBtnImplementation_() {
            this.btnParent.active = !1;
            this.toolBtn.active = !0;
            this.minBtn.active = !1;
          }
          function _showMinBtnImplementation_() {
            this.btnParent.active = !1;
            this.toolBtn.active = !1;
            this.minBtn.active = !0;
          }
          function _showBtnParentImplementation_() {
            this.btnParent.active = !this.btnParent.active;
            if (this.btnParent.active) {
              this.updatePosLabel();
            }
          }
          function _updatePosLabelImplementation_() {
            if (this.posLabel) {
              this.posLabel.string = _local_40.getGmTab() ? "隐藏编号" : "显示编号";
            }
            if (this.tipLabel) {
              this.tipLabel.string = _local_40.getShowTip() ? "隐藏路径" : "显示路径";
            }
            if (this.stopLabel) {
              this.stopLabel.string = _local_40.getStopTime() ? "恢复计时" : "停止计时";
            }
          }
          function _onHidePosImplementation_() {
            _local_43.emit({
              action: _local_44.updatePos,
              data: {}
            });
            this.updatePosLabel();
          }
          function _onResetImplementation_() {
            _local_40.clearData();
            _local_41("清理数据成功,请重启应用!", 1e7);
            _local_42(!0);
          }
          function _showIdsImplementation_(_input_2) {
            for (var _local_5 = new Set(_input_2), _local_6 = 0; _local_6 < this.btnNodes.length; _local_6++) this.btnNodes[_local_6].active = _local_5.has(_local_6);
            this.updatePosLabel();
          }
          function _initImplementation_(_input_) {
            this.btnParent.active = !1;
            this.minBtn.active = !1;
            this.showIds(_input_);
          }
          function _startImplementation_() {}
          function _t_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_4.call.apply(_input_4, [this].concat(_local_3)) || this;
            _local_31(_local_, "btnNodes", _local_18, _local_32(_local_));
            _local_31(_local_, "posLabel", _local_19, _local_32(_local_));
            _local_31(_local_, "btnParent", _local_20, _local_32(_local_));
            _local_31(_local_, "posY", _local_21, _local_32(_local_));
            _local_31(_local_, "toolBtn", _local_22, _local_32(_local_));
            _local_31(_local_, "minBtn", _local_23, _local_32(_local_));
            _local_31(_local_, "lvlEditBox", _local_24, _local_32(_local_));
            _local_31(_local_, "tipLabel", _local_25, _local_32(_local_));
            _local_31(_local_, "stopLabel", _local_26, _local_32(_local_));
            return _local_;
          }
          _local_30(_t_, _input_4);
          var _local_8 = _t_.prototype;
          _local_8.start = _startImplementation_;
          _local_8.init = _initImplementation_;
          _local_8.showIds = _showIdsImplementation_;
          _local_8.onReset = _onResetImplementation_;
          _local_8.onHidePos = _onHidePosImplementation_;
          _local_8.updatePosLabel = _updatePosLabelImplementation_;
          _local_8.showBtnParent = _showBtnParentImplementation_;
          _local_8.showMinBtn = _showMinBtnImplementation_;
          _local_8.hiedMinBtn = _hiedMinBtnImplementation_;
          _local_8.onStopTime = _onStopTimeImplementation_;
          _local_8.onRoadTip = _onRoadTipImplementation_;
          _local_8.unlockMatch = _unlockMatchImplementation_;
          _local_8.upLevelBtnCall = _upLevelBtnCallImplementation_;
          _local_8.downLevelBtnCall = _downLevelBtnCallImplementation_;
          _local_8.onLevelBtnCall = _onLevelBtnCallImplementation_;
          return _t_;
        }(_local_39)).prototype, "btnNodes", [_local_0], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return [];
          }
        }), _local_19 = _local_29(_local_17.prototype, "posLabel", [_local_1], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_20 = _local_29(_local_17.prototype, "btnParent", [_local_10], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_21 = _local_29(_local_17.prototype, "posY", [_local_11], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return 96;
          }
        }), _local_22 = _local_29(_local_17.prototype, "toolBtn", [_local_12], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_23 = _local_29(_local_17.prototype, "minBtn", [_local_13], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_24 = _local_29(_local_17.prototype, "lvlEditBox", [_local_14], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_25 = _local_29(_local_17.prototype, "tipLabel", [_local_15], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_26 = _local_29(_local_17.prototype, "stopLabel", [_local_16], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return null;
          }
        }), _local_17)) || _local_17));
        _local_33._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/env
window.__heyiheRuntimeModules.registerModule061 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/env", [], function (_input_) {
    return {
      execute: function () {
        _input_("DEV", !1);
        _input_("JSB", !1);
      }
    };
  });
};

// chunks:///_virtual/resources
window.__heyiheRuntimeModules.registerModule080 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/resources", [], function () {
    return {
      execute: function () {}
    };
  });
};

// chunks:///_virtual/httpMsg.ts
window.__heyiheRuntimeModules.registerModule098 = function (System, _input_23, _input_24) {
  "use strict";

  System.register("chunks:///_virtual/httpMsg.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./common.ts", _input_23("0x0"), "./http.ts", "./platform.ts", "./toast.ts", "./user-data.ts", "./player-info.ts", "./level.mjs_cjs=&original=.js", "./player.mjs_cjs=&original=.js", "./level.js", "./player.js"], function (_input_22) {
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
    return {
      setters: [function (_input_21) {
        _local_34 = _input_21.asyncToGenerator;
      }, function (_input_20) {
        _local_35 = _input_20.cclegacy;
      }, function (_input_19) {
        _local_36 = _input_19.protoInt64ToNumber;
      }, function (_input_18) {
        _local_37 = _input_18.env;
      }, function (_input_17) {
        _local_38 = _input_17.sendHttp;
      }, function (_input_16) {
        _local_39 = _input_16.platform;
      }, function (_input_15) {
        _local_40 = _input_15.showToast;
      }, function (_input_14) {
        _local_41 = _input_14.userData;
      }, function (_input_13) {
        _local_42 = _input_13.playerInfo;
      }, null, null, function (_input_12) {
        _local_43 = _input_12.default;
      }, function (_input_11) {
        _local_44 = _input_11.default;
      }],
      execute: function () {
        _local_35._RF.push({}, "4a26bS6tJhGw6J/W66PRie2", "httpMsg", void 0);
        _input_22("httpMsg", new (function () {
          function _e_() {}
          var _local_29;
          var _local_30;
          var _local_31;
          var _local_32;
          var _local_33 = _e_.prototype;
          _local_33.sendCompleteLevel = (_local_29 = _local_34(function (_input_10) {
            var _local_23;
            var _local_24;
            var _local_25;
            var _local_26;
            var _local_27;
            var _local_28;
            return _input_24._(this, function (_input_1) {
              switch (_input_1.label) {
                case 0:
                  _local_23 = _local_43.level.CompleteLevelRequest.create({
                    userId: _local_41.getUserId(),
                    lvl: _local_41.currentLevel,
                    allowLockedLevel: !0,
                    game: _local_37.game,
                    platform: _local_39.string(),
                    ver: _local_37.version,
                    allowCyclicLevel: !0,
                    isWin: _input_10
                  });
                  _local_24 = _local_43.level.CompleteLevelRequest.encode(_local_23).finish();
                  return [4, _local_38("/game/levelpb/complete", {
                    buf: _local_24,
                    model: 2
                  })];
                case 1:
                  if ((_local_25 = _input_1.sent()) && _local_25.data) {
                    if (_local_26 = new Uint8Array(_local_25.data), console.log(_local_27 = _local_43.level.CompleteLevelResponse.decode(_local_26)), _local_27.errmsg) return [2, (_local_40(_local_27.errmsg), !1)];
                    if (null != _local_27.energy && "number" == typeof _local_27.energy) {
                      _local_41.energy = _local_27.energy;
                    }
                    return [2, (null !== (_local_28 = _local_36(null == _local_27 ? void 0 : _local_27.energyUpdateAt)) && (_local_41.energyUpdateAt = _local_28), _local_39.trackEvent("end_game", {
                      level: _local_41.currentLevel,
                      time: _local_42.curTime,
                      result: _input_10 ? "win" : "lose"
                    }), null != _local_27.currentLevel && "number" == typeof _local_27.currentLevel && (_local_41.currentLevel = _local_27.currentLevel, _local_39.trackUserSet({
                      level_num: _local_41.currentLevel - 1
                    })), _local_42.setLvl(0), !0)];
                  }
                  return [2, !1];
              }
            });
          }), function (_input_0) {
            return _local_29.apply(this, arguments);
          });
          _local_33.sendSetLevel = (_local_30 = _local_34(function (_input_9) {
            var _local_18;
            var _local_19;
            var _local_20;
            var _local_21;
            var _local_22;
            return _input_24._(this, function (_input_8) {
              switch (_input_8.label) {
                case 0:
                  _local_18 = _local_43.level.SetPlayerLevelRequest.create({
                    userId: _local_41.getUserId(),
                    game: _local_37.game,
                    platform: _local_39.string(),
                    ver: _local_37.version,
                    lvl: _input_9
                  });
                  _local_19 = _local_43.level.SetPlayerLevelRequest.encode(_local_18).finish();
                  return [4, _local_38("/game/levelpb/gm-set-level", {
                    buf: _local_19,
                    model: 2
                  })];
                case 1:
                  if ((_local_20 = _input_8.sent()) && _local_20.data) {
                    _local_21 = new Uint8Array(_local_20.data);
                    return [2, (console.log(_local_22 = _local_43.level.SetPlayerLevelResponse.decode(_local_21)), null != _local_22.currentLevel && "number" == typeof _local_22.currentLevel && (_local_41.currentLevel = _local_22.currentLevel), _local_42.setCurLevel(null == _local_22 ? void 0 : _local_22.level), !0)];
                  }
                  return [2, !1];
              }
            });
          }), function (_input_7) {
            return _local_30.apply(this, arguments);
          });
          _local_33.sendAdEnergy = (_local_31 = _local_34(function () {
            var _local_10;
            var _local_11;
            var _local_12;
            var _local_13;
            var _local_14;
            var _local_15;
            var _local_16;
            var _local_17;
            return _input_24._(this, function (_input_6) {
              switch (_input_6.label) {
                case 0:
                  _local_10 = _local_43.level.AdEnergyRequest.create({
                    userId: _local_41.getUserId(),
                    game: _local_37.game,
                    platform: _local_39.string(),
                    ver: _local_37.version
                  });
                  _local_11 = _local_43.level.AdEnergyRequest.encode(_local_10).finish();
                  return [4, _local_38("/game/levelpb/ad_energy", {
                    buf: _local_11,
                    model: 2
                  })];
                case 1:
                  if ((_local_12 = _input_6.sent()) && _local_12.data) {
                    _local_15 = new Uint8Array(_local_12.data);
                    console.log(_local_16 = _local_43.level.AdEnergyResponse.decode(_local_15));
                    if (null != (null == (_local_13 = _local_16.data) ? void 0 : _local_13.energy) && "number" == typeof _local_16.data.energy) {
                      _local_41.energy = _local_16.data.energy;
                    }
                    return [2, (null !== (_local_17 = _local_36(null == (_local_14 = _local_16.data) ? void 0 : _local_14.energyUpdateAt)) && (_local_41.energyUpdateAt = _local_17), !0)];
                  }
                  return [2, !1];
              }
            });
          }), _local_31);
          _local_33.updateProp = (_local_32 = _local_34(function (_input_4, _input_5) {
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
            return _input_24._(this, function (_input_3) {
              switch (_input_3.label) {
                case 0:
                  _local_ = _local_44.player.RecordRequest.create({
                    userId: _local_41.getUserId(),
                    game: _local_37.game,
                    platform: _local_39.string(),
                    ver: _local_37.version,
                    key: _input_4,
                    val: _input_5
                  });
                  _local_2 = _local_44.player.RecordRequest.encode(_local_).finish();
                  return [4, _local_38("/game/player/record", {
                    buf: _local_2,
                    model: 1
                  })];
                case 1:
                  if ((_local_3 = _input_3.sent()) && _local_3.data) {
                    if (_local_5 = new Uint8Array(_local_3.data), _local_6 = null == (_local_4 = _local_44.player.RecordResponse.decode(_local_5).data) ? void 0 : _local_4.prop) {
                      for (_local_7 = {}, _local_8 = 0, _local_9 = Object.keys(_local_6); _local_8 < _local_9.length; _local_8++) {
                        _local_0 = _local_9[_local_8];
                        if (null !== (_local_1 = _local_36(_local_6[_local_0]))) {
                          _local_7[_local_0] = _local_1;
                        }
                      }
                      _local_41.setProp(_local_7);
                    }
                    return [2, !0];
                  }
                  return [2, !1];
              }
            });
          }), function (_input_, _input_2) {
            return _local_32.apply(this, arguments);
          });
          return _e_;
        }())());
        _local_35._RF.pop();
      }
    };
  });
};
