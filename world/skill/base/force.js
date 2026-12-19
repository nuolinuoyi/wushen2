/* 玄息 —— 内功根骨之枢。行者的呼吸、内力的深浅，皆从此枢起。 */
this.inherits(SKILL);
this.id = "force";
this.name = "玄息";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.set_default(this.id);
this.desc = "引灵机入体、炼作玄息的入门功夫。大凡修行者，先学会的便是这一口气。";
this.query_prop = function (lv) {
    return { con: parseInt(lv / 10), limit_mp: 100 + lv * 50 };
};
this.query_force_rad = function (lv) { return 0.1 + lv / 20000; };
this.set_pfm("tuna", {
    name: "吐纳",
    distime: 15000,
    mp: 0,
    release_time: 600,
    use_type: 2,
    use: function (me, target, lv) {
        var mp = Math.round(me.max_mp * 0.12) + lv * 6 + 20;
        var hp = Math.round(me.max_hp * 0.05) + lv * 4;
        me.send_room("<hig>$N双目微阖，吐出一口浊气，山野间的灵机便顺着周身毛孔缓缓汇入丹田。</hig>");
        me.add_mp(mp);
        me.do_recover(hp);
    },
    query_desc: function (me, lv) {
        return "调匀呼吸，恢复约" + Math.round(12) + "%内力与少量气血。可于战斗之外使用。";
    }
});
this.set_pfm("zhenmai", {
    name: "震脉",
    distime: 20000,
    mp: 60,
    release_time: 700,
    use: function (me, target, lv) {
        var per = 8 + Math.floor(lv / 50);
        me.send_room("<hiy>$N胸腔一震，玄息如潮水般冲向四肢百骸，指节间竟隐隐有风雷之声。</hiy>");
        WORLD.XZ.buff(me, "xz_zhenmai", "震脉", 8000, { gj_per: per }, "玄息涌动，攻击提升" + per + "%");
    },
    query_desc: function (me, lv) {
        return "以玄息冲脉，8秒内攻击力提升" + (8 + Math.floor(lv / 50)) + "%。";
    }
});
