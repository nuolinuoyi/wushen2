/* 幽泉缚灵索（蓝·索法·缚灵）—— 这条索是从幽泉渊底捞上来的，上面原就系着东西。 */
this.inherits(SKILL);
this.id = "youquan_fuling_suo";
this.name = "幽泉缚灵索";
this.grade = 2;
this.can_enables = ["whip"];
this.lianxi_level = 1;
this.desc = "缚灵索法的进境。索上添了幽泉的缚灵咒：一索缠上，对手身上便多一层「缚」，层层叠叠越缠越紧，身法慢得像是陷在泥里；「抽魂」一式则专吸对手的内力，一抽之下，对手的气海便空了一截。";
this.xuanzhu_desc = "来历：幽泉教中人说，这条索上原来系着一位不肯回家的人，后来那人化成了一缕魂，随着索一道游荡。";
this.query_enable_prop = function (lv) {
    return { whip: { mz: Math.round(lv * 1.4), gj: Math.round(lv * 1.2), ds: Math.round(lv * 0.8) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    fuling: {
        name: "缚灵",
        distime: 9000, mp: 45, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N手中$W无风自动，索身上泛起一层幽绿的光，一圈圈缠上$n的身，越收越紧。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (0.95 + lv / 5200), attack_msg: "" });
            if (target.hp > 0) {
                WORLD.XZ.mark(target, "fu", "缚", 5, "幽泉缚灵索凉意入骨，一层层勒住腕踝：每层削身法与出手", { ds_per: -6, gjsd_per: -3 });
                WORLD.XZ.dot(target, me, { id: "xz_fu_dot", name: "魂缠", dmg: Math.round(me.gj * 0.22), count: 3, every: 4000, desc: "魂缠：持续掉血", tick_msg: "<hiz>$N身上的缚灵索又收紧了一圈。</hiz>" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "种下1层【缚】（每层-6%躲闪、-3%攻速，上限5层），并附带【魂缠】持续伤害3次。"; }
    },
    chouhun: {
        name: "抽魂",
        distime: 14000, mp: 55, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N手腕一抖，$W的索头像吸满了水的葫芦，朝$n身上一贴，竟硬生生抽回来一缕乳白寒气，直钻入$N的袖中。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + lv / 5000), attack_msg: "" });
            if (target.hp > 0) {
                let steal = Math.round(target.max_mp * 0.12);
                target.add_mp(-steal);
                me.add_mp(steal);
                me.send_room("<hig>你吸走了" + target.name + "的一缕玄息，内力暴涨。</hig>");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "造成伤害并抽走目标约12%内力化为己用。"; }
    }
};
