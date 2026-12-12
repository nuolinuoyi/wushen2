this.inherits(USERTASK);
this.id = "story_wu";
this.sort = 55;

this.story_tail = "温的那一级，是有人一直在坐。坐得久了，石头就记住了。";

this.FB = 37;

this.query_title = function (me) {
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>无声旧事：已成</hic>";
    return "<hic>无声旧事</hic>";
};

this.query_desc = function (me) {
    return "执录人说话很轻，轻到要凑近才听得见。无声巷的名字不是没有声音，是声音被人收走了。收走声音的人坐在王座上。\n"
        + "<mem>下无声王座（cr xu_38 0 0，一路打到底，最后 cr over）。这墟要 4650 级才进得去。</mem>\n"
        + "奖励：30000 潜能，砂金三枚，一卷注疏残卷。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!(me.query_temp("fbc_0_" + this.FB, 0) > 0)) return me.notify("无声王座还没走完。");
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
    me.notify("无声的执录人把册子合上：不急，门开着。");
};
