this.inherits(NPC);
this.set({
    name: "收笺人",
    title: "无声收笺人",
    desc: "收笺人把一张空白纸推到你面前，笔也推过来：「无声雨不写招式，只写什么时候出手。看完烧掉。」",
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
this.men_id = "men_wu";
this.men_name = "无声";
this.men_base = "throwing";
this.men_skill = "mi_wu_sheng_yu";
this.men_miname = "无声雨";
this.men_motto = "只接一种委托。做完就走，不留名字。";

this.set_ask("旧事", function (me) {
    var t = USERTASK.GET("story_wu");
    if (!t) return me.notify("「门里的事，一时说不完。」");
    if (t.query_state(me) === 2) return me.notify("「这一页你已经替门里写完了。」");
    return me.notify("「门里有一件旧事，写在册子最后。你要听，就照册子上的地方去一趟。」\n" + t.query_desc(me));
});

this.on_master = function (me) {
    return me.notify_fail("收笺人把手一摆：教你的是门里的东西，不是我的。");
};
