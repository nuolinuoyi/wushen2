/* 玄丘不二御（金·格御·玄丘御）—— 不二，是「没有第二下」的意思。 */
this.inherits(SKILL);
this.id = "xuanqiu_buer_yu";
this.name = "玄丘不二御";
this.grade = 3;
this.can_enables = ["parry"];
this.lianxi_level = 1;
this.desc = "玄丘书院格御一脉的真传。「不二」一境，于下一记来招之前先立于不败，那一记，化去；「以守为攻」把一身的守势忽然翻成攻势；「万卷归宗」则是把万千书影一收一放，对手加诸己身之力，尽数奉还。";
this.xuanzhu_desc = "来历：书院门口的照壁上只有一个「御」字，笔画极硬，传为陆知白亲笔，落款处被人刻了一行小字：读书人也会打人。";
this.query_enable_prop = function (lv) {
    return { parry: { zj: Math.round(lv * 2.0), fy: Math.round(lv * 1.7), diff_sh_per: Math.floor(lv / 80), diff_downside_per: Math.floor(lv / 80) } };
};
this.pfm = {
    buer: {
        name: "不二",
        distime: 26000, mp: 80, release_time: 300,
        use: function (me, target, lv) {
            me.remove_status("busy", true); me.is_busy = 0;
            me.send_room("<hiw>$N抬手一揖，周身书影尽敛，只剩一点清光悬于眉心——「不二」，此招不接。</hiw>", target);
            me.set_temp("immune_hit", 1, 6000);
            WORLD.XZ.buff(me, "xz_buer", "不二", 6000, { zj_per: 25, diff_downside_per: 100 }, "不二：化去一击且不动不摇");
        },
        query_desc: function (me, lv) { return "解除忙乱，6秒内化去下一次受到的伤害，招架+25%且大幅抵抗负面状态。"; }
    },
    yishou: {
        name: "以守为攻",
        distime: 24000, mp: 80, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiw>$N守势忽地一变，方才还密不透风的门户骤然洞开，$n贪功抢进的一瞬间，一记闷掌已印在其胸口！</hiw>", target);
            WORLD.XZ.buff(me, "xz_yishou", "以守为攻", 8000, { gj_per: 25 + Math.floor(lv / 40), zj_per: 20 }, "以守为攻：守势化为攻势");
            WORLD.COMBAT.hit(me, target, { gj: me.gj * (1.1 + lv / 5000), attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "立刻反击一记，并在8秒内攻击提升25%以上、招架+20%。"; }
    },
    wanjuan: {
        name: "万卷归宗",
        distime: 40000, mp: 100, release_time: 500,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N身前万千书影骤然一合，凝成一面墨色圆镜，镜中倒映着一切来势——「万卷归宗」。</hiw>", target);
            let dur = 8000;
            me.set_temp("reflect", { pct: 0.42, id: "xz_wanjuan" }, dur);
            me.add_status({ id: "xz_wanjuan", name: "万卷归宗", duration: dur, desc: "受击反震四成二伤害", override: 2 });
            me.do_recover(Math.round(me.max_hp * 0.1));
        },
        query_desc: function (me, lv) { return "8秒内把所受伤害的42%反震给攻击者（触发一次），并回复少量气血。"; }
    }
};
