System.register("chunks:///_virtual/message.js", ["./cjs-loader.mjs", "./minimal.js"], function (e, t) {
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
        d.message = ((s = {}).WSMessage = function () {
          function e(e) {
            if (e) for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]]);
          }

          return e.prototype.toUid = "", e.prototype.fromUid = "", e.prototype.action = 0, e.prototype.data = "", e.prototype.rid = "", e.create = function (t) {
            return new e(t);
          }, e.encode = function (e, t) {
            return t || (t = u.create()), null != e.toUid && Object.hasOwnProperty.call(e, "toUid") && t.uint32(10).string(e.toUid), null != e.fromUid && Object.hasOwnProperty.call(e, "fromUid") && t.uint32(18).string(e.fromUid), null != e.action && Object.hasOwnProperty.call(e, "action") && t.uint32(24).int32(e.action), null != e.data && Object.hasOwnProperty.call(e, "data") && t.uint32(34).string(e.data), null != e.rid && Object.hasOwnProperty.call(e, "rid") && t.uint32(42).string(e.rid), t;
          }, e.encodeDelimited = function (e, t) {
            return this.encode(e, t).ldelim();
          }, e.decode = function (e, t, n) {
            r._(e, c) || (e = c.create(e));

            for (var i = void 0 === t ? e.len : e.pos + t, o = new d.message.WSMessage(); e.pos < i;) {
              var a = e.uint32();
              if (a === n) break;

              switch (a >>> 3) {
                case 1:
                  o.toUid = e.string();
                  break;

                case 2:
                  o.fromUid = e.string();
                  break;

                case 3:
                  o.action = e.int32();
                  break;

                case 4:
                  o.data = e.string();
                  break;

                case 5:
                  o.rid = e.string();
                  break;

                default:
                  e.skipType(7 & a);
              }
            }

            return o;
          }, e.decodeDelimited = function (e) {
            return r._(e, c) || (e = new c(e)), this.decode(e, e.uint32());
          }, e.verify = function (e) {
            return "object" != typeof e || null === e ? "object expected" : null != e.toUid && e.hasOwnProperty("toUid") && !p.isString(e.toUid) ? "toUid: string expected" : null != e.fromUid && e.hasOwnProperty("fromUid") && !p.isString(e.fromUid) ? "fromUid: string expected" : null != e.action && e.hasOwnProperty("action") && !p.isInteger(e.action) ? "action: integer expected" : null != e.data && e.hasOwnProperty("data") && !p.isString(e.data) ? "data: string expected" : null != e.rid && e.hasOwnProperty("rid") && !p.isString(e.rid) ? "rid: string expected" : null;
          }, e.fromObject = function (e) {
            if (r._(e, d.message.WSMessage)) return e;
            var t = new d.message.WSMessage();
            return null != e.toUid && (t.toUid = String(e.toUid)), null != e.fromUid && (t.fromUid = String(e.fromUid)), null != e.action && (t.action = 0 | e.action), null != e.data && (t.data = String(e.data)), null != e.rid && (t.rid = String(e.rid)), t;
          }, e.toObject = function (e, t) {
            t || (t = {});
            var n = {};
            return t.defaults && (n.toUid = "", n.fromUid = "", n.action = 0, n.data = "", n.rid = ""), null != e.toUid && e.hasOwnProperty("toUid") && (n.toUid = e.toUid), null != e.fromUid && e.hasOwnProperty("fromUid") && (n.fromUid = e.fromUid), null != e.action && e.hasOwnProperty("action") && (n.action = e.action), null != e.data && e.hasOwnProperty("data") && (n.data = e.data), null != e.rid && e.hasOwnProperty("rid") && (n.rid = e.rid), n;
          }, e.prototype.toJSON = function () {
            return this.constructor.toObject(this, l.util.toJSONOptions);
          }, e.getTypeUrl = function (e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/message.WSMessage";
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
