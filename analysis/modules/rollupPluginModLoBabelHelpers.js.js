System.register("chunks:///_virtual/rollupPluginModLoBabelHelpers.js", [], function (t) {
  return {
    execute: function () {
      function r(t, e, r, i, n, o, s) {
        try {
          var u = t[o](s),
              h = u.value;
        } catch (t) {
          return void r(t);
        }

        u.done ? e(h) : Promise.resolve(h).then(i, n);
      }

      function i(t, e) {
        for (var r = 0; r < e.length; r++) {
          var i = e[r];
          i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(t, g(i.key), i);
        }
      }

      function n() {
        return (n = t("extends", Object.assign ? Object.assign.bind() : function (t) {
          for (var e = 1; e < arguments.length; e++) {
            var r = arguments[e];

            for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (t[i] = r[i]);
          }

          return t;
        })).apply(this, arguments);
      }

      function o(e) {
        return (o = t("getPrototypeOf", Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) {
          return t.__proto__ || Object.getPrototypeOf(t);
        }))(e);
      }

      function s(e, r) {
        return (s = t("setPrototypeOf", Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) {
          return t.__proto__ = e, t;
        }))(e, r);
      }

      function u() {
        if ("undefined" == typeof Reflect || !Reflect.construct || Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;

        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (t) {
          return !1;
        }
      }

      function h(e, r, i) {
        return (h = u() ? t("construct", Reflect.construct.bind()) : t("construct", function (t, e, r) {
          var i = [null];
          i.push.apply(i, e);
          var n = new (Function.bind.apply(t, i))();
          return r && s(n, r.prototype), n;
        })).apply(null, arguments);
      }

      function f(t) {
        return -1 !== Function.toString.call(t).indexOf("[native code]");
      }

      function a(e) {
        var r = "function" == typeof Map ? new Map() : void 0;
        return (a = t("wrapNativeSuper", function (t) {
          if (null === t || !f(t)) return t;
          if ("function" != typeof t) throw TypeError("Super expression must either be null or a function");

          if (void 0 !== r) {
            if (r.has(t)) return r.get(t);
            r.set(t, e);
          }

          function e() {
            return h(t, arguments, o(this).constructor);
          }

          return e.prototype = Object.create(t.prototype, {
            constructor: {
              value: e,
              enumerable: !1,
              writable: !0,
              configurable: !0
            }
          }), s(e, t);
        }))(e);
      }

      function l(t, e) {
        if (t) {
          if ("string" == typeof t) return c(t, e);
          var r = Object.prototype.toString.call(t).slice(8, -1);
          return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? c(t, e) : void 0;
        }
      }

      function c(t, e) {
        (null == e || e > t.length) && (e = t.length);

        for (var r = 0, i = Array(e); r < e; r++) i[r] = t[r];

        return i;
      }

      function p(t, e) {
        if ("object" != typeof t || null === t) return t;
        var r = t[Symbol.toPrimitive];

        if (void 0 !== r) {
          var i = r.call(t, e || "default");
          if ("object" != typeof i) return i;
          throw TypeError("@@toPrimitive must return a primitive value.");
        }

        return ("string" === e ? String : Number)(t);
      }

      function g(t) {
        var r = p(t, "string");
        return "symbol" == (void 0 === r ? "undefined" : e._(r)) ? r : String(r);
      }

      t({
        applyDecoratedDescriptor: function (t, e, r, i, n) {
          var o = {};
          return Object.keys(i).forEach(function (t) {
            o[t] = i[t];
          }), o.enumerable = !!o.enumerable, o.configurable = !!o.configurable, ("value" in o || o.initializer) && (o.writable = !0), o = r.slice().reverse().reduce(function (r, i) {
            return i(t, e, r) || r;
          }, o), n && void 0 !== o.initializer && (o.value = o.initializer ? o.initializer.call(n) : void 0, o.initializer = void 0), void 0 === o.initializer && (Object.defineProperty(t, e, o), o = null), o;
        },
        arrayLikeToArray: c,
        assertThisInitialized: function (t) {
          if (void 0 === t) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
          return t;
        },
        asyncToGenerator: function (t) {
          return function () {
            var e = this,
                i = arguments;
            return new Promise(function (n, o) {
              var s = t.apply(e, i);

              function u(t) {
                r(s, n, o, u, h, "next", t);
              }

              function h(t) {
                r(s, n, o, u, h, "throw", t);
              }

              u(void 0);
            });
          };
        },
        construct: h,
        createClass: function (t, e, r) {
          return e && i(t.prototype, e), r && i(t, r), Object.defineProperty(t, "prototype", {
            writable: !1
          }), t;
        },
        createForOfIteratorHelperLoose: function (t, e) {
          var r = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
          if (r) return (r = r.call(t)).next.bind(r);

          if (Array.isArray(t) || (r = l(t)) || e && t && "number" == typeof t.length) {
            r && (t = r);
            var i = 0;
            return function () {
              return i >= t.length ? {
                done: !0
              } : {
                done: !1,
                value: t[i++]
              };
            };
          }

          throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
        },
        extends: n,
        getPrototypeOf: o,
        inheritsLoose: function (t, e) {
          t.prototype = Object.create(e.prototype), t.prototype.constructor = t, s(t, e);
        },
        initializerDefineProperty: function (t, e, r, i) {
          r && Object.defineProperty(t, e, {
            enumerable: r.enumerable,
            configurable: r.configurable,
            writable: r.writable,
            value: r.initializer ? r.initializer.call(i) : void 0
          });
        },
        isNativeFunction: f,
        isNativeReflectConstruct: u,
        setPrototypeOf: s,
        toPrimitive: p,
        toPropertyKey: g,
        unsupportedIterableToArray: l,
        wrapNativeSuper: a
      });
    }
  };
});
