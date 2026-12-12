this.inherits(NPC);
this.set({
    name: "旗录官",
    title: "长御旗录官",
    desc: "旗录官把枪从地上拔起来又插回去，声音很平：「定海这一式只教守。你若想拿它去抢，趁早走。」",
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
this.men_id = "men_chang";
this.men_name = "长御";
this.men_base = "staff";
this.men_skill = "mi_ding_hai";
this.men_miname = "定海";
this.men_motto = "守住的才算数。攻出去又退回来的，不算。";
this.on_master = function (me) {
    return me.notify_fail("旗录官把手一摆：教你的是门里的东西，不是我的。");
};
