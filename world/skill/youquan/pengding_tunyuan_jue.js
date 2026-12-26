/* 烹鼎吞元诀（橙·噬诀·炉火）—— 九鼎本来是煮东西的；后来没人往鼎里放东西了，鼎里的火就自己寻摸起来，把靠近的东西一样一样拖进去，尝一尝，再吐出来。 */
this.inherits(SKILL);
this.id = "pengding_tunyuan_jue";
this.name = "烹鼎吞元诀";
this.grade = 5;
this.can_enables = ["bite"];
this.lianxi_level = 1;
this.learn_condition = { skill: { bite: 3600 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_5900")) {
        me.notify("<hir>残卷上画着一尊三足鼎，鼎口腾腾冒着热气，热气里隐约伸出一张嘴。页角一行小字：「五千九百问心未过，鼎火尚温，温火烹不熟生元。」你把残卷按回怀里，喉间先咽下一口热气。</hir>");
        return false;
    }
    return true;
};
this.desc = "问鼎台底下的鼎道里，至今还烧着地火。守鼎人把九鼎挪走那年，鼎道上留了一口三足的旧炉，炉膛里的地火没人添柴，却自己烧了几百年。后来有人在炉边找到一卷被火舔焦了边的残诀，才明白那口旧炉为什么熄不了：它不是烧柴，是烧「生」——凡是还有一口气的活物，靠近炉口，身上那股未散的生元便会被炉火舔去一星；舔得久了，炉火越烧越旺，被舔的东西却越来越虚。残诀前半篇讲「添鼎」：把炉火拢回掌中，一咬下去，从敌手身上撕下一块还带着热气的「生」元，按在自家炉膛里，炉火便亮一层；后半篇讲「烹元」：生元攒得够了，一口咬回炉里，拿地火细细烹它，烹到融了、化了，才把那口精纯的元力吞回自己腹中。至于「沸鼎」「吞鼎」，守鼎人不肯多说，只说那两招使出来时，炉火已经不是在嘴边，是在人心里烧着了。";
this.xuanzhu_desc = "来历：鼎道尽头那口旧炉的炉门上结着一层暗红的炭花，炭花里嵌着半片指甲盖大的兽齿，齿根有被火燎过的焦痕，却还泛着一点温。";
this.query_enable_prop = function (lv) {
    return { bite: { gj: Math.round(lv * 5.6), mz: Math.round(lv * 2.6), bj_per: Math.floor(lv / 55), add_bjsh_per: Math.floor(lv / 92), str: Math.round(lv * 0.48), ds: Math.round(lv * 0.85) } };
};
const C = WORLD.COMBAT;
const HUO = "炉火：从敌手身上撕下的带热生元，每层攻击+4%、暴击+3%，上限4层；「烹元」「沸鼎」「吞鼎」可将其化入炉膛";
const SHENG = "生：被撕去的一星未散生元，每层防御-4%、减伤-3%、闪避-3%，上限4层；「沸鼎」可将其尽数熬出";
function addHuo(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "pd_huo", "炉火", 4, { prop: { gj_per: 4, bj_per: 3 }, duration: 14000, desc: HUO });
    }
}
function addSheng(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "pd_sheng", "生", 4, { prop: { fy_per: -4, diff_sh_per: -3, ds_per: -3 }, desc: SHENG, duration: 14000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge) {
        if (me.random(100) < 44) addHuo(me, 1);
        if (me.random(100) < 36) addSheng(target, 1);
    }
};
this.pfm = {
    tianding: {
        name: "添鼎",
        distime: 8000, mp: 80, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hio>$N牙关一咬，侧身扑上去贴着$n肩颈撕下一口，喉间腾起一股暗红的炉火气，像是把撕下的东西按进了自家炉膛——「添鼎」。</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.12 + lv / 4300), attack_msg: "" });
            addHuo(me, 1);
            addSheng(target, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "撕生添火：造成约 112% 基础伤害，自身凝 1 层【炉火】，目标叠 1 层【生】。"; }
    },
    pengyuan: {
        name: "烹元",
        distime: 16000, mp: 130, release_time: 420,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "pd_huo");
            if (n < 1) { me.notify("炉膛里还没攒下火，拿什么烹元。"); return false; }
            C.take(me, "pd_huo");
            me.send_room("<hio>$N把攒下的" + n + "层炉火尽数压回腹中，喉间低低滚出一声闷响，像有东西在炉膛里被地火细细翻搅；再张口时，那口煨透的元力连同热气一并喷在$n面门上——「烹元」！</hio>", target);
            let base = 1.35 + n * 0.26 + lv / 4200;
            C.hit(me, target, { gj: me.gj * base, attack_msg: "" });
            C.heal(me, Math.round(me.max_hp * (0.04 + n * 0.025)));
            C.mp(me, me.max_mp * (0.06 + n * 0.03));
            WORLD.XZ.buff(me, "xz_pengyuan_st", "烹元", 8000, { gj_per: 16 + n * 2, bj_per: 10 }, "烹元：炉火煨透，攻击+16%、暴击+10%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【炉火】≥1层：耗尽炉火，喷吐烹透的元力（约 135% + 每层 26%），回复 (4% + 每层 2.5%) 气血与 (6% + 每层 3%) 内力；8秒内攻击+16%（另每层 +2%）、暴击+10%。"; }
    },
    feiding: {
        name: "沸鼎",
        distime: 24000, mp: 170, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let s = C.count(target, "pd_sheng");
            if (s < 2) { me.notify("生元未积两层，鼎水还沸不起来。"); return false; }
            C.take(target, "pd_sheng");
            me.send_room("<hio>$N把$n身上那" + s + "层未散的生元一并勾了出来，含在口中像含着一锅将沸未沸的滚水；张口时，满嘴白气轰然喷出，滚烫的雾气罩住$n全身——「沸鼎」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.55 + s * 0.3 + lv / 3900), no_dodge: true, attack_msg: "" });
            if (target.hp > 0) {
                C.dot(target, me, { id: "pd_feiding_dot", name: "沸元", dmg: Math.round(me.gj * (0.28 + s * 0.06)), count: 3, every: 2000, desc: "沸元：生元被地火熬出，持续灼伤", tick_msg: "$n身上腾起一团暗红热气，皮肉像被滚水烫过一般发疼。" });
                WORLD.XZ.debuff(target, "xz_feiding_debuff", "沸伤", 7000, { fy_per: -15, ds_per: -12 }, "沸伤：被沸气灼透，防御-15%、闪避-12%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【生】≥2层：耗尽生，滚沸白气罩身（约 155% + 每层 30%，无视闪避），6秒内每 2 秒灼伤一次（每跳约 28% 攻单位 + 每层 6%）；7秒内目标防御-15%、闪避-12%。"; }
    },
    tunding: {
        name: "吞鼎",
        distime: 34000, mp: 240, release_time: 640,
        use: function (me, target, lv) {
            if (!target) return false;
            let h = C.count(me, "pd_huo");
            let s = C.count(target, "pd_sheng");
            if (h < 2 || s < 2) { me.notify("炉火未足两层、生元未足两层，这一口吞不下整座鼎。"); return false; }
            C.take(me, "pd_huo");
            C.take(target, "pd_sheng");
            me.send_room("<hio>$N喉间发出一声低沉的闷吼，整个人像一尊鼎慢慢张开鼎口；炉火与生元一并倒卷回腹，腹中轰然一声，像整座鼎被地火吞了下去。$N一口咬在$n肩头，齿间火光一闪，$n半边身子都跟着矮了下去——「吞鼎」！</hio>", target);
            let base = 2.15 + h * 0.36 + s * 0.34 + lv / 3200;
            C.hit(me, target, { gj: me.gj * base, no_dodge: true, no_parry: true, cirt: function () { return true; }, attack_msg: "" });
            C.heal(me, Math.round(me.max_hp * (0.08 + h * 0.03)));
            WORLD.XZ.buff(me, "xz_tunding_st", "吞鼎", 10000, { gj_per: 28, bj_per: 22, mz_per: 18, ds_per: 12 }, "吞鼎：鼎入腹中，攻击+28%、暴击+22%、命中+18%、闪避+12%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需自身【炉火】≥2层且目标【生】≥2层：尽数耗尽，一口吞鼎，必暴、无视闪避与招架（约 215% + 炉火每层 36% + 生每层 34%），回复 (8% + 炉火每层 3%) 气血；10秒内攻击+28%、暴击+22%、命中+18%、闪避+12%。"; }
    }
};