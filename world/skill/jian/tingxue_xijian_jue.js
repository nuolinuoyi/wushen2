/* 听雪洗剑诀（紫·剑诀·听雪）—— 雪落无声，剑鸣可听；洗去一身尘垢，雪意自剑尖生。 */
this.inherits(SKILL);
this.id = "tingxue_xijian_jue";
this.name = "听雪洗剑诀";
this.grade = 4;
this.can_enables = ["sword"];
this.lianxi_level = 1;
this.desc = "观星台以东有一片终年落雪的松林，旧时剑客每逢心乱便入林听雪。雪落在剑脊上不化，一层层积成「雪意」；雪意满了，一剑荡出，便如半座雪峰自剑尖崩落。此诀胜在一个「净」字：洗剑一拂，缠身浊气尽去；听雪一静，风声雪声皆入剑中。";
this.xuanzhu_desc = "来历：观星台塌后，唯有那片松林的雪还在落。有人在林边石上刻了八个字：「雪落剑上，心落剑外。」";
this.query_enable_prop = function (lv) {
    return { sword: { gj: Math.round(lv * 3.8), mz: Math.round(lv * 1.8), bj_per: Math.floor(lv / 70), ds_per: Math.floor(lv / 90) } };
};
const C = WORLD.COMBAT;
function gainXue(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "xueyi", "雪意", 6, { prop: { ds_per: 2, gj_per: 2 }, duration: 12000, desc: "雪意：每层躲闪+2%、攻击+2%，上限6层" });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 40) gainXue(me, 1);
    if (sh > 0 && me.query_temp("xz_tingxue")) {
        me.send_room("<hic>$N耳中雪声未歇，随手又是一剑，轻得像一片雪落在$n的肩头。</hic>", target);
        C.hit(me, target, { gj: me.gj * 0.4, attack_msg: "" });
    }
};
this.pfm = {
    xijian: {
        name: "洗剑",
        distime: 10000, mp: 60, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N剑身轻颤，发出一声清越的鸣响，附在剑上的尘垢与浊气随声震落——「洗剑」。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + lv / 5000), attack_msg: "" });
            me.clear_downside(true);
            gainXue(me, 2);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "一剑洗尘：造成伤害，驱散自身全部负面状态，并凝 2 层【雪意】（每层躲闪+2%、攻击+2%，上限6层）。"; }
    },
    tingxue: {
        name: "听雪",
        distime: 18000, mp: 70, release_time: 400, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N阖目侧耳，仿佛听见了很远处的落雪声。再睁眼时，剑上已多了一层薄薄的寒光——「听雪」。</hiz>");
            me.set_temp("xz_tingxue", 1, 8000);
            WORLD.XZ.buff(me, "xz_tingxue_st", "听雪", 8000, { ds_per: 30, mz_per: 15 }, "听雪：躲闪+30%、命中+15%，每次出手追附一剑雪声");
        },
        query_desc: function (me, lv) { return "8秒内进入【听雪】：躲闪+30%、命中+15%，每次出手额外追附一剑（40%威力）。战斗内外皆可用。"; }
    },
    xuebeng: {
        name: "雪崩",
        distime: 22000, mp: 130, release_time: 700,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.take(me, "xueyi");
            if (n < 1) { me.notify("剑上雪意未足，崩不起一座雪峰。"); return false; }
            me.send_room("<hiz>$N把剑上积攒的" + n + "层雪意尽数抖开，松林深处像有什么被惊动了，半座雪峰轰然压向$n——「雪崩」！</hiz>", target);
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0) continue;
                C.hit(me, e, { gj: me.gj * (0.9 + n * 0.34 + lv / 4000), attack_msg: "" });
            }
            if (target.hp > 0 && n >= 4) {
                target.add_status({ id: "xz_xuebeng", name: "雪埋", duration: 2000, is_busy: true, no_diff: true, override: 2, start_msg: "$n被崩落的雪浪没到胸口，一时动弹不得。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【雪意】≥1层：耗尽全部雪意（上限6层），每层 +34% 威力，攻击至多 3 名敌人；雪意≥4层时埋住主目标 2 秒。"; }
    }
};
