/* 万卷书壁（蓝·格御/玄息·玄丘御）—— 读万卷书，胸中自有壁垒。 */
this.inherits(SKILL);
this.id = "wanjuan_shubi";
this.name = "万卷书壁";
this.grade = 2;
this.can_enables = ["parry", "force"];
this.lianxi_level = 1;
this.desc = "守一诀的进境。书壁一开，胸中所学化作重重书影叠在身前，如一座壁；劝学一式，则是三言两语戳在对手的破绽上，说得他面红耳赤、手底下一软。";
this.xuanzhu_desc = "来历：玄丘书院藏书阁的墙壁夹层里，藏着历代山长手批的残卷，据说「书壁」二字的真意就夹在那里。";
this.query_enable_prop = function (lv) {
    return {
        parry: { zj: Math.round(lv * 1.4), fy: Math.round(lv * 1.1) },
        force: { max_mp: Math.round(lv * 120), con: Math.round(lv * 0.3), max_hp: Math.round(lv * 12) }
    };
};
this.pfm = {
    shubi: {
        name: "书壁",
        distime: 22000, mp: 50, release_time: 400,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N左手一卷虚按，身周浮现重重淡墨书影，层层叠叠如壁而立。</hiy>", target);
            let dur = 8000;
            WORLD.XZ.buff(me, "xz_shubi", "书壁", dur, { diff_sh_per: 26, diff_downside_per: 40 }, "万卷书壁：减伤并抵抗负面状态");
            me.add_mp(Math.round(me.max_mp * 0.08));
        },
        query_desc: function (me, lv) { return "8秒内减伤26%、负面状态抵抗提升，并回复少量内力。"; }
    },
    quanxue: {
        name: "劝学",
        distime: 16000, mp: 42, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let per = 15 + Math.floor(lv / 50);
            me.send_room("<hiy>$N抬眼看向$n，声音不大，却字字清晰：「你这招式，起手便错了。」——$n手上一滞。</hiy>", target);
            WORLD.XZ.debuff(target, "xz_quanxue", "劝学", 8000, { gj_per: -per, zj_per: -10 }, "被一语道破破绽，攻击下降" + per + "%");
            me.end_attack(target);
            return false;
        },
        query_desc: function (me, lv) { return "一言道破破绽，令目标8秒内攻击下降" + (15 + Math.floor(lv / 50)) + "%、招架-10%。"; }
    }
};
