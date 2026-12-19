/* 春风化雨掌（蓝·拳掌·化雨）—— 春风过处，枯木也肯发一回芽；掌心里有春意的人，下手总留着三分余地。 */
this.inherits(SKILL);
this.id = "chunfeng_huayu_zhang";
this.name = "春风化雨掌";
this.grade = 2;
this.can_enables = ["unarmed"];
this.lianxi_level = 1;
this.desc = "西苑药圃的旧主是个看谁受伤都忍不住要搭把脉的老医修，一身掌法没打过几场硬仗，却救过半个玄都的伤者。这路掌法出手极轻：「春风」一掌拂过去，打得重了是伤人，打得轻了是把对方心头那点火气拂散；「化雨」则把一身的伤润开，如久旱逢了场细雨，连骨头缝里都舒展开来。";
this.xuanzhu_desc = "来历：荒圃药庐的门板上还留着旧主手写的两行字：「药能医病，医不了命。掌能伤人，也能留人。」";
this.query_enable_prop = function (lv) {
    return { unarmed: { gj: Math.round(lv * 1.8), mz: Math.round(lv * 0.9), max_hp: Math.round(lv * 18) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    chunfeng: {
        name: "春风",
        distime: 9000, mp: 40, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hig>$N掌势轻缓地推出去，掌风里像带着三月赶集日的暖意，$n只觉得胸口一闷，又莫名松快了些。</hig>", target);
            let sh = C.hit(me, target, { gj: me.gj * (0.9 + lv / 5500), attack_msg: "" });
            if (me.hp < me.max_hp * 0.6 && sh > 0) {
                me.do_recover(Math.round(sh * 0.3));
                me.send_room("<hig>掌力回旋，$N借着这一击把胸中浊气一并吐了出来。</hig>");
            } else if (target.hp > 0) {
                WORLD.XZ.debuff(target, "xz_chunfeng", "失和", 5000, { mz_per: -10 }, "被春风掌拂乱了气血，命中下降 10%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "一掌春风：造成伤害；自身气血低于六成时汲取所造伤害的 30% 回复气血，否则令目标 5 秒内命中-10%。"; }
    },
    huayu: {
        name: "化雨",
        distime: 13000, mp: 55, release_time: 400, use_type: 2,
        use: function (me, target, lv) {
            let h = Math.round(me.max_hp * 0.1 + lv * 6);
            me.send_room("<hig>$N双掌在胸前虚合，掌心沁出一层湿润的水光，轻轻按在自己肩头——掌下如一场细雨落进干裂的田里。</hig>");
            C.heal(me, h);
            me.clear_downside(true);
            WORLD.XZ.buff(me, "xz_huayu", "化雨", 8000, { ds_per: 12, diff_downside_per: 30 }, "化雨：躲闪+12%，负面状态抵抗+30%");
        },
        query_desc: function (me, lv) { return "回复约 10% 气血并获得「化雨」8秒（躲闪+12%、负面抵抗+30%），同时驱散自身负面状态。战斗内外皆可用。"; }
    }
};
