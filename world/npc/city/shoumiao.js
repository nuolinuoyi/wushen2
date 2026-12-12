this.inherits(NPC);
this.set({
    name: "守庙人",
    desc: "一个很瘦的老人，穿着洗得发白的短褂。他坐在香案边上，手里一直在搓一根砂绳。",
    title: "砂城旧庙看守",
    gender: 1,
    age: 63,
    per: 20,
    score: 5,
    family: FAMILIES.NONE,
    level: 0,
    max_mp: 200,
    max_hp: 800,
    prop: { fy: 60 }
});
this.on_master = function (me) {
    return me.notify_fail("守庙人摇了摇头：我不收徒弟。你要学东西，去墙上自己挑。");
}

this.set_ask("坠星", function (me) {
    return me.notify("守庙人手里的砂绳停了一下：「三百年前那一夜，天上掉下来的不是星，是砂。砸出九道口子，砂一直漏到现在。」");
});
this.set_ask("垠", function (me) {
    return me.notify("「一块地方被砂改过，规矩就跟着变。九块，叫九垠。砂城是其中一块，最不像样的那一块。」");
});
this.set_ask("墟", function (me) {
    return me.notify("「砂底下埋着旧的城。城塌了，东西还在。人下去捡，多半捡不回来。」");
});
this.set_ask("武录", function (me) {
    return me.notify("「字能记下招式，记不下手。可人总得先看字。旧庙的梁上原来挂过一本，后来被人拆走了。」");
});
this.set_ask("注疏", function (me) {
    return me.notify("「页边的小字才是真东西。谁写的不知道，写得都对。」");
});
this.set_ask("六门", function (me) {
    return me.notify("「势力巷那六家，各管一摊。你别急着认门，先看看他们要不要你。」");
});
