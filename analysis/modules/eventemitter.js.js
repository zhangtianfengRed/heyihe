System.register("chunks:///_virtual/eventemitter.js", ["./cjs-loader.mjs"], function (t, e) {
  var r;
  return {
    setters: [function (t) {
      r = t.default;
    }],
    execute: function () {
      var i = t("__cjsMetaURL", e.meta.url);
      r.define(i, function (t, e, r, i, n) {
        function o() {
          this._listeners = Object.create(null);
        }

        r.exports = o, o.prototype.on = function (t, e, r) {
          return (this._listeners[t] || (this._listeners[t] = [])).push({
            fn: e,
            ctx: r || this
          }), this;
        }, o.prototype.off = function (t, e) {
          if (void 0 === t) this._listeners = Object.create(null);else if (void 0 === e) this._listeners[t] = [];else {
            var r = this._listeners[t];
            if (!r) return this;

            for (var i = 0; i < r.length;) r[i].fn === e ? r.splice(i, 1) : ++i;
          }
          return this;
        }, o.prototype.emit = function (t) {
          var e = this._listeners[t];

          if (e) {
            for (var r = [], i = 1; i < arguments.length;) r.push(arguments[i++]);

            for (i = 0; i < e.length;) e[i].fn.apply(e[i++].ctx, r);
          }

          return this;
        }, r.exports;
      }, {});
    }
  };
});
