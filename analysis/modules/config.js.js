System.register("chunks:///_virtual/config.js", ["./cjs-loader.mjs", "./minimal.js"], function (e, t) {
  var n, i;
  return {
    setters: [function (e) {
      n = e.default;
    }, function (e) {
      i = e.__cjsMetaURL;
    }],
    execute: function () {
      e("default", void 0);
      var o = e("__cjsMetaURL", t.meta.url);
      n.define(o, function (t, n, i, o, a) {
        var s,
            l = n("protobufjs/minimal"),
            c = l.Reader,
            u = l.Writer,
            p = l.util,
            d = l.roots.default || (l.roots.default = {});
        d.message = ((s = {}).ConfigFile = function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return e.prototype.name = "", e.prototype.content = p.newBuffer([]), e.create = function (t) {
            return new e(t);
          }, e.encode = function (e, t) {
            return t || (t = u.create()), null != e.name && Object.hasOwnProperty.call(e, "name") && t.uint32(10).string(e.name), null != e.content && Object.hasOwnProperty.call(e, "content") && t.uint32(18).bytes(e.content), t;
          }, e.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, e.decode = function (e, t, n) {
            r._(e, c) || (e = c.create(e));

            for (var i = void 0 === t ? e.len : e.pos + t, o = new d.message.ConfigFile(); e.pos < i;) {
              var a = e.uint32();
              if (a === n) break;

              switch (a >>> 3) {
                case 1:
                  o.name = e.string();
                  break;

                case 2:
                  o.content = e.bytes();
                  break;

                default:
                  e.skipType(7 & a);
              }
            }

            return o;
          }, e.decodeDelimited = function (e) {
            return r._(e, c) || (e = new c(e)), this.decode(e, e.uint32());
          }, e.verify = function (e) {
            return "object" != typeof e || null === e ? "object expected" : null != e.name && e.hasOwnProperty("name") && !p.isString(e.name) ? "name: string expected" : null != e.content && e.hasOwnProperty("content") && !(e.content && "number" == typeof e.content.length || p.isString(e.content)) ? "content: buffer expected" : null;
          }, e.fromObject = function (e) {
            if (r._(e, d.message.ConfigFile)) return e;
            var t = new d.message.ConfigFile();
            return null != e.name && (t.name = String(e.name)), null != e.content && ("string" == typeof e.content ? p.base64.decode(e.content, t.content = p.newBuffer(p.base64.length(e.content)), 0) : e.content.length >= 0 && (t.content = e.content)), t;
          }, e.toObject = function (e, t) {
            t || (t = {});
            var n = {};
            return t.defaults && (n.name = "", t.bytes === String ? n.content = "" : (n.content = [], t.bytes !== Array && (n.content = p.newBuffer(n.content)))), null != e.name && e.hasOwnProperty("name") && (n.name = e.name), null != e.content && e.hasOwnProperty("content") && (n.content = t.bytes === String ? p.base64.encode(e.content, 0, e.content.length) : t.bytes === Array ? Array.prototype.slice.call(e.content) : e.content), n;
          }, e.prototype.toJSON = function () {
            return this.constructor.toObject(this, l.util.toJSONOptions);
          }, e.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/message.ConfigFile";
          }, e;
        }(), s.ConfigResponse = function () {
          function e(e) {
            if (this.files = [], e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return e.prototype.files = p.emptyArray, e.create = function (t) {
            return new e(t);
          }, e.encode = function (e, t) {
            if (t || (t = u.create()), null != e.files && e.files.length) for (var n = 0; n < e.files.length; ++n) d.message.ConfigFile.encode(e.files[n], t.uint32(10).fork()).ldelim();
            return t;
          }, e.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, e.decode = function (e, t, n) {
            r._(e, c) || (e = c.create(e));

            for (var i = void 0 === t ? e.len : e.pos + t, o = new d.message.ConfigResponse(); e.pos < i;) {
              var a = e.uint32();
              if (a === n) break;
              a >>> 3 == 1 ? (o.files && o.files.length || (o.files = []), o.files.push(d.message.ConfigFile.decode(e, e.uint32()))) : e.skipType(7 & a);
            }

            return o;
          }, e.decodeDelimited = function (e) {
            return r._(e, c) || (e = new c(e)), this.decode(e, e.uint32());
          }, e.verify = function (e) {
            if ("object" != typeof e || null === e) return "object expected";

            if (null != e.files && e.hasOwnProperty("files")) {
              if (!Array.isArray(e.files)) return "files: array expected";

              for (var t = 0; t < e.files.length; ++t) {
                var n = d.message.ConfigFile.verify(e.files[t]);
                if (n) return "files." + n;
              }
            }

            return null;
          }, e.fromObject = function (e) {
            if (r._(e, d.message.ConfigResponse)) return e;
            var t = new d.message.ConfigResponse();

            if (e.files) {
              if (!Array.isArray(e.files)) throw TypeError(".message.ConfigResponse.files: array expected");
              t.files = [];

              for (var n = 0; n < e.files.length; ++n) {
                if ("object" != typeof e.files[n]) throw TypeError(".message.ConfigResponse.files: object expected");
                t.files[n] = d.message.ConfigFile.fromObject(e.files[n]);
              }
            }

            return t;
          }, e.toObject = function (e, t) {
            t || (t = {});
            var n = {};

            if ((t.arrays || t.defaults) && (n.files = []), e.files && e.files.length) {
              n.files = [];

              for (var r = 0; r < e.files.length; ++r) n.files[r] = d.message.ConfigFile.toObject(e.files[r], t);
            }

            return n;
          }, e.prototype.toJSON = function () {
            return this.constructor.toObject(this, l.util.toJSONOptions);
          }, e.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/message.ConfigResponse";
          }, e;
        }(), s), i.exports = d, e("default", i.exports);
      }, function () {
        return {
          "protobufjs/minimal": i
        };
      });
    }
  };
});
