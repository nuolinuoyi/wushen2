/* 大梦斩愁刀（橙·刀法·大梦）—— 人一生斩不断的东西很多，刀圣说，那就先斩自己的愁。 */
this.inherits(SKILL);
this.id = "dameng_zhanchou_dao";
this.name = "大梦斩愁刀";
this.grade = 5;
this.can_enables = ["blade"];
this.lianxi_level = 1;
this.learn_condition = { skill: { blade: 800 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_1500")) {
        me.notify("<hir>刀谱的扉页上画着一个打盹的人。你盯着那画看了一会儿，竟也觉得眼皮发沉——「未过千五问心，梦里拿不稳刀。」你连忙合上了谱。</hir>");
        return false;
    }
    return true;
};
this.desc = "旧京刀圣半生杀人如麻，晚年一夜梦见自己站在城头上，看见城下倒着的全是自己的影子。醒来后他把那柄刀埋进火里，只留下这本谱：刀意不在快，在「醒」。一刀「黄粱」先把人的神智拖进梦里，梦里那点怯、那点悔全化作「愁」缠在对手身上；「斩愁」一刀劈落，斩不尽的愁便化作刀客自己的养命之气；「大梦初醒」一展开，人还在原地，梦却已经醒了。";
this.xuanzhu_desc = "来历：劫火焚京之后，有人在灰烬里拾到半页刀谱，纸上字迹被火燎得只剩一句：「斩尽千般愁，方知我是我。」";
this.query_enable_prop = function (lv) {
    return { blade: { gj: Math.round(lv * 4.6), mz: Math.round(lv * 2.0), bj_per: Math.floor(lv / 65), str: Math.round(lv * 0.4) } };
};
const C = WORLD.COMBAT;
const CHOU = { desc: "愁绪：每层使目标攻击下降 4%，上限6层", prop: { gj_per: -4 } };
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 35) {
        WORLD.XZ.mark(target, "chou", "愁绪", 6, CHOU.desc, CHOU.prop);
    }
};
this.pfm = {
    huangliang: {
        name: "黄粱",
        distime: 20000, mp: 100, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hio>$N刀背一反，轻轻拍在$n的肩头。明明只是一记轻拍，$n却像被人抽去了骨头，眼神一下子散了——梦里不知身是客，一晌贪欢。</hio>", target);
            C.hit(me, target, { gj: me.gj * (0.7 + lv / 5000), attack_msg: "" });
            if (target.hp > 0) {
                target.add_status({ id: "xz_huangliang", name: "黄粱一梦", duration: 3500, is_busy: true, no_diff: true, override: 2, start_msg: "$n两眼失神，站在原地发起怔来，仿佛正做着一场很长的梦。" });
                WORLD.XZ.mark(target, "chou", "愁绪", 6, CHOU.desc, CHOU.prop);
                WORLD.XZ.mark(target, "chou", "愁绪", 6, CHOU.desc, CHOU.prop);
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "一梦黄粱：造成伤害，令目标失神 3.5 秒，并叠 2 层【愁绪】（每层使其攻击-4%，上限6层）。"; }
    },
    zhanchou: {
        name: "斩愁",
        distime: 12000, mp: 90, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.take(target, "chou");
            me.send_room("<hio>$N刀锋自下而上撩起，正落在$n眉心那一点化不开的郁色上——这一刀，斩的是愁。</hio>", target);
            let sh = C.hit(me, target, { gj: me.gj * (1.0 + n * 0.3 + lv / 4500), no_parry: n >= 3, attack_msg: "" });
            if (sh > 0 && n > 0) {
                me.do_recover(Math.round(me.max_hp * 0.04 * n));
                me.send_room("<hio>刀光过处，无主的愁绪散作一缕青烟，反哺进$N的气海。</hio>", target);
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标有【愁绪】：耗尽全部愁绪（上限6层），每层 +30% 威力，每层回复自身 4% 气血；愁绪≥3层时无视招架。"; }
    },
    dameng: {
        name: "大梦初醒",
        distime: 36000, mp: 160, release_time: 500, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hio>$N忽然笑了一声，像是从一场极长的梦里挣了出来。衣袖一振，周身那些拖泥带水的念头噼里啪啦落了一地。</hio>");
            me.clear_downside(true);
            WORLD.XZ.buff(me, "xz_dameng", "大梦初醒", 12000, { gj_per: 25, bj_per: 15, gjsd_per: 20 }, "大梦初醒：攻击+25%、暴击+15%、普攻速度+20%");
        },
        query_desc: function (me, lv) { return "驱散自身全部负面状态；12秒内【大梦初醒】：攻击+25%、暴击+15%、普攻速度+20%。战斗内外皆可用。"; }
    }
};
