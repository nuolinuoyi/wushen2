/* 吞墟噬界诀（紫·噬·吞墟）—— 天地间有一处填不满的去处，叫墟；这东西的胃口，比墟还大。 */
this.inherits(SKILL);
this.id = "tunxu_shijie_jue";
this.name = "吞墟噬界诀";
this.grade = 4;
this.can_enables = ["bite"];
this.lianxi_level = 1;
this.desc = "饕餮一脉最古老的那半部残篇，传说刻在一口被啃缺了边的铜鼎内壁上。此诀不嚼血肉，嚼的是「有」——对手的护体真气、加身的状态、乃至脚下那一方地脉的灵机，只要被它咬住，便一口一口往肚子里拖。修此诀者身上会慢慢积起一股「墟气」，墟气缠身而不散，咬得越狠，涨得越快。";
this.xuanzhu_desc = "来历：幽泉渊底的那口铜鼎如今还在，只是鼎足缺了三只，鼎身上的字被人啃掉了一半。";
this.query_enable_prop = function (lv) {
    return { bite: { gj: Math.round(lv * 3.9), mz: Math.round(lv * 1.8), ds: Math.round(lv * 0.8), bj_per: Math.floor(lv / 85), exp: Math.floor(lv / 55) } };
};
const C = WORLD.COMBAT;
const XU = "墟气：每层令「噬界」威力提升、并回复 1.5% 气血，上限5层";
function gainXu(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "xuqi", "墟气", 5, { prop: { gj_per: 2 }, duration: 14000, desc: XU });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0 || !(sh > 0)) return;
    if (me.random(100) < 35) gainXu(me, 1);
};
this.pfm = {
    siyao: {
        name: "撕咬",
        distime: 7000, mp: 45, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N欺身而上，一手扣住$n肩井，张口便朝其护体气机上咬去——「撕咬」。</hiz>", target);
            let n = C.count(me, "xuqi");
            C.hits(me, target, 2, function (i) { return { gj: me.gj * (0.4 + n * 0.04 + lv / 7200), attack_msg: "" }; });
            gainXu(me, 2);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "贴身双咬：每层【墟气】+4% 威力；得手后凝 2 层【墟气】（上限5层）。"; }
    },
    shijie: {
        name: "噬界",
        distime: 18000, mp: 100, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "xuqi");
            if (n < 1) { me.notify("墟气不足，吞不下这一方界。"); return false; }
            C.take(me, "xuqi");
            me.send_room("<hiz>$N双手虚抱成圆，$n周遭的空气猛地朝$N口边塌去——护体气机、加身灵光，一应都被那一咬拖去了半截！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.05 + n * 0.28 + lv / 4200), no_dodge: true, attack_msg: "" });
            me.do_recover(Math.round(me.max_hp * 0.015 * n));
            if (target.hp > 0) {
                WORLD.XZ.debuff(target, "xz_shijie", "噬界", 8000, { gj_per: -10 - n * 2, fy_per: -10 - n * 2 }, "噬界：一身气机被啃去一截，攻防俱损");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【墟气】≥1层：耗尽全部墟气（上限5层），每层 +28% 威力并无视闪避、回复 1.5% 气血；令目标【噬界】（攻击、防御各 -10%~-20%，8秒）。"; }
    },
    tuntian: {
        name: "吞天",
        distime: 32000, mp: 150, release_time: 500, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N仰首向天，深深一吸；方圆之内风停尘落，连头顶那一片云都像被什么扯住了边角，缓缓朝$N口边垂下来——「吞天」。</hiz>");
            WORLD.XZ.buff(me, "xz_tuntian_st", "吞天", 12000, { gj_per: 22, mz_per: 15, expend_mp_per: -25 }, "吞天：攻击+22%、命中+15%、招式耗气-25%；每次出手吞噬气血");
            gainXu(me, 3);
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "12秒【吞天】：攻击+22%、命中+15%、招式内力消耗-25%；立刻凝 3 层【墟气】。战斗内外皆可用。"; }
    }
};
