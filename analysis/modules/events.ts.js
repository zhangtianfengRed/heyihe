System.register("chunks:///_virtual/events.ts", ["cc", "./typed-event.ts"], function (e) {
  var t, n;
  return {
    setters: [function (e) {
      t = e.cclegacy;
    }, function (e) {
      n = e.TypedEvent;
    }],
    execute: function () {
      t._RF.push({}, "36ffblQgqhK8JqukTi83k4n", "events", void 0), e("BEFORE_NODE_REMOVE", "BEFORE_NODE_REMOVE"), e("ON_NODE_REMOVE", "ON_NODE_REMOVE"), e("cheatEvent", new n()), e("platformEvent", new n()), e("userEvent", new n()), e("adEvent", new n()), e("panelEvent", new n()), e("operEvent", new n()), e("shareRecordEvent", new n());
      var r = e("default", function () {});
      r.goMain = "go_main", r.restart = "restart", r.updatePos = "update_pos", r.stopTime = "stop_time", r.upLevel = "up_level", r.downLevel = "down_level", r.selectLevel = "select_level", r.hideMap = "hide_map", r.roadTip = "road_tip", t._RF.pop();
    }
  };
});
