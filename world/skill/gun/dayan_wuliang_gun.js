/* 大衍无量棍（红·下卷·棍法·无量）—— 大衍合道之后还有半卷，半卷上只画着一根棍，棍的两头都没有尽头；据说那是合道之前就有的东西，合道只是它落下来的影子。 */
this.inherits(SKILL);
this.id = "dayan_wuliang_gun";
this.name = "大衍无量棍";
this.grade = 6;
this.can_enables = ["club"];
this.lianxi_level = 1;
this.learn_condition = { skill: { club: 4000 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_7000")) {
        me.notify("<hir>棍谱的纸比寻常的厚一倍，翻开来却只看得到一道淡到几乎不存在的墨痕，墨痕一头在纸里，一头在纸外。页末压着一行小字：「未破七千问心者，此棍尚未起头，也无从收梢。」</hir>");
        return false;
    }
    return true;
};
this.desc = "合道卷的末尾原本还有半卷，被裁了下去，不知流落何方；直到太虚阙破开，这半卷才随着阙上的空白一同露了出来。半卷无名，只题四个字：「大衍无量」。合道卷讲的是五十之数、遁去其一；这半卷却说，那个「一」也不是尽头，一之外还有无量；无量不是数不清，是根本没有数——棍起时没有起处，棍落时没有落处，对手看见的那一棍，只是它路过时落下的一道影子。这路棍法分四重：第一重「无量」，一棍平平扫出，不追不赶，棍风所及之处自生一层「无量」；第二重「衍一」，从无量里衍出那个一，一棍点出，把对手身上那股「有量」的劲点成一层「量」；第三重「归元」，无量归元，一棍横扫四方，把四面八方的量一并收进棍里；到第四重「大衍无量」，棍起处无起，棍落处无落，五十之数、遁去之一、一外之无量尽在那一棍里——这一棍落下之前，对手已然输了；落下之后，也未必知道自己是怎么输的。";
this.xuanzhu_desc = "来历：太虚阙残破的碑林里斜插着一根乌木棍，棍身没有纹路，两头都磨得浑圆；握上去，手心会莫名一沉，像握住了一段没有尽头的路。";
this.query_enable_prop = function (lv) {
    return { club: { gj: Math.round(lv * 6.5), fy: Math.round(lv * 2.5), zj: Math.round(lv * 1.8), bj_per: Math.floor(lv / 45), add_bjsh_per: Math.floor(lv / 85), str: Math.round(lv * 0.5), mz: Math.round(lv * 2.4) } };
};
const C = WORLD.COMBAT;
const WUJI = "无量：棍上凝的一层无量之气，每层攻击+5%、暴击+3%、暴击伤害+3%，上限4层；「衍一」「归元」「大衍无量」可将其化出";
const LIANG = "量：被棍点出的一层有量之劲，每层防御-4%、减伤-3%、闪避-3%，上限4层；「归元」需2层，「大衍无量」需4层";
function addWuji(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "wl_wuji", "无量", 4, { prop: { gj_per: 5, bj_per: 3, add_bjsh_per: 3 }, duration: 15000, desc: WUJI });
    }
}
function addLiang(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "wl_liang", "量", 4, { prop: { fy_per: -4, diff_sh_per: -3, ds_per: -3 }, desc: LIANG, duration: 15000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge) {
        if (me.random(100) < 48) addWuji(me, 1);
        if (me.random(100) < 40) addLiang(target, 1);
    }
};
this.pfm = {
    wuliang: {
        name: "无量",
        distime: 8000, mp: 90, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hir>$N乌木棍平平扫出，不追不赶，棍风却铺得很远，扫过$n身前时像扫过一整片看不见的原野；棍过处，一层无量之气自行凝在棍上——「无量」。</hir>", target);
            C.hit(me, target, { gj: me.gj * (1.18 + lv / 4200), attack_msg: "" });
            addWuji(me, 1);
            addLiang(target, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "平扫无量：造成约 118% 基础伤害，自身凝 1 层【无量】，目标叠 1 层【量】。"; }
    },
    yanyi: {
        name: "衍一",
        distime: 16000, mp: 150, release_time: 420,
        use: function (me, target, lv) {
            if (!target) return false;
            let w = C.count(me, "wl_wuji");
            if (w < 1) { me.notify("棍上无量未凝，这一棍衍不出那个一。"); return false; }
            let l = C.count(target, "wl_liang");
            me.send_room("<hir>$N棍势一顿，从无量的平扫里忽然收出一线，收成极细的一点，正点在$n护身最实的那处；那一点落下，$n身上那股有量之劲却像被点破了一层——「衍一」。</hir>", target);
            C.hit(me, target, { gj: me.gj * (1.5 + w * 0.22 + l * 0.14 + lv / 3900), no_parry: true, attack_msg: "" });
            addLiang(target, 2);
            if (target.hp > 0 && w >= 3) {
                target.add_status({ id: "xz_yanyi_busy", name: "点滞", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被那一点正中，胸口一闷，一口气堵在当场，半晌提不上来。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【无量】≥1层：衍一之棍（无视招架，约 150% + 无量每层 22% + 量每层 14%），目标再叠 2 层【量】；无量≥3层时目标忙乱 1.5 秒。"; }
    },
    guiyuan: {
        name: "归元",
        distime: 25000, mp: 205, release_time: 520,
        use: function (me, target, lv) {
            if (!target) return false;
            let l = C.count(target, "wl_liang");
            if (l < 2) { me.notify("对手身上量未叠两层，归不了元。"); return false; }
            C.take(target, "wl_liang");
            let w = C.count(me, "wl_wuji");
            me.send_room("<hir>$N乌木棍自左而右横扫一周，棍风卷起，把$n身上那" + l + "层有量之劲连人带势扫得兜了一个圈子；四面的量随棍风收进棍里，棍身越来越沉，沉到$N收棍一顿，那" + l + "层量尽数归元——「归元」！</hir>", target);
            let base = 1.85 + l * 0.32 + lv / 3700;
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0) continue;
                if (e === target) C.hit(me, e, { gj: me.gj * base, no_dodge: true, attack_msg: "" });
                else C.hit(me, e, { gj: me.gj * base * 0.55, attack_msg: "" });
            }
            addWuji(me, 1 + (w >= 2 ? 1 : 0));
            WORLD.XZ.buff(me, "xz_guiyuan_st", "归元", 9000, { gj_per: 22, fy_per: 18, zj_per: 14 }, "归元：量归棍中，攻击+22%、防御+18%、招架+14%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【量】≥2层：耗尽量，归元横扫（无视闪避，约 185% + 每层 32%），至多 3 名敌人受 55% 波及；自身再凝 1 层【无量】（已有 2 层及以上时凝 2 层）；9秒内攻击+22%、防御+18%、招架+14%。"; }
    },
    dayan_wuliang: {
        name: "大衍无量",
        distime: 36000, mp: 290, release_time: 720,
        use: function (me, target, lv) {
            if (!target) return false;
            let l = C.count(target, "wl_liang");
            let w = C.count(me, "wl_wuji");
            if (l < 4 || w < 4) { me.notify("量未满四层、无量未满四层，这一棍起不了头。"); return false; }
            C.take(target, "wl_liang");
            C.take(me, "wl_wuji");
            me.send_room("<hir>$N提棍，起处无起；落棍，落处无落。那一棍在$n眼里只是一道极淡的影子，影子掠过时$n还站着，影子散了以后$n才慢慢弯下腰去——五十之数、遁去之一、一外之无量，尽在这一棍里。大衍无量！</hir>", target);
            let base = 2.5 + l * 0.4 + w * 0.4 + lv / 2700;
            let preHp = target.hp;
            C.hit(me, target, { gj: me.gj * base, no_dodge: true, no_parry: true, cirt: function () { return true; }, attack_msg: "" });
            for (let e of WORLD.XZ.enemies(me, 4)) {
                if (e.hp <= 0 || e === target) continue;
                C.hit(me, e, { gj: me.gj * base * 0.6, no_dodge: true, attack_msg: "" });
            }
            if (target.hp > 0) {
                let lost = preHp - target.hp;
                if (lost > 0) {
                    me.send_room("<hir>那一棍的余势并没有散，它顺着$n的脉络又走了一遍，把刚刚还算「有量」的东西一样一样点成了无量。</hir>", target);
                    target.damage2(Math.round(lost * 0.42), this);
                }
                if (target.hp > 0) {
                    target.add_status({ id: "seal_pfm", name: "无量", duration: 2600, downside: true, no_diff: true, override: 2, start_msg: "$n周身像被那一棍扫空了，脑子里一片白，连自己在使什么招都记不起来。" });
                    WORLD.XZ.debuff(target, "xz_wuliang_debuff", "无量", 10000, { fy_per: -22, diff_sh_per: -12, gjsd_per: -14 }, "无量：有量皆空，防御-22%、减伤-12%、普攻速度-14%");
                }
            }
            WORLD.XZ.buff(me, "xz_dayan_wuliang_st", "大衍无量", 11000, { gj_per: 34, bj_per: 26, add_bjsh_per: 22, mz_per: 22, ds_per: 16 }, "大衍无量：棍起无起落无落，攻击+34%、暴击+26%、暴击伤害+22%、命中+22%、闪避+16%");
            C.heal(me, Math.round(me.max_hp * 0.08));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【量】=4层且自身【无量】=4层：尽数耗尽，必暴、无视闪避与招架（约 250% + 量每层 40% + 无量每层 40%），至多 4 名敌人受 60% 波及（无视闪避）；对主目标追加其已损气血 42% 的余势；若未死则封招 2.6 秒、10秒内防御-22%、减伤-12%、普攻速度-14%；自身回复 8% 气血，11秒内攻击+34%、暴击+26%、暴击伤害+22%、命中+22%、闪避+16%。"; }
    }
};