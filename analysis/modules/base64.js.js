System.register("chunks:///_virtual/base64.js", ["./cjs-loader.mjs"], function (t, e) {
  var r;
  return {
    setters: [function (t) {
      r = t.default;
    }],
    execute: function () {
      var i = t("__cjsMetaURL", e.meta.url);
      r.define(i, function (t, e, r, i, n) {
        t.length = function (t) {
          var e = t.length;
          if (!e) return 0;

          for (; e > 0 && "=" === t.charAt(e - 1);) --e;

          return Math.floor(3 * e / 4);
        };

        for (var o = Array(64), s = Array(123), u = 0; u < 64;) s[o[u] = u < 26 ? u + 65 : u < 52 ? u + 71 : u < 62 ? u - 4 : u - 59 | 43] = u++;

        s[45] = 62, s[95] = 63, t.encode = function (t, e, r) {
          for (var i, n = null, s = [], u = 0, h = 0; e < r;) {
            var f = t[e++];

            switch (h) {
              case 0:
                s[u++] = o[f >> 2], i = (3 & f) << 4, h = 1;
                break;

              case 1:
                s[u++] = o[i | f >> 4], i = (15 & f) << 2, h = 2;
                break;

              case 2:
                s[u++] = o[i | f >> 6], s[u++] = o[63 & f], h = 0;
            }

            u > 8191 && ((n || (n = [])).push(String.fromCharCode.apply(String, s)), u = 0);
          }

          return h && (s[u++] = o[i], s[u++] = 61, 1 === h && (s[u++] = 61)), n ? (u && n.push(String.fromCharCode.apply(String, s.slice(0, u))), n.join("")) : String.fromCharCode.apply(String, s.slice(0, u));
        };
        var h = "invalid encoding";

        t.decode = function (t, e, r) {
          for (var i, n = r, o = 0, u = 0; u < t.length;) {
            var f = t.charCodeAt(u++);
            if (61 === f && o > 1) break;
            if (void 0 === (f = s[f])) throw Error(h);

            switch (o) {
              case 0:
                i = f, o = 1;
                break;

              case 1:
                e[r++] = i << 2 | (48 & f) >> 4, i = f, o = 2;
                break;

              case 2:
                e[r++] = (15 & i) << 4 | (60 & f) >> 2, i = f, o = 3;
                break;

              case 3:
                e[r++] = (3 & i) << 6 | f, o = 0;
            }
          }

          if (1 === o) throw Error(h);
          return r - n;
        };

        var f = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/,
            a = /[-_]/,
            l = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2}(?:==)?|[A-Za-z0-9_-]{3}=?)?$/;
        t.test = function (t) {
          return f.test(t) || a.test(t) && l.test(t);
        }, r.exports;
      }, {});
    }
  };
});
