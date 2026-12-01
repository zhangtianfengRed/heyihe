window.__heyiheRuntimeModules = window.__heyiheRuntimeModules || {};
// chunks:///_virtual/gamePiecePolygon.ts
window.__heyiheRuntimeModules.registerModule091 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/gamePiecePolygon.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./pieceHolePartition.ts"], function (_input_148) {
    var _local_242;
    var _local_243;
    var _local_244;
    var _local_245;
    var _local_246;
    var _local_247;
    return {
      setters: [function (_input_147) {
        _local_242 = _input_147.createForOfIteratorHelperLoose;
      }, function (_input_146) {
        _local_243 = _input_146.cclegacy;
        _local_244 = _input_146.Vec2;
        _local_245 = _input_146.Vec3;
        _local_246 = _input_146.UITransform;
      }, function (_input_145) {
        _local_247 = _input_145.pieceHolePartition;
      }],
      execute: function () {
        _local_243._RF.push({}, "c0084BzDbNG65Rv+dUXvFsS", "gamePiecePolygon", void 0);
        var _local_239 = _input_148("MAX_PIECE_POLYGON_POINTS", 32);
        var _local_240 = 2 * Math.PI;
        var _local_241 = Math.PI / 2;
        _input_148("gamePiecePolygon", new (function () {
          function _createSeededRandomImplementation_(_input_144) {
            var _local_237 = _input_144 >>> 0;
            return function () {
              var _local_236 = Math.imul((_local_237 += 1831565813) ^ _local_237 >>> 15, 1 | _local_237);
              return (((_local_236 ^= _local_236 + Math.imul(_local_236 ^ _local_236 >>> 7, 61 | _local_236)) ^ _local_236 >>> 14) >>> 0) / 4294967296;
            };
          }
          function _edgeKeyImplementation_(_input_142, _input_143) {
            var _local_234 = this.pointKey(_input_142);
            var _local_235 = this.pointKey(_input_143);
            return _local_234 < _local_235 ? _local_234 + "|" + _local_235 : _local_235 + "|" + _local_234;
          }
          function _pointKeyImplementation_(_input_141) {
            return Math.round(1e5 * _input_141.x) + "," + Math.round(1e5 * _input_141.y);
          }
          function _pointOnRayImplementation_(_input_138, _input_139, _input_140) {
            if (void 0 === _input_140) {
              _input_140 = 0;
            }
            return new _local_244(Math.cos(_input_138) * _input_139 - Math.sin(_input_138) * _input_140, Math.sin(_input_138) * _input_139 + Math.cos(_input_138) * _input_140);
          }
          function _createPiecePolygonImplementation_(_input_133, _input_134, _input_135, _input_136, _input_137) {
            for (var _local_230 = _input_133.map(function (_input_132) {
                return _input_132.clone();
              }), _local_231 = 1; _local_231 < 10; _local_231++) {
              var _local_232 = _input_135 + (_input_136 - _input_135) * _local_231 / 10;
              _local_230.push(this.pointOnRay(_local_232, _input_137));
            }
            for (var _local_233 = _input_134.length - 1; _local_233 > 0; _local_233--) _local_230.push(_input_134[_local_233].clone());
            return _local_230;
          }
          function _createCrackRaysImplementation_(_input_130, _input_131) {
            for (var _local_225 = [], _local_226 = 0; _local_226 < _input_130; _local_226++) {
              var _local_227 = _local_241 - _local_226 * _local_240 / _input_130;
              var _local_228 = (_local_226 % 2 == 0 ? 1 : -1) * _input_131 * .035;
              var _local_229 = (_local_226 % 3 - 1) * _input_131 * .045;
              _local_225.push([new _local_244(0, 0), this.pointOnRay(_local_227, .34 * _input_131, _local_228), this.pointOnRay(_local_227, .68 * _input_131, _local_229), this.pointOnRay(_local_227, _input_131)]);
            }
            return _local_225;
          }
          function _createJaggedEdgesImplementation_(_input_129) {
            var _local_223 = this;
            var _local_224 = new Map();
            _input_129.forEach(function (_input_127, _input_128) {
              if (2 === _input_127.length) {
                var _local_210 = _input_127[0];
                var _local_211 = (_input_127[1], _local_223.pointKey(_local_210.start) < _local_223.pointKey(_local_210.end));
                var _local_212 = _local_211 ? _local_210.start : _local_210.end;
                var _local_213 = _local_211 ? _local_210.end : _local_210.start;
                var _local_214 = _local_213.x - _local_212.x;
                var _local_215 = _local_213.y - _local_212.y;
                var _local_216 = Math.hypot(_local_214, _local_215);
                if (!(_local_216 < .025)) {
                  for (var _local_217 = 0, _local_218 = 0; _local_218 < _input_128.length; _local_218++) _local_217 = 31 * _local_217 + _input_128.charCodeAt(_local_218) >>> 0;
                  var _local_219 = _local_217 % 2 ? 1 : -1;
                  var _local_220 = Math.min(.022, _local_216 * (.08 + _local_217 % 7 * .008)) * _local_219;
                  var _local_221 = -_local_215 / _local_216;
                  var _local_222 = _local_214 / _local_216;
                  _local_224.set(_input_128, {
                    startKey: _local_223.pointKey(_local_212),
                    points: [new _local_244(_local_212.x + .34 * _local_214 + _local_221 * _local_220, _local_212.y + .34 * _local_215 + _local_222 * _local_220), new _local_244(_local_212.x + .68 * _local_214 - _local_221 * _local_220 * .62, _local_212.y + .68 * _local_215 - _local_222 * _local_220 * .62)]
                  });
                }
              }
            });
            return _local_224;
          }
          function _sharedCollinearLengthImplementation_(_input_125, _input_126) {
            var _local_201 = _input_125.end.x - _input_125.start.x;
            var _local_202 = _input_125.end.y - _input_125.start.y;
            var _local_203 = Math.hypot(_local_201, _local_202);
            var _local_204 = _input_126.end.x - _input_126.start.x;
            var _local_205 = _input_126.end.y - _input_126.start.y;
            if (_local_203 <= 1e-5 || 1e-5 >= Math.hypot(_local_204, _local_205) || _local_201 * _local_204 + _local_202 * _local_205 >= 0) return 0;
            var _local_206 = function (_input_124) {
              return ((_input_124.x - _input_125.start.x) * _local_201 + (_input_124.y - _input_125.start.y) * _local_202) / _local_203;
            };
            var _local_207 = function (_input_123) {
              return Math.abs((_input_123.x - _input_125.start.x) * _local_202 - (_input_123.y - _input_125.start.y) * _local_201) / _local_203;
            };
            if (_local_207(_input_126.start) > 1e-5 || _local_207(_input_126.end) > 1e-5) return 0;
            var _local_208 = _local_206(_input_126.start);
            var _local_209 = _local_206(_input_126.end);
            return Math.max(0, Math.min(_local_203, Math.max(_local_208, _local_209)) - Math.max(0, Math.min(_local_208, _local_209)));
          }
          function _createNeighborsImplementation_(_input_120, _input_121, _input_122) {
            var _local_191 = Array.from({
              length: _input_121
            }, function () {
              return new Set();
            });
            var _local_192 = new Map();
            _input_120.forEach(function (_input_119) {
              if (2 === _input_119.length) {
                var _local_187 = Math.min(_input_119[0].pieceId, _input_119[1].pieceId);
                var _local_188 = Math.max(_input_119[0].pieceId, _input_119[1].pieceId);
                var _local_189 = _local_187 + ":" + _local_188;
                var _local_190 = _local_192.get(_local_189) || {
                  firstId: _local_187,
                  secondId: _local_188,
                  length: 0
                };
                _local_190.length += _local_244.distance(_input_119[0].start, _input_119[0].end);
                _local_192.set(_local_189, _local_190);
              }
            });
            for (var _local_193, _local_194 = _local_242(_local_192.values()); !(_local_193 = _local_194()).done;) {
              var _local_195 = _local_193.value;
              if (_local_195.length > _input_122) {
                _local_191[_local_195.firstId].add(_local_195.secondId);
                _local_191[_local_195.secondId].add(_local_195.firstId);
              }
            }
            var _local_196 = [];
            _input_120.forEach(function (_input_118) {
              if (1 === _input_118.length) {
                _local_196.push(_input_118[0]);
              }
            });
            for (var _local_197 = 0; _local_197 < _local_196.length; _local_197++) for (var _local_198 = _local_196[_local_197], _local_199 = _local_197 + 1; _local_199 < _local_196.length; _local_199++) {
              var _local_200 = _local_196[_local_199];
              if (!(_local_198.pieceId === _local_200.pieceId || _local_191[_local_198.pieceId].has(_local_200.pieceId))) {
                if (this.sharedCollinearLength(_local_198, _local_200) > _input_122) {
                  _local_191[_local_198.pieceId].add(_local_200.pieceId);
                  _local_191[_local_200.pieceId].add(_local_198.pieceId);
                }
              }
            }
            return _local_191;
          }
          function _createEdgeOwnersImplementation_(_input_117) {
            var _local_185 = this;
            var _local_186 = new Map();
            _input_117.forEach(function (_input_115, _input_116) {
              _input_115.forEach(function (_input_113, _input_114) {
                var _local_183 = _input_115[(_input_114 + 1) % _input_115.length];
                var _local_184 = _local_185.edgeKey(_input_113, _local_183);
                if (!_local_186.has(_local_184)) {
                  _local_186.set(_local_184, []);
                }
                _local_186.get(_local_184).push({
                  pieceId: _input_116,
                  start: _input_113,
                  end: _local_183
                });
              });
            });
            return _local_186;
          }
          function _clipToBisectorImplementation_(_input_110, _input_111, _input_112) {
            for (var _local_170 = _input_112.x - _input_111.x, _local_171 = _input_112.y - _input_111.y, _local_172 = (_input_112.x * _input_112.x + _input_112.y * _input_112.y - _input_111.x * _input_111.x - _input_111.y * _input_111.y) / 2, _local_173 = function (_input_109) {
                return _input_109.x * _local_170 + _input_109.y * _local_171 - _local_172;
              }, _local_174 = [], _local_175 = 0; _local_175 < _input_110.length; _local_175++) {
              var _local_176 = _input_110[_local_175];
              var _local_177 = _input_110[(_local_175 + 1) % _input_110.length];
              var _local_178 = _local_173(_local_176);
              var _local_179 = _local_173(_local_177);
              var _local_180 = _local_178 <= 1e-9;
              var _local_181 = _local_179 <= 1e-9;
              if (_local_180 && _local_174.push(_local_176.clone()), _local_180 !== _local_181) {
                var _local_182 = _local_178 / (_local_178 - _local_179);
                _local_174.push(new _local_244(_local_176.x + (_local_177.x - _local_176.x) * _local_182, _local_176.y + (_local_177.y - _local_176.y) * _local_182));
              }
            }
            return _local_174;
          }
          function _isPointInPolygonImplementation_(_input_107, _input_108) {
            for (var _local_165 = !1, _local_166 = 0, _local_167 = _input_108.length - 1; _local_166 < _input_108.length; _local_167 = _local_166++) {
              var _local_168 = _input_108[_local_166];
              var _local_169 = _input_108[_local_167];
              if (_local_168.y > _input_107.y != _local_169.y > _input_107.y && _input_107.x < (_local_169.x - _local_168.x) * (_input_107.y - _local_168.y) / (_local_169.y - _local_168.y || 1e-6) + _local_168.x) {
                _local_165 = !_local_165;
              }
            }
            return _local_165;
          }
          function _isSimplePolygonImplementation_(_input_106) {
            if (_input_106.length < 3 || 1e-9 > Math.abs(this.getSignedArea(_input_106))) return !1;
            for (var _local_155 = function (_input_103, _input_104, _input_105) {
                return (_input_104.x - _input_103.x) * (_input_105.y - _input_103.y) - (_input_104.y - _input_103.y) * (_input_105.x - _input_103.x);
              }, _local_156 = function (_input_100, _input_101, _input_102) {
                return 1e-9 >= Math.abs(_local_155(_input_101, _input_102, _input_100)) && _input_100.x >= Math.min(_input_101.x, _input_102.x) - 1e-9 && _input_100.x <= Math.max(_input_101.x, _input_102.x) + 1e-9 && _input_100.y >= Math.min(_input_101.y, _input_102.y) - 1e-9 && _input_100.y <= Math.max(_input_101.y, _input_102.y) + 1e-9;
              }, _local_157 = 0; _local_157 < _input_106.length; _local_157++) for (var _local_158 = (_local_157 + 1) % _input_106.length, _local_159 = _local_157 + 1; _local_159 < _input_106.length; _local_159++) {
              var _local_160 = (_local_159 + 1) % _input_106.length;
              if (_local_158 !== _local_159 && _local_160 !== _local_157) {
                var _local_161 = _input_106[_local_157];
                var _local_162 = _input_106[_local_158];
                var _local_163 = _input_106[_local_159];
                var _local_164 = _input_106[_local_160];
                if (_local_155(_local_161, _local_162, _local_163) * _local_155(_local_161, _local_162, _local_164) < 0 && _local_155(_local_163, _local_164, _local_161) * _local_155(_local_163, _local_164, _local_162) < 0 || _local_156(_local_163, _local_161, _local_162) || _local_156(_local_164, _local_161, _local_162) || _local_156(_local_161, _local_163, _local_164) || _local_156(_local_162, _local_163, _local_164)) return !1;
              }
            }
            return !0;
          }
          function _hasOuterBoundaryEdgeImplementation_(_input_97, _input_98, _input_99) {
            return _input_97.some(function (_input_95, _input_96) {
              var _local_154 = _input_97[(_input_96 + 1) % _input_97.length];
              return _input_98.some(function (_input_93, _input_94) {
                var _local_148 = _input_98[(_input_94 + 1) % _input_98.length];
                var _local_149 = _local_148.x - _input_93.x;
                var _local_150 = _local_148.y - _input_93.y;
                var _local_151 = Math.hypot(_local_149, _local_150);
                if (_local_151 <= _input_99) return !1;
                var _local_152 = function (_input_92) {
                  return Math.abs((_input_92.x - _input_93.x) * _local_150 - (_input_92.y - _input_93.y) * _local_149) / _local_151;
                };
                if (_local_152(_input_95) > _input_99 || _local_152(_local_154) > _input_99) return !1;
                var _local_153 = function (_input_91) {
                  return ((_input_91.x - _input_93.x) * _local_149 + (_input_91.y - _input_93.y) * _local_150) / _local_151;
                };
                return Math.min(_local_151, Math.max(_local_153(_input_95), _local_153(_local_154))) - Math.max(0, Math.min(_local_153(_input_95), _local_153(_local_154))) > _input_99;
              });
            });
          }
          function _distanceToOutlineImplementation_(_input_89, _input_90) {
            var _local_147 = Number.POSITIVE_INFINITY;
            _input_90.forEach(function (_input_87, _input_88) {
              var _local_142 = _input_90[(_input_88 + 1) % _input_90.length];
              var _local_143 = _local_142.x - _input_87.x;
              var _local_144 = _local_142.y - _input_87.y;
              var _local_145 = _local_143 * _local_143 + _local_144 * _local_144;
              var _local_146 = _local_145 ? Math.max(0, Math.min(1, ((_input_89.x - _input_87.x) * _local_143 + (_input_89.y - _input_87.y) * _local_144) / _local_145)) : 0;
              _local_147 = Math.min(_local_147, Math.hypot(_input_89.x - _input_87.x - _local_143 * _local_146, _input_89.y - _input_87.y - _local_144 * _local_146));
            });
            return _local_147;
          }
          function _getSignedAreaImplementation_(_input_86) {
            for (var _local_138 = 0, _local_139 = 0; _local_139 < _input_86.length; _local_139++) {
              var _local_140 = _input_86[_local_139];
              var _local_141 = _input_86[(_local_139 + 1) % _input_86.length];
              _local_138 += _local_140.x * _local_141.y - _local_141.x * _local_140.y;
            }
            return .5 * _local_138;
          }
          function _getPolygonCenterImplementation_(_input_85) {
            var _local_127 = this.getSignedArea(_input_85);
            if (1e-6 > Math.abs(_local_127)) {
              for (var _local_128, _local_129 = new _local_244(), _local_130 = _local_242(_input_85); !(_local_128 = _local_130()).done;) {
                var _local_131 = _local_128.value;
                _local_129.x += _local_131.x;
                _local_129.y += _local_131.y;
              }
              _local_129.multiplyScalar(1 / _input_85.length);
              return _local_129;
            }
            for (var _local_132 = 0, _local_133 = 0, _local_134 = 0; _local_134 < _input_85.length; _local_134++) {
              var _local_135 = _input_85[_local_134];
              var _local_136 = _input_85[(_local_134 + 1) % _input_85.length];
              var _local_137 = _local_135.x * _local_136.y - _local_136.x * _local_135.y;
              _local_132 += (_local_135.x + _local_136.x) * _local_137;
              _local_133 += (_local_135.y + _local_136.y) * _local_137;
            }
            return new _local_244(_local_132 / (6 * _local_127), _local_133 / (6 * _local_127));
          }
          function _getBoundsImplementation_(_input_84) {
            for (var _local_120, _local_121 = Number.POSITIVE_INFINITY, _local_122 = Number.NEGATIVE_INFINITY, _local_123 = Number.POSITIVE_INFINITY, _local_124 = Number.NEGATIVE_INFINITY, _local_125 = _local_242(_input_84); !(_local_120 = _local_125()).done;) {
              var _local_126 = _local_120.value;
              _local_121 = Math.min(_local_121, _local_126.x);
              _local_122 = Math.max(_local_122, _local_126.x);
              _local_123 = Math.min(_local_123, _local_126.y);
              _local_124 = Math.max(_local_124, _local_126.y);
            }
            return {
              minX: _local_121,
              maxX: _local_122,
              minY: _local_123,
              maxY: _local_124
            };
          }
          function _normalizeOutlineImplementation_(_input_83) {
            if (!_input_83 || _input_83.length < 3) return null;
            var _local_117 = this.getBounds(_input_83);
            var _local_118 = .5 * Math.max(_local_117.maxX - _local_117.minX, _local_117.maxY - _local_117.minY);
            if (!(_local_118 > 0)) return null;
            var _local_119 = new _local_244(.5 * (_local_117.minX + _local_117.maxX), .5 * (_local_117.minY + _local_117.maxY));
            return {
              outline: _input_83.map(function (_input_82) {
                return new _local_244((_input_82.x - _local_119.x) / _local_118, (_input_82.y - _local_119.y) / _local_118);
              }),
              center: _local_119,
              scale: _local_118
            };
          }
          function _createSitesInOutlineImplementation_(_input_78, _input_79, _input_80, _input_81) {
            var _local_101 = this;
            if (void 0 === _input_81) {
              _input_81 = !1;
            }
            var _local_102 = this.getBounds(_input_79);
            var _local_103 = [];
            var _local_104 = Math.max(.01, Math.abs(this.getSignedArea(_input_79)));
            var _local_105 = Math.sqrt(_local_104 / _input_78);
            if (_input_81) {
              for (var _local_106 = 0; _local_106 < 2e3 * _input_78; _local_106++) {
                var _local_107 = new _local_244(_local_102.minX + _input_80() * (_local_102.maxX - _local_102.minX), _local_102.minY + _input_80() * (_local_102.maxY - _local_102.minY));
                var _local_108 = this.distanceToOutline(_local_107, _input_79);
                if (this.isPointInPolygon(_local_107, _input_79) && _local_108 > .12 * _local_105 && _local_108 < .8 * _local_105) {
                  _local_103.push(_local_107);
                  break;
                }
              }
              if (!_local_103.length) return [];
            } else {
              var _local_109 = this.getPolygonCenter(_input_79);
              if (this.isPointInPolygon(_local_109, _input_79)) {
                var _local_110 = new _local_244(_local_109.x + .02 * (_input_80() - .5), _local_109.y + .02 * (_input_80() - .5));
                _local_103.push(this.isPointInPolygon(_local_110, _input_79) ? _local_110 : _local_109);
              }
            }
            for (var _local_111 = Math.max(.08, Math.min(.22, .9 * Math.sqrt(_local_104 / _input_78))), _local_112 = _input_81 ? 1.7 * _local_105 : _local_111, _local_113 = 0, _local_114 = 150 * _input_78, _local_115 = 20 * _local_114, _local_116 = 0; _local_103.length < _input_78;) (function () {
              _local_116++;
              var _local_100 = new _local_244(_local_102.minX + _input_80() * (_local_102.maxX - _local_102.minX), _local_102.minY + _input_80() * (_local_102.maxY - _local_102.minY));
              if (_local_101.isPointInPolygon(_local_100, _input_79) && _local_103.every(function (_input_76, _input_77) {
                return _local_244.distance(_input_76, _local_100) > (_input_81 && 0 === _input_77 ? _local_112 : _local_111);
              })) {
                _local_103.push(_local_100);
                return _local_113 = 0;
              }
              if ((_local_113 += 1) >= _local_114) {
                _local_111 *= .97;
                _local_112 *= .97;
                _local_113 = 0;
              }
              if (_local_116 >= _local_115) {
                _local_111 = 0;
                _local_112 = 0;
                _local_113 = 0;
                _local_116 = 0;
              }
            })();
            return _local_103;
          }
          function _createIrregularPiecesByOutlineImplementation_(_input_70, _input_71, _input_72, _input_73, _input_74, _input_75) {
            var _local_94 = this;
            if (void 0 === _input_74) {
              _input_74 = !1;
            }
            if (void 0 === _input_75) {
              _input_75 = this.createSeededRandom(_input_72);
            }
            var _local_95 = this.createSitesInOutline(_input_70, _input_71, _input_75, _input_74);
            if (!_local_95.length) return [];
            var _local_96 = _local_95.map(function (_input_68, _input_69) {
              for (var _local_92 = _input_71.map(function (_input_67) {
                  return _input_67.clone();
                }), _local_93 = 0; _local_93 < _local_95.length && _local_92.length; _local_93++) {
                if (_input_69 !== _local_93) {
                  _local_92 = _local_94.clipToBisector(_local_92, _input_68, _local_95[_local_93]);
                }
              }
              return _local_92;
            });
            var _local_97 = this.createEdgeOwners(_local_96);
            var _local_98 = this.createNeighbors(_local_97, _local_96.length, _input_73);
            var _local_99 = this.createJaggedEdges(_local_97);
            return _input_74 && _local_96[0].filter(function (_input_65, _input_66) {
              return _local_99.has(_local_94.edgeKey(_input_65, _local_96[0][(_input_66 + 1) % _local_96[0].length]));
            }).length < 2 ? [] : _local_96.map(function (_input_63, _input_64) {
              var _local_91 = [];
              _input_63.forEach(function (_input_61, _input_62) {
                var _local_88 = _input_63[(_input_62 + 1) % _input_63.length];
                _local_91.push(_input_61.clone());
                var _local_89 = _local_99.get(_local_94.edgeKey(_input_61, _local_88));
                if (_local_89) {
                  var _local_90 = _local_94.pointKey(_input_61) === _local_89.startKey ? _local_89.points : [].concat(_local_89.points).reverse();
                  _local_91.push.apply(_local_91, _local_90.map(function (_input_60) {
                    return _input_60.clone();
                  }));
                }
              });
              return {
                polygon: _local_91.map(function (_input_59) {
                  return _input_59.clone();
                }),
                neighbors: Array.from(_local_98[_input_64])
              };
            });
          }
          function _createIrregularPiecesImplementation_(_input_56, _input_57, _input_58) {
            var _local_87 = Array.from({
              length: 288
            }, function (_input_54, _input_55) {
              var _local_86 = _local_241 - _input_55 * _local_240 / 288;
              return new _local_244(Math.cos(_local_86), Math.sin(_local_86));
            });
            return this.createIrregularPiecesByOutline(_input_56, _local_87, _input_58, 3 / _input_57).map(function (_input_53) {
              return {
                polygon: _input_53.polygon.map(function (_input_52) {
                  return new _local_244(_input_52.x * _input_57, _input_52.y * _input_57);
                }),
                neighbors: _input_53.neighbors
              };
            });
          }
          function _createSixPiecesImplementation_(_input_51) {
            var _local_83 = this;
            var _local_84 = _local_240 / 6;
            var _local_85 = this.createCrackRays(6, _input_51);
            return _local_85.map(function (_input_49, _input_50) {
              var _local_81 = (_input_50 + 1) % 6;
              var _local_82 = _local_241 - _input_50 * _local_84;
              return {
                polygon: _local_83.createPiecePolygon(_input_49, _local_85[_local_81], _local_82, _local_82 - _local_84, _input_51),
                neighbors: [(_input_50 + 6 - 1) % 6, _local_81]
              };
            });
          }
          function _convertColliderPointToMapImplementation_(_input_45, _input_46, _input_47, _input_48) {
            if (void 0 === _input_48 && (_input_48 = !1), _input_48) {
              var _local_76 = _local_245.transformMat4(new _local_245(), new _local_245(_input_46.x, _input_46.y, 0), _input_45.worldMatrix);
              var _local_77 = _input_47.convertToNodeSpaceAR(_local_76);
              return new _local_244(_local_77.x, _local_77.y);
            }
            var _local_78 = _input_45.getComponent(_local_246);
            if (!_local_78) return _input_46.clone();
            var _local_79 = _local_78.convertToWorldSpaceAR(new _local_245(_input_46.x, _input_46.y, 0));
            var _local_80 = _input_47.convertToNodeSpaceAR(_local_79);
            return new _local_244(_local_80.x, _local_80.y);
          }
          function _createPolygonOutlineImplementation_(_input_42, _input_43, _input_44) {
            var _local_73 = this;
            if (void 0 === _input_44) {
              _input_44 = !1;
            }
            var _local_74 = _input_42.points;
            if (!_local_74 || _local_74.length < 3) return [];
            var _local_75 = _input_42.offset;
            return _local_74.map(function (_input_41) {
              return _local_73.convertColliderPointToMap(_input_42.node, new _local_244(_input_41.x + _local_75.x, _input_41.y + _local_75.y), _input_43, _input_44);
            });
          }
          function _createCircleOutlineImplementation_(_input_38, _input_39, _input_40) {
            if (void 0 === _input_40) {
              _input_40 = !1;
            }
            var _local_68 = _input_38.radius;
            if (!(_local_68 > 0)) return [];
            for (var _local_69 = _input_38.offset, _local_70 = [], _local_71 = 0; _local_71 < 96; _local_71++) {
              var _local_72 = _local_241 - _local_71 * _local_240 / 96;
              _local_70.push(this.convertColliderPointToMap(_input_38.node, new _local_244(_local_69.x + Math.cos(_local_72) * _local_68, _local_69.y + Math.sin(_local_72) * _local_68), _input_39, _input_40));
            }
            return _local_70;
          }
          function _createBreakHolesImplementation_(_input_36, _input_37) {
            for (var _local_61, _local_62 = [], _local_63 = _local_242((null == _input_36 ? void 0 : _input_36.holeCircleColliders) || []); !(_local_61 = _local_63()).done;) {
              var _local_64 = _local_61.value;
              if (_local_64) {
                _local_62.push(this.createCircleOutline(_local_64, _input_37, !0));
              }
            }
            for (var _local_65, _local_66 = _local_242((null == _input_36 ? void 0 : _input_36.holePolygonColliders) || []); !(_local_65 = _local_66()).done;) {
              var _local_67 = _local_65.value;
              if (_local_67) {
                _local_62.push(this.createPolygonOutline(_local_67, _input_37, !0));
              }
            }
            return _local_62;
          }
          function _createBreakOutlineImplementation_(_input_34, _input_35) {
            var _local_56;
            var _local_57;
            var _local_58 = !!(null != _input_34 && null != (_local_56 = _input_34.holeCircleColliders) && _local_56.some(Boolean) || null != _input_34 && null != (_local_57 = _input_34.holePolygonColliders) && _local_57.some(Boolean));
            var _local_59 = null == _input_34 ? void 0 : _input_34.circleCollider;
            if (_local_59) return this.createCircleOutline(_local_59, _input_35, _local_58);
            var _local_60 = null == _input_34 ? void 0 : _input_34.polygonCollider;
            return _local_60 ? this.createPolygonOutline(_local_60, _input_35, _local_58) : [];
          }
          function _limitPiecePolygonsImplementation_(_input_33) {
            for (var _local_55 = this; _input_33.some(function (_input_32) {
              return _input_32.polygon.length > _local_239;
            });) (function () {
              var _local_25 = new Map();
              _input_33.forEach(function (_input_30, _input_31) {
                _input_30.polygon.forEach(function (_input_28, _input_29) {
                  var _local_23 = _local_55.pointKey(_input_28);
                  var _local_24 = _local_25.get(_local_23) || [];
                  _local_24.push({
                    pieceId: _input_31,
                    index: _input_29
                  });
                  _local_25.set(_local_23, _local_24);
                });
              });
              for (var _local_26 = null, _local_27 = Number.POSITIVE_INFINITY, _local_28 = 0; _local_28 < _input_33.length; _local_28++) {
                var _local_29 = _input_33[_local_28].polygon;
                if (!(_local_29.length <= _local_239)) for (var _local_30 = 0; _local_30 < _local_29.length; _local_30++) {
                  var _local_31 = _local_25.get(_local_55.pointKey(_local_29[_local_30]));
                  if (!(_local_31.length > 2 || _local_31.some(function (_input_27) {
                    return _input_33[_input_27.pieceId].polygon.length <= 3;
                  }))) {
                    if (2 === _local_31.length) {
                      var _local_32 = _local_31[0];
                      var _local_33 = _local_31[1];
                      var _local_34 = _input_33[_local_32.pieceId].polygon;
                      var _local_35 = _input_33[_local_33.pieceId].polygon;
                      if (_local_55.pointKey(_local_34[(_local_32.index + 1) % _local_34.length]) !== _local_55.pointKey(_local_35[(_local_33.index + _local_35.length - 1) % _local_35.length]) || _local_55.pointKey(_local_34[(_local_32.index + _local_34.length - 1) % _local_34.length]) !== _local_55.pointKey(_local_35[(_local_33.index + 1) % _local_35.length])) continue;
                    }
                    for (var _local_36, _local_37 = 0, _local_38 = _local_242(_local_31); !(_local_36 = _local_38()).done;) {
                      var _local_39 = _local_36.value;
                      var _local_40 = _input_33[_local_39.pieceId].polygon;
                      var _local_41 = _local_40[(_local_39.index + _local_40.length - 1) % _local_40.length];
                      var _local_42 = _local_40[_local_39.index];
                      var _local_43 = _local_40[(_local_39.index + 1) % _local_40.length];
                      _local_37 += Math.abs((_local_42.x - _local_41.x) * (_local_43.y - _local_41.y) - (_local_42.y - _local_41.y) * (_local_43.x - _local_41.x));
                    }
                    if (_local_37 < _local_27) {
                      _local_27 = _local_37;
                      _local_26 = _local_31;
                    }
                  }
                }
              }
              if (!_local_26) for (var _local_44 = _input_33.findIndex(function (_input_26) {
                  return _input_26.polygon.length > _local_239;
                }), _local_45 = _input_33[_local_44].polygon, _local_46 = Number.POSITIVE_INFINITY, _local_47 = 0; _local_47 < _local_45.length; _local_47++) {
                var _local_48 = _local_45[(_local_47 + _local_45.length - 1) % _local_45.length];
                var _local_49 = _local_45[_local_47];
                var _local_50 = _local_45[(_local_47 + 1) % _local_45.length];
                var _local_51 = Math.abs((_local_49.x - _local_48.x) * (_local_50.y - _local_48.y) - (_local_49.y - _local_48.y) * (_local_50.x - _local_48.x));
                if (_local_51 < _local_46) {
                  _local_46 = _local_51;
                  _local_26 = [{
                    pieceId: _local_44,
                    index: _local_47
                  }];
                }
              }
              for (var _local_52, _local_53 = _local_242(_local_26); !(_local_52 = _local_53()).done;) {
                var _local_54 = _local_52.value;
                _input_33[_local_54.pieceId].polygon.splice(_local_54.index, 1);
              }
            })();
            return _input_33;
          }
          function _createPiecesByOutlineImplementation_(_input_21, _input_22, _input_23, _input_24, _input_25) {
            var _local_1 = this;
            if (void 0 === _input_24) {
              _input_24 = [];
            }
            if (void 0 === _input_25) {
              _input_25 = !1;
            }
            var _local_10 = this.normalizeOutline(_input_22);
            if (!_local_10) return [];
            var _local_11 = Math.max(6, Math.min(60, Math.round(_input_21)));
            var _local_12 = 3 / _local_10.scale;
            var _local_13 = 2 * (Math.abs(this.getSignedArea(_input_22)) - _input_24.reduce(function (_input_19, _input_20) {
              return _input_19 + Math.abs(_local_1.getSignedArea(_input_20));
            }, 0)) / _local_11;
            var _local_14 = function (_input_18) {
              return Math.abs(_local_1.getSignedArea(_input_18.polygon)) > _local_13 && _local_1.hasOuterBoundaryEdge(_input_18.polygon, _input_22, 1e-5 * _local_10.scale) && _input_18.polygon.length >= 6 && _local_1.isSimplePolygon(_input_18.polygon);
            };
            if (_input_24.length) {
              var _local_15 = _input_24.map(function (_input_17) {
                return _input_17.map(function (_input_16) {
                  return new _local_244((_input_16.x - _local_10.center.x) / _local_10.scale, (_input_16.y - _local_10.center.y) / _local_10.scale);
                });
              });
              try {
                for (var _local_16, _local_17 = null, _local_18 = 0; _local_18 < (_input_25 ? 24 : 1); _local_18++) if (_local_16 = function () {
                  var _local_4 = _input_25 ? _input_23 + Math.imul(_local_18, 2654435769) >>> 0 : _input_23;
                  try {
                    var _local_5 = _local_247.partitionPolygonWithHoles(_local_10.outline, _local_15, _local_11, _local_4, _local_239, _local_12);
                    var _local_6 = _local_247.addJaggedEdgesToPartition(_local_5, _local_10.outline, _local_15, _local_239);
                    var _local_7 = _local_6.map(function (_input_15) {
                      return {
                        polygon: _input_15.polygon.map(function (_input_14) {
                          return new _local_244(_input_14.x * _local_10.scale + _local_10.center.x, _input_14.y * _local_10.scale + _local_10.center.y);
                        }),
                        neighbors: _input_15.neighbors
                      };
                    });
                    if (!_input_25) return {
                      v: _local_7
                    };
                    var _local_8 = _local_7.findIndex(function (_input_12, _input_13) {
                      return _local_6[_input_13].polygon.length >= _local_5[_input_13].polygon.length + 4 && _local_14(_input_12);
                    });
                    if (_local_8 >= 0) {
                      var _local_9 = [_local_8].concat(_local_7.map(function (_input_10, _input_11) {
                        return _input_11;
                      }).filter(function (_input_1) {
                        return _input_1 !== _local_8;
                      }));
                      var _local_0 = new Map(_local_9.map(function (_input_9, _input_0) {
                        return [_input_9, _input_0];
                      }));
                      return {
                        v: _local_9.map(function (_input_8) {
                          return {
                            polygon: _local_7[_input_8].polygon,
                            neighbors: _local_7[_input_8].neighbors.map(function (_input_7) {
                              return _local_0.get(_input_7);
                            })
                          };
                        })
                      };
                    }
                  } catch (_local_3) {
                    if (!_input_25) throw _local_3;
                    _local_17 = _local_3;
                  }
                }()) return _local_16.v;
                throw Error("No valid first piece after 24 attempts. " + (_local_17 || ""));
              } catch (_local_2) {
                console.error("[gamePiecePolygon] Hole partition failed", {
                  seed: _input_23,
                  pieceCount: _local_11,
                  outlinePoints: _input_22.length,
                  holePoints: _input_24.map(function (_input_6) {
                    return _input_6.length;
                  }),
                  error: _local_2
                });
                return [];
              }
            }
            for (var _local_19 = this.createSeededRandom(_input_23), _local_20 = 0; _local_20 < (_input_25 ? 120 : 1); _local_20++) {
              var _local_21 = this.createIrregularPiecesByOutline(_local_11, _local_10.outline, _input_23, _local_12, _input_25, _local_19);
              if (_local_21.length) {
                var _local_22 = this.limitPiecePolygons(_local_21.map(function (_input_5) {
                  return {
                    polygon: _input_5.polygon.map(function (_input_4) {
                      return new _local_244(_input_4.x * _local_10.scale + _local_10.center.x, _input_4.y * _local_10.scale + _local_10.center.y);
                    }),
                    neighbors: _input_5.neighbors
                  };
                }));
                if (!_input_25 || _local_22.length === _local_11 && _local_14(_local_22[0])) return _local_22;
              }
            }
            console.error("[gamePiecePolygon] No valid large first piece", {
              seed: _input_23,
              pieceCount: _local_11
            });
            return [];
          }
          function _createPiecesImplementation_(_input_, _input_2, _input_3) {
            var _local_ = Math.max(6, Math.min(60, Math.round(_input_)));
            return 6 === _local_ ? this.limitPiecePolygons(this.createSixPieces(_input_2)) : this.limitPiecePolygons(this.createIrregularPieces(_local_, _input_2, _input_3));
          }
          function _e_() {}
          var _local_238 = _e_.prototype;
          _local_238.createPieces = _createPiecesImplementation_;
          _local_238.createPiecesByOutline = _createPiecesByOutlineImplementation_;
          _local_238.limitPiecePolygons = _limitPiecePolygonsImplementation_;
          _local_238.createBreakOutline = _createBreakOutlineImplementation_;
          _local_238.createBreakHoles = _createBreakHolesImplementation_;
          _local_238.createCircleOutline = _createCircleOutlineImplementation_;
          _local_238.createPolygonOutline = _createPolygonOutlineImplementation_;
          _local_238.convertColliderPointToMap = _convertColliderPointToMapImplementation_;
          _local_238.createSixPieces = _createSixPiecesImplementation_;
          _local_238.createIrregularPieces = _createIrregularPiecesImplementation_;
          _local_238.createIrregularPiecesByOutline = _createIrregularPiecesByOutlineImplementation_;
          _local_238.createSitesInOutline = _createSitesInOutlineImplementation_;
          _local_238.normalizeOutline = _normalizeOutlineImplementation_;
          _local_238.getBounds = _getBoundsImplementation_;
          _local_238.getPolygonCenter = _getPolygonCenterImplementation_;
          _local_238.getSignedArea = _getSignedAreaImplementation_;
          _local_238.distanceToOutline = _distanceToOutlineImplementation_;
          _local_238.hasOuterBoundaryEdge = _hasOuterBoundaryEdgeImplementation_;
          _local_238.isSimplePolygon = _isSimplePolygonImplementation_;
          _local_238.isPointInPolygon = _isPointInPolygonImplementation_;
          _local_238.clipToBisector = _clipToBisectorImplementation_;
          _local_238.createEdgeOwners = _createEdgeOwnersImplementation_;
          _local_238.createNeighbors = _createNeighborsImplementation_;
          _local_238.sharedCollinearLength = _sharedCollinearLengthImplementation_;
          _local_238.createJaggedEdges = _createJaggedEdgesImplementation_;
          _local_238.createCrackRays = _createCrackRaysImplementation_;
          _local_238.createPiecePolygon = _createPiecePolygonImplementation_;
          _local_238.pointOnRay = _pointOnRayImplementation_;
          _local_238.pointKey = _pointKeyImplementation_;
          _local_238.edgeKey = _edgeKeyImplementation_;
          _local_238.createSeededRandom = _createSeededRandomImplementation_;
          return _e_;
        }())());
        _local_243._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/pieceHolePartition.ts
window.__heyiheRuntimeModules.registerModule103 = function (System, _input_174) {
  "use strict";

  System.register("chunks:///_virtual/pieceHolePartition.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (_input_173) {
    var _local_289;
    var _local_290;
    return {
      setters: [function (_input_172) {
        _local_289 = _input_172.createForOfIteratorHelperLoose;
      }, function (_input_171) {
        _local_290 = _input_171.cclegacy;
      }],
      execute: function () {
        _local_290._RF.push({}, "a208bfiXZZJbpthSnPuhJrF", "pieceHolePartition", void 0);
        _input_173("pieceHolePartition", new (function () {
          function _partitionPolygonWithHolesImplementation_(_input_165, _input_166, _input_167, _input_168, _input_169, _input_170) {
            var _local_277 = this;
            if (void 0 === _input_170 && (_input_170 = 0), !Number.isInteger(_input_167) || _input_167 < 1 || !Number.isInteger(_input_169) || _input_169 < 3) throw Error("Invalid piece count or vertex limit.");
            var _local_278 = this.cleanRing(_input_165);
            var _local_279 = _input_166.map(function (_input_164) {
              return _local_277.cleanRing(_input_164);
            });
            var _local_280 = this.createSolidCells(_local_278, _local_279);
            var _local_281 = _local_280.reduce(function (_input_162, _input_163) {
              return _input_162 + _local_277.signedArea(_input_163);
            }, 0);
            if (!_local_280.length || _local_281 <= 1e-18) throw Error("Holes remove the entire outline.");
            var _local_282 = this.domainLimits(this.conformRegions(_local_280.map(function (_input_161) {
              return _local_277.region(_input_161, -1);
            })));
            if (_local_282.components > _input_167) throw Error(_local_282.components + " disconnected solid regions cannot form " + _input_167 + " connected pieces.");
            var _local_283 = _local_282.vertices + 2 * (_input_167 - _local_282.components + _local_282.holes);
            if (_local_283 > _input_167 * _input_169) throw Error("Boundary needs at least " + _local_283 + " total vertices; " + _input_167 + " pieces allow only " + _input_167 * _input_169 + ".");
            for (var _local_284, _local_285 = _local_280.reduce(function (_input_159, _input_160) {
                return _input_159.concat(_local_277.triangles(_input_160));
              }, []), _local_286 = Error("No valid partition found."), _local_287 = 0; _local_287 < 6; _local_287++) if (_local_284 = function () {
              try {
                var _local_246 = _local_277.seededRandom(_input_168 + Math.imul(_local_287, 2654435769));
                var _local_247 = _local_277.sampleSites(_local_285, _input_167, _local_246);
                var _local_248 = [];
                _local_247.forEach(function (_input_157, _input_158) {
                  for (var _local_240, _local_241 = _local_277.voronoiCell(_input_157, _local_247), _local_242 = !1, _local_243 = _local_289(_local_280); !(_local_240 = _local_243()).done;) {
                    var _local_244 = _local_240.value;
                    var _local_245 = _local_277.intersectConvex(_local_244, _local_241);
                    if (_local_245.length) {
                      _local_248.push(_local_277.region(_local_245, _input_158));
                      _local_242 = !0;
                    }
                  }
                  if (!_local_242) throw Error("A sampled Voronoi cell is empty.");
                });
                var _local_249 = _local_277.conformRegions(_local_248);
                var _local_250 = _local_277.mergeToCount(_local_249, _input_167, _input_169, _local_281);
                _local_277.verifyPartition(_local_250, _local_249, _local_281);
                var _local_251 = _local_277.simplifyPartition(_local_250);
                if (_local_251.some(function (_input_156) {
                  return _input_156.polygon.length > _input_169 || !_local_277.isSimple(_input_156.polygon);
                })) throw Error("A simplified piece exceeds the vertex limit or is not a simple polygon.");
                if (Math.abs(_local_251.reduce(function (_input_154, _input_155) {
                  return _input_154 + _input_155.area;
                }, 0) - _local_281) > Math.max(1e-18, 1e-8 * _local_281)) throw Error("Removing subdivision points changed the solid area.");
                for (var _local_252, _local_253 = _local_251.map(function () {
                    return new Set();
                  }), _local_254 = _local_277.topology(_local_251), _local_255 = [], _local_256 = _local_289(_local_254.ids); !(_local_252 = _local_256()).done;) {
                  var _local_257 = _local_252.value;
                  var _local_258 = _local_257[0];
                  _local_255[_local_257[1]] = _local_258;
                }
                for (var _local_259, _local_260 = new Map(), _local_261 = _local_289(_local_254.edges); !(_local_259 = _local_261()).done;) {
                  var _local_262 = _local_259.value;
                  var _local_263 = _local_262[0];
                  var _local_264 = _local_262[1];
                  if (2 === _local_264.length) {
                    var _local_265 = _local_263.split(":").map(Number);
                    var _local_266 = _local_265[0];
                    var _local_267 = _local_265[1];
                    var _local_268 = _local_255[_local_266];
                    var _local_269 = _local_255[_local_267];
                    var _local_270 = Math.min(_local_264[0], _local_264[1]);
                    var _local_271 = Math.max(_local_264[0], _local_264[1]);
                    var _local_272 = _local_270 + ":" + _local_271;
                    var _local_273 = _local_260.get(_local_272) || {
                      firstId: _local_270,
                      secondId: _local_271,
                      length: 0
                    };
                    _local_273.length += _local_277.distance(_local_268, _local_269);
                    _local_260.set(_local_272, _local_273);
                  }
                }
                for (var _local_274, _local_275 = _local_289(_local_260.values()); !(_local_274 = _local_275()).done;) {
                  var _local_276 = _local_274.value;
                  if (_local_276.length > _input_170) {
                    _local_253[_local_276.firstId].add(_local_276.secondId);
                    _local_253[_local_276.secondId].add(_local_276.firstId);
                  }
                }
                return {
                  v: _local_251.map(function (_input_152, _input_153) {
                    return {
                      polygon: _input_152.polygon.map(function (_input_151) {
                        return {
                          x: _input_151.x,
                          y: _input_151.y
                        };
                      }),
                      neighbors: Array.from(_local_253[_input_153]).sort(function (_input_149, _input_150) {
                        return _input_149 - _input_150;
                      })
                    };
                  })
                };
              } catch (_local_239) {
                _local_286 = _input_174._(_local_239, Error) ? _local_239 : Error(String(_local_239));
              }
            }()) return _local_284.v;
            throw Error("Hole partition failed after 6 attempts: " + _local_286.message);
          }
          function _verifyPartitionImplementation_(_input_146, _input_147, _input_148) {
            var _local_235 = this;
            if (_input_146.some(function (_input_145) {
              return !_local_235.isSimple(_input_145.polygon);
            })) throw Error("A piece is not a renderable simple polygon.");
            var _local_236 = this.topology(_input_147).ids;
            var _local_237 = this.boundaryBalance(_input_147, _local_236);
            var _local_238 = this.boundaryBalance(_input_146, _local_236);
            if (Math.abs(_input_146.reduce(function (_input_143, _input_144) {
              return _input_143 + _input_144.area;
            }, 0) - _input_148) > Math.max(1e-18, 1e-8 * _input_148) || _local_237.size !== _local_238.size || Array.from(_local_237).some(function (_input_142) {
              var _local_233 = _input_142[0];
              var _local_234 = _input_142[1];
              return _local_238.get(_local_233) !== _local_234;
            })) throw Error("Pieces overlap, leave gaps, or extend into a hole.");
          }
          function _boundaryBalanceImplementation_(_input_140, _input_141) {
            for (var _local_226, _local_227 = new Map(), _local_228 = _local_289(_input_140); !(_local_226 = _local_228()).done;) (function () {
              var _local_225 = _local_226.value;
              _local_225.polygon.forEach(function (_input_138, _input_139) {
                var _local_222 = _input_141.get(_input_138);
                var _local_223 = _input_141.get(_local_225.polygon[(_input_139 + 1) % _local_225.polygon.length]);
                var _local_224 = _local_222 < _local_223 ? _local_222 + ":" + _local_223 : _local_223 + ":" + _local_222;
                _local_227.set(_local_224, (_local_227.get(_local_224) || 0) + (_local_222 < _local_223 ? 1 : -1));
              });
            })();
            for (var _local_229, _local_230 = _local_289(_local_227); !(_local_229 = _local_230()).done;) {
              var _local_231 = _local_229.value;
              var _local_232 = _local_231[0];
              if (!_local_231[1]) {
                _local_227.delete(_local_232);
              }
            }
            return _local_227;
          }
          function _domainLimitsImplementation_(_input_137) {
            for (var _local_206, _local_207 = this.topology(_input_137), _local_208 = _local_207.ids, _local_209 = _local_207.edges, _local_210 = _input_137.map(function () {
                return [];
              }), _local_211 = new Map(), _local_212 = _local_289(_local_209); !(_local_206 = _local_212()).done;) (function () {
              var _local_202 = _local_206.value;
              var _local_203 = _local_202[0];
              var _local_204 = _local_202[1];
              if (2 === _local_204.length) {
                _local_210[_local_204[0]].push(_local_204[1]);
                _local_210[_local_204[1]].push(_local_204[0]);
              } else {
                if (1 !== _local_204.length) throw Error("Solid decomposition has a non-manifold edge.");
                var _local_205 = _input_137[_local_204[0]];
                _local_205.polygon.forEach(function (_input_135, _input_136) {
                  var _local_199 = _local_205.polygon[(_input_136 + 1) % _local_205.polygon.length];
                  var _local_200 = _local_208.get(_input_135);
                  var _local_201 = _local_208.get(_local_199);
                  if ((_local_200 < _local_201 ? _local_200 + ":" + _local_201 : _local_201 + ":" + _local_200) === _local_203) {
                    _local_211.set(_input_135, [].concat(_local_211.get(_input_135) || [], [_local_199]));
                    _local_211.set(_local_199, [].concat(_local_211.get(_local_199) || [], [_input_135]));
                  }
                });
              }
            })();
            var _local_213 = 0;
            var _local_214 = new Set();
            _input_137.forEach(function (_input_133, _input_134) {
              if (!_local_214.has(_input_134)) {
                _local_213++;
                var _local_195 = [_input_134];
                for (_local_214.add(_input_134); _local_195.length;) for (var _local_196, _local_197 = _local_289(_local_210[_local_195.pop()]); !(_local_196 = _local_197()).done;) {
                  var _local_198 = _local_196.value;
                  if (!_local_214.has(_local_198)) {
                    _local_214.add(_local_198);
                    _local_195.push(_local_198);
                  }
                }
              }
            });
            for (var _local_215, _local_216 = 0, _local_217 = _local_289(_local_211); !(_local_215 = _local_217()).done;) {
              var _local_218 = _local_215.value;
              var _local_219 = _local_218[0];
              var _local_220 = _local_218[1];
              if (!(2 === _local_220.length && this.onSegment(_local_219, _local_220[0], _local_220[1]))) {
                _local_216++;
              }
            }
            var _local_221 = Math.max(0, _local_213 - _local_208.size + _local_209.size - _input_137.length);
            return {
              components: _local_213,
              holes: _local_221,
              vertices: _local_216
            };
          }
          function _simplifyPartitionImplementation_(_input_132) {
            for (var _local_191, _local_192 = this, _local_193 = new Map(), _local_194 = _local_289(_input_132); !(_local_191 = _local_194()).done;) (function () {
              var _local_190 = _local_191.value;
              _local_190.polygon.forEach(function (_input_130, _input_131) {
                var _local_188;
                var _local_189 = _local_192.onSegment(_input_130, _local_190.polygon[(_input_131 + _local_190.polygon.length - 1) % _local_190.polygon.length], _local_190.polygon[(_input_131 + 1) % _local_190.polygon.length]);
                _local_193.set(_input_130, (null == (_local_188 = _local_193.get(_input_130)) || _local_188) && _local_189);
              });
            })();
            return _input_132.map(function (_input_129) {
              return _local_192.region(_input_129.polygon.filter(function (_input_128) {
                return !_local_193.get(_input_128);
              }), _input_129.owner);
            });
          }
          function _mergeToCountImplementation_(_input_124, _input_125, _input_126, _input_127) {
            for (var _local_178 = this, _local_179 = _input_124.slice(), _local_180 = new WeakMap(); _local_179.length > _input_125;) {
              for (var _local_181, _local_182 = this.topology(_local_179), _local_183 = _local_182.ids, _local_184 = _local_182.edges, _local_185 = new Set(), _local_186 = null, _local_187 = _local_289(_local_184.values()); !(_local_181 = _local_187()).done;) (function () {
                var _local_166 = _local_181.value;
                if (2 === _local_166.length) {
                  var _local_167 = _local_166[0];
                  var _local_168 = _local_166[1];
                  var _local_169 = _local_167 + ":" + _local_168;
                  if (!_local_185.has(_local_169)) {
                    _local_185.add(_local_169);
                    var _local_170 = _local_179[_local_167];
                    var _local_171 = _local_179[_local_168];
                    var _local_172 = _local_180.get(_local_170);
                    if (!_local_172) {
                      _local_172 = new WeakMap();
                      _local_180.set(_local_170, _local_172);
                    }
                    var _local_173 = _local_172.get(_local_171);
                    if (void 0 === _local_173) {
                      var _local_174 = _local_178.merge(_local_170, _local_171, _local_183, _input_126);
                      if (_local_173 = null, _local_174) {
                        var _local_175 = _local_174.polygon.reduce(function (_input_121, _input_122, _input_123) {
                          return _input_121 + _local_178.distance(_input_122, _local_174.polygon[(_input_123 + 1) % _local_174.polygon.length]);
                        }, 0);
                        var _local_176 = _local_170.owner >= 0 && _local_170.owner === _local_171.owner;
                        var _local_177 = _local_174.area / (_input_127 / _input_125) + _local_175 * _local_175 / _local_174.area * .015 - (_local_176 ? 2 : 0);
                        _local_173 = {
                          region: _local_174,
                          cost: _local_177
                        };
                      }
                      _local_172.set(_local_171, _local_173);
                    }
                    if (_local_173 && (!_local_186 || _local_173.cost < _local_186.cost)) {
                      _local_186 = {
                        a: _local_167,
                        b: _local_168,
                        region: _local_173.region,
                        cost: _local_173.cost
                      };
                    }
                  }
                }
              })();
              if (!_local_186) throw Error("Cannot reduce " + _local_179.length + " simple regions to " + _input_125 + " with a " + _input_126 + "-vertex limit.");
              _local_179[_local_186.a] = _local_186.region;
              _local_179.splice(_local_186.b, 1);
            }
            if (_local_179.length !== _input_125) throw Error("Expected " + _input_125 + " regions, got " + _local_179.length + ".");
            return _local_179;
          }
          function _mergeImplementation_(_input_117, _input_118, _input_119, _input_120) {
            for (var _local_148 = new Map(), _local_149 = 0, _local_150 = [_input_117.polygon, _input_118.polygon]; _local_149 < _local_150.length; _local_149++) for (var _local_151 = _local_150[_local_149], _local_152 = 0; _local_152 < _local_151.length; _local_152++) {
              var _local_153 = _local_151[_local_152];
              var _local_154 = _local_151[(_local_152 + 1) % _local_151.length];
              var _local_155 = _input_119.get(_local_154) + ":" + _input_119.get(_local_153);
              if (_local_148.has(_local_155)) {
                _local_148.delete(_local_155);
              } else {
                _local_148.set(_input_119.get(_local_153) + ":" + _input_119.get(_local_154), [_local_153, _local_154]);
              }
            }
            if (_local_148.size < 3) return null;
            for (var _local_156, _local_157 = new Map(), _local_158 = _local_289(_local_148.values()); !(_local_156 = _local_158()).done;) {
              var _local_159 = _local_156.value;
              var _local_160 = _local_159[0];
              var _local_161 = _local_159[1];
              if (_local_157.has(_local_160)) return null;
              _local_157.set(_local_160, _local_161);
            }
            var _local_162 = _local_157.keys().next().value;
            var _local_163 = [];
            var _local_164 = _local_162;
            do {
              _local_163.push(_local_164);
              var _local_165 = _local_157.get(_local_164);
              if (!_local_165) return null;
              _local_157.delete(_local_164);
              _local_164 = _local_165;
            } while (_local_164 !== _local_162);
            return _local_157.size || this.simplifyRing(_local_163).length > _input_120 ? null : this.region(_local_163, _input_117.owner === _input_118.owner ? _input_117.owner : -1);
          }
          function _topologyImplementation_(_input_116) {
            var _local_146 = new Map();
            var _local_147 = new Map();
            _input_116.forEach(function (_input_114, _input_115) {
              _input_114.polygon.forEach(function (_input_113) {
                if (!_local_146.has(_input_113)) {
                  _local_146.set(_input_113, _local_146.size);
                }
              });
              _input_114.polygon.forEach(function (_input_111, _input_112) {
                var _local_142 = _local_146.get(_input_111);
                var _local_143 = _local_146.get(_input_114.polygon[(_input_112 + 1) % _input_114.polygon.length]);
                var _local_144 = _local_142 < _local_143 ? _local_142 + ":" + _local_143 : _local_143 + ":" + _local_142;
                var _local_145 = _local_147.get(_local_144) || [];
                _local_145.push(_input_115);
                _local_147.set(_local_144, _local_145);
              });
            });
            return {
              ids: _local_146,
              edges: _local_147
            };
          }
          function _conformRegionsImplementation_(_input_110) {
            var _local_134 = this;
            if (_input_110.length > 4e3) throw Error("Contour is too complex (" + _input_110.length + " atomic regions).");
            for (var _local_135, _local_136 = [], _local_137 = _local_289(_input_110); !(_local_135 = _local_137()).done;) {
              var _local_138 = _local_135.value;
              _local_138.polygon = _local_138.polygon.map(function (_input_109) {
                return _local_136.find(function (_input_108) {
                  return _local_134.samePoint(_input_109, _input_108);
                }) || (_local_136.push(_input_109), _input_109);
              });
            }
            for (var _local_139, _local_140 = [], _local_141 = _local_289(_input_110); !(_local_139 = _local_141()).done;) (function () {
              var _local_132 = _local_139.value;
              var _local_133 = [];
              _local_132.polygon.forEach(function (_input_106, _input_107) {
                var _local_130 = _local_132.polygon[(_input_107 + 1) % _local_132.polygon.length];
                _local_133.push(_input_106);
                var _local_131 = _local_136.filter(function (_input_105) {
                  return _input_105 !== _input_106 && _input_105 !== _local_130 && _local_134.onSegment(_input_105, _input_106, _local_130);
                });
                _local_131.sort(function (_input_103, _input_104) {
                  return _local_134.distance(_input_106, _input_103) - _local_134.distance(_input_106, _input_104);
                });
                _local_133.push.apply(_local_133, _local_131);
              });
              _local_140.push(_local_134.region(_local_133, _local_132.owner));
            })();
            if (_local_140.length > 4e3) throw Error("Contour is too complex (" + _local_140.length + " atomic regions).");
            return _local_140;
          }
          function _regionImplementation_(_input_101, _input_102) {
            return {
              polygon: _input_101,
              owner: _input_102,
              area: this.signedArea(_input_101)
            };
          }
          function _voronoiCellImplementation_(_input_99, _input_100) {
            for (var _local_123, _local_124 = [{
                x: -2,
                y: -2
              }, {
                x: 2,
                y: -2
              }, {
                x: 2,
                y: 2
              }, {
                x: -2,
                y: 2
              }], _local_125 = _local_289(_input_100); !(_local_123 = _local_125()).done;) {
              var _local_126 = _local_123.value;
              if (_local_126 !== _input_99) {
                var _local_127 = _local_126.x - _input_99.x;
                var _local_128 = _local_126.y - _input_99.y;
                var _local_129 = (_local_126.x * _local_126.x + _local_126.y * _local_126.y - _input_99.x * _input_99.x - _input_99.y * _input_99.y) / 2;
                _local_124 = this.clipHalfPlane(_local_124, _local_127, _local_128, _local_129);
              }
            }
            return _local_124;
          }
          function _sampleSitesImplementation_(_input_96, _input_97, _input_98) {
            for (var _local_117 = this, _local_118 = 0, _local_119 = _input_96.map(function (_input_95) {
                return _local_118 += _local_117.signedArea(_input_95);
              }), _local_120 = [], _local_121 = .5 * Math.sqrt(_local_118 / _input_97), _local_122 = 0; _local_120.length < _input_97 && _local_122 < 2e3 * _input_97; _local_122++) (function () {
              if (_local_122 > 0 && _local_122 % (40 * _input_97) == 0) {
                _local_121 *= .75;
              }
              var _local_112 = _input_98() * _local_118;
              var _local_113 = _input_96[_local_119.findIndex(function (_input_94) {
                return _input_94 > _local_112;
              })];
              var _local_114 = Math.sqrt(1e-6 + .999998 * _input_98());
              var _local_115 = 1e-6 + .999998 * _input_98();
              var _local_116 = {
                x: _local_113[0].x * (1 - _local_114) + _local_113[1].x * _local_114 * (1 - _local_115) + _local_113[2].x * _local_114 * _local_115,
                y: _local_113[0].y * (1 - _local_114) + _local_113[1].y * _local_114 * (1 - _local_115) + _local_113[2].y * _local_114 * _local_115
              };
              if (_local_120.every(function (_input_93) {
                return _local_117.distance(_input_93, _local_116) > Math.max(_local_121, 1e-8);
              })) {
                _local_120.push(_local_116);
              }
            })();
            if (_local_120.length !== _input_97) throw Error("Could not place " + _input_97 + " distinct sites in the solid region.");
            return _local_120;
          }
          function _seededRandomImplementation_(_input_92) {
            var _local_111 = _input_92 >>> 0;
            return function () {
              var _local_110 = Math.imul((_local_111 += 1831565813) ^ _local_111 >>> 15, 1 | _local_111);
              return (((_local_110 ^= _local_110 + Math.imul(_local_110 ^ _local_110 >>> 7, 61 | _local_110)) ^ _local_110 >>> 14) >>> 0) / 4294967296;
            };
          }
          function _intersectConvexImplementation_(_input_90, _input_91) {
            for (var _local_104 = _input_90, _local_105 = 0; _local_105 < _input_91.length && _local_104.length >= 3; _local_105++) {
              var _local_106 = _input_91[_local_105];
              var _local_107 = _input_91[(_local_105 + 1) % _input_91.length];
              var _local_108 = _local_107.y - _local_106.y;
              var _local_109 = _local_106.x - _local_107.x;
              _local_104 = this.clipHalfPlane(_local_104, _local_108, _local_109, _local_106.x * _local_108 + _local_106.y * _local_109);
            }
            return _local_104.length >= 3 && this.signedArea(_local_104) > 1e-18 ? _local_104 : [];
          }
          function _clipHalfPlaneImplementation_(_input_86, _input_87, _input_88, _input_89) {
            var _local_103 = [];
            _input_86.forEach(function (_input_84, _input_85) {
              var _local_99 = _input_86[(_input_85 + 1) % _input_86.length];
              var _local_100 = _input_84.x * _input_87 + _input_84.y * _input_88 - _input_89;
              var _local_101 = _local_99.x * _input_87 + _local_99.y * _input_88 - _input_89;
              if (_local_100 <= 0 && _local_103.push(_input_84), _local_100 <= 0 != _local_101 <= 0) {
                var _local_102 = _local_100 / (_local_100 - _local_101);
                _local_103.push({
                  x: _input_84.x + (_local_99.x - _input_84.x) * _local_102,
                  y: _input_84.y + (_local_99.y - _input_84.y) * _local_102
                });
              }
            });
            return this.compactRing(_local_103);
          }
          function _createSolidCellsImplementation_(_input_82, _input_83) {
            var _local_89 = this;
            var _local_90 = [_input_82].concat(_input_83);
            var _local_91 = [];
            var _local_92 = [];
            _local_90.forEach(function (_input_80, _input_81) {
              _input_80.forEach(function (_input_78, _input_79) {
                _local_92.push(_input_78.x);
                _local_91.push({
                  start: _input_78,
                  end: _input_80[(_input_79 + 1) % _input_80.length],
                  ring: _input_81
                });
              });
            });
            for (var _local_93 = 0; _local_93 < _local_91.length; _local_93++) for (var _local_94 = _local_93 + 1; _local_94 < _local_91.length; _local_94++) if (_local_91[_local_93].ring !== _local_91[_local_94].ring) {
              var _local_95 = this.intersectionX(_local_91[_local_93], _local_91[_local_94]);
              if (null !== _local_95) {
                _local_92.push(_local_95);
              }
            }
            _local_92.sort(function (_input_76, _input_77) {
              return _input_76 - _input_77;
            });
            for (var _local_96 = _local_92.filter(function (_input_74, _input_75) {
                return !_input_75 || _input_74 - _local_92[_input_75 - 1] > 1e-9;
              }), _local_97 = [], _local_98 = 0; _local_98 + 1 < _local_96.length; _local_98++) (function () {
              var _local_77 = _local_96[_local_98];
              var _local_78 = _local_96[_local_98 + 1];
              var _local_79 = (_local_77 + _local_78) / 2;
              var _local_80 = _local_91.filter(function (_input_73) {
                return _local_79 > Math.min(_input_73.start.x, _input_73.end.x) && _local_79 < Math.max(_input_73.start.x, _input_73.end.x);
              });
              _local_80.sort(function (_input_71, _input_72) {
                return _local_89.edgeY(_input_71, _local_79) - _local_89.edgeY(_input_72, _local_79);
              });
              for (var _local_81 = _local_90.map(function () {
                  return !1;
                }), _local_82 = null, _local_83 = 0; _local_83 < _local_80.length;) {
                var _local_84 = _local_80[_local_83];
                var _local_85 = _local_89.edgeY(_local_84, _local_79);
                var _local_86 = _local_81[0] && !_local_81.slice(1).some(Boolean);
                do {
                  _local_81[_local_80[_local_83].ring] = !_local_81[_local_80[_local_83].ring];
                  _local_83++;
                } while (_local_83 < _local_80.length && 1e-9 >= Math.abs(_local_89.edgeY(_local_80[_local_83], _local_79) - _local_85));
                var _local_87 = _local_81[0] && !_local_81.slice(1).some(Boolean);
                if (!_local_86 && _local_87) _local_82 = _local_84;else if (_local_86 && !_local_87 && _local_82) {
                  var _local_88 = _local_89.compactRing([{
                    x: _local_77,
                    y: _local_89.edgeY(_local_82, _local_77)
                  }, {
                    x: _local_78,
                    y: _local_89.edgeY(_local_82, _local_78)
                  }, {
                    x: _local_78,
                    y: _local_89.edgeY(_local_84, _local_78)
                  }, {
                    x: _local_77,
                    y: _local_89.edgeY(_local_84, _local_77)
                  }]);
                  if (_local_88.length >= 3 && _local_89.signedArea(_local_88) > 1e-18) {
                    _local_97.push(_local_88);
                  }
                  _local_82 = null;
                }
              }
              if (_local_97.length > 4e3) throw Error("Contour is too complex for solid decomposition.");
            })();
            return _local_97;
          }
          function _intersectionXImplementation_(_input_69, _input_70) {
            var _local_68 = _input_69.end.x - _input_69.start.x;
            var _local_69 = _input_69.end.y - _input_69.start.y;
            var _local_70 = _input_70.end.x - _input_70.start.x;
            var _local_71 = _input_70.end.y - _input_70.start.y;
            var _local_72 = _local_68 * _local_71 - _local_69 * _local_70;
            if (Math.abs(_local_72) <= Number.EPSILON * Math.hypot(_local_68, _local_69) * Math.hypot(_local_70, _local_71) * 8) return null;
            var _local_73 = _input_70.start.x - _input_69.start.x;
            var _local_74 = _input_70.start.y - _input_69.start.y;
            var _local_75 = (_local_73 * _local_71 - _local_74 * _local_70) / _local_72;
            var _local_76 = (_local_73 * _local_69 - _local_74 * _local_68) / _local_72;
            return _local_75 > 0 && _local_75 < 1 && _local_76 > 0 && _local_76 < 1 ? _input_69.start.x + _local_68 * _local_75 : null;
          }
          function _edgeYImplementation_(_input_67, _input_68) {
            var _local_67 = (_input_68 - _input_67.start.x) / (_input_67.end.x - _input_67.start.x);
            return _input_67.start.y + (_input_67.end.y - _input_67.start.y) * _local_67;
          }
          function _trianglesImplementation_(_input_66) {
            for (var _local_64 = [], _local_65 = 1; _local_65 + 1 < _input_66.length; _local_65++) {
              var _local_66 = [_input_66[0], _input_66[_local_65], _input_66[_local_65 + 1]];
              if (this.signedArea(_local_66) > 1e-18) {
                _local_64.push(_local_66);
              }
            }
            return _local_64;
          }
          function _simplifyRingImplementation_(_input_65) {
            for (var _local_61 = this.compactRing(_input_65), _local_62 = !0; _local_62 && _local_61.length > 3;) {
              _local_62 = !1;
              for (var _local_63 = 0; _local_63 < _local_61.length; _local_63++) if (this.onSegment(_local_61[_local_63], _local_61[(_local_63 + _local_61.length - 1) % _local_61.length], _local_61[(_local_63 + 1) % _local_61.length])) {
                _local_61.splice(_local_63, 1);
                _local_62 = !0;
                break;
              }
            }
            return _local_61;
          }
          function _compactRingImplementation_(_input_64) {
            for (var _local_57, _local_58 = [], _local_59 = _local_289(_input_64); !(_local_57 = _local_59()).done;) {
              var _local_60 = _local_57.value;
              if (!(_local_58.length && this.samePoint(_local_58[_local_58.length - 1], _local_60))) {
                _local_58.push(_local_60);
              }
            }
            if (_local_58.length > 1 && this.samePoint(_local_58[0], _local_58[_local_58.length - 1])) {
              _local_58.pop();
            }
            return _local_58;
          }
          function _cleanRingImplementation_(_input_63) {
            for (var _local_53, _local_54 = [], _local_55 = _local_289(_input_63); !(_local_53 = _local_55()).done;) {
              var _local_56 = _local_53.value;
              if (!_local_56 || !Number.isFinite(_local_56.x) || !Number.isFinite(_local_56.y)) throw Error("Contour contains a non-finite point.");
              if (!(_local_54.length && this.samePoint(_local_56, _local_54[_local_54.length - 1]))) {
                _local_54.push({
                  x: _local_56.x,
                  y: _local_56.y
                });
              }
            }
            if (_local_54.length > 1 && this.samePoint(_local_54[0], _local_54[_local_54.length - 1]) && _local_54.pop(), 0 > this.signedArea(_local_54) && _local_54.reverse(), !this.isSimple(_local_54)) throw Error("Contour must be a non-degenerate, simple polygon.");
            return _local_54;
          }
          function _addJaggedEdgesToPartitionImplementation_(_input_59, _input_60, _input_61, _input_62) {
            var _local_46 = this;
            var _local_47 = new Map();
            _input_59.forEach(function (_input_57, _input_58) {
              _input_57.polygon.forEach(function (_input_55, _input_56) {
                var _local_43 = _input_57.polygon[(_input_56 + 1) % _input_57.polygon.length];
                var _local_44 = _local_46.edgeKey(_input_55, _local_43);
                var _local_45 = _local_47.get(_local_44) || [];
                _local_45.push({
                  pieceId: _input_58,
                  start: _input_55,
                  end: _local_43
                });
                _local_47.set(_local_44, _local_45);
              });
            });
            var _local_48 = new Map();
            var _local_49 = Array.from({
              length: _input_59.length
            }, function () {
              return 0;
            });
            if (_local_47.forEach(function (_input_53, _input_54) {
              if (2 === _input_53.length && !_input_53.some(function (_input_52) {
                return _input_59[_input_52.pieceId].polygon.length + _local_49[_input_52.pieceId] + 2 > _input_62;
              })) for (var _local_39 = _input_53[0], _local_40 = _local_39.start, _local_41 = _local_39.end, _local_42 = 0; _local_42 < 6 && !function () {
                var _local_38 = _local_46.createJaggedEdge(_input_54, _local_40, _local_41, Math.pow(.5, _local_42));
                if (_local_38 && _local_46.jaggedPathInSolid(_local_40, _local_41, _local_38, _input_60, _input_61)) {
                  _local_48.set(_input_54, _local_38);
                  _input_53.forEach(function (_input_51) {
                    _local_49[_input_51.pieceId] += _local_38.points.length;
                  });
                  return 1;
                }
              }(); _local_42++);
            }), !_local_48.size) return _input_59.map(function (_input_50) {
              return {
                polygon: _input_50.polygon.map(function (_input_49) {
                  return {
                    x: _input_49.x,
                    y: _input_49.y
                  };
                }),
                neighbors: [].concat(_input_50.neighbors)
              };
            });
            var _local_50 = _input_59.map(function (_input_48) {
              return {
                polygon: _local_46.polygonWithJaggedEdges(_input_48.polygon, _local_48),
                neighbors: [].concat(_input_48.neighbors)
              };
            });
            var _local_51 = _input_59.reduce(function (_input_46, _input_47) {
              return _input_46 + _local_46.signedArea(_input_47.polygon);
            }, 0);
            var _local_52 = _local_50.reduce(function (_input_44, _input_45) {
              return _input_44 + _local_46.signedArea(_input_45.polygon);
            }, 0);
            return _local_50.some(function (_input_43) {
              return _input_43.polygon.length > _input_62 || !_local_46.isSimple(_input_43.polygon);
            }) || Math.abs(_local_52 - _local_51) > Math.max(1e-18, 1e-8 * Math.abs(_local_51)) ? _input_59.map(function (_input_42) {
              return {
                polygon: _input_42.polygon.map(function (_input_41) {
                  return {
                    x: _input_41.x,
                    y: _input_41.y
                  };
                }),
                neighbors: [].concat(_input_42.neighbors)
              };
            }) : _local_50;
          }
          function _polygonWithJaggedEdgesImplementation_(_input_39, _input_40) {
            var _local_36 = this;
            var _local_37 = [];
            _input_39.forEach(function (_input_37, _input_38) {
              var _local_33 = _input_39[(_input_38 + 1) % _input_39.length];
              _local_37.push({
                x: _input_37.x,
                y: _input_37.y
              });
              var _local_34 = _input_40.get(_local_36.edgeKey(_input_37, _local_33));
              if (_local_34) {
                var _local_35 = _local_36.pointKey(_input_37) === _local_34.startKey ? _local_34.points : [].concat(_local_34.points).reverse();
                _local_37.push.apply(_local_37, _local_35.map(function (_input_36) {
                  return {
                    x: _input_36.x,
                    y: _input_36.y
                  };
                }));
              }
            });
            return _local_37;
          }
          function _jaggedPathInSolidImplementation_(_input_31, _input_32, _input_33, _input_34, _input_35) {
            for (var _local_27 = this.pointKey(_input_31) === _input_33.startKey ? _input_31 : _input_32, _local_28 = [_local_27].concat(_input_33.points, [_local_27 === _input_31 ? _input_32 : _input_31]), _local_29 = 0; _local_29 < _local_28.length - 1; _local_29++) for (var _local_30 = 1; _local_30 < 16; _local_30++) {
              var _local_31 = _local_30 / 16;
              var _local_32 = {
                x: _local_28[_local_29].x + (_local_28[_local_29 + 1].x - _local_28[_local_29].x) * _local_31,
                y: _local_28[_local_29].y + (_local_28[_local_29 + 1].y - _local_28[_local_29].y) * _local_31
              };
              if (!this.pointInSolid(_local_32, _input_34, _input_35)) return !1;
            }
            return !0;
          }
          function _createJaggedEdgeImplementation_(_input_27, _input_28, _input_29, _input_30) {
            if (void 0 === _input_30) {
              _input_30 = 1;
            }
            var _local_16 = this.pointKey(_input_28) < this.pointKey(_input_29) ? _input_28 : _input_29;
            var _local_17 = _local_16 === _input_28 ? _input_29 : _input_28;
            var _local_18 = _local_17.x - _local_16.x;
            var _local_19 = _local_17.y - _local_16.y;
            var _local_20 = Math.hypot(_local_18, _local_19);
            if (_local_20 < .025) return null;
            for (var _local_21 = 0, _local_22 = 0; _local_22 < _input_27.length; _local_22++) _local_21 = 31 * _local_21 + _input_27.charCodeAt(_local_22) >>> 0;
            var _local_23 = _local_21 % 2 ? 1 : -1;
            var _local_24 = Math.min(.022, _local_20 * (.08 + _local_21 % 7 * .008)) * _local_23 * _input_30;
            var _local_25 = -_local_19 / _local_20;
            var _local_26 = _local_18 / _local_20;
            return {
              startKey: this.pointKey(_local_16),
              points: [{
                x: _local_16.x + .34 * _local_18 + _local_25 * _local_24,
                y: _local_16.y + .34 * _local_19 + _local_26 * _local_24
              }, {
                x: _local_16.x + .68 * _local_18 - _local_25 * _local_24 * .62,
                y: _local_16.y + .68 * _local_19 - _local_26 * _local_24 * .62
              }]
            };
          }
          function _pointInSolidImplementation_(_input_24, _input_25, _input_26) {
            var _local_15 = this;
            return this.pointInRing(_input_24, _input_25) && !_input_26.some(function (_input_23) {
              return _local_15.pointInRing(_input_24, _input_23);
            });
          }
          function _pointInRingImplementation_(_input_21, _input_22) {
            for (var _local_10 = !1, _local_11 = 0, _local_12 = _input_22.length - 1; _local_11 < _input_22.length; _local_12 = _local_11++) {
              var _local_13 = _input_22[_local_11];
              var _local_14 = _input_22[_local_12];
              if (_local_13.y > _input_21.y != _local_14.y > _input_21.y && _input_21.x < (_local_14.x - _local_13.x) * (_input_21.y - _local_13.y) / (_local_14.y - _local_13.y || 1e-9) + _local_13.x) {
                _local_10 = !_local_10;
              }
            }
            return _local_10;
          }
          function _edgeKeyImplementation_(_input_19, _input_20) {
            var _local_0 = this.pointKey(_input_19);
            var _local_1 = this.pointKey(_input_20);
            return _local_0 < _local_1 ? _local_0 + "|" + _local_1 : _local_1 + "|" + _local_0;
          }
          function _pointKeyImplementation_(_input_18) {
            return Math.round(1e5 * _input_18.x) + "," + Math.round(1e5 * _input_18.y);
          }
          function _isSimpleImplementation_(_input_17) {
            if (_input_17.length < 3 || 1e-18 >= this.signedArea(_input_17)) return !1;
            for (var _local_7 = 0; _local_7 < _input_17.length; _local_7++) {
              var _local_8 = (_local_7 + 1) % _input_17.length;
              if (this.samePoint(_input_17[_local_7], _input_17[_local_8])) return !1;
              for (var _local_9 = _local_7 + 1; _local_9 < _input_17.length; _local_9++) if (_local_9 !== _local_8 && (_local_9 + 1) % _input_17.length !== _local_7 && this.segmentsIntersect(_input_17[_local_7], _input_17[_local_8], _input_17[_local_9], _input_17[(_local_9 + 1) % _input_17.length])) return !1;
            }
            return !0;
          }
          function _segmentsIntersectImplementation_(_input_13, _input_14, _input_15, _input_16) {
            var _local_3 = this.cross(_input_13, _input_14, _input_15);
            var _local_4 = this.cross(_input_13, _input_14, _input_16);
            var _local_5 = this.cross(_input_15, _input_16, _input_13);
            var _local_6 = this.cross(_input_15, _input_16, _input_14);
            return _local_3 * _local_4 < 0 && _local_5 * _local_6 < 0 || this.onSegment(_input_13, _input_15, _input_16) || this.onSegment(_input_14, _input_15, _input_16) || this.onSegment(_input_15, _input_13, _input_14) || this.onSegment(_input_16, _input_13, _input_14);
          }
          function _onSegmentImplementation_(_input_10, _input_11, _input_12) {
            var _local_2 = this.distance(_input_11, _input_12);
            return _local_2 > 1e-9 && Math.abs(this.cross(_input_11, _input_12, _input_10)) <= 1e-9 * _local_2 && (_input_10.x - _input_11.x) * (_input_10.x - _input_12.x) + (_input_10.y - _input_11.y) * (_input_10.y - _input_12.y) <= 1e-18;
          }
          function _samePointImplementation_(_input_0, _input_1) {
            return 1e-9 >= this.distance(_input_0, _input_1);
          }
          function _distanceImplementation_(_input_8, _input_9) {
            return Math.hypot(_input_8.x - _input_9.x, _input_8.y - _input_9.y);
          }
          function _signedAreaImplementation_(_input_7) {
            return _input_7.reduce(function (_input_4, _input_5, _input_6) {
              var _local_ = _input_7[(_input_6 + 1) % _input_7.length];
              return _input_4 + _input_5.x * _local_.y - _local_.x * _input_5.y;
            }, 0) / 2;
          }
          function _crossImplementation_(_input_, _input_2, _input_3) {
            return (_input_2.x - _input_.x) * (_input_3.y - _input_.y) - (_input_2.y - _input_.y) * (_input_3.x - _input_.x);
          }
          function _e_() {}
          var _local_288 = _e_.prototype;
          _local_288.cross = _crossImplementation_;
          _local_288.signedArea = _signedAreaImplementation_;
          _local_288.distance = _distanceImplementation_;
          _local_288.samePoint = _samePointImplementation_;
          _local_288.onSegment = _onSegmentImplementation_;
          _local_288.segmentsIntersect = _segmentsIntersectImplementation_;
          _local_288.isSimple = _isSimpleImplementation_;
          _local_288.pointKey = _pointKeyImplementation_;
          _local_288.edgeKey = _edgeKeyImplementation_;
          _local_288.pointInRing = _pointInRingImplementation_;
          _local_288.pointInSolid = _pointInSolidImplementation_;
          _local_288.createJaggedEdge = _createJaggedEdgeImplementation_;
          _local_288.jaggedPathInSolid = _jaggedPathInSolidImplementation_;
          _local_288.polygonWithJaggedEdges = _polygonWithJaggedEdgesImplementation_;
          _local_288.addJaggedEdgesToPartition = _addJaggedEdgesToPartitionImplementation_;
          _local_288.cleanRing = _cleanRingImplementation_;
          _local_288.compactRing = _compactRingImplementation_;
          _local_288.simplifyRing = _simplifyRingImplementation_;
          _local_288.triangles = _trianglesImplementation_;
          _local_288.edgeY = _edgeYImplementation_;
          _local_288.intersectionX = _intersectionXImplementation_;
          _local_288.createSolidCells = _createSolidCellsImplementation_;
          _local_288.clipHalfPlane = _clipHalfPlaneImplementation_;
          _local_288.intersectConvex = _intersectConvexImplementation_;
          _local_288.seededRandom = _seededRandomImplementation_;
          _local_288.sampleSites = _sampleSitesImplementation_;
          _local_288.voronoiCell = _voronoiCellImplementation_;
          _local_288.region = _regionImplementation_;
          _local_288.conformRegions = _conformRegionsImplementation_;
          _local_288.topology = _topologyImplementation_;
          _local_288.merge = _mergeImplementation_;
          _local_288.mergeToCount = _mergeToCountImplementation_;
          _local_288.simplifyPartition = _simplifyPartitionImplementation_;
          _local_288.domainLimits = _domainLimitsImplementation_;
          _local_288.boundaryBalance = _boundaryBalanceImplementation_;
          _local_288.verifyPartition = _verifyPartitionImplementation_;
          _local_288.partitionPolygonWithHoles = _partitionPolygonWithHolesImplementation_;
          return _e_;
        }())());
        _local_290._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/PolygonSprite.ts
window.__heyiheRuntimeModules.registerModule104 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/PolygonSprite.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./PolygonSpriteAssembler.ts"], function (_input_18) {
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
    return {
      setters: [function (_input_17) {
        _local_46 = _input_17.applyDecoratedDescriptor;
        _local_47 = _input_17.inheritsLoose;
        _local_48 = _input_17.initializerDefineProperty;
        _local_49 = _input_17.assertThisInitialized;
        _local_50 = _input_17.createClass;
      }, function (_input_16) {
        _local_51 = _input_16.cclegacy;
        _local_52 = _input_16._decorator;
        _local_53 = _input_16.CCFloat;
        _local_54 = _input_16.Color;
        _local_55 = _input_16.Vec2;
        _local_56 = _input_16.CCInteger;
        _local_57 = _input_16.UITransform;
        _local_58 = _input_16.Vec4;
        _local_59 = _input_16.Sprite;
      }, function (_input_15) {
        _local_60 = _input_15.PolygonSpriteAssembler;
        _local_61 = _input_15.getPolygonPoints;
      }],
      execute: function () {
        _local_51._RF.push({}, "445333Rt2RDcqlrnRzJJnSK", "PolygonSprite", void 0);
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
        var _local_44 = _local_52.ccclass;
        var _local_45 = _local_52.property;
        _input_18("PolygonSprite", (_local_31 = _local_44("PolygonSprite"), _local_32 = _local_45(_local_53), _local_33 = _local_45(_local_54), _local_34 = _local_45({
          serializable: !0
        }), _local_35 = _local_45({
          type: [_local_55],
          serializable: !0
        }), _local_36 = _local_45({
          tooltip: "仅用于捕获遮罩：允许超过 32 个顶点，不同步内描边材质"
        }), _local_37 = _local_45({
          type: [_local_55],
          tooltip: "多边形顶点，使用节点本地坐标并按逆时针排列"
        }), _local_38 = _local_45({
          type: _local_56,
          min: 0,
          max: 65535,
          readonly: !0
        }), _local_31((_local_40 = _local_46((_local_39 = function (_input_14) {
          function _rebuildRenderDataImplementation_() {
            this._assembler = null;
            this._flushAssembler();
          }
          function _updateAssemblerImplementation_() {
            this.rebuildRenderData();
          }
          function _syncInnerStrokeMaterialImplementation_() {
            var _local_5;
            if (!this.captureMask) {
              var _local_6 = this.spriteFrame;
              var _local_7 = this.node.getComponent(_local_57);
              if (!(!this.customMaterial || !_local_6 || !_local_7 || _local_7.width <= 0 || _local_7.height <= 0)) {
                var _local_8 = this.getMaterialInstance(0);
                if (_local_8 && null != (_local_5 = _local_8.passes[0]) && _local_5.getHandle("innerStrokeWidth")) {
                  var _local_9 = _local_6.uv;
                  var _local_0 = this.innerStrokeColor;
                  var _local_1 = [this.strokeVersion, _local_7.width, _local_7.height, _local_7.anchorX, _local_7.anchorY, this.innerStrokeDir, _local_0.r, _local_0.g, _local_0.b, _local_0.a, _local_9[0], _local_9[1], _local_9[2], _local_9[3], _local_9[4], _local_9[5]].join(",");
                  if (this.appliedStrokeMaterial !== _local_8 || this.appliedStrokeKey !== _local_1) {
                    for (var _local_10 = _local_7.width, _local_11 = _local_7.height, _local_12 = _local_7.anchorX * _local_10, _local_13 = _local_7.anchorY * _local_11, _local_14 = _local_9[2] - _local_9[0], _local_15 = _local_9[3] - _local_9[1], _local_16 = _local_9[4] - _local_9[0], _local_17 = _local_9[5] - _local_9[1], _local_18 = _local_61(this), _local_19 = 0; _local_19 < _local_18.length; _local_19++) {
                      var _local_20 = _local_18[_local_19];
                      var _local_21 = (_local_20.x + _local_12) / _local_10;
                      var _local_22 = (_local_20.y + _local_13) / _local_11;
                      var _local_23 = "polygonPoint" + (_local_19 < 10 ? "0" : "") + _local_19;
                      _local_8.setProperty(_local_23, new _local_55(_local_9[0] + _local_14 * _local_21 + _local_16 * _local_22, _local_9[1] + _local_15 * _local_21 + _local_17 * _local_22));
                    }
                    if (null != _local_8.passes[0].getHandle("polygonEdgeMask0")) for (var _local_24 = 0; _local_24 < 8; _local_24++) {
                      var _local_25;
                      var _local_26;
                      var _local_27;
                      var _local_28;
                      var _local_29 = 4 * _local_24;
                      _local_8.setProperty("polygonEdgeMask" + _local_24, new _local_58(null != (_local_25 = this.polygonEdgeWidths[_local_29]) ? _local_25 : 1, null != (_local_26 = this.polygonEdgeWidths[_local_29 + 1]) ? _local_26 : 1, null != (_local_27 = this.polygonEdgeWidths[_local_29 + 2]) ? _local_27 : 1, null != (_local_28 = this.polygonEdgeWidths[_local_29 + 3]) ? _local_28 : 1));
                    }
                    _local_8.setProperty("count", _local_18.length);
                    _local_8.setProperty("innerStrokeWidth", Math.max(0, this.innerStrokeDir) / Math.min(_local_10, _local_11));
                    _local_8.setProperty("innerStrokeColor", new _local_58(_local_0.r / 255, _local_0.g / 255, _local_0.b / 255, _local_0.a / 255));
                    _local_8.setProperty("innerStrokeUV", new _local_58(_local_14, _local_15, _local_16, _local_17));
                    _local_8.setProperty("innerStrokeUVOrigin", new _local_55(_local_9[0], _local_9[1]));
                    _local_8.setProperty("innerStrokeSpriteSize", new _local_55(_local_10, _local_11));
                    this.appliedStrokeMaterial = _local_8;
                    this.appliedStrokeKey = _local_1;
                  }
                }
              }
            }
          }
          function _setPolygonEdgeWidthsImplementation_(_input_13) {
            if (!(this.polygonEdgeWidths.length === _input_13.length && this.polygonEdgeWidths.every(function (_input_11, _input_12) {
              return _input_11 === _input_13[_input_12];
            }))) {
              this.polygonEdgeWidths = Array.from(_input_13);
              this.strokeVersion++;
              this.syncInnerStrokeMaterial();
            }
          }
          function _setInnerStrokeImplementation_(_input_1, _input_10) {
            this.innerStrokeDir = _input_1;
            this.innerStrokeColor = _input_10.clone();
            this.syncInnerStrokeMaterial();
          }
          function _setCapturePolygonsImplementation_(_input_0) {
            return !(!this.captureMask || _input_0.reduce(function (_input_8, _input_9) {
              return _input_8 + _input_9.length;
            }, 0) > this.polygonPointLimit) && (this._capturePolygons = _input_0.map(function (_input_7) {
              return _input_7.map(function (_input_6) {
                return _input_6.clone();
              });
            }), this._polygonPoints = this._capturePolygons[0] || [], this.strokeVersion++, this.rebuildRenderData(), !0);
          }
          function _setPolygonPointsImplementation_(_input_5) {
            this._capturePolygons = [];
            this._polygonPoints = Array.from(_input_5).slice(0, this.polygonPointLimit);
            this.strokeVersion++;
            this.rebuildRenderData();
          }
          function _flushAssemblerImplementation_() {
            if (this._assembler !== _local_60) {
              this.destroyRenderData();
              this._assembler = _local_60;
            }
            if (!this._renderData && this._assembler.createData) {
              this._renderData = this._assembler.createData(this);
              this._renderData.material = this.getRenderMaterial(0);
              this.markForUpdateRenderData();
              this._updateColor();
            }
          }
          function _t_() {
            for (var _local_, _local_2 = arguments.length, _local_3 = Array(_local_2), _local_4 = 0; _local_4 < _local_2; _local_4++) _local_3[_local_4] = arguments[_local_4];
            _local_ = _input_14.call.apply(_input_14, [this].concat(_local_3)) || this;
            _local_48(_local_, "innerStrokeDir", _local_40, _local_49(_local_));
            _local_48(_local_, "innerStrokeColor", _local_41, _local_49(_local_));
            _local_48(_local_, "_captureMask", _local_42, _local_49(_local_));
            _local_48(_local_, "_polygonPoints", _local_43, _local_49(_local_));
            _local_.strokeVersion = 0;
            _local_.appliedStrokeKey = "";
            _local_.appliedStrokeMaterial = null;
            _local_.polygonEdgeWidths = [];
            _local_._capturePolygons = [];
            return _local_;
          }
          _local_47(_t_, _input_14);
          var _local_30 = _t_.prototype;
          _local_30._flushAssembler = _flushAssemblerImplementation_;
          _local_30.setPolygonPoints = _setPolygonPointsImplementation_;
          _local_30.setCapturePolygons = _setCapturePolygonsImplementation_;
          _local_30.setInnerStroke = _setInnerStrokeImplementation_;
          _local_30.setPolygonEdgeWidths = _setPolygonEdgeWidthsImplementation_;
          _local_30.syncInnerStrokeMaterial = _syncInnerStrokeMaterialImplementation_;
          _local_30.updateAssembler = _updateAssemblerImplementation_;
          _local_30.rebuildRenderData = _rebuildRenderDataImplementation_;
          _local_50(_t_, [{
            key: "captureMask",
            get: function () {
              return this._captureMask;
            },
            set: function (_input_4) {
              if (this._captureMask !== _input_4) {
                this._captureMask = _input_4;
                this._capturePolygons = [];
                this._polygonPoints = this._polygonPoints.slice(0, this.polygonPointLimit);
                this.strokeVersion++;
                this.rebuildRenderData();
              }
            }
          }, {
            key: "polygonPointLimit",
            get: function () {
              return this._captureMask ? 65535 : 32;
            }
          }, {
            key: "capturePolygons",
            get: function () {
              return this._capturePolygons;
            }
          }, {
            key: "polygonPoints",
            get: function () {
              return this._polygonPoints;
            },
            set: function (_input_3) {
              this._capturePolygons = [];
              this._polygonPoints = Array.isArray(_input_3) ? _input_3.slice(0, this.polygonPointLimit) : [];
              this.strokeVersion++;
              this.rebuildRenderData();
            }
          }, {
            key: "polygonPointCount",
            get: function () {
              return this.captureMask && this._capturePolygons.length ? this._capturePolygons.reduce(function (_input_, _input_2) {
                return _input_ + _input_2.length;
              }, 0) : Math.min(this.polygonPointLimit, this._polygonPoints.length);
            }
          }]);
          return _t_;
        }(_local_59)).prototype, "innerStrokeDir", [_local_32], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return 4;
          }
        }), _local_41 = _local_46(_local_39.prototype, "innerStrokeColor", [_local_33], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return new _local_54(0, 0, 0);
          }
        }), _local_42 = _local_46(_local_39.prototype, "_captureMask", [_local_34], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return !1;
          }
        }), _local_43 = _local_46(_local_39.prototype, "_polygonPoints", [_local_35], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function () {
            return [];
          }
        }), _local_46(_local_39.prototype, "captureMask", [_local_36], Object.getOwnPropertyDescriptor(_local_39.prototype, "captureMask"), _local_39.prototype), _local_46(_local_39.prototype, "polygonPoints", [_local_37], Object.getOwnPropertyDescriptor(_local_39.prototype, "polygonPoints"), _local_39.prototype), _local_46(_local_39.prototype, "polygonPointCount", [_local_38], Object.getOwnPropertyDescriptor(_local_39.prototype, "polygonPointCount"), _local_39.prototype), _local_39)) || _local_39));
        _local_51._RF.pop();
      }
    };
  });
};

// chunks:///_virtual/PolygonSpriteAssembler.ts
window.__heyiheRuntimeModules.registerModule105 = function (System) {
  "use strict";

  System.register("chunks:///_virtual/PolygonSpriteAssembler.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (_input_21) {
    var _local_111;
    var _local_112;
    return {
      setters: [function (_input_20) {
        _local_111 = _input_20.createForOfIteratorHelperLoose;
      }, function (_input_19) {
        _local_112 = _input_19.cclegacy;
      }],
      execute: function () {
        _input_21({
          getPolygonPoints: _l_,
          triangulatePolygon: _a_
        });
        _local_112._RF.push({}, "4dfae/pZylMxIEmaYWvX34U", "PolygonSpriteAssembler", void 0);
        var _local_110 = new WeakMap();
        function _r_(_input_16, _input_17, _input_18) {
          return (_input_17.x - _input_16.x) * (_input_18.y - _input_16.y) - (_input_17.y - _input_16.y) * (_input_18.x - _input_16.x);
        }
        function _o_(_input_15) {
          for (var _local_107 = 0, _local_108 = 0; _local_108 < _input_15.length; _local_108++) {
            var _local_109 = (_local_108 + 1) % _input_15.length;
            _local_107 += _input_15[_local_108].x * _input_15[_local_109].y - _input_15[_local_109].x * _input_15[_local_108].y;
          }
          return .5 * _local_107;
        }
        function _a_(_input_14) {
          if (_input_14.length < 3) return new Uint16Array(0);
          for (var _local_90 = [], _local_91 = 0; _local_91 < _input_14.length; _local_91++) _local_90.push(_local_91);
          for (var _local_92 = [], _local_93 = 0, _local_94 = _input_14.length * _input_14.length; _local_90.length > 3 && _local_93++ < _local_94;) {
            for (var _local_95 = !1, _local_96 = 0; _local_96 < _local_90.length; _local_96++) {
              var _local_97 = _local_90[(_local_96 + _local_90.length - 1) % _local_90.length];
              var _local_98 = _local_90[_local_96];
              var _local_99 = _local_90[(_local_96 + 1) % _local_90.length];
              var _local_100 = _input_14[_local_97];
              var _local_101 = _input_14[_local_98];
              var _local_102 = _input_14[_local_99];
              if (!(1e-5 >= _r_(_local_100, _local_101, _local_102))) {
                for (var _local_103, _local_104 = !1, _local_105 = _local_111(_local_90); !(_local_103 = _local_105()).done;) {
                  var _local_106 = _local_103.value;
                  if (_local_106 !== _local_97 && _local_106 !== _local_98 && _local_106 !== _local_99 && function (_input_10, _input_11, _input_12, _input_13) {
                    var _local_87 = _r_(_input_10, _input_11, _input_12);
                    var _local_88 = _r_(_input_10, _input_12, _input_13);
                    var _local_89 = _r_(_input_10, _input_13, _input_11);
                    return !((_local_87 < -.00001 || _local_88 < -.00001 || _local_89 < -.00001) && (_local_87 > 1e-5 || _local_88 > 1e-5 || _local_89 > 1e-5));
                  }(_input_14[_local_106], _local_100, _local_101, _local_102)) {
                    _local_104 = !0;
                    break;
                  }
                }
                if (!_local_104) {
                  _local_92.push(_local_97, _local_98, _local_99);
                  _local_90.splice(_local_96, 1);
                  _local_95 = !0;
                  break;
                }
              }
            }
            if (!_local_95) return new Uint16Array(0);
          }
          if (3 === _local_90.length) {
            _local_92.push(_local_90[0], _local_90[1], _local_90[2]);
          }
          return Uint16Array.from(_local_92);
        }
        function _s_(_input_1) {
          for (var _local_81 = [], _local_82 = 0; _local_82 < _input_1.length; _local_82++) {
            var _local_83 = _input_1[_local_82];
            if (_local_83 && Number.isFinite(_local_83.x) && Number.isFinite(_local_83.y)) {
              var _local_84 = _local_81[_local_81.length - 1];
              if (!(_local_84 && 1e-5 > Math.abs(_local_84.x - _local_83.x) && 1e-5 > Math.abs(_local_84.y - _local_83.y))) {
                _local_81.push({
                  x: _local_83.x,
                  y: _local_83.y
                });
              }
            }
          }
          if (_local_81.length > 1) {
            var _local_85 = _local_81[0];
            var _local_86 = _local_81[_local_81.length - 1];
            if (1e-5 > Math.abs(_local_85.x - _local_86.x) && 1e-5 > Math.abs(_local_85.y - _local_86.y)) {
              _local_81.pop();
            }
          }
          return _local_81.length < 3 || 1e-5 > Math.abs(_o_(_local_81)) ? [] : (0 > _o_(_local_81) && _local_81.reverse(), _local_81);
        }
        function _l_(_input_0) {
          var _local_71;
          var _local_72;
          var _local_73;
          var _local_74;
          var _local_75;
          var _local_76;
          var _local_77;
          var _local_78;
          var _local_79;
          var _local_80 = _s_(_input_0.polygonPoints.slice(0, _input_0.polygonPointLimit));
          return _local_80.length ? _local_80 : (_local_76 = null != (_local_71 = null == (_local_75 = _input_0.node._uiProps.uiTransformComp) ? void 0 : _local_75.width) ? _local_71 : 0, _local_77 = null != (_local_72 = null == _local_75 ? void 0 : _local_75.height) ? _local_72 : 0, [{
            x: -(_local_78 = (null != (_local_73 = null == _local_75 ? void 0 : _local_75.anchorX) ? _local_73 : .5) * _local_76),
            y: -(_local_79 = (null != (_local_74 = null == _local_75 ? void 0 : _local_75.anchorY) ? _local_74 : .5) * _local_77)
          }, {
            x: _local_76 - _local_78,
            y: -_local_79
          }, {
            x: _local_76 - _local_78,
            y: _local_77 - _local_79
          }, {
            x: -_local_78,
            y: _local_77 - _local_79
          }]);
        }
        function _u_(_input_9) {
          var _local_53 = _local_110.get(_input_9);
          if (_local_53) return _local_53;
          var _local_54 = _input_9.captureMask ? _input_9.capturePolygons : [];
          if (_local_54.length) {
            for (var _local_55, _local_56 = [], _local_57 = [], _local_58 = _local_111(_local_54); !(_local_55 = _local_58()).done;) {
              var _local_59 = _s_(_local_55.value);
              var _local_60 = _a_(_local_59);
              if (_local_60.length) {
                for (var _local_61, _local_62 = _local_56.length, _local_63 = _local_111(_local_59); !(_local_61 = _local_63()).done;) {
                  var _local_64 = _local_61.value;
                  _local_56.push(_local_64);
                }
                for (var _local_65, _local_66 = _local_111(_local_60); !(_local_65 = _local_66()).done;) {
                  var _local_67 = _local_65.value;
                  _local_57.push(_local_62 + _local_67);
                }
              }
            }
            var _local_68 = {
              points: _local_56,
              indices: Uint16Array.from(_local_57)
            };
            _local_110.set(_input_9, _local_68);
            return _local_68;
          }
          var _local_69 = _l_(_input_9);
          var _local_70 = {
            points: _local_69,
            indices: _a_(_local_69)
          };
          _local_110.set(_input_9, _local_70);
          return _local_70;
        }
        _input_21("PolygonSpriteAssembler", {
          createData: function (_input_8) {
            var _local_51 = _input_8.requestRenderData();
            var _local_52 = (_local_110.delete(_input_8), _u_(_input_8));
            _local_51.dataLength = _local_52.points.length;
            _local_51.resize(_local_52.points.length, _local_52.indices.length);
            _local_51.chunk.setIndexBuffer(_local_52.indices);
            return _local_51;
          },
          updateRenderData: function (_input_7) {
            var _local_47 = _input_7.spriteFrame;
            var _local_48 = _input_7.renderData;
            if (_local_47 && _local_48) {
              var _local_49 = _local_112.internal.dynamicAtlasManager;
              if (!(null == _local_49)) {
                _local_49.packToDynamicAtlas(_input_7, _local_47);
              }
              _input_7.syncInnerStrokeMaterial();
              var _local_50 = _u_(_input_7);
              if (_local_48.dataLength !== _local_50.points.length) {
                _local_48.dataLength = _local_50.points.length;
                _local_48.resize(_local_50.points.length, _local_50.indices.length);
                _local_48.chunk.setIndexBuffer(_local_50.indices);
              }
              if (_local_48.vertDirty) {
                this.updateVertexData(_input_7);
              }
              this.updateUVs(_input_7);
              _local_48.updateRenderData(_input_7, _local_47);
            }
          },
          updateWorldVerts: function (_input_5, _input_6) {
            var _local_37 = _input_5.renderData;
            if (_local_37) for (var _local_38 = _local_37.data, _local_39 = _input_5.node.worldMatrix, _local_40 = _local_37.floatStride, _local_41 = 0; _local_41 < _local_38.length; _local_41++) {
              var _local_42 = _local_38[_local_41];
              var _local_43 = _local_42.x;
              var _local_44 = _local_42.y;
              var _local_45 = _local_39.m03 * _local_43 + _local_39.m07 * _local_44 + _local_39.m15;
              _local_45 = _local_45 ? 1 / _local_45 : 1;
              var _local_46 = _local_41 * _local_40;
              _input_6.vb[_local_46] = (_local_39.m00 * _local_43 + _local_39.m04 * _local_44 + _local_39.m12) * _local_45;
              _input_6.vb[_local_46 + 1] = (_local_39.m01 * _local_43 + _local_39.m05 * _local_44 + _local_39.m13) * _local_45;
              _input_6.vb[_local_46 + 2] = (_local_39.m02 * _local_43 + _local_39.m06 * _local_44 + _local_39.m14) * _local_45;
            }
          },
          fillBuffers: function (_input_4) {
            var _local_31 = _input_4.renderData;
            if (_local_31) {
              var _local_32 = _local_31.chunk;
              if (_input_4._flagChangedVersion !== _input_4.node.flagChangedVersion || _local_31.vertDirty) {
                this.updateWorldVerts(_input_4, _local_32);
                _local_31.vertDirty = !1;
                _input_4._flagChangedVersion = _input_4.node.flagChangedVersion;
              }
              for (var _local_33 = _u_(_input_4).indices, _local_34 = _local_32.meshBuffer, _local_35 = _local_34.indexOffset, _local_36 = 0; _local_36 < _local_33.length; _local_36++) _local_34.iData[_local_35++] = _local_32.vertexOffset + _local_33[_local_36];
              _local_34.indexOffset += _local_33.length;
            }
          },
          updateVertexData: function (_input_3) {
            var _local_27 = _input_3.renderData;
            if (_local_27) {
              for (var _local_28 = _u_(_input_3), _local_29 = _local_27.data, _local_30 = 0; _local_30 < _local_28.points.length; _local_30++) {
                _local_29[_local_30].x = _local_28.points[_local_30].x;
                _local_29[_local_30].y = _local_28.points[_local_30].y;
              }
              _local_27.vertDirty = !0;
            }
          },
          updateUVs: function (_input_2) {
            var _local_0 = _input_2.spriteFrame;
            var _local_1 = _input_2.renderData;
            var _local_10 = _input_2.node._uiProps.uiTransformComp;
            if (_local_0 && _local_1 && _local_10 && 0 !== _local_10.width && 0 !== _local_10.height) for (var _local_11 = _local_10.width, _local_12 = _local_10.height, _local_13 = _local_10.anchorX * _local_11, _local_14 = _local_10.anchorY * _local_12, _local_15 = _local_0.uv, _local_16 = _local_1.data, _local_17 = _local_1.chunk.vb, _local_18 = _local_1.floatStride, _local_19 = 0; _local_19 < _local_16.length; _local_19++) {
              var _local_20 = (_local_16[_local_19].x + _local_13) / _local_11;
              var _local_21 = (_local_16[_local_19].y + _local_14) / _local_12;
              var _local_22 = _local_15[0] + (_local_15[2] - _local_15[0]) * _local_20;
              var _local_23 = _local_15[1] + (_local_15[3] - _local_15[1]) * _local_20;
              var _local_24 = _local_15[4] + (_local_15[6] - _local_15[4]) * _local_20;
              var _local_25 = _local_15[5] + (_local_15[7] - _local_15[5]) * _local_20;
              var _local_26 = _local_19 * _local_18 + 3;
              _local_17[_local_26] = _local_22 + (_local_24 - _local_22) * _local_21;
              _local_17[_local_26 + 1] = _local_23 + (_local_25 - _local_23) * _local_21;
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
        _local_112._RF.pop();
      }
    };
  });
};
