window.installRefactoredDefinitions = function (define, require, System) {
  define("@swc/runtime/_define_property.js", function (require, module, exports) {
    "use strict";

    function _define_property(e, r, t) {
      return r in e ? Object.defineProperty(e, r, {
        value: t,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : e[r] = t, e;
    }
    exports._ = _define_property;
  });
  define("@swc/runtime/_instanceof.js", function (require, module, exports) {
    "use strict";

    function _instanceof(n, t) {
      return null != t && "u" > typeof Symbol && t[Symbol.hasInstance] ? !!t[Symbol.hasInstance](n) : n instanceof t;
    }
    exports._ = _instanceof;
  });
  define("@swc/runtime/_ts_generator.js", function (require, module, exports) {
    (() => {
      "use strict";

      var e = {
          d: (t, r) => {
            for (var o in r) e.o(r, o) && !e.o(t, o) && Object.defineProperty(t, o, {
              enumerable: !0,
              get: r[o]
            });
          },
          o: (e, t) => Object.prototype.hasOwnProperty.call(e, t),
          r: e => {
            "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
              value: "Module"
            }), Object.defineProperty(e, "__esModule", {
              value: !0
            });
          }
        },
        t = {};
      function r(e, t) {
        var r,
          o,
          n,
          a = {
            label: 0,
            sent: function () {
              if (1 & n[0]) throw n[1];
              return n[1];
            },
            trys: [],
            ops: []
          },
          l = Object.create(("function" == typeof Iterator ? Iterator : Object).prototype);
        return l.next = u(0), l.throw = u(1), l.return = u(2), "function" == typeof Symbol && (l[Symbol.iterator] = function () {
          return this;
        }), l;
        function u(u) {
          return function (c) {
            return function (u) {
              if (r) throw new TypeError("Generator is already executing.");
              for (; l && (l = 0, u[0] && (a = 0)), a;) try {
                if (r = 1, o && (n = 2 & u[0] ? o.return : u[0] ? o.throw || ((n = o.return) && n.call(o), 0) : o.next) && !(n = n.call(o, u[1])).done) return n;
                switch (o = 0, n && (u = [2 & u[0], n.value]), u[0]) {
                  case 0:
                  case 1:
                    n = u;
                    break;
                  case 4:
                    return a.label++, {
                      value: u[1],
                      done: !1
                    };
                  case 5:
                    a.label++, o = u[1], u = [0];
                    continue;
                  case 7:
                    u = a.ops.pop(), a.trys.pop();
                    continue;
                  default:
                    if (!((n = (n = a.trys).length > 0 && n[n.length - 1]) || 6 !== u[0] && 2 !== u[0])) {
                      a = 0;
                      continue;
                    }
                    if (3 === u[0] && (!n || u[1] > n[0] && u[1] < n[3])) {
                      a.label = u[1];
                      break;
                    }
                    if (6 === u[0] && a.label < n[1]) {
                      a.label = n[1], n = u;
                      break;
                    }
                    if (n && a.label < n[2]) {
                      a.label = n[2], a.ops.push(u);
                      break;
                    }
                    n[2] && a.ops.pop(), a.trys.pop();
                    continue;
                }
                u = t.call(e, a);
              } catch (e) {
                u = [6, e], o = 0;
              } finally {
                r = n = 0;
              }
              if (5 & u[0]) throw u[1];
              return {
                value: u[0] ? u[1] : void 0,
                done: !0
              };
            }([u, c]);
          };
        }
      }
      e.r(t), e.d(t, {
        _: () => r
      }), Object.create, Object.create, "function" == typeof SuppressedError && SuppressedError, module.exports = t;
    })();
  });
  define("@swc/runtime/_type_of.js", function (require, module, exports) {
    "use strict";

    function _type_of(o) {
      return o && "u" > typeof Symbol && o.constructor === Symbol ? "symbol" : typeof o;
    }
    exports._ = _type_of;
  });
  define("assets/internal/index.27cac.js", function (require, module, exports) {
    "use strict";

    var t, e;
    window.__heyiheRuntimeModules.registerModule001(System), window.__heyiheRuntimeModules.registerModule002(System), t = "virtual:///prerequisite-imports/internal", e = "chunks:///_virtual/internal", System.register(t, [e], function (t, e) {
      return {
        setters: [function (e) {
          var o = {};
          for (var i in e) "default" !== i && "__esModule" !== i && (o[i] = e[i]);
          t(o);
        }],
        execute: function () {}
      };
    });
  });
  define("assets/start-scene/index.72e07.js", function (require, module, exports) {
    "use strict";

    Object.defineProperty(exports, "__esModule", {
      value: !0
    });
    var e,
      t,
      n,
      r = require("../../@swc/runtime/_instanceof"),
      i = require("../../@swc/runtime/_type_of"),
      o = require("../../@swc/runtime/_ts_generator"),
      a = ["shareAppMessage", "dynamicProperties", "each", "high", "_init", "errcode: integer expected", "onSign", "stringify", "ver", "container", "HttpTask", "weekDay"];
    n = 461, function (e) {
      for (; --e;) a.push(a.shift());
    }(++n);
    var s = function (e, t) {
      return a[e -= 0];
    };
    window.__heyiheRuntimeModules.registerModule003(System), window.__heyiheRuntimeModules.registerModule004(System, o), window.__heyiheRuntimeModules.registerModule005(System, o), window.__heyiheRuntimeModules.registerModule006(System), window.__heyiheRuntimeModules.registerModule007(System), window.__heyiheRuntimeModules.registerModule008(System, r), window.__heyiheRuntimeModules.registerModule009(System, r), window.__heyiheRuntimeModules.registerModule010(System), window.__heyiheRuntimeModules.registerModule011(System), window.__heyiheRuntimeModules.registerModule012(System), window.__heyiheRuntimeModules.registerModule013(System), window.__heyiheRuntimeModules.registerModule014(System, o), window.__heyiheRuntimeModules.registerModule015(System), window.__heyiheRuntimeModules.registerModule016(System, o), window.__heyiheRuntimeModules.registerModule017(System, o, r), window.__heyiheRuntimeModules.registerModule018(System, o, r, s), window.__heyiheRuntimeModules.registerModule019(System, s, r), window.__heyiheRuntimeModules.registerModule020(System), window.__heyiheRuntimeModules.registerModule021(System), window.__heyiheRuntimeModules.registerModule022(System), window.__heyiheRuntimeModules.registerModule023(System, o, r), window.__heyiheRuntimeModules.registerModule024(System, o), window.__heyiheRuntimeModules.registerModule025(System, o), window.__heyiheRuntimeModules.registerModule026(System, r), window.__heyiheRuntimeModules.registerModule027(System), window.__heyiheRuntimeModules.registerModule028(System, o), window.__heyiheRuntimeModules.registerModule029(System), window.__heyiheRuntimeModules.registerModule030(System, o), window.__heyiheRuntimeModules.registerModule031(System), window.__heyiheRuntimeModules.registerModule032(System, o, r), window.__heyiheRuntimeModules.registerModule033(System), window.__heyiheRuntimeModules.registerModule034(System), window.__heyiheRuntimeModules.registerModule035(System, o), window.__heyiheRuntimeModules.registerModule036(System, r), window.__heyiheRuntimeModules.registerModule037(System), window.__heyiheRuntimeModules.registerModule038(System), window.__heyiheRuntimeModules.registerModule039(System, o, r), window.__heyiheRuntimeModules.registerModule040(System), window.__heyiheRuntimeModules.registerModule041(System, o, r), window.__heyiheRuntimeModules.registerModule042(System), window.__heyiheRuntimeModules.registerModule043(System, s), window.__heyiheRuntimeModules.registerModule044(System, i, r, s), window.__heyiheRuntimeModules.registerModule045(System), window.__heyiheRuntimeModules.registerModule046(System, s), window.__heyiheRuntimeModules.registerModule047(System, o), window.__heyiheRuntimeModules.registerModule048(System), window.__heyiheRuntimeModules.registerModule049(System), window.__heyiheRuntimeModules.registerModule050(System), window.__heyiheRuntimeModules.registerModule051(System), window.__heyiheRuntimeModules.registerModule052(System, r), window.__heyiheRuntimeModules.registerModule053(System, o), window.__heyiheRuntimeModules.registerModule054(System), window.__heyiheRuntimeModules.registerModule055(System), window.__heyiheRuntimeModules.registerModule056(System, o, s), e = "virtual:///prerequisite-imports/start-scene", t = "chunks:///_virtual/start-scene", System.register(e, [t], function (e, t) {
      return {
        setters: [function (t) {
          var n = {};
          for (var r in t) "default" !== r && "__esModule" !== r && (n[r] = t[r]);
          e(n);
        }],
        execute: function () {}
      };
    });
  });
  define("src/bundle-scripts/remote/index.62e77.js", function (require, module, exports) {
    "use strict";

    var e, t;
    window.__heyiheRuntimeModules.registerModule057(System), e = "virtual:///prerequisite-imports/remote", t = "chunks:///_virtual/remote", System.register(e, [t], function (e, t) {
      return {
        setters: [function (t) {
          var r = {};
          for (var u in t) "default" !== u && "__esModule" !== u && (r[u] = t[u]);
          e(r);
        }],
        execute: function () {}
      };
    });
  });
  define("src/chunks/bundle.ea997.js", function (require, module, exports) {
    "use strict";

    Object.defineProperty(exports, "__esModule", {
      value: !0
    });
    var t = require("../../@swc/runtime/_instanceof"),
      e = require("../../@swc/runtime/_type_of");
    System.register([], function (r, i) {
      return {
        execute: function () {
          window.__heyiheRuntimeModules.registerModule058(System), window.__heyiheRuntimeModules.registerModule059(System), window.__heyiheRuntimeModules.registerModule060(System, require), window.__heyiheRuntimeModules.registerModule061(System), window.__heyiheRuntimeModules.registerModule062(System), window.__heyiheRuntimeModules.registerModule063(System), window.__heyiheRuntimeModules.registerModule064(System), window.__heyiheRuntimeModules.registerModule065(System, define, e), window.__heyiheRuntimeModules.registerModule066(System, t), window.__heyiheRuntimeModules.registerModule067(System), window.__heyiheRuntimeModules.registerModule068(System, t), window.__heyiheRuntimeModules.registerModule069(System), window.__heyiheRuntimeModules.registerModule070(System), window.__heyiheRuntimeModules.registerModule071(System, t), window.__heyiheRuntimeModules.registerModule072(System, e), window.__heyiheRuntimeModules.registerModule073(System), window.__heyiheRuntimeModules.registerModule074(System), window.__heyiheRuntimeModules.registerModule075(System, t), window.__heyiheRuntimeModules.registerModule076(System), window.__heyiheRuntimeModules.registerModule077(System), window.__heyiheRuntimeModules.registerModule078(System);
        }
      };
    });
  });
  define("subpackages/main/game.js", function (require, module, exports) {
    "use strict";

    var e, t;
    window.__heyiheRuntimeModules.registerModule079(System), e = "virtual:///prerequisite-imports/main", t = "chunks:///_virtual/main", System.register(e, [t], function (e, t) {
      return {
        setters: [function (t) {
          var r = {};
          for (var i in t) "default" !== i && "__esModule" !== i && (r[i] = t[i]);
          e(r);
        }],
        execute: function () {}
      };
    });
  });
  define("subpackages/resources/game.js", function (require, module, exports) {
    "use strict";

    var e, r;
    window.__heyiheRuntimeModules.registerModule080(System), e = "virtual:///prerequisite-imports/resources", r = "chunks:///_virtual/resources", System.register(e, [r], function (e, r) {
      return {
        setters: [function (r) {
          var t = {};
          for (var u in r) "default" !== u && "__esModule" !== u && (t[u] = r[u]);
          e(t);
        }],
        execute: function () {}
      };
    });
  });
  define("subpackages/config/game.js", function (require, module, exports) {
    "use strict";

    var e, t;
    window.__heyiheRuntimeModules.registerModule081(System), e = "virtual:///prerequisite-imports/config", t = "chunks:///_virtual/config", System.register(e, [t], function (e, t) {
      return {
        setters: [function (t) {
          var r = {};
          for (var i in t) "default" !== i && "__esModule" !== i && (r[i] = t[i]);
          e(r);
        }],
        execute: function () {}
      };
    });
  });
  define("subpackages/Script_bundle/game.js", function (require, module, exports) {
    "use strict";

    Object.defineProperty(exports, "__esModule", {
      value: !0
    });
    var e,
      t,
      n,
      i = require("../../@swc/runtime/_instanceof"),
      r = require("../../@swc/runtime/_ts_generator"),
      o = ["glowSprite", "./rollupPluginModLoBabelHelpers.js", "isShowTransition", "./env.ts", "node", "gm_base", "isEnd"];
    n = 150, function (e) {
      for (; --e;) o.push(o.shift());
    }(++n);
    var a = function (e, t) {
      return o[e -= 0];
    };
    window.__heyiheRuntimeModules.registerModule082(System), window.__heyiheRuntimeModules.registerModule083(System), window.__heyiheRuntimeModules.registerModule084(System), window.__heyiheRuntimeModules.registerModule085(System, r, a), window.__heyiheRuntimeModules.registerModule086(System), window.__heyiheRuntimeModules.registerModule087(System), window.__heyiheRuntimeModules.registerModule088(System), window.__heyiheRuntimeModules.registerModule089(System), window.__heyiheRuntimeModules.registerModule090(System, r, a), window.__heyiheRuntimeModules.registerModule091(System), window.__heyiheRuntimeModules.registerModule092(System), window.__heyiheRuntimeModules.registerModule093(System), window.__heyiheRuntimeModules.registerModule094(System, r), window.__heyiheRuntimeModules.registerModule095(System, r), window.__heyiheRuntimeModules.registerModule096(System), window.__heyiheRuntimeModules.registerModule097(System), window.__heyiheRuntimeModules.registerModule098(System, a, r), window.__heyiheRuntimeModules.registerModule099(System, r), window.__heyiheRuntimeModules.registerModule100(System, a, r), window.__heyiheRuntimeModules.registerModule101(System, r), window.__heyiheRuntimeModules.registerModule102(System, r), window.__heyiheRuntimeModules.registerModule103(System, i), window.__heyiheRuntimeModules.registerModule104(System), window.__heyiheRuntimeModules.registerModule105(System), window.__heyiheRuntimeModules.registerModule106(System, r), window.__heyiheRuntimeModules.registerModule107(System), window.__heyiheRuntimeModules.registerModule108(System, r), window.__heyiheRuntimeModules.registerModule109(System, a), window.__heyiheRuntimeModules.registerModule110(System), window.__heyiheRuntimeModules.registerModule111(System, r), window.__heyiheRuntimeModules.registerModule112(System, r), e = "virtual:///prerequisite-imports/Script_bundle", t = "chunks:///_virtual/Script_bundle", System.register(e, [t], function (e, t) {
      return {
        setters: [function (t) {
          var n = {};
          for (var i in t) "default" !== i && "__esModule" !== i && (n[i] = t[i]);
          e(n);
        }],
        execute: function () {}
      };
    });
  });
};
