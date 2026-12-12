this.inherits(USERTASK);
this.id = "taosha";
this.sort = 10;

this.query_title = function (me) {
    var n = me.query_temp("tao_n", 0);
    if (n >= 20) return "<hic>滩上的活：已成</hic>";
    return "<hic>滩上的活：" + n + "/20 次</hic>";
};

this.query_desc = function (me) {
    return "砂城墟口往南是滩，滩上的砂翻一翻就有灵砂。旧驿那边的砂埋得深，出得也多。\n"
        + "<mem>在野地淘砂二十次（砂海滩、断桥外、旧驿都算）。</mem>\n"
        + "奖励：6000 潜能。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("tao_n", 0) >= 20 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (me.query_temp("tao_n", 0) < 20) return me.notify("还差几次。");
    me.add_exp(0, 6000);
    me.notify("<hiy>你翻够二十回了。手上这把砂，比进城时沉。</hiy>");
    return true;
};

this.giveup = function (me) {
    me.notify("这活不催你，什么时候想翻就去翻。");
};
