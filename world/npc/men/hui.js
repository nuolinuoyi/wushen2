this.inherits(NPC);
this.set({
    name: "守灰人",
    title: "灰塔守灰人",
    desc: "守灰人蹲在石臼边，手背上全是旧疤。他抬眼看你，慢慢说：「这一口咬下去会疼很久。你要，就拿去。」",
    gender: 1,
    age: 40,
    per: 20,
    score: 6,
    family: FAMILIES.NONE,
    level: 0,
    max_mp: 300,
    max_hp: 1200,
    prop: { fy: 60 }
});
// 赐录用的字段，qiulu 指令按这几个读
this.men_id = "men_hui";
this.men_name = "灰塔";
this.men_base = "bite";
this.men_skill = "mi_xue_re";
this.men_miname = "血热";
this.men_motto = "疼是能用的东西。用完了还记得疼，那才叫本事。";

this.set_ask("旧事", function (me) {
    var t = USERTASK.GET("story_hui");
    if (!t) return me.notify("「门里的事，一时说不完。」");
    if (t.query_state(me) === 2) return me.notify("「这一页你已经替门里写完了。」");
    return me.notify("「门里有一件旧事，写在册子最后。你要听，就照册子上的地方去一趟。」\n" + t.query_desc(me));
});

this.on_master = function (me) {
    return me.notify_fail("守灰人把手一摆：教你的是门里的东西，不是我的。");
};
