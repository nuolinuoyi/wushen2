this.inherits(USERTASK);
this.id = "men_fan";
this.sort = 20;

this.FB = 4;

this.query_title = function (me) {
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>矾楼的活：已成</hic>";
    return "<hic>矾楼的活：矾楼地窖</hic>";
};

this.query_desc = function (me) {
    return "地窖里少了一本账。账房先生把它压在最底下，自己也不打算还。\n"
        + "<mem>下一趟矾楼地窖，把这一趟清干净，每间的怪都打了，最深那间的账房先生也别留下（cr xu_05 0 0，往北一路打过去，最后 cr over 出来）。</mem>\n"
        + "奖励：14000 潜能，一卷注疏残卷。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!(me.query_temp("fbc_0_" + this.FB, 0) > 0)) return me.notify("这一趟还没走完。");
    me.add_exp(0, 14000);
    var obj = me.add_obj("book/zhushu");
    if (obj) me.notify("掌册把" + obj.unit_name() + "放到你手上。");
    return true;
};

this.giveup = function (me) {
    me.notify("掌册没抬头：掌册把铜牌翻过来：这活不难，就是得下一趟地窖。");
};
