this.inherits(USERTASK);
this.id = "story_kong";
this.sort = 54;

this.story_tail = "数到一半的人都会停。不是累，是数着数着就忘了自己在数什么。";

this.FB = 34;

this.query_title = function (me) {
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>空渡旧事：已成</hic>";
    return "<hic>空渡旧事</hic>";
};

this.query_desc = function (me) {
    return "执录人把一根竹篙横在膝上，篙身被手磨得发亮。空渡原来有渡口，后来河干了，船还在。船工把船改成了梯子，架在空处。\n"
        + "<mem>下空渡天梯（cr xu_35 0 0，一路打到底，最后 cr over）。这墟要 4300 级才进得去。</mem>\n"
        + "奖励：30000 潜能，砂金三枚，一卷注疏残卷。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!(me.query_temp("fbc_0_" + this.FB, 0) > 0)) return me.notify("空渡天梯还没走完。");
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
    me.notify("空渡的执录人把册子合上：不急，门开着。");
};
