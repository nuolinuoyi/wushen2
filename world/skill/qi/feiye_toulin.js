/* 飞叶投林（绿·器诀·玄丘器）—— 摘叶飞花，皆可伤人。 */
this.inherits(SKILL);
this.id = "feiye_toulin";
this.name = "飞叶投林";
this.grade = 1;
this.can_enables = ["throwing"];
this.lianxi_level = 1;
this.desc = "玄丘书院弟子的入门器诀。以飞器伤人，讲的是一个巧劲——「飞叶」专取一点，「漫天花雨」一次撒出去，叫身周的人各自头疼。";
this.xuanzhu_desc = "来历：书院后山那棵老枫树下，每年秋天落叶最厚，弟子们就在那里练手。";
this.query_enable_prop = function (lv) {
    return { throwing: { mz: Math.round(lv * 1.0), gj: Math.round(lv * 0.7) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    feiye: {
        name: "飞叶",
        distime: 6000, mp: 18, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N指尖夹着一片薄薄的叶形飞器，屈指一弹，那点寒光便直直钉向$n。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.25 + lv / 5000), mz: me.mz * 1.15, is_throwing: true, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "单体飞叶，命中与伤害俱佳。"; }
    },
    huayu: {
        name: "漫天花雨",
        distime: 11000, mp: 30, release_time: 600,
        use: function (me, target, lv) {
            me.send_room("<hic>$N手腕一翻，袖中数十枚细小的飞器一齐撒出，在半空散成一片花雨，向四面飘落——每一片都带着刃。</hic>", target);
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0) continue;
                C.hit(me, e, { gj: me.gj * (0.75 + lv / 5500), is_throwing: true, attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "满天飞器，同时攻击至多3名敌人。"; }
    }
};
