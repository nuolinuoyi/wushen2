/* 剑诀 —— 剑类兵器之枢。剑走轻灵，一线寒光里藏着修行者的心。 */
this.inherits(SKILL);
this.id = "sword";
this.name = "剑诀";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.set_default(this.id);
this.desc = "执剑对敌的基本剑术。刺、抹、撩、挂，先把剑拿稳，再谈问天。";
this.attack_actions = ["$N手中$W挽了个剑花，剑尖颤动，朝$n的$l点去", "$N踏前半步，$W化作一道寒光席卷$n的$l"];
this.query_prop = function (lv) {
    return { mz: Math.round(lv * 0.5), gj: Math.round(lv * 0.4) };
};
this.set_pfm("dianci", {
    name: "点刺",
    distime: 6000,
    mp: 15,
    release_time: 500,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hic>$N手腕一抖，$W的剑尖如毒蛇吐信，稳稳送向$n的要害。</hic>", target);
        WORLD.COMBAT.hit(me, target, { gj: me.gj * (1.3 + lv / 4000), mz: me.mz * 1.3, attack_msg: "" });
        me.end_attack(target);
    },
    query_desc: function (me, lv) { return "凝力于尖的一记直刺，命中与伤害俱佳。"; }
});
this.set_pfm("huifeng", {
    name: "回风",
    distime: 10000,
    mp: 20,
    release_time: 600,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hic>$N剑势一引，$W贴着$n的兵刃划了半个圆弧，回手又是一记快剑。</hic>", target);
        WORLD.COMBAT.hits(me, target, 2, function (i) { return { gj: me.gj * (0.65 + i * 0.25 + lv / 6000) }; });
        me.end_attack(target);
    },
    query_desc: function (me, lv) { return "黏住对手兵刃后回剑再击，连出两剑，第二剑更重。"; }
});
