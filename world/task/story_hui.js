this.inherits(USERTASK);
this.id = "story_hui";
this.sort = 51;

this.story_tail = "那块石头是第一个执录人坐出来的。他坐上去就没再下来，塔就从那天开始往高里长。";

this.FB = 41;

this.query_title = function (me) {
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>灰塔旧事：已成</hic>";
    return "<hic>灰塔旧事</hic>";
};

this.query_desc = function (me) {
    return "执录人把塔图铺开，指了指最上面那一格，那一格是空的。灰塔有九层，图上画了十层。第十层没人上去过，上去的人没下来过。\n"
        + "<mem>下灰塔之巅（cr xu_42 0 0，一路打到底，最后 cr over）。这墟要 5500 级才进得去。</mem>\n"
        + "奖励：30000 潜能，砂金三枚，一卷注疏残卷。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!(me.query_temp("fbc_0_" + this.FB, 0) > 0)) return me.notify("灰塔之巅还没走完。");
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
    me.notify("灰塔的执录人把册子合上：不急，门开着。");
};
