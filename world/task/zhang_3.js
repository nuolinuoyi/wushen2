this.inherits(USERTASK);
this.id = "zhang_3";
this.sort = 42;

this.FB = 36;

this.query_title = function (me) {
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>最后一页：已成</hic>";
    return "<hic>最后一页</hic>";
};

this.query_desc = function (me) {
    return "总账翻到最后一页，只剩一个地名：长御天关。记账人说那不是账，是有人记下来的路，走到头的人才能把这一页合上。\n"
        + "<mem>下长御天关（cr xu_37 0 0，一路打到底，最后 cr over）。</mem>\n"
        + "奖励：30000 潜能，一卷注疏残卷。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!(me.query_temp("fbc_0_" + this.FB, 0) > 0)) return me.notify("天关还没走完。");
    me.add_exp(0, 30000);
    var obj = me.add_obj("book/zhushu");
    if (obj) me.notify("记账人把" + obj.unit_name() + "夹进总账，又抽出来还给你。");
    return true;
};

this.giveup = function (me) {
    me.notify("记账人把总账合上：不着急，页在那儿，跑不了。");
};
