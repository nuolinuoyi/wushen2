/* 拳掌 —— 徒手搏击之枢。十指为兵，一腔气血便是最好的兵器。 */
this.inherits(SKILL);
this.id = "unarmed";
this.name = "拳掌";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.set_default(this.id);
this.desc = "空手对敌的基本功夫。拳走中线，掌护周身，练到深处，一抬手便有崩石裂碑的气象。";
this.query_prop = function (lv) {
    return { str: parseInt(lv / 10), gj: Math.round(lv * 0.8) };
};
this.set_pfm("bengquan", {
    name: "崩拳",
    distime: 6000,
    mp: 15,
    release_time: 500,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hiy>$N沉肩坠肘，一拳自腰际平平递出，拳风压得空气「噗」地一响，正朝$n胸前崩去！</hiy>", target);
        WORLD.COMBAT.hit(me, target, { gj: me.gj * (1.35 + lv / 3000), no_parry: true, attack_msg: "" });
        me.end_attack(target);
    },
    query_desc: function (me, lv) {
        return "蓄劲直击，伤害大幅提升，且对手无法招架。";
    }
});
this.set_pfm("lianzhu", {
    name: "连珠",
    distime: 9000,
    mp: 20,
    release_time: 700,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hiy>$N双拳一错，左拳方收右拳又至，拳影如珠落玉盘，密不透风地笼罩$n。</hiy>", target);
        WORLD.COMBAT.hits(me, target, 2, function (i) { return { gj: me.gj * (0.75 + lv / 5000) }; });
        me.end_attack(target);
    },
    query_desc: function (me, lv) {
        return "左右开弓，连续攻出两拳。";
    }
});
