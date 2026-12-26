/* 九鼎悬纲索（橙·索诀·悬纲）—— 九座鼎各系一根粗索，索头收在守鼎人手里；守鼎人说那不是拴鼎的，是拴人心的——绳纲一紧，九鼎自悬，谁也别想把它放歪。 */
this.inherits(SKILL);
this.id = "jiuding_xuangang_suo";
this.name = "九鼎悬纲索";
this.grade = 5;
this.can_enables = ["whip"];
this.lianxi_level = 1;
this.learn_condition = { skill: { whip: 3600 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_5900")) {
        me.notify("<hir>索谱末页画着九根粗索，索索收紧，尽头是一只握着索头的手。页上一行小字：「五千九百问心未过，纲未收拢，索悬无着。」你试着握了握掌心，那根索仿佛还在别处悬着，纹丝不动。</hir>");
        return false;
    }
    return true;
};
this.desc = "问鼎台上的九座鼎，鼎耳各系一根浸过麻油的粗索，九根索梢穿过台顶一只铜环，最后收束成一束，握在守鼎人手里。旁人以为那是吊鼎用的，守鼎人却说不是：鼎太重，索其实吊不动，真正吊着鼎的是人心里那根「纲」——纲一收，九鼎自正，谁也别想把它放歪。这路索法专练一个「悬」字：索不离手，索头老在半空悬着，不出则已，一出便是「悬纲」，贴着对手周身一绕，绕出一圈虚悬的纲气；纲气一层，索势便紧一分，对手越挣越紧，挣到最后连手脚都慢了下来。纲气叠到两层，再出「振纲」，把索梢猛地一抖，像有人隔着很远拽了一下绳头，那一下不重，却震得对手身形一散，满身劲力跟着晃开。索势收得住，还要能「束鼎」——纲气攒够三层，索圈一合，把对手从头到脚束成一尊动弹不得的鼎，越挣越紧。到纲气四层、悬势三层，最后一招「九鼎归纲」：九根索一齐收拢，索头归束，九鼎归纲，那股从四面八方一齐收紧的力道，再硬的骨头也要先矮上半分。";
this.xuanzhu_desc = "来历：问鼎台顶那只铜环内壁上磨出一圈深深的索痕，索痕里还缠着几丝浸透了油的旧麻线，扯下一根，指间滑得几乎握不住，却隐隐透着一股往回收的力。";
this.query_enable_prop = function (lv) {
    return { whip: { gj: Math.round(lv * 5.35), mz: Math.round(lv * 2.5), bj_per: Math.floor(lv / 58), add_bjsh_per: Math.floor(lv / 96), str: Math.round(lv * 0.44), fy: Math.round(lv * 1.0) } };
};
const C = WORLD.COMBAT;
const XUAN = "悬：索头半空悬着的那股收劲，每层攻击+4%、命中+2%，上限3层；「振纲」「九鼎归纲」可将其尽数收紧";
const GANG = "纲：被索圈绕住的一圈虚悬纲气，每层攻速-4%、闪避-3%、减伤-2%，上限4层；「振纲」需2层，「束鼎」需3层，「九鼎归纲」需4层";
function addXuan(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "jd_xuan", "悬", 3, { prop: { gj_per: 4, mz_per: 2 }, duration: 14000, desc: XUAN });
    }
}
function addGang(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "jd_gang", "纲", 4, { prop: { gjsd_per: -4, ds_per: -3, diff_sh_per: -2 }, desc: GANG, duration: 14000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge) {
        if (me.random(100) < 44) addGang(target, 1);
        if (me.random(100) < 36) addXuan(me, 1);
    }
};
this.pfm = {
    xuangang: {
        name: "悬纲",
        distime: 8000, mp: 82, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hio>$N手腕一抖，长索离手而不去远，索头在半空中虚虚一悬，随即贴着$n周身绕了一圈，绕出一圈看不见的纲气——「悬纲」。</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.12 + lv / 4300), attack_msg: "" });
            addGang(target, 1);
            addXuan(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "索头虚悬绕身：造成约 112% 基础伤害，目标叠 1 层【纲】，自身凝 1 层【悬】。"; }
    },
    zhengang: {
        name: "振纲",
        distime: 16000, mp: 135, release_time: 420,
        use: function (me, target, lv) {
            if (!target) return false;
            let g = C.count(target, "jd_gang");
            let x = C.count(me, "jd_xuan");
            if (g < 2) { me.notify("纲气未绕两层，这一抖抖不散对手的劲。"); return false; }
            C.take(target, "jd_gang");
            C.take(me, "jd_xuan");
            me.send_room("<hio>$N把索梢往怀里猛地一拽，隔空一抖；那一抖不重，却像有人隔着很远拽了一下绳头，$n周身那股虚悬的纲气跟着一紧、一颤、一散——「振纲」！</hio>", target);
            let base = 1.5 + g * 0.28 + x * 0.18 + lv / 4100;
            C.hit(me, target, { gj: me.gj * base, no_parry: true, attack_msg: "" });
            if (target.hp > 0) {
                target.add_status({ id: "xz_zhengang_busy", name: "振纲", duration: 1600, is_busy: true, no_diff: true, override: 2, start_msg: "$n周身劲力被那一抖震得散了架，手脚一时不听使唤。" });
                WORLD.XZ.debuff(target, "xz_zhengang_debuff", "散劲", 7000, { gj_per: -14, mz_per: -14 }, "散劲：被索梢一抖震散了劲，攻击-14%、命中-14%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【纲】≥2层：耗尽纲与悬，隔空一抖（约 150% + 纲每层 28% + 悬每层 18%，无视招架），目标忙乱 1.6 秒；7秒内目标攻击-14%、命中-14%。"; }
    },
    shuding: {
        name: "束鼎",
        distime: 25000, mp: 185, release_time: 520,
        use: function (me, target, lv) {
            if (!target) return false;
            let g = C.count(target, "jd_gang");
            if (g < 3) { me.notify("纲气未足三层，索圈合不拢。"); return false; }
            C.take(target, "jd_gang");
            me.send_room("<hio>$N手中的长索忽然活了过来，索圈自下而上层层收紧，把$n从头到脚一圈圈束住；索越收越紧，$n的身形渐渐像一尊被绳索捆牢的鼎，越挣越往下沉——「束鼎」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.6 + g * 0.3 + lv / 3800), no_dodge: true, attack_msg: "" });
            if (target.hp > 0) {
                target.add_status({ id: "xz_shuding_busy", name: "束鼎", duration: 2400, is_busy: true, no_diff: true, override: 2, start_msg: "$n被层层收紧的索圈束成一尊动弹不得的鼎，连呼吸都被勒得短了一截。" });
                C.dot(target, me, { id: "jd_shuding_dot", name: "勒痕", dmg: Math.round(me.gj * (0.24 + g * 0.05)), count: 3, every: 2000, desc: "勒痕：索圈收紧处气血不畅，持续受损", tick_msg: "$n身上的索圈又紧了一分，被勒处涨得发疼。" });
                WORLD.XZ.debuff(target, "xz_shuding_debuff", "束鼎", 9000, { fy_per: -18, ds_per: -18, diff_sh_per: -10 }, "束鼎：被索圈束成一尊鼎，防御-18%、闪避-18%、减伤-10%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【纲】≥3层：耗尽纲，索圈合拢（约 160% + 每层 30%，无视闪避），目标忙乱 2.4 秒；6秒内每 2 秒受勒伤（每跳约 24% 攻单位 + 每层 5%）；9秒内防御-18%、闪避-18%、减伤-10%。"; }
    },
    jiudingguigang: {
        name: "九鼎归纲",
        distime: 34000, mp: 255, release_time: 660,
        use: function (me, target, lv) {
            if (!target) return false;
            let g = C.count(target, "jd_gang");
            let x = C.count(me, "jd_xuan");
            if (g < 4 || x < 3) { me.notify("纲未叠满四层、悬未积足三层，九鼎归不了纲。"); return false; }
            C.take(target, "jd_gang");
            C.take(me, "jd_xuan");
            me.send_room("<hio>$N把手中索束往上一提，九根粗索的虚影自四面八方同时显了出来，索头穿过台顶铜环，一齐收拢；那一瞬，$n只觉周身被九道看不见的力同时勒紧，连骨头都跟着往一处挤——九鼎归纲，万籁俱寂，只剩索声一收——「九鼎归纲」！</hio>", target);
            let base = 2.2 + g * 0.34 + x * 0.26 + lv / 3100;
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0) continue;
                if (e === target) {
                    C.hit(me, e, { gj: me.gj * base, no_dodge: true, no_parry: true, cirt: function () { return true; }, attack_msg: "" });
                } else {
                    C.hit(me, e, { gj: me.gj * base * 0.52, no_dodge: true, attack_msg: "" });
                }
            }
            WORLD.XZ.buff(me, "xz_guigang_st", "归纲", 10000, { gj_per: 28, bj_per: 22, mz_per: 18, ds_per: 12 }, "归纲：九鼎归束，攻击+28%、暴击+22%、命中+18%、闪避+12%");
            C.heal(me, Math.round(me.max_hp * 0.07));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【纲】=4层且自身【悬】=3层：尽数耗尽，九索齐收，必暴、无视闪避与招架（约 220% + 纲每层 34% + 悬每层 26%），至多 3 名敌人受 52% 波及（无视闪避）；回复 7% 气血，10秒内攻击+28%、暴击+22%、命中+18%、闪避+12%。"; }
    }
};