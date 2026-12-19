/* 天宪索（红·索法·纪）—— 天网恢恢，疏而不漏；网眼大得能漏过风，漏过雨，偏偏漏不掉做过的事。 */
this.inherits(SKILL);
this.id = "tianxian_suo";
this.name = "天宪索";
this.grade = 6;
this.can_enables = ["whip"];
this.lianxi_level = 1;
this.learn_condition = { skill: { whip: 3000 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_5000")) {
        me.notify("<hir>索谱不是写在纸上，是编在一根真正的旧索里：绳股间每隔一寸嵌着一枚铜简，简上刻着一条律。你试着抽了一股，抽出来的绳子比原来还长。绳索在你掌心里盘了两圈，轻轻一紧，不肯认主。</hir>");
        return false;
    }
    return true;
};
this.desc = "合道卷压卷的第二部真典，与《大衍合道棍》同出一源，却是一个讲「数」、一个讲「纪」。老话说天网恢恢，疏而不漏——那张网大得没边，网眼空得能漏过风、漏过雨，可这世上偏偏没有一件事能从网眼里漏出去。修此索者，长索出手时不急着缠人，先在对手身上「立纲」：每一索扫中，便像在老账上添一笔「纪」，记的是招式、是破绽、是一次比一次少的退路；纪记多了，对手便像被无数条看不见的细绳拴住，一身本事被勒得只剩一半。到这时，一记「执纪」把攒下的纲纪一齐收紧，勒得人连气都喘不匀；而「合道」是把绷紧的索松回来——松不是放，是为了下一手勒得更准。最后的「疏而不漏」最不像杀招：它只是把索甩向半空，任它自己织成一张大网，网上每个眼都空着，看着哪里都能钻；可对手一抬脚，脚下那一个眼早已合拢。";
this.xuanzhu_desc = "来历：合道心的地砖缝里嵌着一截极旧的绳索，绳股散开大半，每一股里都缠着一丝极细的铜线，线头至今还在微微发烫。";
this.query_enable_prop = function (lv) {
    return { whip: { gj: Math.round(lv * 5.5), mz: Math.round(lv * 2.4), bj_per: Math.floor(lv / 52), add_bjsh_per: Math.floor(lv / 105), ds: Math.round(lv * 0.8), fy: Math.round(lv * 1.0) } };
};
const C = WORLD.COMBAT;
const JI = "纪：纲纪记身，每层防御-4%、闪避-3%、命中-2%，上限4层；「执纪」需2层，「合道」需1层，「疏而不漏」需3层";
function addJi(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "tianxian_ji", "纪", 4, { prop: { fy_per: -4, ds_per: -3, mz_per: -2 }, desc: JI, duration: 16000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 45) addJi(target, 1);
};
this.pfm = {
    ligang: {
        name: "立纲",
        distime: 8000, mp: 70, release_time: 320,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hir>$N手腕一抖，长索在半空「啪」地抖出一道笔直的索影，横着抽在$n肩头；这一抽不为伤人，只求在$n身上先立起一道纲，纲一立，后面所有的账便都有处可记——「立纲」。</hir>", target);
            C.hit(me, target, { gj: me.gj * (1.05 + lv / 4600), attack_msg: "" });
            addJi(target, 2);
            WORLD.XZ.buff(me, "xz_ligang_st", "纲举", 6000, { mz_per: 15 }, "纲举：纲一举，目自张，命中+15%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "抖索立纲：造成伤害并为目标叠 2 层【纪】；6秒内自身命中+15%。"; }
    },
    zhiji: {
        name: "执纪",
        distime: 15000, mp: 110, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "tianxian_ji");
            if (n < 2) { me.notify("纲纪未满两道，这一执执不起来。"); return false; }
            C.take(target, "tianxian_ji");
            me.send_room("<hir>$N长索往回一收，索身在$n胸前连绕两绕，把先前记下的" + n + "道纲纪一齐勒紧；这一勒不出声，索子却像活了一样自己往肉里嵌，$n身子一僵，气都短了半截——「执纪」！</hir>", target);
            C.hit(me, target, { gj: me.gj * (1.15 + n * 0.32 + lv / 3900), no_dodge: true, no_parry: n >= 4, cirt: n >= 4 ? function () { return true; } : null, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【纪】≥2层：耗尽纪，收索勒紧（每层 +32% 威力且无视闪避）；层数满 4 时无视招架且必中暴击。"; }
    },
    hedao: {
        name: "合道",
        distime: 22000, mp: 150, release_time: 480,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "tianxian_ji");
            if (n < 1) { me.notify("身上无纪可循，索松了也合不了道。"); return false; }
            C.take(target, "tianxian_ji");
            me.send_room("<hir>$N把绷紧的长索往回一收，索子软下来，像一条冬眠的蛇盘在臂上；软索并不慢，它顺着$n的气息一路游上去，绕过肩、绕过后颈，然后在一瞬之间重新绷直——松松紧紧，本是同一根索，也是同一道——「合道」！</hir>", target);
            for (let i = 0; i < 3; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.62 + n * 0.1 + lv / 6800), no_parry: i === 2, attack_msg: "" });
            }
            C.heal(me, Math.round(me.max_hp * 0.025 * n));
            WORLD.XZ.buff(me, "xz_tianxian_st", "合道", 8000, { gj_per: 20, mz_per: 15, gjsd_per: 12 }, "合道：松紧自如，攻击+20%、命中+15%、普攻速度+12%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【纪】≥1层：耗尽纪，松索三绕（每击 62% + 每层 10% 威力），末击无视招架；回复 2.5%×层数 气血；8秒内攻击+20%、命中+15%、普攻速度+12%。"; }
    },
    shuer_bulou: {
        name: "疏而不漏",
        distime: 34000, mp: 230, release_time: 650,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "tianxian_ji");
            if (n < 3) { me.notify("纪未满三道，这张网织不出来。"); return false; }
            C.take(target, "tianxian_ji");
            me.send_room("<hir>$N把长索往天上一抛，索子到了半空便自己散了，散成千万条极细的索影，纵横交错，织成一张大得望不见边的网；网眼空空的，个个都能钻，$n纵身一掠，偏偏那一个眼在他掠到之前就已合拢——「疏而不漏」！</hir>", target);
            let wait = 1500 + n * 400;
            if (target.hp > 0) {
                target.add_status({ id: "xz_tianxian_busy", name: "天网", duration: wait, is_busy: true, no_diff: true, override: 2, start_msg: "$n四下一望，网眼处处可走，可抬眼看定一处，那一处偏生正正堵在身前，进退无路。" });
            }
            C.hit(me, target, { gj: me.gj * (1.5 + n * 0.36 + lv / 3200), no_dodge: true, no_parry: true, cirt: function () { return true; }, attack_msg: "" });
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e === target || e.hp <= 0) continue;
                C.hit(me, e, { gj: me.gj * (0.75 + n * 0.18 + lv / 6400), no_dodge: true, attack_msg: "" });
                if (e.hp > 0) WORLD.XZ.debuff(e, "xz_tianxian_wang", "落网", 5000, { ds_per: -18, fy_per: -14 }, "落网：沾了网气，闪避、防御俱降");
            }
            if (target.hp > 0) {
                C.dot(target, me, { id: "xz_tianxian_dot", name: "网痕", dmg: Math.round(me.gj * 0.38), count: 3, every: 5000, desc: "天网收拢时勒出的痕迹，一阵一阵发紧", tick_msg: "<hir>$N身上那几道看不见的索痕又紧了紧，像那张网还没收完。</hir>" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【纪】≥3层：耗尽纪，天网罩落——目标被网住 1.5秒+0.4秒×层数并受必暴无视闪避招架的重击（每层 +36% 威力），其余敌人受波及并【落网】（闪避-18%、防御-14%）；目标另中【网痕】（3跳，每跳约 38% 攻击力）。"; }
    }
};