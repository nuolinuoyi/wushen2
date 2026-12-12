this.inherits(USERTASK);
this.id = "zhang_1";
this.sort = 40;

this.FB = 4;

this.query_title = function (me) {
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>对不上的账：已成</hic>";
    return "<hic>对不上的账</hic>";
};

this.query_desc = function (me) {
    return "记账人手里的总账少了三页，墨迹断在一笔矾土上。他说那三页多半还在矾楼地窖最底下压着。\n"
        + "<mem>下一趟矾楼地窖，一间隔一间打到底（cr xu_05 0 0，往北走，最后 cr over 出来）。</mem>\n"
        + "奖励：6000 潜能，5000 钱。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!(me.query_temp("fbc_0_" + this.FB, 0) > 0)) return me.notify("地窖还没清完。");
    me.add_exp(0, 6000, 5000);
    return true;
};

this.giveup = function (me) {
    me.notify("记账人把笔放下：账不能一直缺页。");
};
