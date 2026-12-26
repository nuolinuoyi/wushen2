/* 无何吞虚诀（橙·噬诀·吞虚）—— 无何乡里什么都没有，连风都没有；可偏偏有东西在里头张着嘴，一口一口，把「没有」也吃了下去。 */
this.inherits(SKILL);
this.id = "wuhe_tunxu_jue";
this.name = "无何吞虚诀";
this.grade = 5;
this.can_enables = ["bite"];
this.lianxi_level = 1;
this.learn_condition = { skill: { bite: 3900 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_6700")) {
        me.notify("<hir>残卷上的字迹一块一块地缺着，像被人咬去了半页。页边一行小字：「六千七百问心未过，乡中尚有余物，吞之不得其虚。」你把残卷翻到背面，背面一片空白，白得像无何乡的天。");
        return false;
    }
    return true;
};
this.desc = "无何乡没有日头，也没有月色，天是空白的，地是空白的，走在里头，连自己的影子都不剩下。乡里最深的地方有一处空井，井里没有水，也没有底，靠近井口的东西，无论轻重，都会一点一点被吸进去；被吸进去的东西不会消失，只是变得「像没有一样」——还在，却再也没人想得起来它还在。这套噬诀便从空井边上悟出来：起手「吞虚」一口咬向对手，咬的不是皮肉，是对手护身的那一口气，咬下一块含在口中，化作自身一层「虚」；虚积两层，再「噬空」——把对手身上那股越用越少的「空」尽数咬下来，嚼碎了咽下去；虚积三层、空积两层，便可「抱虚」，把吞下的虚气拢在腹中，像抱着一团什么也没有的东西，身子一轻，出手却重了三分；虚积四层、空积四层，最后一招「归无何」——张口一吞，把对手连人带势一起吞进那口空井里，井中无声，井外只余一片空白，而吞下的东西，尽数成了自己的。";
this.xuanzhu_desc = "来历：无何乡空井边搁着一只豁了口的小陶钵，钵里空空的，拿起来对着光看，钵底有一圈牙印，咬得很深，像是有人抱着这只钵啃过很多年。";
this.query_enable_prop = function (lv) {
    return { bite: { gj: Math.round(lv * 5.7), mz: Math.round(lv * 2.6), bj_per: Math.floor(lv / 54), add_bjsh_per: Math.floor(lv / 90), str: Math.round(lv * 0.48), ds: Math.round(lv * 0.9) } };
};
const C = WORLD.COMBAT;
const XU = "虚：吞在腹中的一团虚气，每层攻击+4%、暴击+3%、命中+2%，上限4层；「抱虚」「归无何」可将其化入腹中";
const KONG = "空：被咬去的一层护身气，每层防御-4%、减伤-3%、命中-2%，上限4层；「噬空」需2层，「抱虚」需2层，「归无何」需4层";
function addXu(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "wh_xu", "虚", 4, { prop: { gj_per: 4, bj_per: 3, mz_per: 2 }, duration: 14000, desc: XU });
    }
}
function addKong(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "wh_kong", "空", 4, { prop: { fy_per: -4, diff_sh_per: -3, mz_per: -2 }, desc: KONG, duration: 14000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge) {
        if (me.random(100) < 44) addXu(me, 1);
        if (me.random(100) < 36) addKong(target, 1);
    }
};
this.pfm = {
    tunxu: {
        name: "吞虚",
        distime: 8000, mp: 82, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hio>$N张口一咬，不咬皮肉，只咬向$n护身的那一口气；齿间像咬住了一团看不见的东西，一咽而下，腹中添了一层空落落的虚意——「吞虚」。</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.14 + lv / 4300), attack_msg: "" });
            addXu(me, 1);
            addKong(target, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "咬气吞虚：造成约 114% 基础伤害，自身凝 1 层【虚】，目标叠 1 层【空】。"; }
    },
    shikong: {
        name: "噬空",
        distime: 16000, mp: 130, release_time: 420,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "wh_kong");
            if (n < 2) { me.notify("对手身上空未叠两层，这一口噬不痛快。"); return false; }
            C.take(target, "wh_kong");
            me.send_room("<hio>$N侧身贴上，一口咬在$n护身最薄处，把那张空叠成的" + n + "层气一口一口嚼碎咽下；每咽一口，$N身上便沉一分，$n身上便薄一分——「噬空」！</hio>", target);
            let base = 1.35 + n * 0.26 + lv / 4300;
            C.hit(me, target, { gj: me.gj * base, attack_msg: "" });
            addXu(me, 1);
            WORLD.XZ.buff(me, "xz_shikong_st", "噬空", 8000, { gj_per: 18, bj_per: 12 }, "噬空：嚼空入腹，攻击+18%、暴击+12%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【空】≥2层：耗尽空，嚼空一咬（约 135% + 每层 26%），自身凝 1 层【虚】；8秒内攻击+18%、暴击+12%。"; }
    },
    baoxu: {
        name: "抱虚",
        distime: 24000, mp: 170, release_time: 500, use_type: 2,
        use: function (me, target, lv) {
            let x = C.count(me, "wh_xu");
            let k = target ? C.count(target, "wh_kong") : 0;
            if (x < 2 || k < 2) { me.notify("虚未两层或对手空未两层，抱不住这团空。"); return false; }
            C.take(me, "wh_xu");
            C.take(target, "wh_kong");
            me.send_room("<hio>$N双臂环拢，把吞下的虚气与从$n身上咬来的空意一并拢在腹前，像抱着一团什么也没有的东西；怀里明明空空，$N却抱得双臂发沉，沉到后来，那点重量尽数化进了丹田——「抱虚」。</hio>", target);
            C.heal(me, Math.round(me.max_hp * (0.07 + x * 0.03)));
            C.mp(me, me.max_mp * (0.1 + x * 0.03));
            WORLD.XZ.buff(me, "xz_baoxu_st", "抱虚", 10000, { gj_per: 24, bj_per: 18, ds_per: 14 }, "抱虚：虚气入怀，攻击+24%、暴击+18%、闪避+14%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需自身【虚】≥2层且目标【空】≥2层：尽数耗尽，回复 (7% + 虚每层 3%) 气血与 (10% + 虚每层 3%) 内力；10秒内攻击+24%、暴击+18%、闪避+14%。"; }
    },
    guiwuhe: {
        name: "归无何",
        distime: 34000, mp: 250, release_time: 660,
        use: function (me, target, lv) {
            if (!target) return false;
            let x = C.count(me, "wh_xu");
            let k = C.count(target, "wh_kong");
            if (x < 4 || k < 4) { me.notify("虚未满四层、空未满四层，这一口吞不进整座无何乡。"); return false; }
            C.take(me, "wh_xu");
            C.take(target, "wh_kong");
            me.send_room("<hio>$N把满腹的虚气与满身的空意一齐咽下，喉间像吞进了一口看不见底的井；张口时，四下忽然一白，$n只觉自己身上的东西一样一样被吸进那片空白里，连站也站不住——$N一口咬落，齿间像合上了一整个无何乡——「归无何」！</hio>", target);
            let base = 2.25 + x * 0.36 + k * 0.34 + lv / 3100;
            C.hit(me, target, { gj: me.gj * base, no_dodge: true, no_parry: true, cirt: function () { return true; }, attack_msg: "" });
            C.heal(me, Math.round(me.max_hp * (0.08 + x * 0.025)));
            WORLD.XZ.buff(me, "xz_guiwuhe_st", "归无何", 10000, { gj_per: 30, bj_per: 24, mz_per: 20, ds_per: 14 }, "归无何：乡归于身，攻击+30%、暴击+24%、命中+20%、闪避+14%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需自身【虚】=4层且目标【空】=4层：尽数耗尽，必暴、无视闪避与招架（约 225% + 虚每层 36% + 空每层 34%），回复 (8% + 虚每层 2.5%) 气血；10秒内攻击+30%、暴击+24%、命中+20%、闪避+14%。"; }
    }
};