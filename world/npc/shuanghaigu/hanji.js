/* 霜骸将军·寒戟 —— 霜骸古道首领：寒甲；冰封（昏迷 1 回合）；戟阵（全体多段）。 */
this.inherits(MONSTER);
this.set({
    name: "霜骸将军·寒戟", gender: 1, score: 28,
    desc: "石室里的那尊披甲俑原来是活的。甲片下的身躯早已冻成了青黑色，唯有那双眼睛还在头盔的阴影里亮着，蓝得像两口深井。他手中那杆长戟的戟刃上，冻着几缕没化尽的白雾，像是从多年前那个雪夜一直飘到现在。他缓缓抬起戟，戟尖在石地上划出一道长长的白痕。"
});
WORLD.XZ.monster(this, 900, "boss");
this.skill_map(["bite", 900], ["parry", 860], ["force", 860], ["unarmed", 900], ["hantian_zhang", 900, "unarmed"], ["chiwu_bumieshen", 860, "force"], ["chiwu_fenxuejing", 860, "force"]);
this.ji_n = 0;
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "han_jia", "寒甲", 999999, { diff_sh: 25 }, "霜骸将军的寒甲：受到伤害减免 25%");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0) return;
    if (!this.half && this.hp <= this.max_hp * 0.5) {
        this.half = true;
        this.send_room("<hir>霜骸将军的盔甲缝隙里爆出一层森白的寒霜，他双手握戟，重重往地上一顿——戟阵！</hir>");
        const env = this.environment;
        this.add_status({
            id: "jizhen", name: "戟阵", duration: 4000, duration_count: 4, no_diff: true, downside: true,
            desc: "寒戟的戟阵：每息对所有在场者造成一段穿刺伤害",
            on_interval: function (me2) {
                if (!env) return;
                for (let it of env.items.slice()) {
                    if (it.is_player && it.hp > 0) {
                        it.send_room("<hir>一杆寒戟虚影破空刺落，在$N身上点出一朵血花！</hir>");
                        it.damage2(Math.round(me2.gj * 0.55), me2);
                        WORLD.COMBAT.killCheck(me2, it);
                    }
                }
            }
        });
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.ji_n++;
    if (this.ji_n % 5 === 0) {
        target.add_status({ id: "bing_feng", name: "冰封", duration: 3500, is_busy: true, downside: true, no_diff: true, desc: "被寒戟的戟刃冻住：陷入冰封，一时动弹不得" });
        target.send_room("<hir>寒戟的戟刃擦过$N的肩头，一层白冰瞬间顺着伤口爬满了半边身子——冰封！</hir>", this);
        target.damage2(Math.round(this.gj * 0.8), this);
        WORLD.COMBAT.killCheck(this, target);
    }
};
this.set_drop(
    { obj: "res/shuanggu", min: 3, max: 5, odds: 10000 },
    { obj: "eq/shuanghaigu/dao", min: 1, max: 1, odds: 1600 },
    { obj: "eq/shuanghaigu/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/shuanghaigu/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/shuanghaigu/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#chiwu_bumieshen", min: 1, max: 1, odds: 700 },
    { obj: "book/book#xueyue_wuhen", min: 1, max: 1, odds: 500 },
    { obj: "book/book#chiwu_fenxuejing", min: 1, max: 1, odds: 700 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 10000 }
);
