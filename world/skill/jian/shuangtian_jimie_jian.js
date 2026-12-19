/* 霜天寂灭剑（紫·剑诀·流霜）—— 规则级的寒：把对手身上所有的霜一次点燃。 */
this.inherits(SKILL);
this.id = "shuangtian_jimie_jian";
this.name = "霜天寂灭剑";
this.grade = 4;
this.can_enables = ["sword"];
this.lianxi_level = 1;
this.desc = "霜天之下，无物不寂。此剑能引动对手体内积存的全部寒霜，一层层剥开他的气血与生机；霜尽之处，连治愈之力也一并封死。";
this.xuanzhu_desc = "来历：流霜十三剑的第十三式，非剑谱所载，而是冻骨驿中一位不肯留名的老卒以命换来的残篇。";
this.query_enable_prop = function (lv) {
    return { sword: { mz: Math.round(lv * 1.6), gj: Math.round(lv * 2.6), bj_per: Math.floor(lv / 70) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    jimo: {
        name: "寂灭",
        distime: 16000, mp: 110, release_time: 800,
        no_check: true,
        check: function (me) {
            let t = me.query_enemy();
            if (!t || C.count(t, "frost_mark") < 1) {
                me.notify("对手身上没有【寒霜】，寂灭无从谈起。");
                return false;
            }
            return true;
        },
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.consume(target, "frost_mark");
            me.send_room("<hiz>$N剑锋一转，$n体内积存的寒霜被尽数引动，由内而外爆出一蓬冰尘——「寂灭」。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.15 + n * 0.48 + lv / 4000), no_parry: true, attack_msg: "" });
            if (target.hp > 0 && n >= 3) {
                target.add_status({ id: "heal_ban", name: "寒毒封脉", duration: 8000, no_diff: true, override: 2, downside: true, start_msg: "$n经脉被寒毒封死，一时间任何疗伤手段都失了效。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "引爆目标全部【寒霜】：每层使威力提升48%，并无视招架；引爆3层以上时封住其经脉（禁疗8秒）。"; }
    },
    shuangtian: {
        name: "霜天",
        distime: 26000, mp: 140, release_time: 800,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N吟出一声清啸，天上仿佛垂下无边霜色，方圆之内所有敌影身上同时凝起白霜！</hiz>", target);
            let list = WORLD.XZ.enemies(me, 4);
            for (let e of list) {
                if (e.hp <= 0) continue;
                C.hit(me, e, { gj: me.gj * (1.05 + lv / 5000), attack_msg: "" });
                if (e.hp > 0) WORLD.XZ.mark(e, "frost_mark", "寒霜", 5, "寒霜入体：每层降低躲闪", { ds_per: -6 });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "霜色漫天：攻击至多4名敌人，并为存活者各叠1层【寒霜】。"; }
    },
    juehan: {
        name: "绝寒",
        distime: 45000, mp: 160, release_time: 700,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N屈指一弹剑身，一声清越的剑鸣里透出彻骨的寒——「绝寒」！</hiz>", target);
            let list = WORLD.XZ.enemies(me, 4);
            for (let e of list) {
                if (e.hp <= 0) continue;
                e.damage2(Math.round(me.gj * (0.6 + lv / 5000)), me);
                if (e.hp > 0) {
                    e.add_status({ id: "xz_bingfeng", name: "绝寒", duration: 3000, is_busy: true, no_diff: true, override: 2, start_msg: "$n被彻骨之寒冻得僵在原地。" });
                    WORLD.XZ.mark(e, "frost_mark", "寒霜", 5, "寒霜入体：每层降低躲闪", { ds_per: -6 });
                    WORLD.XZ.mark(e, "frost_mark", "寒霜", 5, "寒霜入体：每层降低躲闪", { ds_per: -6 });
                }
                if (e.hp <= 0) C.killCheck(me, e);
            }
            WORLD.XZ.buff(me, "xz_juehan", "绝寒剑意", 8000, { gj_per: 25 }, "寒意入剑，攻击提升25%");
        },
        query_desc: function (me, lv) { return "全体寒伤并冰冻3秒、各叠2层【寒霜】，自身8秒内攻击提升25%。"; }
    }
};
