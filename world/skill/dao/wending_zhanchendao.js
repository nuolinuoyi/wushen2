/* 问鼎斩尘刀（橙·刀诀·斩尘）—— 问鼎台前的石阶上落了一层几百年没人扫的尘；守鼎人扫阶从不使扫帚，只用一把刀，刀过处，尘自己就让开了路。 */
this.inherits(SKILL);
this.id = "wending_zhanchendao";
this.name = "问鼎斩尘刀";
this.grade = 5;
this.can_enables = ["blade"];
this.lianxi_level = 1;
this.learn_condition = { skill: { blade: 3600 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_5900")) {
        me.notify("<hir>刀谱扉页沾着一层极细的灰，指腹一抹，灰下露出四个字：「刀过尘开」。后面一行更小的字：「五千九百问心未过，尘厚，刀犹在鞘中。」你把刀谱合上，掌心落了一层细灰。</hir>");
        return false;
    }
    return true;
};
this.desc = "问鼎台的九百九十九级石阶，几百年没人扫过，阶面上积着一层极细的白尘，踩上去不扬，抬手一抹却满掌都是。守鼎人每天上阶，手里不拿扫帚，只提一把窄背长刀——刀不碰阶面，只是贴着尘上三寸平平掠过，那层尘便像被什么轻轻推了一把，自己往两边让开一条路来。这路刀法练的便是「拂」与「斩」：起手「拂尘」刀贴着尘面走，不伤人筋骨的深处，只把对手身上护身那股虚浮的「尘气」一层层拂开；尘气去尽，敌手的破绽便像阶面上的尘一样让开一条道；再出「斩尘」，刀顺着道直入，斩的从来不是皮肉，是尘埃落定那一刻的犹疑。等到对手身上尘气叠满四层，那一记「绝尘」便能把四层尘尽数斩落，刀光过处，连影子都被削去半截。至于最后一招「问鼎一刀」，守鼎人只在阶顶使过一回：刀出时整个人先静下来，像鼎已落座，那一刀落下时并无风声，只有一种尘埃终于落定的安静。";
this.xuanzhu_desc = "来历：问鼎台石阶最末一级的缝里插着一把窄背长刀，刀身薄得透光，刃口上却连一道划痕也没有；刀柄缠着旧布，布上隐隐渗着一点暗红，像拭过很多年、终究没拭净。";
this.query_enable_prop = function (lv) {
    return { blade: { gj: Math.round(lv * 5.5), mz: Math.round(lv * 2.4), bj_per: Math.floor(lv / 56), add_bjsh_per: Math.floor(lv / 94), str: Math.round(lv * 0.46), fy: Math.round(lv * 0.9) } };
};
const C = WORLD.COMBAT;
const FENG = "锋：刀过尘开带起的一线冷锋，每层攻击+4%、暴击+2%，上限3层；「斩尘」「绝尘」可将其尽数化入刀光";
const CHEN = "尘：对手身上虚浮的护身尘气，每层防御-4%、减伤-2%、闪避-3%，上限4层；「斩尘」需2层，「绝尘」需3层";
function addFeng(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "wd_feng", "锋", 3, { prop: { gj_per: 4, bj_per: 2 }, duration: 14000, desc: FENG });
    }
}
function addChen(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "wd_chen", "尘", 4, { prop: { fy_per: -4, diff_sh_per: -2, ds_per: -3 }, desc: CHEN, duration: 14000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge) {
        if (me.random(100) < 44) addChen(target, 1);
        if (me.random(100) < 36) addFeng(me, 1);
    }
};
this.pfm = {
    fuchen: {
        name: "拂尘",
        distime: 8000, mp: 82, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hio>$N刀背贴着$n护身三寸平平掠过，刀锋离得极近，却不深进，像有人拿长刀当扫帚拂开一层浮尘——「拂尘」。</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.12 + lv / 4300), attack_msg: "" });
            addChen(target, 1);
            addFeng(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "刀拂浮尘：造成约 112% 基础伤害，目标叠 1 层【尘】，自身凝 1 层【锋】。"; }
    },
    zhanchen: {
        name: "斩尘",
        distime: 17000, mp: 135, release_time: 420,
        use: function (me, target, lv) {
            if (!target) return false;
            let c = C.count(target, "wd_chen");
            let f = C.count(me, "wd_feng");
            if (c < 2) { me.notify("尘未让开两层，这一刀斩不进那道道里。"); return false; }
            C.take(target, "wd_chen");
            if (f > 0) C.take(me, "wd_feng");
            me.send_room("<hio>$N刀势一顿，顺着$n身上那" + c + "层尘气让开的一线小道直直递入，刀身薄得像一片光，切入时不带一点声息——「斩尘」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.5 + c * 0.28 + f * 0.16 + lv / 4200), no_parry: true, attack_msg: "" });
            if (target.hp > 0 && c >= 3) {
                addChen(target, 1);
                WORLD.XZ.debuff(target, "xz_zhanchen_debuff", "尘落", 6000, { ds_per: -14, mz_per: -10 }, "尘落：刀光过处，闪避-14%、命中-10%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【尘】≥2层：耗尽尘（并一并耗尽自身【锋】），一刀直入（约 150% + 尘每层 28% + 锋每层 16%，无视招架）；尘≥3层时再叠 1 层尘，6秒内目标闪避-14%、命中-10%。"; }
    },
    juechen: {
        name: "绝尘",
        distime: 26000, mp: 180, release_time: 520,
        use: function (me, target, lv) {
            if (!target) return false;
            let c = C.count(target, "wd_chen");
            if (c < 3) { me.notify("尘气未到三层，绝不了底。"); return false; }
            C.take(target, "wd_chen");
            C.take(me, "wd_feng");
            me.send_room("<hio>$N刀锋一横，把$n身上" + c + "层尘气尽数一笔抹去；刀光过处，尘不飞扬，只齐齐落定，连$n脚下的影子都被削去半截——「绝尘」！</hio>", target);
            let base = 1.95 + c * 0.36 + lv / 3600;
            C.hit(me, target, { gj: me.gj * base, no_dodge: true, attack_msg: "" });
            if (target.hp > 0) {
                target.add_status({ id: "xz_juechen_busy", name: "绝尘", duration: 1800, is_busy: true, no_diff: true, override: 2, start_msg: "$n身前身后像忽然空了一块，刀光闪处，一时竟不知该往哪边躲。" });
                WORLD.XZ.debuff(target, "xz_juechen_debuff", "绝尘", 8000, { fy_per: -20, ds_per: -16, diff_sh_per: -10 }, "绝尘：尘气尽落，防御-20%、闪避-16%、减伤-10%");
            }
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0 || e === target) continue;
                C.hit(me, e, { gj: me.gj * base * 0.5, no_dodge: true, attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【尘】≥3层：耗尽尘与锋，一刀抹尽（约 195% + 每层 36%，无视闪避），目标忙乱 1.8 秒、8秒内防御-20%、闪避-16%、减伤-10%；至多 3 名敌人受 50% 波及（无视闪避）。"; }
    },
    wendingyidao: {
        name: "问鼎一刀",
        distime: 34000, mp: 250, release_time: 660,
        use: function (me, target, lv) {
            if (!target) return false;
            C.take(target, "wd_chen");
            C.take(me, "wd_feng");
            me.send_room("<hio>$N忽然静了下来，刀垂在身侧，像鼎落座前那一瞬的沉；下一瞬刀出，不快，也不响，只是平平递到$n心口前——尘埃落定，万事俱寂，这一刀问的不是胜负，是$n此刻还剩几分站得住的底气——「问鼎一刀」。</hio>", target);
            let low = target.hp <= target.max_hp * 0.45;
            let base = 2.25 + (low ? 0.75 : 0) + lv / 3000;
            C.hit(me, target, { gj: me.gj * base, no_parry: true, cirt: function () { return true; }, attack_msg: "" });
            if (target.hp > 0 && target.hp <= target.max_hp * 0.16) {
                me.send_room("<hiz>刀光在$n咽喉前一寸停住，刀身上那一线冷锋轻轻一颤——$n最后那口气，也跟着颤了一下。</hiz>", target);
                C.killCheck(me, target);
            }
            WORLD.XZ.buff(me, "xz_wending_st", "问鼎", 10000, { gj_per: 26, bj_per: 20, bjsh_per: 20, mz_per: 16 }, "问鼎：一刀问尽，攻击+26%、暴击+20%、暴击伤害+20%、命中+16%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "耗尽目标【尘】与自身【锋】：静而后动的一刀，必暴、无视招架（约 225%）；目标气血≤45% 时威力 +75%；若目标被打至 16% 气血以下，将触发斩杀；10秒内攻击+26%、暴击+20%、暴击伤害+20%、命中+16%。"; }
    }
};