/* 周天星陨剑典（红·剑诀·周天）—— 剑走周天，一剑引一星；星痕缠满九重，剑落便是满天星坠。 */
this.inherits(SKILL);
this.id = "zhoutian_xingyun_jian";
this.name = "周天星陨剑典";
this.grade = 6;
this.can_enables = ["sword"];
this.lianxi_level = 1;
this.learn_condition = { skill: { sword: 1500 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_2000")) {
        me.notify("<hir>你翻开剑典第一页，纸上只有一行极淡的墨痕：「未过问天古道者，星不入怀。」书页合上时，指尖沾了一层洗不掉的星灰。</hir>");
        return false;
    }
    return true;
};
this.desc = "玄都观星台旧主临终前以指为笔、写在星图背面的最后一部剑典。此剑先不斩肉身，先斩气机：剑锋过处，星痕一层层缠上对手经脉，痕满九重，一剑落下，满天星子替它坠地。修此典者须于剑枢浸淫一千五百层，更须亲手叩破两千级问心——星不入无问之人。";
this.xuanzhu_desc = "来历：观星台塌那夜，有人在倒下的星图上看见一行新刻的小字：「周天三百六十五度，度度皆是我剑。」";
this.query_enable_prop = function (lv) {
    return { sword: { gj: Math.round(lv * 5.0), mz: Math.round(lv * 2.2), bj_per: Math.floor(lv / 55), add_bjsh_per: Math.floor(lv / 120), dex: Math.round(lv * 0.35) } };
};
const C = WORLD.COMBAT;
const XING = "星痕：每层使「坠星」「星陨天倾」威力提升，上限9层";
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 35) {
        WORLD.XZ.mark(target, "xinghen", "星痕", 9, XING);
    }
    if (sh > 0 && me.query_temp("xz_zhoutian")) {
        let lv = me.query_skill(this.id, 0);
        let n = C.count(target, "xinghen");
        me.send_room("<hiz>$N剑势一带，周天星轨自行流转，一点星芒顺着剑脊爬进了$n的经脉。</hiz>", target);
        if (n < 9) WORLD.XZ.mark(target, "xinghen", "星痕", 9, XING);
        target.damage2(Math.round(me.gj * (0.18 + lv / 9000)), me);
        if (target.hp <= 0) C.killCheck(me, target);
    }
};
this.pfm = {
    yinxing: {
        name: "引星",
        distime: 6000, mp: 40, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N剑尖向天一点，夜空里仿佛有一线星光顺着剑脊淌下——「引星」。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (0.75 + lv / 6000), attack_msg: "" });
            if (target.hp > 0) {
                WORLD.XZ.mark(target, "xinghen", "星痕", 9, XING);
                WORLD.XZ.mark(target, "xinghen", "星痕", 9, XING);
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "一剑引星：造成伤害，并在目标身上叠 2 层【星痕】（上限 9 层，每层提升坠星与星陨天倾的威力）。"; }
    },
    zhuixing: {
        name: "坠星",
        distime: 14000, mp: 90, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "xinghen");
            if (n < 1) { me.notify("对方身上无星痕可引，坠星无光。"); return false; }
            C.take(target, "xinghen");
            me.send_room("<hiz>$N一剑引落，$n周身" + n + "重星痕一齐亮起，像被人从天上硬拽下一把星子——「坠星」！</hiz>", target);
            let sh = C.hit(me, target, { gj: me.gj * (1.0 + n * 0.32 + lv / 4200), no_parry: true, attack_msg: "" });
            if (sh > 0) me.add_mp(Math.round(me.max_mp * 0.06 * n));
            if (target.hp > 0 && n >= 4) {
                target.add_status({ id: "xz_zhuixing", name: "星坠眩晕", duration: 2000, is_busy: true, no_diff: true, override: 2, start_msg: "$n被坠星砸中顶门，眼前星河流转，一时分不清东南西北。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标有【星痕】：耗尽全部星痕（上限9层），每层 +32% 威力且无视招架，命中后每层回复 6% 内力；星痕≥4层时砸晕目标 2 秒。"; }
    },
    guidao: {
        name: "周天星轨",
        distime: 30000, mp: 120, release_time: 400, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N横剑于前，剑身上浮起一圈淡银色的轨痕缓缓转动，竟与天上星图的纹路分毫不差——「周天星轨」。</hiz>");
            me.set_temp("xz_zhoutian", 1, 15000);
            WORLD.XZ.buff(me, "xz_zhoutian_st", "周天星轨", 15000, { bj_per: 22, mz_per: 15, gjsd_per: 15 }, "周天星轨：暴击+22%、命中+15%、普攻速度+15%；每次出手另附星伤并叠【星痕】");
        },
        query_desc: function (me, lv) { return "15秒内展开【周天星轨】：暴击+22%、命中+15%、普攻速度+15%，每次出手额外造成星伤并叠 1 层【星痕】。战斗内外皆可用。"; }
    },
    xingyun: {
        name: "星陨天倾",
        distime: 40000, mp: 280, release_time: 1000,
        use: function (me, target, lv) {
            if (!target) return false;
            let list = WORLD.XZ.enemies(me, 4);
            me.send_room("<hir>$N一剑指天，头顶明明无星，却有千百点寒芒自虚空坠落，砸向方圆之内的每一道人影——「星陨天倾」！</hir>", target);
            for (let e of list) {
                if (e.hp <= 0) continue;
                let n = C.take(e, "xinghen");
                C.hit(me, e, { gj: me.gj * (1.15 + n * 0.28 + lv / 3600), no_parry: n >= 3, attack_msg: "" });
                if (e.hp > 0 && n > 0) {
                    e.send_room("<hiz>$N身上的" + n + "重星痕应声炸开，化作" + n + "道星芒反噬经脉！</hiz>", me);
                    e.damage2(Math.round(me.gj * (0.25 + n * 0.07)), me);
                    if (e.hp <= 0) C.killCheck(me, e);
                }
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "星落如雨：攻击至多 4 名敌人，每层【星痕】+28% 威力并追加一段星芒反噬；目标星痕≥3层时无视招架。"; }
    }
};
