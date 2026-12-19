/* 镇塔妖王 —— 锁妖塔首领（正身）：三阶段，气血每降一档换一套打法。 */
this.inherits(MONSTER);
this.set({
    name: "镇塔妖王", gender: 1, score: 17,
    desc: "那是一头几乎有塔身宽的妖物，通体覆着漆黑的鳞甲，甲缝里渗着幽绿的妖火。它的双肩被两条断塔锁链洞穿，链头坠在石台上，每动一下都拖出长长的刺响。它的脸似人非人，眉骨上横着一道旧疤，那是当年玄都修士镇塔时留下的。它望着你，忽然笑了——那笑里有三百年被锁在塔顶的恨。"
});
WORLD.XZ.monster(this, 820, "lord");
this.skill_map(["bite", 820], ["parry", 780], ["dodge", 780], ["force", 760], ["taotie_tuntian_shi", 820, "bite"], ["jiuyou_shitian", 820, "bite"], ["staff", 800], ["lieyun_qiangfa", 800, "staff"], ["jiuyou_wuying_shen", 780, "dodge"]);
this.phase = 1;
this.on_begin_fight = function () {
    this.send_room("<hir>镇塔妖王锁链一振，整座塔顶都在它脚下簌簌发抖！</hir>");
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    if (this.phase === 1 && Math.random() < 0.3) {
        target.add_status({ id: "yao_fire", name: "妖火", duration: 5000, downside: true, no_diff: true, override: 2, desc: "妖火附体：每息灼烧气血" });
        WORLD.COMBAT.dot(target, this, { id: "yao_fire_dot", name: "妖火", dmg: Math.round(this.gj * 0.5), count: 2, every: 5000, desc: "妖火缠身：每息灼烧" });
    }
    if (this.phase === 2 && Math.random() < 0.35) {
        target.add_status({ id: "seal_pfm", name: "封招", duration: 6000, downside: true, no_diff: true, override: 2, desc: "被妖王的锁链缠住手腕：绝招暂时无法施展" });
        target.send_room("<hir>镇塔妖王腕上的锁链甩出，死死缠住$N的手腕，绝招一时施展不出！</hir>", this);
        target.damage2(Math.round(this.gj * 0.7), this);
        WORLD.COMBAT.killCheck(this, target);
    }
    if (this.phase === 3 && Math.random() < 0.4) {
        const env = this.environment;
        if (env) for (let it of env.items.slice()) if (it.is_player && it.hp > 0) {
            it.send_room("<hir>镇塔妖王双拳砸在石台上，一圈幽绿的妖火自台心爆开！</hir>", this);
            it.damage2(Math.round(this.gj * 0.85), this);
            WORLD.COMBAT.killCheck(this, it);
        }
    }
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0) return;
    const r = this.hp / this.max_hp;
    if (this.phase === 1 && r <= 0.65) {
        this.phase = 2;
        this.send_room("<hir>镇塔妖王震断肩头残链，双手各执一截锁链，链风呼啸——第二阶段的打法变了！</hir>");
        WORLD.XZ.buff(this, "suolian_wu", "锁链舞", 999999, { gj_per: 20, mz_per: 20 }, "双链在手：攻击与命中提高 20%");
    } else if (this.phase === 2 && r <= 0.3) {
        this.phase = 3;
        this.send_room("<hio>镇塔妖王的鳞甲寸寸炸裂，妖火自每一道裂隙里喷涌而出，整座塔顶被映成一片幽绿！</hio>");
        WORLD.XZ.buff(this, "yao_wang_kuang", "妖王狂怒", 999999, { gj_per: 40, ds_per: 15 }, "妖王狂怒：攻击提高 40%，躲闪提高 15%");
    }
};
this.set_drop(
    { obj: "res/zhenya_suolian", min: 3, max: 5, odds: 10000 },
    { obj: "eq/suoyaota/gun", min: 1, max: 1, odds: 1600 },
    { obj: "eq/suoyaota/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/suoyaota/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/suoyaota/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#shuangtian_jimie_jian", min: 1, max: 1, odds: 400 },
    { obj: "book/book#wuxiang_youying", min: 1, max: 1, odds: 300 },
    { obj: "book/book#jiuyou_shitian", min: 1, max: 1, odds: 250 },
    { obj: "st/wudaoshi", min: 2, max: 3, odds: 10000 }
);
