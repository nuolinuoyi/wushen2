/* 牵星引潮索（金·索法·星引）—— 一根索子甩出去，一头系着人，一头系着天上的星；星一动，潮就来了。 */
this.inherits(SKILL);
this.id = "qianxing_yinchao_suo";
this.name = "牵星引潮索";
this.grade = 3;
this.can_enables = ["whip"];
this.lianxi_level = 1;
this.desc = "钧天阙的司阶甲士夜里巡阶，靠一根长索认路：索子甩上城垛，顺手一牵，人便借力踏阶而上。后来有人牵出了门道——索子落地之前，先在空中绕个活结，搭在对手身上便是一道「星引」；星引在身，再一记「引潮」，索身绷直如弦，把对手整个人朝自己这边硬生生带近半步，那股被硬拽出来的惯力，恰好收进自己丹田化作一重「潮生」。若嫌潮头不够，尽可把潮生原样送回去，叫那根索子再搭一次星。";
this.xuanzhu_desc = "来历：钧天阙阙门上悬着一截断了的长索，索头打着一个谁也解不开的活结，据说是当年巡阶人最后一次牵星时留下的。";
this.query_enable_prop = function (lv) {
    return { whip: { gj: Math.round(lv * 3.3), mz: Math.round(lv * 1.55), zj: Math.round(lv * 0.8), gjsd_per: Math.floor(lv / 90), bj_per: Math.floor(lv / 100) } };
};
const C = WORLD.COMBAT;
const XINGYIN = "星引：索头活结搭在身上，被「引潮」拽动时会被硬生生带近一步";
const CHAOSHENG = "潮生：每层攻击+3%、身法+2%，上限3层；「回潮」可将其还回星引";
this.pfm = {
    qianxing: {
        name: "牵星",
        distime: 8000, mp: 55, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N手腕一抖，长索在半空绕出一个活结，索头不急着抽人，只在$n头顶绕了一绕，轻轻搭落——「牵星」。</hiy>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + lv / 5000), attack_msg: "" });
            if (target.hp > 0) WORLD.XZ.debuff(target, "xz_xingyin", "星引", 9000, { ds_per: -8 }, "星引：被索头活结搭住，躲闪-8%；被「引潮」拽中时会吃大亏");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "索搭星引：造成伤害，并在目标身上留下【星引】9秒（躲闪-8%）。"; }
    },
    yinchao: {
        name: "引潮",
        distime: 13000, mp: 85, release_time: 350,
        use: function (me, target, lv) {
            if (!target) return false;
            let has = target.query_status("xz_xingyin") > 0;
            if (has) target.remove_status("xz_xingyin", true);
            me.send_room(has
                ? "<hiy>$N手臂一沉，索身骤然绷得笔直，那一头系着的仿佛不是人，而是半片天潮；$n被硬生生拽近半步，脚下踉跄，$N胸中却多了一重潮生的暖意——「引潮」！</hiy>"
                : "<hiy>$N一索抽落，索头在半空甩了个空响——「引潮」未引到星，只当寻常一鞭。</hiy>", target);
            C.hit(me, target, { gj: me.gj * ((has ? 1.45 : 1.0) + lv / 4600), attack_msg: "" });
            if (has) {
                C.selfStack(me, "chaosheng", "潮生", 3, { prop: { gj_per: 3, ds_per: 2 }, duration: 14000, desc: CHAOSHENG });
                if (target.hp > 0) target.add_status({ id: "xz_yinchao_busy", name: "拽潮", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被绷直的索身硬拽得向前一栽，一时站不稳脚跟。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "目标带【星引】时：伤害提高（约1.45倍基础）并耗尽星引，凝 1 层【潮生】且令目标忙乱1.5秒；无星引则仅为普通一鞭（1.0倍基础）。"; }
    },
    huichao: {
        name: "回潮",
        distime: 24000, mp: 90, release_time: 400, use_type: 2,
        use: function (me, target, lv) {
            let n = C.count(me, "chaosheng");
            if (n < 1) { me.notify("胸中无潮，回不得。"); return false; }
            C.take(me, "chaosheng");
            me.send_room("<hiy>$N深吸一口气，把胸中那" + n + "重潮生顺着索身缓缓送了回去，指尖微微发麻，气血也跟着活泛起来——「回潮」。</hiy>");
            C.heal(me, me.max_hp * (0.04 + n * 0.03));
            C.mp(me, me.max_mp * (0.05 + n * 0.03));
            if (target) {
                WORLD.XZ.debuff(target, "xz_xingyin", "星引", 9000, { ds_per: -8 }, "星引：被索头活结搭住，躲闪-8%；被「引潮」拽中时会吃大亏");
                me.end_attack(target);
            }
        },
        query_desc: function (me, lv) { return "需【潮生】≥1层：耗尽潮生，回复 (4% + 每层3%) 气血与 (5% + 每层3%) 内力，并把索头再次搭回目标身上（施加【星引】）。战斗内外皆可用。"; }
    }
};