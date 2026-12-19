/* 流霜剑阵（蓝·剑诀/遁身·流霜）—— 以剑布阵，霜幕护身，冰封锁敌。 */
this.inherits(SKILL);
this.id = "liushuang_jianzhen";
this.name = "流霜剑阵";
this.grade = 2;
this.can_enables = ["sword", "dodge"];
this.lianxi_level = 1;
this.desc = "十三剑练熟，便可原地布下流霜剑阵：剑光成幕，触者带霜反伤；阵眼一凝，能把人冻在原地。";
this.xuanzhu_desc = "来历：流霜一脉的镇场学问，朔风古道上的霜骸兵至今仍摆着这阵。";
this.query_enable_prop = function (lv) {
    return {
        sword: { mz: Math.round(lv * 1.2), gj: Math.round(lv * 1.5), fy: Math.round(lv * 0.8) },
        dodge: { ds: Math.round(lv * 1.2), dex: Math.round(lv * 0.2) }
    };
};
const C = WORLD.COMBAT;
this.pfm = {
    shuangmu: {
        name: "霜幕",
        distime: 20000, mp: 60, release_time: 500,
        use: function (me, target, lv) {
            me.send_room("<hic>$N剑随身转，十三柄剑影在身周排成一圈，霜花自剑尖簌簌而落，织成一道半透明的幕帘。</hic>", target);
            let dur = 6000;
            WORLD.XZ.buff(me, "xz_shuangmu", "霜幕", dur, { diff_sh_per: 20 }, "霜幕护体：受伤减免20%");
            me.set_temp("reflect", { pct: 0.16, id: "xz_shuangmu" }, dur);
        },
        query_desc: function (me, lv) { return "6秒内减伤20%，并将所受伤害的16%以寒气反伤给攻击者（触发一次）。"; }
    },
    bingfeng: {
        name: "冰封",
        distime: 16000, mp: 70, release_time: 700,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N剑阵骤然一收，十三道剑影齐齐钉进$n的影子里，寒气顺着影子往上爬，霎时结了满地白霜！</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + lv / 5000), attack_msg: "" });
            if (target.hp > 0) {
                WORLD.XZ.mark(target, "frost_mark", "寒霜", 5, "寒霜入体：每层降低躲闪", { ds_per: -6 });
                WORLD.XZ.mark(target, "frost_mark", "寒霜", 5, "寒霜入体：每层降低躲闪", { ds_per: -6 });
                if (C.count(target, "frost_mark") >= 2 || me.random(100) < 60) {
                    target.add_status({ id: "xz_bingfeng", name: "冰封", duration: 2500, is_busy: true, no_diff: true, override: 2, start_msg: "$n脚下生冰，竟被牢牢冻在原地，动弹不得。" });
                }
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "一剑引霜钉影，造成伤害并叠加2层【寒霜】，高概率将目标【冰封】（忙乱2.5秒）。"; }
    }
};
