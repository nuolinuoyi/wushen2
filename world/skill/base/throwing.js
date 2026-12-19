/* 器诀 —— 飞器暗器之枢。出手于几步之外，胜负在方寸之间。 */
this.inherits(SKILL);
this.id = "throwing";
this.name = "器诀";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.set_default(this.id);
this.desc = "飞针、铁蒺藜、柳叶镖——器诀一脉信奉：能在三步外了结的事，不必走到跟前。";
this.query_prop = function (lv) {
    return { mz: Math.round(lv * 0.5), gj: Math.round(lv * 0.3) };
};
this.set_pfm("feixing", {
    name: "飞星",
    distime: 6000,
    mp: 15,
    release_time: 500,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hic>$N两指一弹，一枚暗器脱手飞出，快得像夜空里划过的一点寒星。</hic>", target);
        WORLD.COMBAT.hit(me, target, { gj: me.gj * (1.2 + lv / 4000), mz: me.mz * 1.2, is_throwing: true, attack_msg: "" });
        me.end_attack(target);
    },
    query_desc: function (me, lv) { return "弹出一枚暗器，命中极高。"; }
});
this.set_pfm("lianzhu", {
    name: "连珠",
    distime: 10000,
    mp: 20,
    release_time: 600,
    use: function (me, target, lv) {
        if (!target) return false;
        me.send_room("<hic>$N袖口一扬，三枚暗器品字形飞出，前一枚未到，后两枚已封住$n的退路。</hic>", target);
        WORLD.COMBAT.hits(me, target, 3, function (i) { return { gj: me.gj * (0.45 + lv / 8000), is_throwing: true, attack_msg: "" }; });
        me.end_attack(target);
    },
    query_desc: function (me, lv) { return "连发三枚暗器，织成一片小小的星网。"; }
});
