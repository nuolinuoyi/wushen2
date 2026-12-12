this.inherits(USERTASK);
this.id = "men_luo";
this.sort = 23;

this.FB = 7;

this.query_title = function (me) {
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>落雁的活：已成</hic>";
    return "<hic>落雁的活：落雁渡</hic>";
};

this.query_desc = function (me) {
    return "落雁渡那匹头马被扣在对岸，扣它的人开的价是一句话，没人肯听。\n"
        + "<mem>下一趟落雁渡，把这一趟清干净，每间的怪都打了，最深那间的渡口头马也别留下（cr xu_08 0 0，往北一路打过去，最后 cr over 出来）。</mem>\n"
        + "奖励：20000 潜能，一卷注疏残卷。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!(me.query_temp("fbc_0_" + this.FB, 0) > 0)) return me.notify("这一趟还没走完。");
    me.add_exp(0, 20000);
    var obj = me.add_obj("book/zhushu");
    if (obj) me.notify("马录头把" + obj.unit_name() + "放到你手上。");
    return true;
};

this.giveup = function (me) {
    me.notify("马录头没抬头：马录头笑：不用讲价，把话带回来就行。");
};
