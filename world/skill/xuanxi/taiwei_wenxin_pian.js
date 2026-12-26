/* 太微坐忘·问心篇（橙·玄息·太微玄息）—— 坐忘到最后，要问的不是天，是心。 */
this.inherits(SKILL);
this.id = "taiwei_wenxin_pian";
this.name = "太微坐忘·问心篇";
this.grade = 5;
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_900")) {
        me.notify("<hir>你展开卷轴，满纸小字都像隔着一层呵出的白气，看久了竟分不清是墨还是雾。卷尾只落着一句朱笔：「九百问心未叩，坐忘无门。」</hir>");
        return false;
    }
    return true;
};
this.can_enables = ["force"];
this.lianxi_level = 1;
this.force_rad = 1.0;
this.desc = "太微观最高心法。问心一境：一念起处，善恶自明，缠身浊气尽去，气血内力一复如初，此后三招绝招皆不耗内力；天人合一：身与灵机相合，攻守身法一齐拔高一截；无我一境：万法不侵，控不住，缚不住，困不住。";
this.xuanzhu_desc = "来历：此篇只有三页，是无涯真人在问天崖顶留给后来者的一句话——「问天之前，先问问自己的心。」";
this.query_enable_prop = function (lv) {
    return { force: { max_mp: Math.round(lv * 400), con: Math.round(lv * 1.0), max_hp: Math.round(lv * 32), diff_downside_per: Math.floor(lv / 40), fy_per: Math.floor(lv / 40), gj_per: Math.floor(lv / 90) } };
};
this.pfm = {
    wenxin: {
        name: "问心",
        distime: 60000, mp: 100, release_time: 600, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hio>$N垂目内视，心湖如镜——「问心」。镜中一点尘埃也无，缠身的污秽一照即散，耗去的真元也回了大半。</hio>");
            me.clear_downside(true);
            me.do_recover(Math.round(me.max_hp * 0.6));
            me.add_mp(Math.round(me.max_mp * 0.5));
            me.set_temp("free_pfm", 3, 20000);
            WORLD.XZ.buff(me, "xz_wenxin", "道心澄明", 20000, { diff_downside_per: 100 }, "道心澄明：负面状态抵抗大增");
        },
        query_desc: function (me, lv) { return "驱散全部负面状态，回复60%气血、50%内力，20秒内接下来3次绝招不耗内力。战斗内外皆可用。"; }
    },
    tianren: {
        name: "天人合一",
        distime: 60000, mp: 200, release_time: 600,
        use: function (me, target, lv) {
            me.send_room("<hio>$N周身玄息与外间灵机连成一片，身形在这一刻仿佛与整座玉京峰同呼吸——天人合一！</hio>", target);
            WORLD.XZ.buff(me, "xz_tianren", "天人合一", 12000, { gj_per: 35, fy_per: 35, mz_per: 20, ds_per: 20, gjsd_per: 20 }, "天人合一：攻守身法全面提升");
        },
        query_desc: function (me, lv) { return "12秒内攻击+35%、防御+35%、命中与躲闪+20%、普攻速度+20%。"; }
    },
    wuwo: {
        name: "无我",
        distime: 60000, mp: 150, release_time: 500, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hio>$N低眉一笑，仿佛放下了什么——身形还在原地，人却已不在红尘因果之中。</hio>");
            let dur = 10000;
            me.ig_control = Date.now() + dur;
            me.clear_downside(true);
            WORLD.XZ.buff(me, "xz_wuwo", "无我", dur, { diff_sh_per: 20, diff_downside_per: 100 }, "无我：免疫控制与负面状态");
        },
        query_desc: function (me, lv) { return "10秒内免疫控制与负面状态，减伤+20%，并立刻驱散当前负面状态。战斗内外皆可用。"; }
    }
};
