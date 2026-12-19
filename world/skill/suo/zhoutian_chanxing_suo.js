/* 周天缠星索（紫·索法·缠星）—— 索子甩出去，缠的先是人；人挣不脱，缠的就成了他的命数。 */
this.inherits(SKILL);
this.id = "zhoutian_chanxing_suo";
this.name = "周天缠星索";
this.grade = 4;
this.can_enables = ["whip"];
this.lianxi_level = 1;
this.desc = "锁月乾坤索的进境。前一部索法只求「锁住」，这一部求的是「缠」：索头每绕一个圈便在对手身上多缠一道「星索」，一道是一圈，五圈成周天；周天成时，索子一收，对手一身的力气都要被那道看不见的星轨绞走三成。此索最缠人的地方在于：你以为挣断的每一圈，都会在下一息换一个方位重新绕上来。";
this.xuanzhu_desc = "来历：观星台的星图被拓走之后，原处留下五个极圆的浅坑，排布竟与天上五颗星的位置分毫不差。";
this.query_enable_prop = function (lv) {
    return { whip: { gj: Math.round(lv * 3.6), mz: Math.round(lv * 1.7), zj: Math.round(lv * 0.9), gjsd_per: Math.floor(lv / 80), bj_per: Math.floor(lv / 100) } };
};
const C = WORLD.COMBAT;
const SUO = "星索：每层令「收星」「周天」威力+8%，并令其出手渐缓，上限5层";
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && me.random(100) < 40) {
        WORLD.XZ.mark(target, "xingsuo", "星索", 5, SUO);
    }
};
this.pfm = {
    chanrao: {
        name: "缠绕",
        distime: 7000, mp: 45, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N腕子一抖，索子在空中绕出三四个圈，层层叠叠地朝$n身上卷了过去——「缠绕」。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (0.95 + lv / 5200), attack_msg: "" });
            if (target.hp > 0) {
                WORLD.XZ.mark(target, "xingsuo", "星索", 5, SUO);
                WORLD.XZ.mark(target, "xingsuo", "星索", 5, SUO);
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "索随身走一击，并在目标身上缠上 2 道【星索】（上限 5 层，每层令其出手稍缓、受本索法伤害加深）。"; }
    },
    shouxing: {
        name: "收星",
        distime: 15000, mp: 95, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "xingsuo");
            if (n < 1) { me.notify("对方身上无索可收。"); return false; }
            C.take(target, "xingsuo");
            me.send_room("<hiz>$N手腕猛地一收，$n身上" + n + "道星索应声绞紧，勒得衣甲咯吱作响——「收星」！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + n * 0.3 + lv / 4300), no_dodge: true, attack_msg: "" });
            if (target.hp > 0) {
                WORLD.XZ.debuff(target, "xz_shouxing", "索勒", 8000, { fy_per: -10 - n * 3, gjsd_per: -10 }, "索勒：被绞紧的星索勒进甲缝，防御与出手俱缓");
                if (n >= 3) target.add_status({ id: "xz_shouxing_seal", name: "旋缚", duration: 2000, is_busy: true, no_diff: true, override: 2, start_msg: "$n被收紧的索子绞得原地打了个旋，一时挣不脱身。" });
            }
            me.add_mp(Math.round(me.max_mp * 0.05));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标有【星索】：耗尽全部星索（上限5层），每层 +30% 威力并无视闪避；附加【索勒】（防御-10%~-25%、普攻速度-10%，8秒），星索≥3层时缚住目标 2 秒；回复 5% 内力。"; }
    },
    zhoutian: {
        name: "周天",
        distime: 28000, mp: 130, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N把索子往头顶一抛，索身自行绕成一个极大的圆，圆中隐隐有星轨流转，周而不息——「周天」！</hiz>", target);
            if (target.hp > 0) {
                WORLD.XZ.mark(target, "xingsuo", "星索", 5, SUO);
            }
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0) continue;
                let n = C.count(e, "xingsuo");
                C.hit(me, e, { gj: me.gj * (0.85 + n * 0.2 + lv / 4600), attack_msg: "" });
                if (e.hp > 0) WORLD.XZ.mark(e, "xingsuo", "星索", 5, SUO);
            }
            for (let i = 0; i < 2; i++) C.selfStack(me, "suohun", "索魂", 5, { prop: { gj_per: 3, mz_per: 2 }, duration: 12000, desc: "索魂：每层攻击+3%、命中+2%，上限5层" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "索走周天：攻击至多 3 名敌人，按各自【星索】层数增伤并各缠 1 道；同时凝 2 层【索魂】（攻击+3%、命中+2%/层，上限5层）。"; }
    }
};
