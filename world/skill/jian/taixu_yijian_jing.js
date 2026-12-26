/* 太虚一剑经（橙·剑诀·太虚）—— 太虚阙上供着一柄没有剑身的剑，只有剑柄与剑鞘；守阙人说，那柄剑上什么都没有，正因什么都没有，才什么都能斩。 */
this.inherits(SKILL);
this.id = "taixu_yijian_jing";
this.name = "太虚一剑经";
this.grade = 5;
this.can_enables = ["sword"];
this.lianxi_level = 1;
this.learn_condition = { skill: { sword: 4100 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_6900")) {
        me.notify("<hir>剑经的纸页是空白的，只有页缘一圈极细的墨线，圈出一个剑的形状。最后一页的剑形里写着：「六千九百问心未过，剑中尚有一物，未能归虚。」</hir>");
        return false;
    }
    return true;
};
this.desc = "太虚阙正殿的剑架上，横着一柄怪剑：剑柄是寻常的铁柄，剑鞘也是寻常的皮鞘，可拔出来一看，鞘里空空，没有剑身。守阙人说这把剑本来是有身的，只是练到最后，连剑身也一并练没了；没了剑身，反倒谁都挡不住——因为你不知道那一剑有多长，也不知道它从什么方向来。这卷经只有一路剑意，却分四层：第一层「藏锋」，剑不出鞘，剑意先至，在对手护身上试出一道「隙」；第二层「照隙」，剑出半寸，虚光自鞘口漏出，照见那道隙在何处；第三层「破隙」，剑身仍无，剑意却已顺着隙钻进去，一剑穿出，敌手护身如纸；到第四层「太虚一剑」，连剑意也一齐敛了，鞘中空无一物，你只把剑柄往前一递——递出去的那一瞬，对手眼里什么也没看见，胸前却已多了一道极细极冷的痕。";
this.xuanzhu_desc = "来历：太虚阙剑架上的旧剑鞘，鲨鱼皮面磨得发亮，鞘口空空，内里却有一道极深的剑痕，直透鞘底；把手探进去，空无一物，指腹却会莫名一凉。";
this.query_enable_prop = function (lv) {
    return { sword: { gj: Math.round(lv * 5.7), mz: Math.round(lv * 2.7), bj_per: Math.floor(lv / 55), add_bjsh_per: Math.floor(lv / 92), str: Math.round(lv * 0.46), ds: Math.round(lv * 0.9) } };
};
const C = WORLD.COMBAT;
const XU = "虚：鞘中剑意凝成的一层虚光，每层攻击+4%、命中+2%，上限3层；「照隙」「破隙」「太虚一剑」可将其化出";
const XI = "隙：被剑意照出的一道护身之隙，每层防御-4%、减伤-3%、闪避-3%，上限4层；「破隙」需2层，「太虚一剑」需4层";
function addXu(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "tx_xu", "虚", 3, { prop: { gj_per: 4, mz_per: 2 }, duration: 14000, desc: XU });
    }
}
function addXi(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "tx_xi", "隙", 4, { prop: { fy_per: -4, diff_sh_per: -3, ds_per: -3 }, desc: XI, duration: 14000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge) {
        if (me.random(100) < 44) addXu(me, 1);
        if (me.random(100) < 36) addXi(target, 1);
    }
};
this.pfm = {
    cangfeng: {
        name: "藏锋",
        distime: 8000, mp: 84, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hio>$N剑不出鞘，只把连鞘的剑斜斜一递，鞘口在$n护身前一晃；剑身未出，那股剑意已先试出了一道细隙——「藏锋」。</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.14 + lv / 4300), attack_msg: "" });
            addXu(me, 1);
            addXi(target, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "连鞘试隙：造成约 114% 基础伤害，自身凝 1 层【虚】，目标叠 1 层【隙】。"; }
    },
    zhaoxi: {
        name: "照隙",
        distime: 16000, mp: 135, release_time: 420,
        use: function (me, target, lv) {
            if (!target) return false;
            let x = C.count(me, "tx_xu");
            let k = C.count(target, "tx_xi");
            if (x < 1 || k < 1) { me.notify("虚未凝、隙未现，这一照照不出什么。"); return false; }
            me.send_room("<hio>$N剑出半寸，鞘口漏出一线虚白的光，正照在$n身上那" + k + "道隙上；隙被光一照，忽然显得极深，像一道早就开在那里的门——「照隙」。</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.35 + k * 0.24 + x * 0.16 + lv / 4200), no_dodge: true, attack_msg: "" });
            addXi(target, 1);
            addXu(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需自身【虚】≥1层且目标【隙】≥1层：照隙一剑（无视闪避，约 135% + 隙每层 24% + 虚每层 16%），再各叠 1 层【隙】【虚】。"; }
    },
    poxi: {
        name: "破隙",
        distime: 25000, mp: 190, release_time: 520,
        use: function (me, target, lv) {
            if (!target) return false;
            let k = C.count(target, "tx_xi");
            if (k < 2) { me.notify("隙未叠两层，剑意钻不进去。"); return false; }
            C.take(target, "tx_xi");
            C.take(me, "tx_xu");
            me.send_room("<hio>$N剑身仍不出鞘，剑意却已顺着$n身上那" + k + "道隙一路钻了进去，鞘中无剑，$n胸前却「嗤」地一声透出一线极细的冷意——「破隙」！</hio>", target);
            let base = 1.8 + k * 0.32 + lv / 3700;
            C.hit(me, target, { gj: me.gj * base, no_parry: true, no_dodge: true, attack_msg: "" });
            if (target.hp > 0) {
                C.hit(me, target, { gj: me.gj * base * 0.5, attack_msg: "" });
                WORLD.XZ.debuff(target, "xz_poxi_debuff", "破隙", 8000, { fy_per: -18, diff_sh_per: -10 }, "破隙：护身被剑意钻透，防御-18%、减伤-10%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【隙】≥2层：耗尽隙与虚，剑意钻隙（无视招架与闪避，约 180% + 每层 32%），若目标未死再追加 50% 追击；8秒内目标防御-18%、减伤-10%。"; }
    },
    taixuyijian: {
        name: "太虚一剑",
        distime: 34000, mp: 260, release_time: 660,
        use: function (me, target, lv) {
            if (!target) return false;
            let k = C.count(target, "tx_xi");
            let x = C.count(me, "tx_xu");
            if (k < 4 || x < 3) { me.notify("隙未满四层、虚未满三层，这一剑递不出去。"); return false; }
            C.take(target, "tx_xi");
            C.take(me, "tx_xu");
            me.send_room("<hio>$N缓缓举起那柄空鞘，鞘中空无一物，连剑意也敛得干干净净；$N只把剑柄往前一递——$n眼里什么也没看见，胸前却已多了一道极细极冷的痕，痕上没有血，只有一线白——太虚一剑，无剑，无我，亦无迹——「太虚一剑」！</hio>", target);
            let base = 2.3 + k * 0.36 + x * 0.28 + lv / 3000;
            C.hit(me, target, { gj: me.gj * base, no_dodge: true, no_parry: true, cirt: function () { return true; }, attack_msg: "" });
            if (target.hp > 0 && target.hp <= target.max_hp * 0.2) {
                me.send_room("<hiz>那一线白痕在$n胸口缓缓延长，$n低头看了看，像是想说什么，终究什么也没说出来。</hiz>", target);
                C.killCheck(me, target);
            }
            WORLD.XZ.buff(me, "xz_taixu_st", "太虚一剑", 10000, { gj_per: 30, bj_per: 24, add_bjsh_per: 20, mz_per: 18 }, "太虚一剑：无剑之境，攻击+30%、暴击+24%、暴击伤害+20%、命中+18%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【隙】=4层且自身【虚】=3层：尽数耗尽，必暴、无视闪避与招架（约 230% + 隙每层 36% + 虚每层 28%）；若将目标打至 20% 气血以下则触发斩杀；10秒内攻击+30%、暴击+24%、暴击伤害+20%、命中+18%。"; }
    }
};