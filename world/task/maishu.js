this.inherits(USERTASK);
this.id = "maishu";
this.sort = 11;

this.query_title = function (me) {
    var n = me.query_temp("maishu_n", 0);
    if (n >= 3) return "<hic>书估的账：已成</hic>";
    return "<hic>书估的账：" + n + "/3 本</hic>";
};

this.query_desc = function (me) {
    return "破局的书估只卖字，不教人。他摊上的册子按档论价，越往上越贵。\n"
        + "<mem>在书估那里换三本书（maishu 书名）。</mem>\n"
        + "奖励：12000 潜能，一卷注疏残卷。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("maishu_n", 0) >= 3 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (me.query_temp("maishu_n", 0) < 3) return me.notify("还没换够三本。");
    me.add_exp(0, 12000);
    var obj = me.add_obj("book/zhushu");
    if (obj) me.notify("书估另外塞给你" + obj.unit_name() + "。");
    return true;
};

this.giveup = function (me) {
    me.notify("账不怕慢，怕的是不看。");
};
