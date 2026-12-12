this.inherits(USERTASK);
this.id = "story_chang";
this.sort = 52;

this.story_tail = "他不肯脱甲。他说甲一脱，长御就真的没了。";

this.FB = 42;

this.query_title = function (me) {
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>长御旧事：已成</hic>";
    return "<hic>长御旧事</hic>";
};

this.query_desc = function (me) {
    return "执录人把军号按在桌上，号口朝着门。长御的城一座一座丢了，最后剩一座没有城墙的。城门立在空地上，谁都能进，谁都能出。\n"
        + "<mem>下长御最后城（cr xu_43 0 0，一路打到底，最后 cr over）。这墟要 5750 级才进得去。</mem>\n"
        + "奖励：30000 潜能，砂金三枚，一卷注疏残卷。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!(me.query_temp("fbc_0_" + this.FB, 0) > 0)) return me.notify("长御最后城还没走完。");
    me.add_exp(0, 30000);
    var i;
    for (i = 0; i < 3; i++) me.add_obj("money/gold");
    var obj = me.add_obj("book/zhushu");
    me.notify("<hiy>" + this.story_tail + "</hiy>");
    me.notify("<wht>执录人把册子翻到这一页，在你的名字底下画了一道。</wht>");
    if (obj) me.notify("你拿到了" + obj.color_name + "。");
    return true;
};

this.giveup = function (me) {
    me.notify("长御的执录人把册子合上：不急，门开着。");
};
