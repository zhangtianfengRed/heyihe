System.register("chunks:///_virtual/http.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./common.ts", "./env.ts", "./platform.ts", "./toast.ts", "./user-data.ts"], function (e) {
  var t, n, i, a, s, l, c, u;
  return {
    setters: [function (e) {
      t = e.asyncToGenerator, n = e.extends;
    }, function (e) {
      i = e.cclegacy;
    }, function (e) {
      a = e.sleep;
    }, function (e) {
      s = e.env;
    }, function (e) {
      l = e.platform;
    }, function (e) {
      c = e.showToast;
    }, function (e) {
      u = e.userData;
    }],
    execute: function () {
      e({
        get: function (e, t) {
          return P.apply(this, arguments);
        },
        makeRequest: w,
        post: function (e, t) {
          return C.apply(this, arguments);
        },
        sendHttp: function (e, t) {
          return T.apply(this, arguments);
        }
      }), i._RF.push({}, "c6f8cadnMVH/7qIIt9AAoS3", "http", void 0);
      var p = "post",
          d = {
        Accept: "application/json, text/javascript, text/plain"
      },
          h = 0;

      function f(e, t) {
        var n = null == t ? "" : Object.keys(t).map(function (e) {
          return encodeURIComponent(e) + "=" + encodeURIComponent(t[e] + "");
        }).join("&");
        return n.length > 0 ? e + (-1 === e.indexOf("?") ? "?" : "&") + n : e;
      }

      function g(e) {
        if ("arraybuffer" === e.responseType) return {
          ok: e.status >= 200 && e.status < 300,
          status: e.status,
          statusText: e.statusText,
          data: e.response
        };
        var t = {
          ok: e.status >= 200 && e.status < 300,
          status: e.status,
          statusText: e.statusText,
          data: e.responseText
        };
        if (t.ok) try {
          var n,
              r = JSON.parse(e.responseText);
          null != r.errcode && r.errcode > 0 && (t.ok = !1, t.status = r.errcode, t.statusText = null != (n = r.errmsg) ? n : t.statusText), t.data = r.data;
        } catch (t) {
          console.error("failed to parse response text", e.responseText, t);
        }
        return t;
      }

      function v(e) {
        return e.status >= 200 && e.status <= 399 || e.status >= 2e4;
      }

      function m(e, t, n) {
        return new Promise(function (r, i) {
          var o = new XMLHttpRequest(),
              a = f(t, {
            platform: l.string(),
            ver: s.version,
            uid: u.basic.uid,
            game: s.game
          });
          if (n && (a = f(a, n.parameters)), o.open(e, a), d && Object.keys(d).forEach(function (e) {
            o.setRequestHeader(e, d[e]);
          }), o.timeout = 5e3, o.onload = function () {
            r(g(o));
          }, o.onerror = function () {
            r(g(o));
          }, o.ontimeout = function () {
            i(Error("Time out"));
          }, "post" === e && n.body) o.setRequestHeader("Content-Type", "application/json"), o.send(JSON.stringify(n.body));else if ("post" === e && n.buf) {
            o.responseType = "arraybuffer", o.setRequestHeader("Content-Type", "application/x-protobuf");
            var c = 0 === n.buf.byteOffset && n.buf.byteLength === n.buf.buffer.byteLength ? n.buf.buffer : n.buf.slice().buffer;
            o.send(c);
          } else o.send();
        });
      }

      function y() {
        return b.apply(this, arguments);
      }

      function b() {
        return (b = t(function () {
          return o._(this, function (e) {
            switch (e.label) {
              case 0:
                return [4, l.showModal({
                  title: "提示",
                  content: "网络发生故障, 是否重试？",
                  confirmText: "重试",
                  cancelText: "取消",
                  showClose: !1
                })];

              case 1:
                return [2, e.sent()];
            }
          });
        })).apply(this, arguments);
      }

      function _(e, t, n) {
        var i = function (e) {
          try {
            var t;
            return null != (t = JSON.stringify(e)) ? t : String(e);
          } catch (e) {
            return "[unserializable: " + (r._(e, Error) ? e.message : String(e)) + "]";
          }
        },
            o = "";

        t && t.parameters && (o += i(t.parameters) + ", "), t && t.body && (o += i(t.body) + ", ");
        var a = "";
        r._(n, Error) ? a = i({
          name: n.name,
          message: n.message,
          stack: n.stack
        }) : null != n && (a = i(n)), l.trackEvent("error", {
          url: s.network.server,
          router: e,
          option: o,
          type: "network",
          message: a
        });
      }

      function w(e, t, n) {
        return S.apply(this, arguments);
      }

      function S() {
        return (S = t(function (e, t, n) {
          var r, i, c, u, p, d, f, g, b, _, w;

          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                (n = null != (r = n) ? r : {}).parameters = null != (i = n.parameters) ? i : {}, n.parameters.consistKey = h++, p = function () {
                  null != u && (clearTimeout(u), l.hideLoading());
                }, d = null == n.askToRetry || 1 == n.askToRetry, f = Math.max(1, null != (c = n.maxAutoRetryCnt) ? c : s.network.defaultRetryCnt), g = 0, o.label = 1;

              case 1:
                if (!(g < f || d)) return [3, 11];
                o.label = 2;

              case 2:
                return o.trys.push([2, 4,, 10]), n.silence || (u = setTimeout(function () {
                  l.showLoading();
                }, 200)), [4, m(e, t, n)];

              case 3:
                if (b = o.sent(), p(), v(b)) return [2, b];
                throw b;

              case 4:
                if (_ = o.sent(), p(), g == f - 1) throw _;
                if (!n.silence) return [3, 6];
                return [4, a(.5)];

              case 5:
                return o.sent(), [3, 9];

              case 6:
                if (w = !d) return [3, 8];
                return [4, y()];

              case 7:
                w = !o.sent(), o.label = 8;

              case 8:
                if (w) throw _;
                o.label = 9;

              case 9:
                return [3, 10];

              case 10:
                return g++, [3, 1];

              case 11:
                return [2];
            }
          });
        })).apply(this, arguments);
      }

      var k = function () {
        function e(e) {
          this.method = void 0, this.queue = void 0, this.method = e, this.queue = [];
        }

        var n,
            i = e.prototype;
        return i.isEmpty = function () {
          return 0 == this.queue.length;
        }, i.push = function (e) {
          e.request = e.request || {};
          var t = this.isEmpty();
          this.queue.push(e), t && this.consume();
        }, i.clear = function () {
          for (; !this.isEmpty();) this.queue.pop().onFailed(Error("the queue of " + this.method + " was cleared"));
        }, i.handleError = function (e, t) {
          console.log("handle error", t), r._(t, Error) ? e.onFailed(t) : e.onFailed(Error(t.statusText)), _(e.url, e.request, t), e.request.silence || (r._(t, Error) ? c(t.message) : t.statusText ? c(t.statusText) : c("网络请求失败"));
        }, i.consume = (n = t(function () {
          var e, t, n;
          return o._(this, function (r) {
            switch (r.label) {
              case 0:
                e = this.queue[0], r.label = 1;

              case 1:
                return r.trys.push([1, 3,, 4]), [4, w(this.method, s.network.server + e.url, e.request)];

              case 2:
                return (t = r.sent()).ok ? e.onSuccess(t) : this.handleError(e, t), [3, 4];

              case 3:
                return n = r.sent(), this.handleError(e, n), [3, 4];

              case 4:
                return this.queue.shift(), this.isEmpty() || this.consume(), [2];
            }
          });
        }), function () {
          return n.apply(this, arguments);
        }), e;
      }(),
          O = new k("get"),
          L = new k(p),
          I = {
        get: Promise.resolve(),
        post: Promise.resolve()
      };

      function P() {
        return (P = t(function (e, t) {
          var n;
          return o._(this, function (r) {
            return [2, (t = null != (n = t) ? n : {}, new Promise(function (n, r) {
              O.push({
                request: t,
                url: e,
                onSuccess: function (e) {
                  n(e);
                },
                onFailed: function (e) {
                  t.safe ? n({
                    data: null,
                    ok: !1,
                    status: -1,
                    statusText: e.message
                  }) : r(e);
                }
              });
            }))];
          });
        })).apply(this, arguments);
      }

      function C() {
        return (C = t(function (e, t) {
          var n;
          return o._(this, function (r) {
            return [2, (t = null != (n = t) ? n : {}, new Promise(function (n, r) {
              L.push({
                url: e,
                request: t,
                onSuccess: function (e) {
                  n(e);
                },
                onFailed: function (e) {
                  t.safe ? n({
                    data: null,
                    ok: !1,
                    status: -1,
                    statusText: e.message
                  }) : r(e);
                }
              });
            }))];
          });
        })).apply(this, arguments);
      }

      function T() {
        return (T = t(function (e, t) {
          var n, r, i, a;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                return a = I[i = null != (n = null == t ? void 0 : t.method) ? n : p], I[i] = new Promise(function (e) {
                  r = e;
                }), [4, a];

              case 1:
                o.sent(), o.label = 2;

              case 2:
                return o.trys.push([2,, 4, 5]), [4, function (e, t) {
                  return A.apply(this, arguments);
                }(e, t)];

              case 3:
                return [2, o.sent()];

              case 4:
                return r(), [7];

              case 5:
                return [2];
            }
          });
        })).apply(this, arguments);
      }

      function A() {
        return (A = t(function (e, t) {
          var i, u, d, f, g, b, w, S, k, O, L, I, P, C;
          return o._(this, function (o) {
            switch (o.label) {
              case 0:
                g = null != (u = (t = null != (i = t) ? i : {}).method) ? u : p, b = 2 === t.model || 3 === t.model ? t.model : 1, w = {
                  parameters: n({}, null != (d = t.parameters) ? d : {}, {
                    consistKey: h++
                  }),
                  body: t.body,
                  buf: t.buf
                }, S = s.network.server + e, k = Error("网络请求失败"), O = function () {
                  null != f && (clearTimeout(f), f = void 0, l.hideLoading());
                }, o.label = 1;

              case 1:
                1 !== b && (f = setTimeout(function () {
                  l.showLoading("链接服务器中");
                }, 200)), L = 0, o.label = 2;

              case 2:
                if (!(L < 3)) return [3, 10];
                o.label = 3;

              case 3:
                return o.trys.push([3, 5,, 6]), [4, m(g, S, w)];

              case 4:
                if (v(I = o.sent())) return [2, (I.ok = !0, O(), I)];
                return k = I, [3, 6];

              case 5:
                return P = o.sent(), k = r._(P, Error) ? P : Error(String(P)), [3, 6];

              case 6:
                if (!(1 === b && L < 2)) return [3, 8];
                return [4, a(.5)];

              case 7:
                o.sent(), o.label = 8;

              case 8:
                o.label = 9;

              case 9:
                return L++, [3, 2];

              case 10:
                if (O(), _(e, w, k), C = 2 !== b) return [3, 12];
                return [4, y()];

              case 11:
                C = !o.sent(), o.label = 12;

              case 12:
                if (C) throw 3 === b && c("网络请求失败,请稍后!"), r._(k, Error) ? k : Error(k.statusText || "网络请求失败");
                o.label = 13;

              case 13:
                return [3, 1];

              case 14:
                return [2];
            }
          });
        })).apply(this, arguments);
      }

      i._RF.pop();
    }
  };
});
