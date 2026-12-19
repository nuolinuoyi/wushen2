/* 枪诀 —— 枪类兵器之枢。一寸长一寸强，枪尖上见的是胆，枪杆上练的是腰。 */
this.inherits(SKILL);
this.id = "staff";
this.name = "枪诀";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.set_default(this.id);
this.desc = "执枪对敌的基本枪术。拦、拿、扎、搠，四字练熟，寻常墟兽近不得身。";
this.attack_actions = ["$N手中$W一抖，枪尖如灵蛇出洞，直取$n的$l", "$N跨步拧腰，$W顺着腰力斜斜刺向$n的$l"];
this.query_prop = function (lv) {
    return { mz: Math.round(lv * 0.3), zj: Math.round(lv * 0.5), gj: Math.round(lv * 0.4) };
};
this.set_pfm("zhici", {
    name: "直刺",
    distime: 6000,
    mp: 15,
    release_time: 500,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hic>$N枪杆后送，$W笔直扎出，枪尖在风里拉出一线尖啸，直奔$n的$l。</hic>", target);
        WORLD.COMBAT.hit(me, target, { gj: me.gj * (1.25 + lv / 4000), no_parry: true, attack_msg: "" });
        me.end_attack(target);
    },
    query_desc: function (me, lv) { return "一扎到底的直刺，破开对手门户，无法招架。"; }
});
this.set_pfm("hengsao", {
    name: "横扫",
    distime: 10000,
    mp: 22,
    release_time: 700,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hic>$N枪杆一沉，腰腹发力，$W贴着地面扫出一个大圆，连$n身侧的敌影一并扫了进去。</hic>", target);
        let list = WORLD.XZ.enemies(me, 2);
        for (let t of list) {
            WORLD.COMBAT.hit(me, t, { gj: me.gj * (0.95 + lv / 5000), no_dodge: false, attack_msg: "" });
        }
        me.end_attack(target);
    },
    query_desc: function (me, lv) { return "横枪一扫，同时攻击两名敌人。"; }
});
