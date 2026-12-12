this.inherits(USERTASK);
this.id = "liumen";
this.sort = 12;

const MEN = ["men_fan", "men_hui", "men_chang", "men_luo", "men_kong", "men_wu"];

this.count = function (me) {
    var n = 0;
    for (var i = 0; i < MEN.length; i++) {
        if (me.query_temp("men_seen_" + MEN[i], 0)) n++;
    }
    return n;
};

this.query_title = function (me) {
    var n = this.count(me);
    if (n >= 6) return "<hic>六门都走一遍：已成</hic>";
    return "<hic>六门都走一遍：" + n + "/6</hic>";
};

this.query_desc = function (me) {
    return "势力巷两头各是三扇门，六家门里的执录人都坐着。站在内堂说一句 qiulu，他才会跟你说话。\n"
        + "<mem>把六家的内堂都走到，各说一句 qiulu。</mem>\n"
        + "奖励：9000 潜能，一本天录以下的残页。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return this.count(me) >= 6 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (this.count(me) < 6) return me.notify("还有门没走到。");
    me.add_exp(0, 9000);
    me.notify("<hiy>六扇门里的六个人，说话的口气都不一样。砂城就这么大，门却各是各的。</hiy>");
    return true;
};

this.giveup = function (me) {
    me.notify("门一直在那儿，走不走随你。");
};
