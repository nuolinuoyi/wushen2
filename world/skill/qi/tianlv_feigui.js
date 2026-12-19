/* 天律飞规（橙·器诀·规矩）—— 天律台上悬着两件法器：一柄量圆的规，一柄校方的矩；圆画不圆，方校不方，天律便不肯落。 */
this.inherits(SKILL);
this.id = "tianlv_feigui";
this.name = "天律飞规";
this.grade = 5;
this.can_enables = ["throwing"];
this.lianxi_level = 1;
this.learn_condition = { skill: { throwing: 2800 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_4500")) {
        me.notify("<hir>器谱展开，纸上没有字，只有一圆一方两个墨印，圆不满，方不直。页边一行小楷：「四千五百问心未过者，规矩在眼前也看不见。」你把谱合上，竟有些心虚。</hir>");
        return false;
    }
    return true;
};
this.desc = "天律台下压着一件谁也没见过全貌的旧器：一柄青铜的「规」，一柄玄铁的「矩」，两件法器本是替天量度用的——规画圆，矩校方，天地万物各有其度，度对了，律才落得下来。不知哪一年，司律的人失了准，这两件法器便自己从台上飞了出来，遇见不平的人便绕着他转：圆规在掌心里转出一道「规」，转满一圈，出手便稳一分；方矩离手后绕着对手划出一个「矩」，划满一方，对手的身法便被框在方框里，越动越涩。修此器者，要同时养这两样东西：规在己身，矩在敌身；规矩皆备，一记「规矩天成」把方圆同时压落——圆罩四野，方定一人，方圆之内，再无一处可以躲闪。";
this.xuanzhu_desc = "来历：天律台悬律廊上有一道极细的圆痕和一道极直的方痕，都是被什么锋利的东西贴着石壁划出来的，痕迹里至今还泛着青铜与玄铁的光。";
this.query_enable_prop = function (lv) {
    return { throwing: { gj: Math.round(lv * 4.9), mz: Math.round(lv * 2.4), bj_per: Math.floor(lv / 60), add_bjsh_per: Math.floor(lv / 105), ds: Math.round(lv * 0.6) } };
};
const C = WORLD.COMBAT;
const GUI = "规：掌中圆规，每层攻击+3%、命中+3%、暴击+1%，上限3层；「规矩天成」需与【矩】同满方成";
const JU = "矩：身陷方框，每层防御-5%、闪避-4%，上限3层；「校方」「规矩天成」可将其尽数压落";
function addGui(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "feigui_gui", "规", 3, { prop: { gj_per: 3, mz_per: 3, bj_per: 1 }, duration: 14000, desc: GUI });
    }
}
function addJu(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "feigui_ju", "矩", 3, { prop: { fy_per: -5, ds_per: -4 }, desc: JU, duration: 12000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry) {
        if (me.random(100) < 45) addGui(me, 1);
        if (me.random(100) < 38) addJu(target, 1);
    }
};
this.pfm = {
    huayuan: {
        name: "画圆",
        distime: 10000, mp: 85, release_time: 350,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hio>$N指间那柄青铜小规自行飞起，绕着$n身周滴溜溜转了一圈，划出一道淡金色的圆；圆成的刹那，$n周身的空当像被人用尺子量过一般，一处一处亮在眼前——「画圆」！</hio>", target);
            for (let i = 0; i < 2; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.78 + lv / 6200), attack_msg: "" });
            }
            addGui(me, 2);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "飞规绕身：连击 2 次（每次约 78% 基础），并使自身凝 2 层【规】。"; }
    },
    jiaofang: {
        name: "校方",
        distime: 18000, mp: 140, release_time: 420,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "feigui_ju");
            if (n < 2) { me.notify("方未划成，这一矩校不下去。"); return false; }
            C.take(target, "feigui_ju");
            let g = C.count(me, "feigui_gui");
            me.send_room("<hio>$N掌中玄铁方矩脱手飞出，在半空一顿，照着$n身上那" + n + "重框子直直压落；方矩所至，$n的护势被硬生生校成了一个方方正正的死框，连抬手都嫌挤——「校方」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.35 + n * 0.34 + g * 0.16 + lv / 3900), no_parry: true, attack_msg: "" });
            if (target.hp > 0) WORLD.XZ.debuff(target, "xz_jiaofang_debuff", "框", 5000, { ds_per: -15, fy_per: -15 }, "框：周身被方矩框死，闪避、防御-15%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【矩】≥2层：压尽【矩】，一矩校下（每层 +34% 威力且无视招架，自身每层【规】再加 16%）；命中后目标 5 秒闪避、防御-15%。"; }
    },
    guiju_tiancheng: {
        name: "规矩天成",
        distime: 32000, mp: 220, release_time: 650,
        use: function (me, target, lv) {
            if (!target) return false;
            let n1 = C.count(me, "feigui_gui"), n2 = C.count(target, "feigui_ju");
            if (n1 < 2 || n2 < 2) { me.notify("规与矩未成对，天成之象还差一半。"); return false; }
            C.take(me, "feigui_gui");
            C.take(target, "feigui_ju");
            me.send_room("<hio>$N双掌一合，掌中圆规与袖里方矩同时跃上半空；圆在半空画开，罩住四野，方在圆心落定，钉住$n一人——方圆既成，天律自至，一道沉得没有声音的青铜光从天而落，正正压在方圆正中——「规矩天成」！</hio>", target);
            let base = 1.5 + n1 * 0.28 + n2 * 0.34 + lv / 3400;
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0) continue;
                if (e === target) {
                    C.hit(me, e, { gj: me.gj * base, no_dodge: true, no_parry: true, cirt: function () { return true; }, attack_msg: "" });
                } else {
                    C.hit(me, e, { gj: me.gj * base * 0.55, no_dodge: true, attack_msg: "" });
                }
            }
            WORLD.XZ.buff(me, "xz_guiju_st", "天成", 8000, { gj_per: 22, bj_per: 18, mz_per: 15 }, "天成：方圆在握，攻击+22%、暴击+18%、命中+15%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需自身【规】≥2层且目标【矩】≥2层：尽数耗尽，天律压落——主目标必暴且无视闪避招架（每层规 +28%、每层矩 +34%），其余敌人受 55% 波及且无视闪避；之后 8 秒攻击+22%、暴击+18%、命中+15%。"; }
    }
};