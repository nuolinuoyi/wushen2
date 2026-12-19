/* 青冥吐纳法（绿·玄息·太微玄息）—— 太微观入门心法：先学会把一口气吐匀了。 */
this.inherits(SKILL);
this.id = "qingming_tuna";
this.name = "青冥吐纳法";
this.grade = 1;
this.can_enables = ["force"];
this.lianxi_level = 1;
this.force_rad = 0.3;
this.desc = "太微观外门弟子入门的心法。晨起于玉京峰半山，对着云海吐故纳新，一口浊气吐尽，一口清气纳来，日复一日，丹田里的那点玄息便厚了。";
this.xuanzhu_desc = "来历：玉京峰问天崖下有一块「吐纳石」，石面被历代弟子坐得温润如玉。";
this.query_enable_prop = function (lv) {
    return { force: { max_mp: Math.round(lv * 120), con: Math.round(lv * 0.2), max_hp: Math.round(lv * 8) } };
};
this.pfm = {
    yinqi: {
        name: "引气",
        distime: 18000, mp: 0, release_time: 500, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hig>$N盘膝而坐，五心朝天，一呼一吸之间，四野灵机便化作丝丝凉意汇入气海。</hig>");
            me.add_mp(Math.round(me.max_mp * 0.16) + lv * 8);
            me.do_recover(Math.round(me.max_hp * 0.04));
        },
        query_desc: function (me, lv) { return "引灵机入体，恢复约16%内力。战斗内外皆可用。"; }
    },
    huti: {
        name: "护体真气",
        distime: 22000, mp: 60, release_time: 500,
        use: function (me, target, lv) {
            var per = 12 + Math.floor(lv / 50);
            me.send_room("<hig>$N周身泛起一层薄薄的青气，如雾如纱，将$N护在其中。</hig>", target);
            WORLD.XZ.buff(me, "xz_huti", "护体真气", 8000, { diff_sh_per: per }, "护体真气：受伤减免" + per + "%");
        },
        query_desc: function (me, lv) { return "8秒内减少" + (12 + Math.floor(lv / 50)) + "%所受伤害。"; }
    }
};
