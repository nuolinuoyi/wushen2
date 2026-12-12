this.inherits(NPC);
this.set({
    name: "掌册",
    title: "矾楼掌册",
    desc: "掌册从案后抬头，先看你腰上的兵器，再把手里的册子往你面前推了推：「这本不卖。你剑上到了那一层，才看得懂它。」",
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
this.men_id = "men_fan";
this.men_name = "矾楼";
this.men_base = "sword";
this.men_skill = "mi_yi_xian";
this.men_miname = "一线不还";
this.men_motto = "矾楼不养闲人，也不白给字。你手上有几分火候，柜上就给你几分面子。";

this.set_ask("旧事", function (me) {
    var t = USERTASK.GET("story_fan");
    if (!t) return me.notify("「门里的事，一时说不完。」");
    if (t.query_state(me) === 2) return me.notify("「这一页你已经替门里写完了。」");
    return me.notify("「门里有一件旧事，写在册子最后。你要听，就照册子上的地方去一趟。」\n" + t.query_desc(me));
});

this.on_master = function (me) {
    return me.notify_fail("掌册把手一摆：教你的是门里的东西，不是我的。");
};
