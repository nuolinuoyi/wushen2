/* 撼天掌（金·拳掌·撼岳）—— 掌心有劲，便可撼人；一掌撼人，一掌撼天。 */
this.inherits(SKILL);
this.id = "hantian_zhang";
this.name = "撼天掌";
this.grade = 3;
this.can_enables = ["unarmed"];
this.lianxi_level = 1;
this.desc = "撼岳一脉的金品真传。「撼天」把六层内劲一口气打进对手气海，震得人三魂出窍；「回天」能把掌上造下的伤化作自己的生机；「天地磨盘」双掌交错，如磨盘碾过，凡被扫到的人都要掉一层皮。";
this.xuanzhu_desc = "来历：赫连烈与幽泉教主白阿九曾于观云渡口对过三掌，三掌过后渡口的青石地面陷了半尺，这路掌法由此定型。";
this.query_enable_prop = function (lv) {
    return { unarmed: { gj: Math.round(lv * 2.9), mz: Math.round(lv * 1.4), str: Math.round(lv * 0.3), bj_per: Math.floor(lv / 80) } };
};
const C = WORLD.COMBAT;
const JIN = { desc: "内劲：每层+3%攻击，上限6层" };
this.on_attack_over = function (me, target, par, sh) {
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && this.is_enable(me) && me.random(100) < 45) {
        WORLD.XZ.gain(me, "jin", "内劲", 6, JIN.desc);
    }
};
this.pfm = {
    hantian: {
        name: "撼天",
        distime: 15000, mp: 110, release_time: 800,
        no_check: true,
        check: function (me) {
            if (C.count(me, "jin") < 1) { me.notify("掌中无内劲，撼不动这天。"); return false; }
            return true;
        },
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.take(me, "jin");
            me.send_room("<hiw>$N周身内劲尽汇于掌心，一掌推出——「撼天」！掌风所至，连$n身后的地面都震出了一圈蛛网般的裂纹。</hiw>", target);
            C.hit(me, target, { gj: me.gj * (1.35 + n * 0.3 + lv / 3500), no_parry: true, attack_msg: "" });
            if (target.hp > 0) target.add_status({ id: "xz_busy", name: "撼天眩晕", duration: 3000, is_busy: true, no_diff: true, override: 2, start_msg: "$n被这一掌震得七窍嗡鸣，整个人像被钉在了原地。" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【内劲】≥1层：耗尽全部内劲（上限6层），每层+30%威力，无视招架，并震晕目标3秒。"; }
    },
    huitian: {
        name: "回天",
        distime: 12000, mp: 70, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N掌势一变，由刚转柔，一掌印在$n身上，掌力竟像漩涡一样倒卷回来，带回了对方的一缕生机。</hiy>", target);
            let sh = C.hit(me, target, { gj: me.gj * (1.05 + lv / 5000), attack_msg: "" });
            if (sh > 0) me.do_recover(Math.round(sh * 0.45));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "柔劲抽生：造成伤害并把所造伤害的45%化为自身气血。"; }
    },
    mopan: {
        name: "天地磨盘",
        distime: 28000, mp: 140, release_time: 800,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N双掌一上一下交错盘旋，掌劲在身周搅成一座无形的磨盘，将$n身周的敌影尽数绞了进去。</hiw>", target);
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0) continue;
                C.hit(me, e, { gj: me.gj * (0.95 + lv / 5000), attack_msg: "" });
                if (e.hp > 0) {
                    WORLD.XZ.mark(e, "armor_break", "破甲", 5, "甲胄碎裂：每层降低防御", { fy_per: -8 });
                    WORLD.XZ.debuff(e, "xz_mopan", "削劲", 8000, { gj_per: -12, zj_per: -10 }, "天地磨盘：攻防俱削");
                }
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "双掌如磨盘绞击至多3名敌人：造成伤害、叠1层【破甲】，并在8秒内削弱其攻击与招架。"; }
    }
};
