/* 擎天镇岳棍（金·棍法·镇山）—— 擎天的一棍能叫人飞出去，镇岳的一阵能把地压沉三寸。 */
this.inherits(SKILL);
this.id = "qingtian_zhenyue_gun";
this.name = "擎天镇岳棍";
this.grade = 3;
this.can_enables = ["club"];
this.lianxi_level = 1;
this.desc = "镇山一脉的金品真传。擎天一式，棍落如天倾，人被打得飞出三丈；镇岳一式，棍势扎根大地，化作一方领域，凡踏入者都要被压得喘不过气；破军则是把整条棍势凝成一点。";
this.xuanzhu_desc = "来历：赤梧山赫连烈闯锁妖塔时以一路擎天棍自第一层打到塔顶，此棍法由此得名。";
this.query_enable_prop = function (lv) {
    return { club: { zj: Math.round(lv * 2.0), fy: Math.round(lv * 1.6), gj: Math.round(lv * 2.2) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    qingtian: {
        name: "擎天",
        distime: 14000, mp: 100, release_time: 800,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiw>$N双手举棍，一棍击出时仿佛连天都塌下一角——$n整个人被棍风掀得离地而起！</hiw>", target);
            C.hit(me, target, { gj: me.gj * (1.35 + lv / 4000), attack_msg: "" });
            if (target.hp > 0) {
                target.add_status({ id: "xz_busy", name: "击飞", duration: 3000, is_busy: true, no_diff: true, override: 2, start_msg: "$n被一棍击飞出去，重重摔在地上，半天爬不起来。" });
                WORLD.XZ.debuff(target, "xz_jifei", "伤筋", 6000, { gj_per: -15 }, "被击飞后气血翻涌，攻击下降");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "重棍击飞：高伤害并使目标忙乱3秒、攻击下降15%（6秒）。"; }
    },
    zhenyue: {
        name: "镇岳",
        distime: 30000, mp: 150, release_time: 700,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N将$W狠狠顿入地下三寸，一圈浑黄的棍气以棍身为中心扩散开来——镇岳！</hiw>", target);
            me.add_status({
                id: "mountain", name: "镇岳", override: 2, duration: 8000, desc: "镇岳领域：每2秒压伤敌人并降其攻击", start_msg: "",
                on_interval: function (t) {
                    let lv2 = t.query_skill("qingtian_zhenyue_gun", 0);
                    for (let e of WORLD.XZ.enemies(t, 4)) {
                        if (e.hp <= 0) continue;
                        e.send_room("<hiy>镇岳之气如山压顶，$N只觉得腿肚子发软。</hiy>");
                        e.damage2(Math.round(t.gj * (0.36 + lv2 / 6000)), t);
                        if (e.hp > 0) WORLD.XZ.debuff(e, "xz_zhenyue", "岳压", 3000, { gj_per: -8 }, "镇岳压身，攻击下降");
                        if (e.hp <= 0) C.killCheck(t, e);
                    }
                }
            });
        },
        query_desc: function (me, lv) { return "展开【镇岳】领域8秒：每2秒压伤至多4名敌人并令其攻击下降8%（可刷新）。"; }
    },
    pojun: {
        name: "破军",
        distime: 16000, mp: 110, release_time: 900,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiw>$N深吸一口气，全身劲力自足底起、经腰脊、贯双臂，尽数汇于棍的一端——「破军」！</hiw>", target);
            C.hit(me, target, { gj: me.gj * (2.1 + lv / 3000), no_parry: true, mz: me.mz * 2, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "把全身劲力凝于一棍的重击，大幅提高命中与伤害并无视招架。"; }
    }
};
