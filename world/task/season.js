/* 赛季除墟令（v0.8）—— 七日一期，每期指定一处已解锁的普通副本为「本期墟眼」；
   七日内通关该副本累计至多 6 次，按 1 / 3 / 6 次三档领赏（每期各一次，换期自动清零换目标）。 */
this.inherits(USERTASK);
this.id = "season";

this.create("task/season");

this.PERIOD = 7 * 86400000;
this.BASE = 2922; // 2026-01-01 00:00 UTC 恰为第 2922 期起点 → 显示为「第 1 期」
this.MAX_CNT = 6;
// 三档：次数、奖励描述由 reward() 生成
this.TIERS = [
    { key: "season_r1", need: 1, name: "一档（1 次）" },
    { key: "season_r2", need: 3, name: "二档（3 次）" },
    { key: "season_r3", need: 6, name: "三档（6 次）" }
];

this.period = function () { return Math.floor(Date.now() / this.PERIOD); };
this.label = function (p) { return "第 " + (p - this.BASE + 1) + " 期"; };
this.ttl = function () { return Math.max(1000, (this.period() + 1) * this.PERIOD - Date.now()); };
this.pool = function (me) {
    var d = USERTASK.GET("daily");
    return d && d.pool ? d.pool(me) : [];
};
this.rewardText = function (idx, tier) {
    if (tier === 1) return { xj: 40 + idx * 25, ws: 1, pt: 0 };
    if (tier === 2) return { xj: 30 + idx * 20, ws: 2, pt: 0 };
    return { xj: 60 + idx * 30, ws: 3, pt: 1 };
};
this.rewardStr = function (r) {
    var s = "玄晶 ×" + r.xj + "、悟道石 ×" + r.ws;
    if (r.pt) s += "、悟道点 ×" + r.pt;
    return s;
};

this.ensure = function (me) {
    var p = this.period();
    if (me.query_temp("season_period", 0) === p && me.query_temp("season_fb")) return;
    me.remove_temp("season_fb");
    me.remove_temp("season_cnt");
    for (var i = 0; i < this.TIERS.length; i++) me.remove_temp(this.TIERS[i].key);
    var list = this.pool(me);
    if (!list.length) return;
    var a = list[((p % list.length) + list.length) % list.length];
    var ttl = this.ttl();
    me.set_temp("season_period", p, ttl);
    me.set_temp("season_fb", a.id, ttl);
    me.set_temp("season_cnt", 0, ttl);
    for (var j = 0; j < this.TIERS.length; j++) me.set_temp(this.TIERS[j].key, 0, ttl);
    me.notify("<hiy>【赛季除墟令·" + this.label(p) + "】新期已至：本期墟眼「" + a.name + "」，七日内通关至多六次，三档赏格待领。</hiy>");
};

/* 由 cr.js 副本 100% 完成处回调 */
this.on_clear = function (me, fbId) {
    if (!me || !WORLD.is_server(me)) return;
    this.ensure(me);
    if (me.query_temp("season_fb") !== fbId) return;
    var cnt = me.query_temp("season_cnt", 0) || 0;
    if (cnt >= this.MAX_CNT) return;
    cnt++;
    me.set_temp("season_cnt", cnt, this.ttl());
    var a = AREA.Get_FB(fbId);
    var hit = "";
    for (var i = 0; i < this.TIERS.length; i++) {
        if (this.TIERS[i].need === cnt) hit = "　<hiw>已达" + this.TIERS[i].name + "，可往任务栏领赏。</hiw>";
    }
    me.notify("<hiy>【赛季除墟令】「" + (a ? a.name : fbId) + "」再平一次：本期进度 " + cnt + "/" + this.MAX_CNT + "。</hiy>" + hit);
};

this.query_title = function (me) {
    var fb = me.query_temp("season_fb");
    var a = fb && AREA.Get_FB(fb);
    var cnt = me.query_temp("season_cnt", 0) || 0;
    return "赛季除墟令·" + this.label(this.period()) + "（" + cnt + "/" + this.MAX_CNT + "）· " + (a ? a.name : "待定");
};

this.query_desc = function (me) {
    var fb = me.query_temp("season_fb");
    var a = fb && AREA.Get_FB(fb);
    if (!a) return "此地尚无墟眼可指。";
    var idx = a.fb_index || 0;
    var cnt = me.query_temp("season_cnt", 0) || 0;
    var lines = [];
    lines.push("本期墟眼：<wht>" + a.name + "</wht>（七日一换，余约 " + Math.ceil(this.ttl() / 3600000) + " 小时）");
    lines.push("令旨：七日内通关「" + a.name + "」一次（完成度 100%，普通难度即可）记 1 次，至多记 6 次。当前进度：<hig>" + cnt + "/" + this.MAX_CNT + "</hig>。");
    for (var i = 0; i < this.TIERS.length; i++) {
        var t = this.TIERS[i];
        var done = cnt >= t.need;
        var got = me.query_temp(t.key, 0);
        var st = got ? "<dim>已领</dim>" : (done ? "<hig>可领</hig>" : "<wht>未达</wht>");
        lines.push(t.name + "：" + this.rewardStr(this.rewardText(idx, i + 1)) + "　[" + st + "]");
    }
    if (cnt >= this.MAX_CNT) lines.push("<wht>本期已记满六次，余下几日可驰骋他处，静候下期新令。</wht>");
    else lines.push("<wht>前往：「cr " + a.id + "」或江湖面板。</wht>");
    return lines.join("\n");
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    this.ensure(me);
    if (!me.query_temp("season_fb")) return 0;
    var cnt = me.query_temp("season_cnt", 0) || 0;
    var all = true;
    for (var i = 0; i < this.TIERS.length; i++) {
        if (!me.query_temp(this.TIERS[i].key, 0)) all = false;
        if (cnt >= this.TIERS[i].need && !me.query_temp(this.TIERS[i].key, 0)) return 2;
    }
    return all ? 3 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return false;
    this.ensure(me);
    var fb = me.query_temp("season_fb");
    var a = fb && AREA.Get_FB(fb);
    if (!a) return false;
    var idx = a.fb_index || 0;
    var cnt = me.query_temp("season_cnt", 0) || 0;
    var got = [];
    for (var i = 0; i < this.TIERS.length; i++) {
        var t = this.TIERS[i];
        if (me.query_temp(t.key, 0)) continue;
        if (cnt < t.need) continue;
        var r = this.rewardText(idx, i + 1);
        me.add_obj("st/xuanjing", r.xj);
        me.add_obj("st/wudaoshi", r.ws);
        if (r.pt) me.add_temp("wudao_pt", r.pt);
        me.set_temp(t.key, 1, this.ttl());
        got.push(t.name + "：" + this.rewardStr(r));
    }
    if (!got.length) {
        if (cnt >= this.TIERS[0].need && me.query_temp("season_r3", 0)) me.notify("<wht>本期三档赏格已尽数领过，待新期再来。</wht>");
        else me.notify("<hik>赛季除墟令尚未达成任何一档：本期进度 " + cnt + "/" + this.MAX_CNT + "。</hik>");
        return false;
    }
    me.notify("<hiy>【赛季除墟令·" + this.label(this.period()) + "】领赏：</hiy>" + got.join("；") + "。");
    return true;
};