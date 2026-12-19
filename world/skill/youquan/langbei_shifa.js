/* 狼背噬法（绿·噬诀·噬天）—— 饿狼扑食，先不要命，才要得了别人的命。 */
this.inherits(SKILL);
this.id = "langbei_shifa";
this.name = "狼背噬法";
this.grade = 1;
this.can_enables = ["bite"];
this.lianxi_level = 1;
this.desc = "幽泉渊深处有一种背生白毛的野狼，饿了七天也敢扑向成年的妖物。这门噬法学的就是那一扑：先把自己豁出去，再从对手身上撕下一块肉来。";
this.xuanzhu_desc = "来历：据说幽泉教某位长老曾在渊底与狼群同食三月，回来时满口獠牙，自称「狼背」。";
this.query_enable_prop = function (lv) {
    return { bite: { gj: Math.round(lv * 1.4), mz: Math.round(lv * 0.7) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    pushi: {
        name: "扑噬",
        distime: 7000, mp: 20, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N伏身一纵，整个人如饿狼扑食般撞进$n怀里，张开牙关便咬——这一口，是拿自己的皮肉换来的。</hiy>", target);
            let cost = Math.round(me.max_hp * 0.06);
            me.add_hp(-cost);
            C.hit(me, target, { gj: me.gj * (1.7 + lv / 3500), attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "自损6%气血换取一记凶狠的扑咬，伤害极高。"; }
    },
    siyao: {
        name: "撕咬",
        distime: 9000, mp: 25, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N咬住$n的$l，脖子猛地一甩，硬生生撕下一块皮肉来，血珠子溅了一地。</hiy>", target);
            let sh = C.hit(me, target, { gj: me.gj * (1.0 + lv / 5000), attack_msg: "" });
            if (sh > 0 && target.hp > 0) {
                WORLD.XZ.dot(target, me, { id: "xz_bleed", name: "流血", dmg: Math.round(me.gj * 0.28), count: 4, every: 4000, desc: "伤口撕开，持续流血", tick_msg: "<hir>$N的伤口还在往外淌血。</hir>" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "撕开伤口，命中后令目标【流血】（4次持续伤害）。"; }
    }
};
