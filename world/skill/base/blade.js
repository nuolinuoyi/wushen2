/* 刀法 —— 刀类兵器之枢。刀是杀伐之器，练刀的人，先要学会把心横下来。 */
this.inherits(SKILL);
this.id = "blade";
this.name = "刀法";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.set_default(this.id);
this.desc = "执刀劈砍的基本刀术。刀势开阔，一刀下去便是生路与死路。";
this.attack_actions = ["$N手中$W斜劈而下，带起一股恶风，卷向$n的$l", "$N横刀一推，$W映着寒光削向$n的$l"];
this.query_prop = function (lv) {
    return { mz: Math.round(lv * 0.5), gj: Math.round(lv * 0.5) };
};
this.set_pfm("pishan", {
    name: "劈山",
    distime: 7000,
    mp: 18,
    release_time: 600,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hiy>$N双手持刀过顶，吐气开声，$W挟着千钧之势朝$n当头劈落！</hiy>", target);
        WORLD.COMBAT.hit(me, target, { gj: me.gj * (1.55 + lv / 3000), mz: me.mz * 1.1, attack_msg: "" });
        me.end_attack(target);
    },
    query_desc: function (me, lv) { return "举刀过顶全力一劈，伤害极高。"; }
});
this.set_pfm("huiren", {
    name: "回刃",
    distime: 11000,
    mp: 22,
    release_time: 600,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hiy>$N一刀使老，刀锋贴着$n的$l一抹而回，这一手回刃最是阴损。</hiy>", target);
        WORLD.COMBAT.hit(me, target, { gj: me.gj * (1.0 + lv / 5000), no_parry: true , attack_msg: "" });
        me.end_attack(target);
    },
    query_desc: function (me, lv) { return "旧力未竭时回刀再斩，对手无法招架且易出暴击。"; }
});
