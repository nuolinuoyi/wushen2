/* 噬诀 —— 兽形妖修之枢。人也好，妖也好，牙口够硬，就能从这天底下撕下一块肉来。 */
this.inherits(SKILL);
this.id = "bite";
this.name = "噬诀";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.set_default(this.id);
this.desc = "模拟妖兽搏噬的基本法门。以齿牙、以爪牙、以一身凶性，向对手要血吃。";
this.query_prop = function (lv) {
    return { gj: Math.round(lv * 0.8), mz: Math.round(lv * 0.3) };
};
this.set_pfm("siyao", {
    name: "撕咬",
    distime: 6000,
    mp: 15,
    release_time: 500,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hiy>$N喉间滚出一声低吼，合身扑上，$n的$l顿时一紧，像是被野兽咬住一般。</hiy>", target);
        WORLD.COMBAT.hit(me, target, { gj: me.gj * (1.1 + lv / 4000), attack_msg: "" });
        if (target.hp > 0 && me.random(100) < 50) {
            WORLD.XZ.dot(target, me, { id: "xz_bleed", name: "流血", dmg: function () { return Math.max(1, Math.round(me.gj * 0.25)); }, count: 3, every: 4000, desc: "伤口不断渗血", tick_msg: "<hir>$N的伤口又渗出一片血珠。</hir>" });
        }
        me.end_attack(target);
    },
    query_desc: function (me, lv) { return "一记凶狠的撕咬，五成几率令对手流血。"; }
});
this.set_pfm("kuangshi", {
    name: "狂噬",
    distime: 12000,
    mp: 25,
    release_time: 700,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hiy>$N双眼泛赤，不顾一切地扑咬$n，连撕带扯，一副要把人活吞了的架势。</hiy>", target);
        let sum = WORLD.COMBAT.hits(me, target, 3, function (i) { return { gj: me.gj * (0.55 + lv / 6000), attack_msg: "" }; });
        if (sum > 0) me.do_recover(Math.round(sum * 0.15));
        me.end_attack(target);
    },
    query_desc: function (me, lv) { return "扑咬三次，并把所造伤害的一小部分化为自身气血。"; }
});
