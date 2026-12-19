/* 青鸾步（绿·遁身·青鸾）—— 青鸾振翅，掠过水面而水波不惊。 */
this.inherits(SKILL);
this.id = "qingluan_bu";
this.name = "青鸾步";
this.grade = 1;
this.can_enables = ["dodge"];
this.lianxi_level = 1;
this.desc = "玄丘书院弟子晨练时的入门身法，据说是照着山间青鸾起落的样子揣摩出来的。「掠影」一提气，人便轻了三分；「回翔」一个盘旋回身，反倒把对手的目光晃花了。";
this.xuanzhu_desc = "来历：玄丘书院后山的青鸾早已不来了，可书院弟子仍年复一年在同一个时辰练这路身法。";
this.query_enable_prop = function (lv) {
    return { dodge: { ds: Math.round(lv * 1.3), dex: Math.round(lv * 0.2) } };
};
this.pfm = {
    lueying: {
        name: "掠影",
        distime: 14000, mp: 22, release_time: 400, use_type: 2,
        use: function (me, target, lv) {
            var per = 20 + Math.floor(lv / 45);
            me.send_room("<hig>$N提气轻身，脚尖在实地上一掠而过，身形顿时淡了三分，像一只贴着影子飞过的青鸟。</hig>");
            WORLD.XZ.buff(me, "xz_lueying", "掠影", 6000, { ds_per: per }, "掠影：躲闪提升" + per + "%");
        },
        query_desc: function (me, lv) { return "6秒内躲闪提升" + (20 + Math.floor(lv / 45)) + "%。战斗内外皆可用。"; }
    },
    huixiang: {
        name: "回翔",
        distime: 16000, mp: 26, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            var per = 15 + Math.floor(lv / 50);
            me.send_room("<hig>$N身子在半空轻飘飘一转，如青鸾回翔，衣袖拂过$n的面门，叫$n一时眼花。</hig>", target);
            WORLD.XZ.debuff(target, "xz_huixiang", "回翔", 6000, { mz_per: -per }, "被盘旋的身法晃花了眼，命中下降" + per + "%");
            me.end_attack(target);
            return false;
        },
        query_desc: function (me, lv) { return "回身盘旋，令目标在6秒内命中下降" + (15 + Math.floor(lv / 50)) + "%。"; }
    }
};
