this.inherits(USERTASK);
this.id = "story_fan";
this.sort = 50;

this.story_tail = "船主当年是掌册的师兄。他留在船上，是因为账要有人对着水看。";

this.FB = 32;

this.query_title = function (me) {
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>矾楼旧事：已成</hic>";
    return "<hic>矾楼旧事</hic>";
};

this.query_desc = function (me) {
    return "掌册把旧门牌翻过来，背面刻着一个浮字。矾楼最早不是楼，是船。船停在干地上，帆一直张着，等人来买字。后来字卖完了，人才上岸盖楼。\n"
        + "<mem>下矾楼浮船（cr xu_33 0 0，一路打到底，最后 cr over）。这墟要 4000 级才进得去。</mem>\n"
        + "奖励：30000 潜能，砂金三枚，一卷注疏残卷。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!(me.query_temp("fbc_0_" + this.FB, 0) > 0)) return me.notify("矾楼浮船还没走完。");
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
    me.notify("矾楼的执录人把册子合上：不急，门开着。");
};
