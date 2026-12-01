System.register("chunks:///_virtual/ListView.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], function (e) {
  var t, n, i, o, a, s, l, u, c, h, p, d, f, g, m;
  return {
    setters: [function (e) {
      t = e.inheritsLoose;
    }, function (e) {
      n = e.cclegacy, i = e.Enum, o = e._decorator, a = e.Layout, s = e.UITransform, l = e.v2, u = e.isValid, c = e.instantiate, h = e.v3, p = e.Rect, d = e.ScrollView, f = e.Vec2, g = e.Component, m = e.size;
    }],
    execute: function () {
      n._RF.push({}, "569acXWMq5GO4xNl5MiLerR", "ListView", void 0);

      var v,
          y = e("listItem", function (e) {
        function n() {
          return e.apply(this, arguments) || this;
        }

        return t(n, e), n.prototype.init = function (e, t) {}, n;
      }(g)),
          b = i({
        HORIZONTAL: 0,
        VERTICAL: 1
      }),
          w = o.ccclass;
      o.property, e("ListView", w(v = function (e) {
        function n() {
          for (var t, n = arguments.length, i = Array(n), r = 0; r < n; r++) i[r] = arguments[r];

          return (t = e.call.apply(e, [this].concat(i)) || this).scrollView = null, t.template = null, t.cellSize = m(0, 0), t.direction = b.VERTICAL, t.spawnCount = 0, t.spacing = 0, t._createFun = null, t._updateFunc = null, t._targetFunc = null, t._createEndFun = null, t._items = [], t._content = null, t._lastContentPos = l(0, 0), t._inited = !1, t._nodePool = [], t.datas = [], t.generateArr = [], t.temVec3 = [new f(), new f(), new f(), new f()], t.scrollRect = null, t.isCanUpdateActive = !1, t.offPos = new f(0, 0), t.itemOffPos = new f(0, 0), t.updateDirection = null, t.isNeedCheckHide = !0, t;
        }

        t(n, e);
        var i = n.prototype;
        return i.start = function () {}, i.setItemOffPos = function (e, t) {
          this.itemOffPos.x = e, this.itemOffPos.y = t;
        }, i.setIsNeedCheckHide = function (e) {
          this.isNeedCheckHide = e;
        }, i.setUpdateDirection = function (e) {
          this.updateDirection = e;
        }, i.setOffPos = function (e, t) {
          this.offPos.x = e, this.offPos.y = t;
        }, n.create = function (e, t, i) {
          var r = e.addComponent(n);
          return r.scrollView = t || r.scrollView, r.cellSize = i, r.initialize(t, i), r;
        }, i.initialize = function (e, t) {
          this._inited = !0, this._nodePool = [], this.scrollView = e || this.scrollView, this.direction = this.scrollView.vertical ? b.VERTICAL : b.HORIZONTAL, this.setCellSize(t), this._content = this.scrollView.content;

          var n = this._content.getComponent(a);

          if (n && (n.enabled = !1), this.direction == b.VERTICAL) {
            var i = this.scrollView.node.getComponent(s).height + 2 * (t.height + this.spacing);
            this.spawnCount = Math.ceil(i / t.height);
          } else {
            var r = this.scrollView.node.getComponent(s).width + 2 * (t.width + this.spacing);
            this.spawnCount = Math.ceil(r / t.width);
          }

          this._lastContentPos.x = this._content.position.x, this._lastContentPos.y = this._content.position.y, this._bindEvent();
        }, i.setSpacing = function (e) {
          this.spacing = e;
        }, i._bindEvent = function () {
          var e = this;
          this.scrollView && this.scrollView.node.on("scrolling", function (t) {
            e.scrollEvent(e.node, t);
          });
        }, i.bindData = function (e) {
          null != e && (this._items = [], this.datas = [], this.datas = e, this._inited || this.initialize(this.scrollView, this.getCellSize()), this.removeAllVisableChildren(), this.direction == b.VERTICAL ? this._content.getComponent(s).height = this.datas.length * (this.getCellSize().height + this.spacing) - this.spacing : this._content.getComponent(s).width = this.datas.length * (this.getCellSize().width + this.spacing) - this.spacing, this.generateArr.push(this.addItems()), this.scrollView.stopAutoScroll(), this.scrollView.scrollToOffset(l(0, 0)), this.isCanUpdateActive = !1);
        }, i.addItems = function () {
          var e, t, n, i, o, a, s, l, h;
          return r._(this, function (r) {
            switch (r.label) {
              case 0:
                for (e = this._items.length, t = 0; t < this.datas.length; t++) this._items.length <= this.spawnCount && (n = this._items.length, this._items.push({
                  _item: null,
                  _index: n
                }));

                if (!(e != this._items.length)) return [3, 5];
                i = new Date().getTime(), o = 0, r.label = 1;

              case 1:
                if (!(o < this._items.length)) return [3, 5];
                if (a = this._items[o], !(new Date().getTime() - i > 8)) return [3, 3];
                return [4];

              case 2:
                r.sent(), i = new Date().getTime(), r.label = 3;

              case 3:
                a && !a._item && u(this._content, !0) && (s = a._index, l = this.datas[s], h = null, h = this._nodePool.length > 0 ? this._nodePool.pop() : this._createFun ? this._createFun(l, s) : c(this.template), a._item = h, this._content.addChild(h), this.updateItem(h, l, s)), r.label = 4;

              case 4:
                return o++, [3, 1];

              case 5:
                return [2];
            }
          });
        }, i.update = function (e) {
          if (this.isValid) {
            if (this.generateArr.length > 0) {
              var t = this.generateArr.pop();
              t.next().done || this.generateArr.push(t);
            } else this.isCanUpdateActive || (this.updateDirection && this.updateItems(this.updateDirection), this.isCanUpdateActive = !0, this._createEndFun && this._createEndFun());

            if (this._items.length > 2 && this.isCanUpdateActive && this.isNeedCheckHide) for (var n = this.scrollView.node.getComponent(s).getBoundingBoxToWorld(), i = 0; i < this._items.length; i++) {
              var r = this._items[i]._item.getComponent(s).getBoundingBoxToWorld();

              if (n.containsRect(r)) this._items[i]._item.active = !0;else {
                var o = n.intersects(r);
                this._items[i]._item.active = !!o;
              }
            }
          }
        }, i.hideAllItem = function () {
          for (var e = 0; e < this._items.length; e++) this && this._items && this._items[e] && this._items[e]._item && this._items[e]._item.active && (this._items[e]._item.active = !1);
        }, i.updateItem = function (e, t, n) {
          if (e) {
            var i = this.getItemPosition(e, n);
            e.setPosition(i.x, i.y), null != this._updateFunc && this._updateFunc(e, t, n);
          }
        }, i.getPositionInView = function (e) {
          var t = e.parent.getComponent(s).convertToWorldSpaceAR(e.position);
          return this.scrollView.node.getComponent(s).convertToNodeSpaceAR(t);
        }, i.scrollEvent = function (e, t) {
          this.onScroll();
        }, i.onScroll = function () {
          var e = l(0, 0);

          for (this.direction == b.VERTICAL ? e.y = this._lastContentPos.y > this._content.position.y ? -1 : 1 : e.x = this._lastContentPos.x > this._content.position.x ? -1 : 1; this.checkItem(e););

          this._lastContentPos.x = this._content.position.x, this._lastContentPos.y = this._content.position.y;
        }, i.getScrollRect = function () {
          if (this.scrollRect) return this.scrollRect;
          var e = this.scrollView.getComponent(s),
              t = e.convertToWorldSpaceAR(h(0, 0).subtract(h(e.anchorX * e.width, e.height * e.anchorY)));
          return this.scrollRect = new p(t.x - this.spacing, t.y - this.spacing, e.width + 2 * this.spacing, e.height + 2 * this.spacing), this.scrollRect;
        }, i.checkItem = function (e) {
          var t = -1 == e.x || 1 == e.y ? 0 : this._items.length - 1,
              n = this._items[t];

          if (n) {
            var i = n._item;

            if (i) {
              var r = n._index,
                  o = this.getCellSize(),
                  a = this._content.getComponent(s),
                  l = i.getComponent(s),
                  u = a.convertToWorldSpaceAR(i.position),
                  c = r + this._items.length * (-1 == e.x || 1 == e.y ? 1 : -1);

              if (c >= 0 && c < this.datas.length) {
                var h = this.getScrollRect();

                if (this.temVec3[0].x = u.x - o.width * l.anchorX - this.itemOffPos.x, this.temVec3[0].y = u.y + o.height * (1 - l.anchorY) + this.itemOffPos.y, this.temVec3[1].x = u.x + o.width * (1 - l.anchorX) + this.itemOffPos.x, this.temVec3[1].y = u.y + o.height * (1 - l.anchorY) + this.itemOffPos.y, this.temVec3[2].x = u.x - o.width * l.anchorX - this.itemOffPos.x, this.temVec3[2].y = u.y - o.height * l.anchorY - this.itemOffPos.y, this.temVec3[3].x = u.x + o.width * (1 - l.anchorX) + this.itemOffPos.x, this.temVec3[3].y = u.y - o.height * l.anchorY - this.itemOffPos.y, !(h.contains(this.temVec3[0]) || h.contains(this.temVec3[1]) || h.contains(this.temVec3[2]) || h.contains(this.temVec3[3]))) {
                  n._index = c;
                  var p = c;

                  if (-1 == e.x || 1 == e.y) {
                    var d = this._items.shift();

                    this._items.push(d);
                  } else {
                    var f = this._items.pop();

                    this._items.unshift(f), p = c + this._items.length;
                  }

                  return this.updateItem(i, this.datas[n._index], n._index), this._targetFunc && this._targetFunc(p), !0;
                }
              }

              return !1;
            }
          }
        }, i.setCurrentIndex = function (e) {
          if (!(e >= this.datas.length)) {
            var t = e - Math.floor(this._items.length / 2);
            t = Math.min(t = Math.max(0, t), this.datas.length - this._items.length), this.updateItemToIndex(t);
            var n = this.getCellAtIndex(e);

            if (n && n.isValid) {
              var i = n.getComponent(s),
                  r = n.getPosition().add(h(i.width * (.5 - i.anchorX), i.height * (.5 - i.anchorY))),
                  o = this.scrollView.content,
                  a = this.scrollView.node.getComponent(s),
                  l = a.convertToWorldSpaceAR(h(a.width / 2, a.height / 2)),
                  u = o.getComponent(s).convertToNodeSpaceAR(l).subtract(r),
                  c = this.scrollView.getComponent(d),
                  p = c.getScrollOffset().add(new f(u.x, u.y));
              p.x = -p.x, c.scrollToOffset(p);
            }
          }
        }, i.updateItemToIndex = function (e) {
          for (var t = 0; t < this._items.length; t++) {
            var n = this._items[t],
                i = n._item;
            n._index = e + t, this.updateItem(i, this.datas[n._index], n._index);
          }
        }, i.setContentOffset = function (e) {
          this.scrollView.scrollToOffset(e, 2);
        }, i.getContentOffset = function () {
          return this.scrollView.getScrollOffset();
        }, i.setCreateCell = function (e) {
          this._createFun = e;
        }, i.setUpdateCell = function (e) {
          this._updateFunc = e;
        }, i.setTargetFunc = function (e) {
          this._targetFunc = e;
        }, i.setCreateEndCell = function (e) {
          this._createEndFun = e;
        }, i.getCellSize = function () {
          return 0 == this.cellSize.height && this.template && (this.cellSize = this.template.getComponent(s).contentSize), this.cellSize;
        }, i.setCellSize = function (e) {
          e && (this.cellSize = e);
        }, i.getCellAtIndex = function (e) {
          for (var t = 0; t < this._items.length; t++) if (this._items[t]._index == e) return this._items[t]._item;
        }, i.getItemPosition = function (e, t) {
          var n = null,
              i = e.getComponent(s);

          if (this.direction == b.VERTICAL) {
            var r = this.datas.length * (this.getCellSize().height + this.spacing);
            n = l(0, r - (i.height + this.spacing) * (t + 1));

            var o = this._content.getComponent(s);

            n = (n = n.subtract(l(o.width * o.anchorX, o.height * o.anchorY))).add(l(i.width * i.anchorX, i.height * i.anchorY));
          } else o = this._content.getComponent(s), n = (n = (n = l((i.width + this.spacing) * t, 0)).subtract(l(o.width * o.anchorX, o.height * o.anchorY))).add(l(i.width * i.anchorX, i.height * i.anchorY));

          return n.add(this.offPos);
        }, i.removeAllVisableChildren = function () {
          for (var e = this._content.getComponentsInChildren(y), t = e.length - 1; t >= 0; t--) {
            var n = e[t];
            n.node.active && (n.node.removeFromParent(), this._nodePool.push(n.node));
          }
        }, i.onDestroy = function () {
          this._nodePool.forEach(function (e) {
            u(e) && e.destroy();
          }), this._nodePool = [];
        }, i.updateItems = function (e) {
          for (var t = 0; t < this.datas.length + 1; t++) this.checkItem(e);
        }, n;
      }(g)) || v), n._RF.pop();
    }
  };
});
