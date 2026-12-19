/* 棍法 —— 棍类兵器之枢。棍无刃而不杀，却最能打出个公道。 */
this.inherits(SKILL);
this.id = "club";
this.name = "棍法";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.set_default(this.id);
this.desc = "执棍对敌的基本棍术。抡、扫、劈、砸，棍风到处，横行之物自会退避。";
this.attack_actions = ["$N手中$W舞了个花，棍影如山，压向$n的$l", "$N双手握棍，$W沉沉地朝$n的$l捣去"];
this.query_prop = function (lv) {
    return { zj: Math.round(lv * 0.5), fy: Math.round(lv * 0.4) };
};
this.set_pfm("dangsao", {
    name: "荡扫",
    distime: 8000,
    mp: 18,
    release_time: 600,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hiy>$N棍拄地面，人随棍起，$W贴着地皮荡开，卷起一圈尘烟扫向$n的下盘。</hiy>", target);
        let list = WORLD.XZ.enemies(me, 2);
        for (let t of list) WORLD.COMBAT.hit(me, t, { gj: me.gj * (0.8 + lv / 5000), attack_msg: "" });
        if (list.length) {
            let first = list[0];
            if (first.hp > 0 && me.random(100) < 30 + Math.floor(lv / 50)) {
                WORLD.XZ.debuff(first, "xz_busy", "踉跄", 2000, null, "下盘被扫，身形踉跄");
                first.add_status({ id: "xz_busy", name: "踉跄", duration: 2000, is_busy: true, no_diff: true, override: 2, start_msg: "$n下盘被棍风扫中，一个踉跄，险些栽倒。" });
            }
        }
        me.end_attack(target);
    },
    query_desc: function (me, lv) { return "扫棍攻击两名敌人，并有几率令其踉跄（忙乱2秒）。"; }
});
this.set_pfm("yading", {
    name: "压顶",
    distime: 11000,
    mp: 22,
    release_time: 700,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hiy>$N纵身跃起半丈，$W照头盖脸地朝$n砸下，棍风沉沉，压得人喘不过气。</hiy>", target);
        WORLD.COMBAT.hit(me, target, { gj: me.gj * (1.3 + lv / 4000), attack_msg: "" });
        if (target.hp > 0 && me.random(100) < 35 + Math.floor(lv / 60)) {
            target.add_status({ id: "xz_busy", name: "震懵", duration: 2500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被这一棍砸得头晕眼花，方寸大乱。" });
        }
        me.end_attack(target);
    },
    query_desc: function (me, lv) { return "当头重击，有几率令对手忙乱2.5秒。"; }
});
