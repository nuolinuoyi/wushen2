/* 九幽噬天（橙·噬诀/拳掌·噬天）—— 噬天一脉的尽头：贪念满盈之时，一口可吞九幽。 */
this.inherits(SKILL);
this.id = "jiuyou_shitian";
this.name = "九幽噬天";
this.grade = 5;
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_900")) {
        me.notify("<hir>你翻开这本黑皮典籍，书页间渗出丝丝凉气，怎么翻都停在第一页。页眉上压着一行小字：「九叩未过，此卷不启。」</hir>");
        return false;
    }
    return true;
};
this.can_enables = ["bite", "unarmed"];
this.lianxi_level = 1;
this.desc = "幽泉教镇教之典，非教主不得传。传说修到此典者，可将一身贪念尽数化作一头九幽凶兽的虚影，一口吞下对手半条命；「万魂一噬」更是群战之噩梦；而「不朽」二字，是这门噬法留给修行者最后的慈悲。";
this.xuanzhu_desc = "来历：幽泉教主白阿九修行此典走火入魔三日，醒来时渊口的血莲开了满池，自此教中再无人敢与她试口。";
this.query_enable_prop = function (lv) {
    return {
        bite: { gj: Math.round(lv * 4.2), mz: Math.round(lv * 2.0), str: Math.round(lv * 0.4), bj_per: Math.floor(lv / 60), add_bjsh_per: Math.floor(lv / 100) },
        unarmed: { gj: Math.round(lv * 4.2), mz: Math.round(lv * 2.0), str: Math.round(lv * 0.4), bj_per: Math.floor(lv / 60) }
    };
};
const C = WORLD.COMBAT;
const TAN = { desc: "贪念：每层+3%攻击，上限9层" };
this.pfm = {
    shitian: {
        name: "噬天",
        distime: 30000, mp: 220, release_time: 1000,
        no_check: true,
        check: function (me) {
            if (C.count(me, "tan") < 3) { me.notify("贪念不足3层，唤不出这头九幽凶兽。"); return false; }
            return true;
        },
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.take(me, "tan");
            me.send_room("<hio>$N身后浮现出一头巨大无朋的虚影，无眼无鼻，只有一张吞得下天地的巨口——「噬天」！</hio>", target);
            let sh = C.hit(me, target, { gj: me.gj * (1.5 + n * 0.55 + lv / 2600), no_parry: true, attack_msg: "" });
            if (sh > 0) {
                me.do_recover(Math.round(me.max_hp * 0.35 + sh * 0.2));
                me.add_mp(Math.round(me.max_mp * 0.3));
            }
            if (target.hp > 0) WORLD.XZ.debuff(target, "xz_shitian", "凶威", 10000, { diff_sh_per: -15, gj_per: -12 }, "被凶兽所慑，攻守俱挫");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【贪念】≥3层：耗尽全部贪念（上限9层），每层+55%威力，无视招架；命中后回复35%气血、30%内力，并在10秒内削弱目标攻守。"; }
    },
    wanhun: {
        name: "万魂一噬",
        distime: 40000, mp: 180, release_time: 800,
        use: function (me, target, lv) {
            me.send_room("<hio>$N仰天张口，一声不似人声的嘶吼里，仿佛有万道噬魂之影沛然涌出，朝四面敌影一一咬去！</hio>", target);
            for (let e of WORLD.XZ.enemies(me, 5)) {
                if (e.hp <= 0) continue;
                let sh = C.hit(me, e, { gj: me.gj * (1.15 + lv / 4000), attack_msg: "" });
                if (sh > 0) me.do_recover(Math.round(sh * 0.15));
                if (e.hp > 0) WORLD.XZ.dot(e, me, { id: "poison", name: "魂噬", dmg: Math.round(me.gj * 0.28), count: 3, every: 4000, desc: "魂噬：持续掉血", tick_msg: "<hir>$N的魂魄又被啃去一口。</hir>" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "万魂齐噬：攻击至多5名敌人，汲取所造伤害的15%，并为存活者种下【魂噬】。"; }
    },
    buxiu: {
        name: "不朽",
        distime: 90000, mp: 150, release_time: 500,
        use: function (me, target, lv) {
            me.send_room("<hio>$N周身腾起一层浓黑如墨的玄光，玄光中无数张兽口开合不定，仿佛在说——你吃不掉我。</hio>");
            me.set_temp("undying", { ratio: 0.4, id: "xz_buxiu", msg: "周身黑光轰然炸开，$N硬生生从死境里爬了回来！" }, 40000);
            me.add_status({ id: "xz_buxiu", name: "不朽", duration: 40000, desc: "不朽：气血归零时免死一次并回复四成气血" });
            WORLD.XZ.buff(me, "xz_buxiu2", "不朽之躯", 10000, { gj_per: 15, diff_sh_per: 10 }, "不朽之躯：10秒内攻守提升");
        },
        query_desc: function (me, lv) { return "40秒内获得【不朽】：气血归零时免死一次并回复四成气血；同时10秒内攻击+15%、减伤+10%。"; }
    }
};
