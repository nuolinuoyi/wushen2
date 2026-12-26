/* 天宪无极索（红·下卷·索诀·无极）—— 天宪宗上卷讲的是「法」有尽时，下卷只有一句话：法有尽，宪无极。 */
this.inherits(SKILL);
this.id = "tianxian_wuji_suo";
this.name = "天宪无极索";
this.grade = 6;
this.can_enables = ["whip"];
this.lianxi_level = 1;
this.learn_condition = { skill: { whip: 4000 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_7000")) {
        me.notify("<hir>索谱只有三页，第一页写着「有法」，第二页写着「有宪」，第三页只有一根极细的索影，从纸的一端缠到另一端，缠成一个看不见尽头的圈。索影旁一行小字：「未破七千问心者，索无极，心先有极。」</hir>");
        return false;
    }
    return true;
};
this.desc = "天宪宗的上卷《天宪悬索录》讲的是悬、执、无极三段，每一段都还在「法」里；下卷却只有一卷极薄的残片，题名《无极》，据说天宪宗初祖写完上卷之后，把索往天上一抛，索头没入云里，三天三夜也没落回来，他才悟到上卷只是绳结，真正的宪是一条没有头尾、没有端的索。这路索法便从那个「没落回来的索头」里来：第一招「悬宪」，索抛向半空，悬而不落，悬在对手头顶三尺，罩得对手抬不起头；第二招「执宪」，索头自空中落下，正正套在对手身上，像律条套住罪人，越挣越紧；第三招「无极」，索在手中绕成一个没有端点的圈，圈内无始无终，敌人攻来的每一招都像打进了圈里，被绕了三圈才绕出来；到第四招「天宪无极」，索抛向天，三日不落；它落下来时，你已分不清那是索、是律、还是天自己垂下来的一根线——线落之处，万法皆休。";
this.xuanzhu_desc = "来历：太虚阙残碑之间的一根旧索，索身细如发，摸上去却有一节一节的结，数不清有多少个；把索端抖开，抖了半天也抖不到头，索尾总在指缝外头。";
this.query_enable_prop = function (lv) {
    return { whip: { gj: Math.round(lv * 6.45), fy: Math.round(lv * 2.4), zj: Math.round(lv * 1.9), bj_per: Math.floor(lv / 46), add_bjsh_per: Math.floor(lv / 86), str: Math.round(lv * 0.48), ds: Math.round(lv * 1.1) } };
};
const C = WORLD.COMBAT;
const JI = "极：索上绕出的一层无极之气，每层攻击+5%、暴击+3%、闪避+2%，上限4层；「无极」「天宪无极」可将其化出";
const XIAN = "宪：被天宪罩住的一层律意，每层防御-4%、减伤-3%、命中-3%，上限4层；「执宪」需2层，「天宪无极」需4层";
function addJi(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "txj_ji", "极", 4, { prop: { gj_per: 5, bj_per: 3, ds_per: 2 }, duration: 15000, desc: JI });
    }
}
function addXian(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "txj_xian", "宪", 4, { prop: { fy_per: -4, diff_sh_per: -3, mz_per: -3 }, desc: XIAN, duration: 15000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge) {
        if (me.random(100) < 48) addJi(me, 1);
        if (me.random(100) < 40) addXian(target, 1);
    }
};
this.pfm = {
    xuanxian: {
        name: "悬宪",
        distime: 8000, mp: 90, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hir>$N长索往半空一抛，索头没入风中，悬在$n头顶三尺不落；$n只觉头顶沉甸甸压着一条看不见的律，抬不起头来——「悬宪」。</hir>", target);
            C.hit(me, target, { gj: me.gj * (1.18 + lv / 4200), attack_msg: "" });
            addXian(target, 1);
            addJi(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "悬宪于顶：造成约 118% 基础伤害，目标叠 1 层【宪】，自身凝 1 层【极】。"; }
    },
    zhixian: {
        name: "执宪",
        distime: 16000, mp: 155, release_time: 420,
        use: function (me, target, lv) {
            if (!target) return false;
            let k = C.count(target, "txj_xian");
            if (k < 2) { me.notify("宪未罩足两层，这一索套不下去。"); return false; }
            C.take(target, "txj_xian");
            me.send_room("<hir>$N手腕一收，悬在$n头顶的索头应声而落，正正套在$n肩头；索身一节一节地收紧，像律条一条一条地压下来，$n越挣，索收得越紧——「执宪」！</hir>", target);
            C.hit(me, target, { gj: me.gj * (1.55 + k * 0.3 + lv / 3900), no_dodge: true, attack_msg: "" });
            if (target.hp > 0) {
                target.add_status({ id: "xz_zhixian_busy", name: "套索", duration: 1700, is_busy: true, no_diff: true, override: 2, start_msg: "$n肩头被索一缠，越挣越紧，连气都喘得断续。" });
                WORLD.XZ.debuff(target, "xz_zhixian_debuff", "执宪", 8000, { fy_per: -16, diff_sh_per: -10 }, "执宪：被天宪套住，防御-16%、减伤-10%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【宪】≥2层：耗尽宪，执宪套索（无视闪避，约 155% + 每层 30%），目标忙乱 1.7 秒；8秒内防御-16%、减伤-10%。"; }
    },
    wuji: {
        name: "无极",
        distime: 25000, mp: 205, release_time: 520, use_type: 2,
        use: function (me, target, lv) {
            let j = C.count(me, "txj_ji");
            if (j < 2) { me.notify("极未叠足两层，绕不成这个圈。"); return false; }
            let take = Math.min(j, 2);
            for (let i = 0; i < take; i++) C.take(me, "txj_ji");
            me.send_room("<hir>$N把长索在身前一绕，绕成一个圈；圈上没有起点，也没有终点，来招打进圈里，像打进一片没有尽头的回转里，绕了三圈才绕出来——「无极」。</hir>");
            WORLD.XZ.buff(me, "xz_wuji_st", "无极", 10000, { fy_per: 28, ds_per: 20, diff_sh_per: 16 }, "无极：圈在身前，防御+28%、闪避+20%、减伤+16%");
            WORLD.XZ.buff(me, "xz_wuji_gj", "无极气", 10000, { gj_per: 16 }, "无极气：圈中回气，攻击+16%");
            C.heal(me, Math.round(me.max_hp * (0.08 + j * 0.025)));
            C.mp(me, me.max_mp * (0.1 + j * 0.03));
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【极】≥2层：耗尽 2 层极，绕无极圈护身，回复 (8% + 极每层 2.5%) 气血与 (10% + 极每层 3%) 内力；10秒内防御+28%、闪避+20%、减伤+16%、攻击+16%。"; }
    },
    tianxian_wuji: {
        name: "天宪无极",
        distime: 36000, mp: 290, release_time: 720,
        use: function (me, target, lv) {
            if (!target) return false;
            let k = C.count(target, "txj_xian");
            let j = C.count(me, "txj_ji");
            if (k < 4 || j < 4) { me.notify("宪未满四层、极未满四层，这一索抛不出去。"); return false; }
            C.take(target, "txj_xian");
            C.take(me, "txj_ji");
            me.send_room("<hir>$N把长索往天上一抛，索头没入云里，三日不落；$n仰头去望，只见天垂下一线极细的影子，说不清是索、是律、还是天自己的下垂。线落之处没有声响，$n身上所有的招、所有的势、所有刚提起的念头，都像被那一线齐齐收走了——天宪无极！</hir>", target);
            let base = 2.45 + k * 0.4 + j * 0.38 + lv / 2700;
            for (let e of WORLD.XZ.enemies(me, 4)) {
                if (e.hp <= 0) continue;
                if (e === target) C.hit(me, e, { gj: me.gj * base, no_dodge: true, no_parry: true, cirt: function () { return true; }, attack_msg: "" });
                else C.hit(me, e, { gj: me.gj * base * 0.6, no_dodge: true, attack_msg: "" });
            }
            if (target.hp > 0) {
                target.add_status({ id: "seal_pfm", name: "天宪", duration: 2800, downside: true, no_diff: true, override: 2, start_msg: "$n身上那根看不见的索一收，刚提起的劲、刚想起的招，连同嘴边半个字一齐被收了回去。" });
                WORLD.XZ.debuff(target, "xz_tianxian_debuff", "天宪无极", 10000, { fy_per: -24, mz_per: -18, ds_per: -16, gjsd_per: -12 }, "天宪无极：万法皆休，防御-24%、命中-18%、闪避-16%、普攻速度-12%");
            }
            WORLD.XZ.buff(me, "xz_tianxian_st", "天宪无极", 11000, { gj_per: 34, bj_per: 26, add_bjsh_per: 22, fy_per: 20, ds_per: 18, zj_per: 16 }, "天宪无极：宪归于身，攻击+34%、暴击+26%、暴击伤害+22%、防御+20%、闪避+18%、招架+16%");
            C.heal(me, Math.round(me.max_hp * 0.08));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【宪】=4层且自身【极】=4层：尽数耗尽，必暴、无视闪避与招架（约 245% + 宪每层 40% + 极每层 38%），至多 4 名敌人受 60% 波及（无视闪避）；若未死则封招 2.8 秒、10秒内防御-24%、命中-18%、闪避-16%、普攻速度-12%；自身回复 8% 气血，11秒内攻击+34%、暴击+26%、暴击伤害+22%、防御+20%、闪避+18%、招架+16%。"; }
    }
};