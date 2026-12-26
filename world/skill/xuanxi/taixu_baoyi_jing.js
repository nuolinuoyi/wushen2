/* 太虚抱一真经（橙·玄息·归一）—— 太虚阙上没有一物，守阙的人却每日抱着一团什么也没有的东西，一抱就是一天，像抱着一整个天地。 */
this.inherits(SKILL);
this.id = "taixu_baoyi_jing";
this.name = "太虚抱一真经";
this.grade = 5;
this.can_enables = ["force"];
this.lianxi_level = 1;
this.force_rad = 1.2;
this.learn_condition = { skill: { force: 3900 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_6700")) {
        me.notify("<hir>经卷是空的，翻开来，每一页都只印着极淡的一个字：「一」。翻到最后一页，那字也没有了，页角一行小字：「六千七百问心未过，怀里空着，抱不住一。」</hir>");
        return false;
    }
    return true;
};
this.desc = "太虚阙最高的阙楼上，没有神像，没有供桌，只在正中悬着一团什么也看不见的东西。守阙的人说，那叫「一」——天地未分时的那个一，万物都从那里生出来，所以它看着最小，其实最重。这卷经不教人搬它，只教人「抱」：挨一记打，就把那一记的分量往怀里一收，收成一层「一」；一层一压着，抱得越久，怀里那一团就越沉，沉到后来，人往那儿一站，风都绕着走。抱到两层，便可「归一」——把怀里的分量攥成一点，一拳递出去，打的不只是皮肉，是对方站稳的那口气；抱到三层，「守一」，把怀里的一团按回丹田，旧伤回暖，内息自生；抱到四层，才配使那最后一记「太虚」，双手往怀里一抱，再往两边一分，怀里那一团「一」便像开了闸似的散开——散出去的什么也没有，可被那一分扫到的人，会忽然觉得脚下空了半分。";
this.xuanzhu_desc = "来历：太虚阙阙楼的横梁上悬着一只旧木匣，匣中空无一物，只垫着一层暗色绒布，布上有一个深深的圆形凹印，像曾有什么极重的东西搁在上面很久。";
this.query_enable_prop = function (lv) {
    return { force: { max_mp: Math.round(lv * 270), con: Math.round(lv * 0.78), max_hp: Math.round(lv * 29), fy_per: Math.floor(lv / 84), diff_sh_per: Math.floor(lv / 105), diff_downside_per: Math.floor(lv / 125) } };
};
const C = WORLD.COMBAT;
const YI = "一：抱在怀里的那一团分量，每层防御+4%、减伤+3%、攻击+3%，上限4层；「归一」「太虚」可将其化出";
function addYi(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "tx_yi", "一", 4, { prop: { fy_per: 4, diff_sh_per: 3, gj_per: 3 }, duration: 16000, desc: YI });
    }
}
this.on_damage = function (me, from, sh) {
    if (sh > 0 && this.is_enable(me) && me.random(100) < 45) addYi(me, 1);
    return sh;
};
this.pfm = {
    baoyi: {
        name: "抱一",
        distime: 9000, mp: 58, release_time: 300, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hio>$N双臂环拢，像抱着什么看不见的东西，抱得极稳，连肩头都不敢动一下；怀里明明空着，$N却抱得脊背微弯，像那一团东西越来越沉——「抱一」。</hio>");
            addYi(me, 2);
            C.heal(me, Math.round(me.max_hp * 0.05 + lv * 5));
            WORLD.XZ.buff(me, "xz_baoyi_st", "抱一", 8000, { fy_per: 16, diff_sh_per: 10 }, "抱一：怀中有物，防御+16%、减伤+10%");
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "收气抱一：凝 2 层【一】，回复约 5% 气血；8秒内防御+16%、减伤+10%。"; }
    },
    guiyi: {
        name: "归一",
        distime: 16000, mp: 95, release_time: 380,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "tx_yi");
            if (n < 1) { me.notify("怀里空着，这一拳攥不成一点。"); return false; }
            C.take(me, "tx_yi");
            me.send_room("<hio>$N把怀里的" + n + "层分量攥进右拳，攥成极紧的一点；一拳递出时无声无息，落在$n胸口，$n只觉像被什么极重的东西轻轻碰了一下，脚下却跟着矮了半寸——「归一」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.3 + n * 0.28 + lv / 4200), no_parry: true, attack_msg: "" });
            if (target.hp > 0 && n >= 2) {
                target.add_status({ id: "xz_guiyi_busy", name: "失重", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n脚下忽然一空，像踩着的地方被人抽走了一层，整个人晃了一晃才站稳。" });
                WORLD.XZ.debuff(target, "xz_guiyi_debuff", "量压", 7000, { fy_per: -16, ds_per: -12 }, "量压：被那一团分量压住，防御-16%、闪避-12%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【一】≥1层：耗尽一，归一重拳（无视招架，约 130% + 每层 28%）；≥2层时目标忙乱 1.5 秒、7秒内防御-16%、闪避-12%。"; }
    },
    shouyi: {
        name: "守一",
        distime: 25000, mp: 145, release_time: 480, use_type: 2,
        use: function (me, target, lv) {
            let n = C.count(me, "tx_yi");
            if (n < 3) { me.notify("怀里未抱够三层，这一守守不住。"); return false; }
            C.take(me, "tx_yi");
            me.send_room("<hio>$N把怀里的" + n + "层分量缓缓按回丹田，长吸一口气，再一口吐出；怀空了，人却像更沉了，沉得脚下方砖微微一响——「守一」。</hio>");
            C.heal(me, Math.round(me.max_hp * (0.14 + n * 0.04)));
            C.mp(me, me.max_mp * (0.15 + n * 0.03));
            me.clear_downside(true);
            WORLD.XZ.buff(me, "xz_shouyi_st", "守一", 11000, { fy_per: 30, diff_sh_per: 18, gj_per: 14 }, "守一：一归丹田，防御+30%、减伤+18%、攻击+14%");
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【一】≥3层：耗尽一，归元守一，回复 (14% + 每层 4%) 气血与 (15% + 每层 3%) 内力，驱散全部负面；11秒内防御+30%、减伤+18%、攻击+14%。"; }
    },
    taixu: {
        name: "太虚",
        distime: 34000, mp: 255, release_time: 660,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "tx_yi");
            if (n < 4) { me.notify("怀里未满四层，分不开这一片太虚。"); return false; }
            C.take(me, "tx_yi");
            me.send_room("<hio>$N双手往怀里一抱，抱得极满，怀里那" + n + "层分量压得臂弯发颤；随即双臂往两边缓缓一分——分出去的什么也没有，$n却觉脚下一空，周身护势像被什么轻轻抹去了一层，$N一掌已穿过那片空到了胸前——「太虚」！</hio>", target);
            let base = 2.1 + n * 0.36 + lv / 3300;
            C.hit(me, target, { gj: me.gj * base, no_dodge: true, attack_msg: "" });
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0 || e === target) continue;
                C.hit(me, e, { gj: me.gj * base * 0.55, attack_msg: "" });
            }
            if (target.hp > 0) {
                target.add_status({ id: "seal_pfm", name: "落空", duration: 2500, downside: true, no_diff: true, override: 2, start_msg: "$n只觉脚下一空，心里也跟着空了半截，眼前招式明明还在，脑子里却忽然提不起劲来。" });
                WORLD.XZ.debuff(target, "xz_taixu_debuff", "太虚", 9000, { fy_per: -20, mz_per: -16, diff_sh_per: -10 }, "太虚：脚下虚空，防御-20%、命中-16%、减伤-10%");
            }
            WORLD.XZ.buff(me, "xz_taixu_st", "太虚", 10000, { gj_per: 28, fy_per: 24, diff_sh_per: 14 }, "太虚：一散为虚，攻击+28%、防御+24%、减伤+14%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【一】=4层：耗尽一，抱一而分（无视闪避，约 210% + 每层 36%），至多 3 名敌人受 55% 波及；目标封招 2.5 秒、9秒内防御-20%、命中-16%、减伤-10%；10秒内攻击+28%、防御+24%、减伤+14%。"; }
    }
};