/* 大衍合道棍（红·棍法·衍数）—— 大衍之数五十，其用四十有九，遁去其一；那一根没落下的棍，才是最重的一棍。 */
this.inherits(SKILL);
this.id = "dayan_hedao_gun";
this.name = "大衍合道棍";
this.grade = 6;
this.can_enables = ["club"];
this.lianxi_level = 1;
this.learn_condition = { skill: { club: 3000 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_5000")) {
        me.notify("<hir>棍谱是五十根极细的竹筹编成的，抽出任何一根，剩四十九根；再抽，又少一根，怎么也数不回五十。谱末压着一行小字：「未破五千问心者，数得到四十九，却不知那一根去了哪里。」竹筹在你手里自行散开，又自行合拢，不肯成形。</hir>");
        return false;
    }
    return true;
};
this.desc = "合道卷压卷的两部真典之一，传说是天律主衡亲手所书，却连他自己也说不清这部棍谱究竟从何而来。谱上没有招式图，只有五十根竹筹，抽一根、剩四十九根，再抽一根、剩四十八根——抽到最后，谱上只写着八个字：「其用四十有九，遁一不用。」修此棍者，起手时每一棍落下，棍身便多一道「衍数」，像数筹一样一根一根攒上去；衍数攒得越多，棍势越沉、越稳，也越接近那个「五十」。可这部棍法真正的杀着不在那四十九棍，在那个「遁一」：数到极处，留一根不出，这一根便化作「遁一」之形——六息之内，对手那最狠的一记落在了空处，而你那一棍，早已在数外等着。至于最后的「大衍无疆」，是把攒到极处的衍数一次散出去：五十根筹尽数抛向半空，每一根都化作一棍，棍棍落在该落的地方——数尽之后，你再数，又从零开始。";
this.xuanzhu_desc = "来历：合道心石案上摊着一卷竹筹，数来数去只有四十九根，可你若不动它，远远看着，总觉得该是五十根的。";
this.query_enable_prop = function (lv) {
    return { club: { gj: Math.round(lv * 5.6), fy: Math.round(lv * 2.4), zj: Math.round(lv * 1.8), bj_per: Math.floor(lv / 50), add_bjsh_per: Math.floor(lv / 100), str: Math.round(lv * 0.45) } };
};
const C = WORLD.COMBAT;
const YAN = "衍数：五十之数，每层攻击+4%、命中+3%、暴击+1%，上限5层；「遁一」需1层，「合道」需3层，「大衍无疆」需4层";
function addYan(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "dayan_shu", "衍数", 5, { prop: { gj_per: 4, mz_per: 3, bj_per: 1 }, duration: 16000, desc: YAN });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 48) addYan(me, 1);
};
this.pfm = {
    yance: {
        name: "衍策",
        distime: 8000, mp: 70, release_time: 320,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hir>$N把棍横在身前，左手并指在棍身上轻轻一弹，如数竹筹，一弹一数；三弹过后，棍势已成，那根乌沉沉的棍子带着数了三遍的分量，斜斜扫在$n腰肋——「衍策」。</hir>", target);
            for (let i = 0; i < 3; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.42 + lv / 8000), attack_msg: "" });
            }
            addYan(me, 2);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "数筹三弹：连扫 3 棍（每棍约 42% 基础），并使自身凝 2 层【衍数】。"; }
    },
    dunyi: {
        name: "遁一",
        distime: 14000, mp: 110, release_time: 380,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "dayan_shu");
            if (n < 1) { me.notify("筹未上身，那一根无从遁起。"); return false; }
            C.take(me, "dayan_shu");
            me.send_room("<hir>$N数到最后一根时，忽然把手一松——那一根筹没有落下，它「遁」了。四十九根棍影齐齐扫向$n，唯独留着的那一处空当，$n的护势偏偏全堆在那里；而$N真真切切的棍，正从那一处空当里穿了过去——「遁一」！</hir>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + n * 0.28 + lv / 4200), no_dodge: true, cirt: n >= 3 ? function () { return true; } : null, attack_msg: "" });
            me.set_temp("immune_hit", 1, 6000);
            WORLD.XZ.buff(me, "xz_dunyi_st", "遁一", 6000, { ds_per: 15 + n * 5, diff_sh_per: 10 }, "遁一：那一根不在数中，危时自隐——闪避、减伤提升，并可化去下一次所受伤害");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【衍数】≥1层：耗尽衍数，遁一出击（每层 +28% 威力且无视闪避）；层数满 3 时必中暴击；6秒内闪避+15%+5%×层数、减伤+10%，并化去下一次所受伤害。"; }
    },
    hedao: {
        name: "合道",
        distime: 22000, mp: 150, release_time: 480,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "dayan_shu");
            if (n < 3) { me.notify("衍数不足三道，数不合道。"); return false; }
            C.take(me, "dayan_shu");
            me.send_room("<hir>$N把棍往地上一顿，地上的石屑无风自起，绕着棍身排成一圈，像五十根摊开的筹；$N抬手一引，那" + n + "道衍数顺着棍身直灌而下，棍与人、人与数，在这一棍里再也分不出彼此——「合道」！</hir>", target);
            C.hit(me, target, { gj: me.gj * (1.3 + n * 0.34 + lv / 3600), no_parry: true, attack_msg: "" });
            if (n >= 5) {
                C.heal(me, Math.round(me.max_hp * 0.08));
                if (target.hp > 0) {
                    C.dot(target, me, { id: "xz_hedao_dot", name: "道痕", dmg: Math.round(me.gj * 0.36), count: 3, every: 5000, desc: "合道一棍留下的道痕，一呼一吸间隐隐作痛", tick_msg: "<hir>$N身上那一道道痕悄悄亮了一下，痛意从骨头缝里漫上来。</hir>" });
                }
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【衍数】≥3层：耗尽衍数，合道一棍（每层 +34% 威力且无视招架）；层数满 5 时额外回复 8% 气血并留下【道痕】（3跳，每跳约 36% 攻击力）。"; }
    },
    dayan_wujiang: {
        name: "大衍无疆",
        distime: 34000, mp: 230, release_time: 650,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "dayan_shu");
            if (n < 4) { me.notify("衍数未近五十，大衍之数还展不开。"); return false; }
            C.take(me, "dayan_shu");
            me.send_room("<hir>$N把棍高高举起，身上" + n + "道衍数尽数离体，化作漫天竹筹似的光影散向四方；光影落下的那一瞬，每一根筹都成了一棍，棍影层层叠叠，像五十根筹在空中同时落下，把四野尽数笼罩——「大衍无疆」！</hir>", target);
            let hits = n + 1;
            let base = 0.62 + n * 0.1 + lv / 7000;
            for (let i = 0; i < hits; i++) {
                if (target.hp <= 0) break;
                let last = i === hits - 1;
                C.hit(me, target, { gj: me.gj * base, no_parry: last, no_dodge: last, cirt: last ? function () { return true; } : null, attack_msg: "" });
            }
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e === target || e.hp <= 0) continue;
                C.hit(me, e, { gj: me.gj * (base * 0.5), attack_msg: "" });
            }
            WORLD.XZ.buff(me, "xz_dayan_st", "无疆", 8000, { gj_per: 25, bj_per: 20, gjsd_per: 12 }, "无疆：数已展尽，余势未消，攻击+25%、暴击+20%、普攻速度+12%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【衍数】≥4层：耗尽衍数，连落 层数+1 棍（每棍 62% + 每层 10% 威力），末棍必暴且无视闪避招架，其余敌人受 50% 波及；之后 8 秒攻击+25%、暴击+20%、普攻速度+12%。"; }
    }
};