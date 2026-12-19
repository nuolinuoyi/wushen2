/* 残月蚀心刀（蓝·刀法·残月）—— 刀口吐着紫黑的毒，中了的人，心口会一寸寸凉下去。 */
this.inherits(SKILL);
this.id = "canyue_shixin_dao";
this.name = "残月蚀心刀";
this.grade = 2;
this.can_enables = ["blade"];
this.lianxi_level = 1;
this.desc = "快刀入了邪路。刀锋淬着幽泉渊底的蚀心毒，刀口不必深，只要见血，「蚀心」之毒便会顺着血脉啃食修为；月隐之下，刀客的身影淡得像没有。";
this.xuanzhu_desc = "来历：一位在渡口输光了的刀客最后把刀卖给了幽泉教，换回一身毒。";
this.query_enable_prop = function (lv) {
    return { blade: { mz: Math.round(lv * 1.3), gj: Math.round(lv * 1.2), bj_per: Math.floor(lv / 60) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    shixin: {
        name: "蚀心",
        distime: 9000, mp: 45, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hir>$N刀尖在$n腕上一拖，血珠才渗出来，便已转成紫黑——蚀心毒入体了。</hir>", target);
            let dmg = C.hit(me, target, { gj: me.gj * (0.95 + lv / 5000), attack_msg: "" });
            if (dmg > 0 && target.hp > 0) {
                C.dot(target, me, {
                    id: "poison", name: "蚀心", every: 4000, count: 4, downside: true,
                    dmg: function () { return Math.round(me.gj * 0.35 + lv); },
                    desc: "蚀心之毒：持续掉血并降低攻击", prop: { gj_per: -5 }, no_diff: true,
                    tick_msg: "<hir>$N心口一阵揪痛，蚀心之毒又开始发作了。</hir>"
                });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "见血的快刀，命中后种下【蚀心】毒（4次持续伤害，每层-5%攻击）。"; }
    },
    yueyin: {
        name: "月隐",
        distime: 20000, mp: 55, release_time: 400,
        use: function (me, target, lv) {
            me.send_room("<hic>$N身子一矮，整个人像是被月色吞了进去，只剩刀光还在原地打转。</hic>", target);
            WORLD.XZ.buff(me, "xz_yueyin", "月隐", 6000, { ds_per: 30, bj_per: 40, mz_per: 10 }, "月隐：闪避与下一击暴击提升");
        },
        query_desc: function (me, lv) { return "6秒内躲闪+30%、暴击+40%、命中+10%，适合下一记快刀。"; }
    }
};
