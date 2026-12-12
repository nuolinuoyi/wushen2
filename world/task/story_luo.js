this.inherits(USERTASK);
this.id = "story_luo";
this.sort = 53;

this.story_tail = "上面什么都没有。凿脚窝的人也没说到头有什么，只说往上。";

this.FB = 38;

this.query_title = function (me) {
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>落雁旧事：已成</hic>";
    return "<hic>落雁旧事</hic>";
};

this.query_desc = function (me) {
    return "执录人手里转着一枚断了的箭簇。落雁的人不走平地，走绝壁。壁上凿了脚窝，一排往上，通到看不见的地方。\n"
        + "<mem>下落雁绝壁（cr xu_39 0 0，一路打到底，最后 cr over）。这墟要 4800 级才进得去。</mem>\n"
        + "奖励：30000 潜能，砂金三枚，一卷注疏残卷。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!(me.query_temp("fbc_0_" + this.FB, 0) > 0)) return me.notify("落雁绝壁还没走完。");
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
    me.notify("落雁的执录人把册子合上：不急，门开着。");
};
