/* 墟将·饕 —— 玄都外城首领：吞噬（吞掉玩家增益回血）；墟域持续伤害；二阶段。 */
this.inherits(MONSTER);
this.set({
    name: "墟将·饕", gender: 1, score: 28,
    desc: "它站在无名碑前，比常人高出一个头，身上披着当年玄都城卫的制式重甲，甲片却被墟潮蚀得只剩半边。它的脸藏在头盔的阴影里，阴影中只有一个不断张合的窟窿，窟窿里长满了密密匝匝的牙——牙缝间还卡着半截残剑。它每走一步，脚下的石板就发黑龟裂，裂缝里渗出丝丝蓝光。"
});
WORLD.XZ.monster(this, 990, "lord");
this.skill_map(["bite", 990], ["parry", 950], ["force", 950], ["blade", 990], ["xueyue_wuhen", 990, "blade"], ["sword", 990], ["qingming_wentian_jian", 990, "sword"], ["taiwei_zuowang_jing", 950, "force"]);
this.tun_n = 0;
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.tun_n++;
    if (this.tun_n % 3 === 1) {
        let eaten = 0;
        if (target.status) {
            for (let st of target.status.slice()) {
                if (st && !st.downside && !st.is_busy && st.id !== "xu_yu") {
                    target.remove_status(st.id, true); eaten++;
                }
            }
        }
        if (eaten > 0) {
            this.do_recover(Math.round(this.max_hp * 0.12 * Math.min(3, eaten)));
            target.send_room("<hir>墟将·饕的窟窿一张一合，$N身上数道增益血气被它硬生生吸了过去！它伤处的蓝光随之亮了几分。</hir>", this);
        } else {
            target.send_room("<hiy>墟将·饕张开满是利齿的窟窿，喉咙里发出咕噜咕噜的吞咽声。</hiy>", this);
        }
        target.damage2(Math.round(this.gj * 0.9), this);
        WORLD.COMBAT.killCheck(this, target);
    }
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0) return;
    if (!this.phase2 && this.hp <= this.max_hp * 0.5) {
        this.phase2 = true;
        this.send_room("<hir>墟将·饕发出一声如同铁闸落下般的低吼，脚下龟裂的石板轰然塌陷，一道道幽蓝的墟气从裂缝里腾起——二阶段·墟域展开！</hir>");
        const env = this.environment;
        if (env) {
            for (let it of env.items.slice()) {
                if (it.is_player && it.hp > 0) {
                    it.add_status({ id: "xu_yu", name: "墟域", duration: 12000, downside: true, no_diff: true, desc: "身处墟域之中：每息被墟气侵蚀" });
                }
            }
        }
        WORLD.XZ.buff(this, "xu_tai", "墟化", 60000, { gj_per: 25, ds_per: 15 }, "墟域展开：攻击提高 25%，躲闪提高 15%");
        this.add_status({
            id: "xu_yu_dot", name: "墟域", duration: 3000, duration_count: 6, no_diff: true, downside: true,
            desc: "墟域中每息对所有在场者造成侵蚀伤害",
            on_interval: function (me2) {
                if (!env) return;
                for (let it of env.items.slice()) {
                    if (it.is_player && it.hp > 0) {
                        it.send_room("<hir>蓝黑色的墟气从脚底漫上来，$N只觉浑身发冷，气血像被抽走了一缕。</hir>");
                        it.damage2(Math.round(me2.gj * 0.45), me2);
                        WORLD.COMBAT.killCheck(me2, it);
                    }
                }
            }
        });
    }
};
this.set_drop(
    { obj: "res/xuhe", min: 3, max: 5, odds: 10000 },
    { obj: "eq/xuandu/jian", min: 1, max: 1, odds: 1600 },
    { obj: "eq/xuandu/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/xuandu/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/xuandu/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#qingming_wentian_jian", min: 1, max: 1, odds: 300 },
    { obj: "book/book#jiuyou_shitian", min: 1, max: 1, odds: 300 },
    { obj: "book/book#taiwei_wenxin_pian", min: 1, max: 1, odds: 300 },
    { obj: "st/wudaoshi", min: 1, max: 2, odds: 10000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 3000 },
    { obj: "wen/jijia", min: 1, max: 1, odds: 1200 }
);
