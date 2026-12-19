/* 太初定柱棍（橙·棍法·定柱）—— 不周山折了，天却没塌；老辈人说，是有人拿一根棍子在下面替它顶着。 */
this.inherits(SKILL);
this.id = "taichu_dingzhu_gun";
this.name = "太初定柱棍";
this.grade = 5;
this.can_enables = ["club"];
this.lianxi_level = 1;
this.learn_condition = { skill: { club: 1600 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_2500")) {
        me.notify("<hir>棍谱入手沉得异样，仿佛握着的不是一册书，而是一截压着千斤的柱子。扉页上只有八个字：「千五问心，柱乃立；未立者，卷不开。」</hir>");
        return false;
    }
    return true;
};
this.desc = "渡虚台前有一根通体焦黑的旧棍，斧凿不入、雷击不折，谁也说不清它立在那里多少年。后来有人从棍底石缝里抠出这部棍谱：此棍不追人、不赶人，只一味往地上「立」——每一棍落地，身上便多一根看不见的「柱」，柱越多，人站得越稳、棍落得越重；等到几根柱子一齐立起来，一棍撑出去，撑的是天，也是命。";
this.xuanzhu_desc = "来历：渡虚台正中的石板上有一道深坑，坑沿的碎石焦黑，像是被什么极重的东西长年累月顶着。";
this.query_enable_prop = function (lv) {
    return { club: { gj: Math.round(lv * 4.6), fy: Math.round(lv * 2.6), zj: Math.round(lv * 1.9), fy_per: Math.floor(lv / 62), diff_sh_per: Math.floor(lv / 85) } };
};
const C = WORLD.COMBAT;
const ZHU = "柱势：每层防御+6%、攻击+4%、减伤+3%，上限3层";
function gainZhu(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "zhusi", "柱势", 3, { prop: { fy_per: 6, gj_per: 4, diff_sh_per: 3 }, duration: 16000, desc: ZHU });
    }
}
this.pfm = {
    dingyuan: {
        name: "定辕",
        distime: 8000, mp: 60, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hio>$N棍尾往地上一顿，闷响如鼓，震得$n脚下一个踉跄；棍头借这一顿之势直直顶了出去——「定辕」。</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + lv / 5200), attack_msg: "" });
            if (target.hp > 0) WORLD.XZ.debuff(target, "xz_dingyuan", "定辕", 6000, { mz_per: -15, gjsd_per: -10 }, "定辕：下盘被棍尾一顿震散，命中-15%、普攻速度-10%");
            gainZhu(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "棍尾顿地一击：造成伤害并令目标【定辕】（命中-15%、普攻速度-10%，6秒），自身凝 1 层【柱势】。"; }
    },
    qianjun: {
        name: "千钧坠",
        distime: 16000, mp: 120, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "zhusi");
            if (n < 1) { me.notify("柱势未立，千钧落不下来。"); return false; }
            C.take(me, "zhusi");
            me.send_room("<hio>$N把棍举过头顶，仿佛举起的是一座山；身后" + n + "根虚影之柱齐齐一亮，棍便随着这一亮轰然砸下——「千钧坠」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.15 + n * 0.34 + lv / 4300), no_dodge: true, attack_msg: "" });
            if (target.hp > 0 && n >= 2) {
                target.add_status({ id: "xz_qianjun", name: "千钧压顶", duration: 2000, is_busy: true, no_diff: true, override: 2, start_msg: "$n被那一棍砸得双膝一软，石板在脚下裂开两道细纹。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【柱势】≥1层：耗尽全部柱势（上限3层），每层 +34% 威力并无视闪避；层数≥2时压住目标 2 秒。"; }
    },
    butian: {
        name: "撑天",
        distime: 30000, mp: 150, release_time: 500, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hio>$N横棍过顶，两臂一沉，脚下的影子仿佛一下子矮了半截；背后三根看不见的柱子缓缓立起，把头顶那片天稳稳托住——「撑天」。</hio>");
            me.set_temp("reflect", { pct: 0.22, id: "xz_chengtian" }, 12000);
            WORLD.XZ.buff(me, "xz_chengtian_st", "撑天", 12000, { fy_per: 32, diff_sh_per: 28, zj_per: 20 }, "撑天：防御+32%、减伤+28%、招架+20%，并反震 22% 所受伤害");
            gainZhu(me, 2);
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "12秒【撑天】：防御+32%、减伤+28%、招架+20%，反震 22% 所受伤害；同时凝 2 层【柱势】。战斗内外皆可用。"; }
    }
};
