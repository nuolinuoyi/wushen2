/* 玄丘器诀（蓝·器诀·玄丘器）—— 器有百种，用法各别：子母镖要的是连环，枷锁符要的是那一下定身。 */
this.inherits(SKILL);
this.id = "xuanqiu_qijue";
this.name = "玄丘器诀";
this.grade = 2;
this.can_enables = ["throwing"];
this.lianxi_level = 1;
this.desc = "飞叶投林的进境。器诀至此不再只是「扔」，而有了讲究：子母镖一发双至，母镖先到、子镖跟后；枷锁符出手即封，符光落处叫人迈不开步。";
this.xuanzhu_desc = "来历：玄丘器阁的架子上，每一种飞器下都压着一页手抄的用法批注，字迹各不相同。";
this.query_enable_prop = function (lv) {
    return { throwing: { mz: Math.round(lv * 1.4), gj: Math.round(lv * 1.1) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    zimubiao: {
        name: "子母镖",
        distime: 8000, mp: 40, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N袖口一扬，一枚镖影飞向$n，那镖方才一错而过，后面追上来的另一枚已是避无可避！</hic>", target);
            C.hit(me, target, { gj: me.gj * (0.85 + lv / 5500), is_throwing: true, attack_msg: "" });
            if (target.hp > 0) {
                C.hit(me, target, { gj: me.gj * (0.8 + lv / 5000), is_throwing: true, no_dodge: true, attack_msg: "$N的追身一镖已到了$n眼前！" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "母镖开路、子镖追身：两段打击，子镖必中。"; }
    },
    jiasuofu: {
        name: "枷锁符",
        distime: 15000, mp: 50, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N两指夹着一张黄纸符，随口吹了口气，符纸「嗤」地化作一道黄光贴在$n脚下！</hic>", target);
            C.hit(me, target, { gj: me.gj * (0.6 + lv / 6000), is_throwing: true, attack_msg: "" });
            if (target.hp > 0) {
                WORLD.XZ.debuff(target, "xz_jiasuo", "枷锁", 8000, { ds_per: -20 }, "足下如坠铅块，躲闪下降");
                if (me.random(100) < 55 + Math.floor(lv / 50)) {
                    target.add_status({ id: "xz_busy", name: "枷锁符", duration: 3000, is_busy: true, no_diff: true, override: 2, start_msg: "$n的脚被符光死死钉在原地，动弹不得。" });
                }
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "造成少量伤害；令目标8秒内躲闪-20%，并有较高几率忙乱3秒。"; }
    }
};
