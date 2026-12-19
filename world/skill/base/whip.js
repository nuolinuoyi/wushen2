/* 索法 —— 鞭索类兵器之枢。软兵难练，难在收放由心。 */
this.inherits(SKILL);
this.id = "whip";
this.name = "索法";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.set_default(this.id);
this.desc = "以鞭索对敌的基本功夫。长索在手，先缚其手，再问其命。";
this.attack_actions = ["$N手腕一翻，$W如灵蛇般蹿出，抽向$n的$l", "$N手中$W抖出一串鞭花，啪地朝$n的$l甩去"];
this.query_prop = function (lv) {
    return { mz: Math.round(lv * 0.5), ds: Math.round(lv * 0.4) };
};
this.set_pfm("chanwan", {
    name: "缠腕",
    distime: 8000,
    mp: 18,
    release_time: 500,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hic>$N手中$W一抖，索头像活了一般绕上$n的手腕，叫他兵刃施展不开。</hic>", target);
        WORLD.COMBAT.hit(me, target, { gj: me.gj * (0.9 + lv / 5000), attack_msg: "" });
        if (target.hp > 0) {
            WORLD.XZ.debuff(target, "xz_chanwan", "缠腕", 6000, { mz_per: -(15 + Math.floor(lv / 50)) }, "手腕被缠，命中下降");
        }
        me.end_attack(target);
    },
    query_desc: function (me, lv) { return "鞭索缠腕，造成伤害并降低对手命中15%以上，持续6秒。"; }
});
this.set_pfm("jiaofu", {
    name: "绞缚",
    distime: 12000,
    mp: 22,
    release_time: 600,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hic>$N长索一绕一收，$W顺着$n的腿弯缠了上去，猛地向怀里一带！</hic>", target);
        WORLD.COMBAT.hit(me, target, { gj: me.gj * (0.8 + lv / 5000), attack_msg: "" });
        if (target.hp > 0 && me.random(100) < 45 + Math.floor(lv / 40)) {
            target.add_status({ id: "xz_busy", name: "绞缚", duration: 3000, is_busy: true, no_diff: true, override: 2, start_msg: "$n双腿被索缠住，一时动弹不得。" });
        }
        me.end_attack(target);
    },
    query_desc: function (me, lv) { return "缠腿拖拽，有较高几率令对手忙乱3秒。"; }
});
