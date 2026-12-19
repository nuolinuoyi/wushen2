/* 截江断澜剑（金·剑诀·断澜）—— 江面再宽，截不断的是一口气；气够长，一剑划下去，水要停一停才敢接着流。 */
this.inherits(SKILL);
this.id = "jiejiang_duanlan_jian";
this.name = "截江断澜剑";
this.grade = 3;
this.can_enables = ["sword"];
this.lianxi_level = 1;
this.desc = "渡虚渡口的老艄公祖上是个落魄剑客，留下三招半剑法，最完整的一招叫「断澜」：不斩人，先斩水面那一层浪头，浪断了，人自然吓得退半步。此剑剑势极简，只有「截」「断」「回澜」三式，妙处在于每一剑削出去都像在江心划一道线——线划够了三道，江面便被连成一片，一剑横着削出去，谁也趟不过去。";
this.xuanzhu_desc = "来历：渡口下游三里有一道断崖，崖下的水常年往回流，船工说那是早年被人一剑划出来的。";
this.query_enable_prop = function (lv) {
    return { sword: { gj: Math.round(lv * 3.3), mz: Math.round(lv * 1.5), bj_per: Math.floor(lv / 95), dex: Math.round(lv * 0.3), parry_per: Math.floor(lv / 130) } };
};
const C = WORLD.COMBAT;
const XIAN = "江线：每层使「回澜」威力提升并降低目标闪避，上限3层";
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && me.random(100) < 32) {
        WORLD.XZ.mark(target, "jiangxian", "江线", 3, XIAN);
    }
};
this.pfm = {
    jiejiang: {
        name: "截江",
        distime: 7000, mp: 40, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N一剑平平削出，剑风贴着$n身前划过去，像在江面上横着划了一道线——「截江」。</hiy>", target);
            C.hit(me, target, { gj: me.gj * (0.9 + lv / 5600), attack_msg: "" });
            if (target.hp > 0) WORLD.XZ.mark(target, "jiangxian", "江线", 3, XIAN);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "一剑横削，并在目标身上划下 1 道【江线】（上限3层，每层令其闪避下降、受「回澜」伤害加深）。"; }
    },
    duanlan: {
        name: "断澜",
        distime: 13000, mp: 70, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "jiangxian");
            me.send_room("<hiy>$N剑尖下压，一剑朝着$n脚下那道江线斩落——浪头应声断成两截，水花溅起三尺高！——「断澜」。</hiy>", target);
            C.hit(me, target, { gj: me.gj * (0.95 + n * 0.2 + lv / 5000), no_parry: n >= 2, attack_msg: "" });
            if (target.hp > 0) {
                target.add_status({ id: "xz_duanlan", name: "断澜滞", duration: n >= 2 ? 2000 : 1200, is_busy: true, no_diff: true, override: 2, start_msg: "$n脚下一绊，像被一道看不见的浪头涌了下盘，动作滞了一滞。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "斩向【江线】：每层 +20% 威力；江线≥2层时无视招架、并使目标滞住 2 秒（否则 1.2 秒）。"; }
    },
    huilan: {
        name: "回澜",
        distime: 26000, mp: 100, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let foes = WORLD.XZ.enemies(me, 4);
            let n = 0;
            me.send_room("<hio>$N横剑一拉，剑身扫过之处，地面上那些看不见的江线一齐亮起；$N顺势一剑兜底往回一撩，整片江面仿佛都被这一剑掀了起来——「回澜」！</hio>", target);
            for (let e of foes) {
                if (e.hp <= 0) continue;
                let k = C.take(e, "jiangxian");
                n += k;
                C.hit(me, e, { gj: me.gj * (0.8 + k * 0.28 + lv / 5200), attack_msg: "" });
            }
            if (n > 0) me.do_recover(Math.round(me.max_hp * 0.02 * Math.min(4, n)));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "回身横扫至多 4 名敌人，耗尽各自【江线】，每层 +28% 威力；每消耗 1 层回复 2% 气血（至多 4 层）。"; }
    }
};
