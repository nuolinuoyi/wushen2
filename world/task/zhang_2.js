this.inherits(USERTASK);
this.id = "zhang_2";
this.sort = 41;

this.FB = 16;

this.query_title = function (me) {
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>账上的名字：已成</hic>";
    return "<hic>账上的名字</hic>";
};

this.query_desc = function (me) {
    return "三页账补回来，名字对上了，数还没对上。记账人说差的这一笔在金库里，压在一个姓什么都不知道的人手里。\n"
        + "<mem>下一趟矾楼金库（cr xu_17 0 0，一路打到底，最后 cr over）。</mem>\n"
        + "奖励：12000 潜能，砂金三枚。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!(me.query_temp("fbc_0_" + this.FB, 0) > 0)) return me.notify("金库还没清完。");
    me.add_exp(0, 12000);
    var i;
    for (i = 0; i < 3; i++) me.add_obj("money/gold");
    me.notify("记账人数出三枚砂金，推到你面前。");
    return true;
};

this.giveup = function (me) {
    me.notify("记账人看着账页：这一笔，总得有人去对。");
};
