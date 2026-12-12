this.inherits(USERTASK);
this.id = "jiuyin";
this.sort = 40;

// 43 个墟，序号 0 到 43（xu_01..xu_44 里少一个编号）
const ALL = 43;

this.count = function (me) {
    var n = 0;
    for (var i = 0; i < ALL; i++) {
        if (me.query_temp("fbc_0_" + i, 0) > 0) n++;
    }
    return n;
};

this.query_title = function (me) {
    var n = this.count(me);
    if (n >= ALL) return "<hic>走完九垠：已成</hic>";
    return "<hic>走完九垠：" + n + "/" + ALL + " 墟</hic>";
};

this.query_desc = function (me) {
    var n = this.count(me);
    return "九垠九块，砂城只是落脚的地方。墟口那块碑写着此处向下，底下每一层都是别人的旧城。\n"
        + "<mem>把 43 个墟各清一遍，一趟要清干净（每间的怪都打，最后 cr over）。</mem>\n"
        + "现在清了 " + n + " 个。\n"
        + "奖励：十万潜能，称号「走完九垠的人」。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return this.count(me) >= ALL ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (this.count(me) < ALL) return me.notify("还有墟没清干净。");
    me.add_exp(0, 100000);
    me.title = "走完九垠的人";
    me.notify("<hiy>你把最后一个墟的门推开，又关上。砂从门缝里漏下来，落在鞋面上。</hiy>");
    me.notify("<hig>你成了走完九垠的人。这话在砂城没什么用，可记账人的册子上，你的名字往后挪了一页。</hig>");
    return true;
};

this.giveup = function (me) {
    me.notify("九垠不会跑。什么时候想下去，墟口一直开着。");
};
